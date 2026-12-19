/* DNS engine: pure logic, no DOM, so it can be tested in Node and reused by the UI. */

export class Clock {
  constructor() { this.now = 0; }
  advance(seconds) { this.now += seconds; }
}

/* A caching resolver. Entries expire when the simulated clock passes their TTL. */
export class Resolver {
  constructor(clock) { this.clock = clock; this.cache = new Map(); }
  get(name, type) {
    const e = this.cache.get(name + '|' + type);
    if (!e) return null;
    if (e.expires <= this.clock.now) { this.cache.delete(name + '|' + type); return null; }
    return e;
  }
  put(name, type, values, ttl) {
    this.cache.set(name + '|' + type, { name, type, values, ttl, expires: this.clock.now + ttl });
  }
  entries() {
    for (const [k, e] of this.cache) if (e.expires <= this.clock.now) this.cache.delete(k);
    return [...this.cache.values()];
  }
  flush() { this.cache.clear(); }
}

const MAX_HOPS = 8;
const fmt = (type, rec) => (type === 'MX' ? `${rec.priority} ${rec.value}` : rec.value);

export class DnsEngine {
  constructor(db) { this.db = db; }

  /* Every name that exists in the simulated data, for the autocomplete list. */
  allNames() {
    const out = [];
    for (const [zone, z] of Object.entries(this.db.zones)) {
      for (const rel of Object.keys(z.names)) out.push(rel === '@' ? zone : `${rel}.${zone}`);
    }
    return out.sort();
  }

  findZone(name) {
    return Object.keys(this.db.zones)
      .filter((z) => name === z || name.endsWith('.' + z))
      .sort((a, b) => b.length - a.length)[0] || null;
  }

  /* Resolve qname/qtype through resolver `res`. Returns { steps, answers, rcode, cached }. */
  lookup(res, qname, qtype) {
    const { db } = this;
    const steps = [];
    const answers = [];
    let name = String(qname).trim().toLowerCase().replace(/\.$/, '');
    let cached = true;
    const say = (a, t, extra) => steps.push({ a, t, ...extra });
    const fail = (rcode) => ({ steps, answers, rcode, cached });
    say('device', `Your device asks its resolver: what is the ${qtype} record for ${name}?`);

    for (let hop = 0; hop < MAX_HOPS; hop++) {
      const hit = res.get(name, qtype) || (qtype !== 'CNAME' ? res.get(name, 'CNAME') : null);
      if (hit) {
        const left = Math.ceil(hit.expires - res.clock.now);
        say('resolver', `Cache hit: ${name} ${hit.type} ${hit.values.join(', ')} with ${left}s of TTL left. No other server is asked.`, { cache: true });
        answers.push({ name, type: hit.type, values: hit.values });
        if (hit.type === 'CNAME' && qtype !== 'CNAME') { name = hit.values[0]; continue; }
        return { steps, answers, rcode: 'NOERROR', cached };
      }
      cached = false;
      const root = db.rootServers[0];
      say('resolver', `Cache miss for ${name}. The resolver starts at a root server.`);
      const tld = name.split('.').pop();
      const tldSrv = db.tldServers[tld];
      if (!tldSrv) {
        say('root', `${root.name} (${root.ip}): there is no top-level domain ".${tld}". Answer: NXDOMAIN (the name does not exist).`, { fail: true });
        return fail('NXDOMAIN');
      }
      say('root', `${root.name} (${root.ip}): I do not hold ${name}, but .${tld} is run by ${tldSrv.name} (${tldSrv.ip}). Ask it.`);
      const zoneName = this.findZone(name);
      if (!zoneName) {
        say('tld', `${tldSrv.name}: no domain under .${tld} matches ${name}. Answer: NXDOMAIN.`, { fail: true });
        return fail('NXDOMAIN');
      }
      const zone = db.zones[zoneName];
      const auth = zone.authServer;
      say('tld', `${tldSrv.name}: ${zoneName} is delegated to ${auth.name} (${auth.ip}). Ask it.`);

      const rel = name === zoneName ? '@' : name.slice(0, -(zoneName.length + 1));
      const node = zone.names[rel];
      const recs = node && node[qtype];
      if (recs && recs.length) {
        const ttl = Math.min(...recs.map((x) => x.ttl));
        const values = recs.map((x) => fmt(qtype, x));
        say('auth', `${auth.name}: ${name} ${qtype} ${values.join(', ')} (TTL ${ttl}s).`);
        res.put(name, qtype, values, ttl);
        say('resolver', `The resolver stores the answer for ${ttl}s and returns it to your device.`);
        answers.push({ name, type: qtype, values });
        return { steps, answers, rcode: 'NOERROR', cached };
      }
      const cn = qtype !== 'CNAME' && node && node.CNAME;
      if (cn && cn.length) {
        const target = cn[0].value;
        say('auth', `${auth.name}: ${name} is an alias (CNAME) for ${target} (TTL ${cn[0].ttl}s). The resolver must now look up ${target}.`);
        res.put(name, 'CNAME', [target], cn[0].ttl);
        answers.push({ name, type: 'CNAME', values: [target] });
        name = target;
        continue;
      }
      const rcode = node ? 'NODATA' : 'NXDOMAIN';
      const why = node ? `${name} exists but has no ${qtype} record` : `${name} does not exist in ${zoneName}`;
      say('auth', `${auth.name}: ${why}. Answer: ${rcode}.`, { fail: true });
      return fail(rcode);
    }
    say('resolver', 'Too many aliases in a row (possible CNAME loop). The resolver gives up.', { fail: true });
    return fail('SERVFAIL');
  }
}
