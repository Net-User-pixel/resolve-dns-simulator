/* One-question-at-a-time multiple-choice component, shared by the troubleshooting lab and the quiz.
   Items: { title?, symptom?, evidence?, question, options[], answer (index), explain, fix? } */
let uid = 0;

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}

export function mountChoiceSet(root, items, noun) {
  const id = ++uid;
  let i = 0;
  let score = 0;

  function show(moveFocus) {
    root.replaceChildren();
    if (i < items.length) question(); else finish();
    if (moveFocus) root.firstElementChild.focus();
  }

  function question() {
    const it = items[i];
    const card = el('div', 'choice');
    card.tabIndex = -1;
    card.append(el('p', 'hint', `${noun} ${i + 1} of ${items.length}`));
    if (it.title) card.append(el('h3', '', it.title));
    if (it.symptom) card.append(el('p', '', it.symptom));
    if (it.evidence) {
      const pre = el('pre', 'evidence', it.evidence);
      pre.tabIndex = 0;                       /* lets keyboard users scroll long output */
      pre.setAttribute('role', 'region');
      pre.setAttribute('aria-label', 'Command output');
      card.append(pre);
    }
    const fs = el('fieldset');
    fs.append(el('legend', '', it.question));
    const hint = el('p', 'hint', 'Keyboard: Tab moves into the options, the arrow keys move between them, then Tab to Check answer.');
    hint.id = `c${id}-hint-${i}`;
    fs.setAttribute('aria-describedby', hint.id);
    fs.append(hint);
    const inputs = it.options.map((text, k) => {
      const label = el('label', 'opt');
      const r = document.createElement('input');
      r.type = 'radio';
      r.name = `c${id}`;
      r.value = String(k);
      label.append(r, document.createTextNode(` ${text}`));
      fs.append(label);
      return r;
    });
    const err = el('p', 'err');
    err.setAttribute('role', 'alert');
    const check = el('button', '', 'Check answer');
    check.type = 'button';
    const fb = el('div', 'feedback');
    fb.tabIndex = -1;
    fb.setAttribute('role', 'status');
    const next = el('button', 'secondary', i + 1 === items.length ? 'See result' : 'Next');
    next.type = 'button';
    next.hidden = true;

    check.addEventListener('click', () => {
      const pick = inputs.findIndex((r) => r.checked);
      if (pick < 0) { err.textContent = 'Choose an answer first.'; return; }
      err.textContent = '';
      inputs.forEach((r) => { r.disabled = true; });
      const ok = pick === it.answer;
      if (ok) score++;
      inputs[it.answer].parentElement.classList.add('right');
      if (!ok) inputs[pick].parentElement.classList.add('wrong');
      fb.className = `feedback ${ok ? 'good' : 'bad'}`;
      const lead = ok ? 'Correct. ' : `Not quite. The best answer is: ${it.options[it.answer]}. `;
      fb.replaceChildren(el('strong', '', lead), document.createTextNode(it.explain + (it.fix ? ` Fix: ${it.fix}` : '')));
      check.hidden = true;
      next.hidden = false;
      fb.focus();
    });
    next.addEventListener('click', () => { i++; show(true); });
    card.append(fs, err, check, fb, next);
    root.append(card);
  }

  function finish() {
    const pct = Math.round((score / items.length) * 100);
    const card = el('div', 'choice');
    card.tabIndex = -1;
    card.append(el('h3', '', `You scored ${score} out of ${items.length} (${pct}%)`));
    card.append(el('p', '', pct >= 80 ? 'Strong grasp of the material.' : pct >= 50 ? 'A good start. Re-read the explanations you missed and try again.' : 'Go back through sections 1 to 3, then try again.'));
    const again = el('button', '', 'Start again');
    again.type = 'button';
    again.addEventListener('click', () => { i = 0; score = 0; show(true); });
    card.append(again);
    root.append(card);
  }

  show(false);
}
