import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Clock, Resolver, DnsEngine } from '../js/dnsEngine.js';

const db = JSON.parse(readFileSync(new URL('../data/records.json', import.meta.url), 'utf8'));
const setup = () => { const clock = new Clock(); return { clock, engine: new DnsEngine(db), res: new Resolver(clock) }; };

test('cross-zone CNAME chain ends in an A record', () => {
  const { engine, res } = setup();
  const r = engine.lookup(res, 'portal.campushub.test', 'A');
  assert.equal(r.rcode, 'NOERROR');
  assert.deepEqual(r.answers.map((a) => a.type), ['CNAME', 'CNAME', 'A']);
  assert.equal(r.answers.at(-1).values[0], '192.0.2.88');
});
test('second lookup is served from cache', () => {
  const { engine, res } = setup();
  engine.lookup(res, 'campushub.test', 'A');
  assert.equal(engine.lookup(res, 'campushub.test', 'A').cached, true);
});
test('cache entry expires after its TTL', () => {
  const { engine, res, clock } = setup();
  engine.lookup(res, 'campushub.test', 'A');
  clock.advance(299); assert.equal(engine.lookup(res, 'campushub.test', 'A').cached, true);
  clock.advance(2);   assert.equal(engine.lookup(res, 'campushub.test', 'A').cached, false);
});
test('unknown TLD and unknown name give NXDOMAIN', () => {
  const { engine, res } = setup();
  assert.equal(engine.lookup(res, 'x.nosuchtld', 'A').rcode, 'NXDOMAIN');
  assert.equal(engine.lookup(res, 'ghost.campushub.test', 'A').rcode, 'NXDOMAIN');
});
test('existing name without that type gives NODATA', () => {
  const { engine, res } = setup();
  assert.equal(engine.lookup(res, 'origin.cloudgrid.test', 'MX').rcode, 'NODATA');
});
test('MX answers include priority, one per record', () => {
  const { engine, res } = setup();
  assert.deepEqual(engine.lookup(res, 'naijamart.test', 'MX').answers[0].values, ['10 aspmx.naijamart.test', '20 altmx.naijamart.test']);
});
test('a stale cache hides a record change until the TTL passes', () => {
  const clock = new Clock(); const engine = new DnsEngine(structuredClone(db));
  const alice = new Resolver(clock); const bob = new Resolver(clock);
  engine.lookup(alice, 'campushub.test', 'A');
  engine.db.zones['campushub.test'].names['@'].A[0].value = '192.0.2.114';
  assert.equal(engine.lookup(alice, 'campushub.test', 'A').answers[0].values[0], '192.0.2.14');
  assert.equal(engine.lookup(bob, 'campushub.test', 'A').answers[0].values[0], '192.0.2.114');
  clock.advance(301);
  assert.equal(engine.lookup(alice, 'campushub.test', 'A').answers[0].values[0], '192.0.2.114');
});
test('a CNAME loop is stopped', () => {
  const loop = structuredClone(db);
  loop.zones['campushub.test'].names.a = { CNAME: [{ value: 'b.campushub.test', ttl: 60 }] };
  loop.zones['campushub.test'].names.b = { CNAME: [{ value: 'a.campushub.test', ttl: 60 }] };
  const { clock } = setup();
  assert.equal(new DnsEngine(loop).lookup(new Resolver(clock), 'a.campushub.test', 'A').rcode, 'SERVFAIL');
});
