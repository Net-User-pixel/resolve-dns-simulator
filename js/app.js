/* UI wiring for Resolve. All DNS logic lives in dnsEngine.js. */
import { Clock, Resolver, DnsEngine } from './dnsEngine.js';
import { mountChoiceSet } from './choice.js';
import { SCENARIOS } from './troubleshoot.js';
import { QUESTIONS } from './quiz.js';

const $ = (s) => document.querySelector(s);
const clock = new Clock();
const mainResolver = new Resolver(clock);
const users = { alice: new Resolver(clock), bob: new Resolver(clock) };
let engine = null;
let runId = 0;

const MIG = 'campushub.test';
const NEW_IP = '192.0.2.114';
let originalIp = '';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fmtTime = (s) => (s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s`);
const apexA = () => engine.db.zones[MIG].names['@'].A[0];

/* Build a list item. Text goes in through textContent/append, never innerHTML. */
function li(text, cls, actor) {
  const el = document.createElement('li');
  if (cls) el.className = cls;
  if (actor) {
    el.dataset.actor = actor;
    const tag = document.createElement('b');
    tag.textContent = `${actor}: `;
    el.append(tag);
  }
  el.append(text);
  return el;
}

function setActive(actor, isCache) {
  document.querySelectorAll('.actors li').forEach((n) => {
    const on = n.dataset.actor === actor;
    n.classList.toggle('active', on);
    n.classList.toggle('cache', on && !!isCache);
  });
}

function answerText(r) {
  if (r.rcode === 'NOERROR') return r.answers.map((a) => `${a.name}  ${a.type}  ${a.values.join(', ')}`).join('\n');
  const msg = { NODATA: 'The name exists but has no record of that type.', NXDOMAIN: 'That name does not exist.', SERVFAIL: 'The lookup failed.' };
  return `Result: ${r.rcode}. ${msg[r.rcode] || ''}`;
}

function renderCache() {
  $('#clock').textContent = fmtTime(clock.now);
  const body = $('#cache-body');
  body.replaceChildren();
  const rows = mainResolver.entries();
  if (!rows.length) {
    const td = body.insertRow().insertCell();
    td.colSpan = 4;
    td.textContent = 'The cache is empty. Look up a domain in section 1.';
    return;
  }
  for (const e of rows) {
    const tr = body.insertRow();
    tr.insertCell().textContent = e.name;
    tr.insertCell().textContent = e.type;
    const v = tr.insertCell();
    v.className = 'val';
    v.textContent = e.values.join(', ');
    tr.insertCell().textContent = fmtTime(Math.ceil(e.expires - clock.now));
  }
}

async function play(r) {
  const id = ++runId;
  const log = $('#log');
  const out = $('#answer');
  log.replaceChildren();
  out.textContent = '';
  out.classList.remove('fail');
  const fast = $('#skip').checked || matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const s of r.steps) {
    if (id !== runId) return;
    setActive(s.a, s.cache);
    log.append(li(s.t, s.cache ? 'cache' : s.fail ? 'fail' : '', s.a));
    if (!fast) await sleep(900);
  }
  if (id !== runId) return;
  out.textContent = answerText(r);
  out.classList.toggle('fail', r.rcode !== 'NOERROR');
  renderCache();
}

function onSubmit(ev) {
  ev.preventDefault();
  const input = $('#domain');
  const err = $('#domain-err');
  const v = input.value.trim().toLowerCase();
  if (!/^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}\.?$/.test(v)) {
    err.textContent = 'Enter a domain such as portal.campushub.test (letters, digits, hyphens and dots).';
    input.setAttribute('aria-invalid', 'true');
    input.focus();
    return;
  }
  err.textContent = '';
  input.removeAttribute('aria-invalid');
  play(engine.lookup(mainResolver, v, $('#rtype').value));
}

/* ---- section 3: record change ---- */
function migLog(text, cls) {
  const log = $('#m-log');
  if (log.querySelector('.empty')) log.replaceChildren();
  log.append(li(`[${fmtTime(clock.now)}] ${text}`, cls));
}
function userLookup(who, label) {
  const r = engine.lookup(users[who], MIG, 'A');
  const e = users[who].get(MIG, 'A');
  const ip = r.answers[0].values[0];
  const how = r.cached ? `from its cache (${fmtTime(Math.ceil(e.expires - clock.now))} of TTL left)` : 'by asking the authoritative server';
  const stale = ip !== apexA().value;
  migLog(`${label} gets ${ip}, ${how}.${stale ? ' This is the OLD address.' : ''}`, r.cached ? 'cache' : '');
}
function resetMig() {
  apexA().value = originalIp;
  users.alice.flush();
  users.bob.flush();
  $('#m-log').replaceChildren(li('No events yet.', 'empty'));
}

async function init() {
  try {
    const res = await fetch('data/records.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    engine = new DnsEngine(await res.json());
  } catch (e) {
    const out = $('#answer');
    out.textContent = `Could not load data/records.json (${e.message}). Open the site through a web server (for example VS Code Live Server), not by double-clicking the file.`;
    out.classList.add('fail');
    return;
  }
  originalIp = apexA().value;
  $('#m-domain').textContent = MIG;
  $('#m-old').textContent = originalIp;
  $('#m-new').textContent = NEW_IP;
  $('#m-ttl').textContent = apexA().ttl;
  engine.allNames().forEach((n) => {
    const o = document.createElement('option');
    o.value = n;
    $('#known').append(o);
  });

  $('#lookup-form').addEventListener('submit', onSubmit);
  document.querySelectorAll('[data-adv]').forEach((b) => b.addEventListener('click', () => {
    clock.advance(Number(b.dataset.adv));
    renderCache();
    if (!$('#m-log .empty')) migLog('The clock moves forward.', '');
  }));
  $('#flush').addEventListener('click', () => { mainResolver.flush(); renderCache(); });
  $('#m-alice').addEventListener('click', () => userLookup('alice', 'Alice'));
  $('#m-alice2').addEventListener('click', () => userLookup('alice', 'Alice'));
  $('#m-bob').addEventListener('click', () => userLookup('bob', 'Bob'));
  $('#m-change').addEventListener('click', () => {
    apexA().value = NEW_IP;
    migLog(`You change the A record to ${NEW_IP}. The authoritative server has the new address; resolvers that cached the old one do not know yet.`, 'fail');
  });
  $('#m-wait').addEventListener('click', () => {
    clock.advance(apexA().ttl + 1);
    renderCache();
    migLog('The TTL runs out. Cached copies of the old answer are discarded.', '');
  });
  $('#m-reset').addEventListener('click', resetMig);
  renderCache();
}
init();
mountChoiceSet($('#trouble-root'), SCENARIOS, 'Scenario');
mountChoiceSet($('#quiz-root'), QUESTIONS, 'Question');
