(() => {
  'use strict';
  const by = id => document.getElementById(id);
  const el = (tag, text, cls) => {
    const node = document.createElement(tag); node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const button = (text, cb) => {
    const node = el('button', text, 'sd-btn sd-btn--ghost');
    node.type = 'button'; node.addEventListener('click', cb); return node;
  };
  const data = window.BUTIKSLISTEN?.aisles;
  const validTriple = v => Array.isArray(v) && v.length === 3 && v.every(s => typeof s === 'string' && s.trim() === s && s.length > 0) && /^[1-9]\d*$/.test(v[0]);
  const ids = new Set();
  if (!Array.isArray(data) || data.length !== 3 || !data.every(a =>
    typeof a?.name === 'string' && a.name && Array.isArray(a.items) && a.items.length === 6 && a.items.every(q => {
      if (!q || typeof q.id !== 'string' || ids.has(q.id) || !validTriple(q.target) || !validTriple(q.alternates) || q.target.some((s, i) => s === q.alternates[i])) return false;
      ids.add(q.id); return true;
    }))) { by('unavailable').hidden = false; return; }
  let round = [], misses = [], cursor = 0, right = 0, locked = false;
  const label = v => v.join(' ');
  function show(id, focus) {
    for (const section of ['intro', 'play', 'result']) by(section).hidden = section !== id;
    by(focus).focus();
  }
  function start(rows) {
    round = rows.slice(); misses = []; cursor = 0; right = 0; render();
    show('play', 'question');
  }
  function render() {
    locked = false; by('feedback').textContent = ''; by('next').hidden = true;
    const q = round[cursor];
    by('counter').textContent = `Opgave ${cursor + 1} af ${round.length}`;
    by('shopping').textContent = label(q.target);
    by('next').textContent = cursor + 1 === round.length ? 'Se resultat' : 'Videre';
    const items = [-1, 0, 1, 2].map(field => {
      const row = q.target.map((s, i) => i === field ? q.alternates[i] : s);
      return {field, text: label(row)};
    });
    const rotation = (Number(q.id.split('-')[0]) + Number(q.id.split('-')[1])) % 4;
    items.push(...items.splice(0, rotation));
    const nodes = items.map(({field, text}) => button(text, () => {
      if (locked) return;
      locked = true;
      if (field === -1) right++;
      else misses.push(q);
      for (let i = 0; i < nodes.length; i++) {
        nodes[i].setAttribute('aria-disabled', 'true');
        nodes[i].tabIndex = -1;
        if (items[i].field === -1) nodes[i].dataset.match = 'true';
      }
      const reason = ['Tallet', 'Enheden', 'Varen'][field];
      by('feedback').textContent = field === -1 ? `Rigtigt: ${label(q.target)}.` : `${reason} passer ikke. Der står ${label(q.target)} på listen.`;
      by('next').hidden = false; by('next').focus();
    }));
    by('choices').replaceChildren(...nodes);
  }
  for (const a of data) by('aisles').append(button(a.name, () => start(a.items)));
  const menu = () => show('intro', 'intro-title');
  by('back').addEventListener('click', menu);
  by('menu').addEventListener('click', menu);
  by('next').addEventListener('click', () => {
    if (!locked) return;
    if (++cursor < round.length) { render(); by('question').focus(); return; }
    locked = false;
    by('score').textContent = `${right} af ${round.length} rigtige.`;
    by('retry').hidden = misses.length === 0;
    show('result', 'result-title');
  });
  by('retry').addEventListener('click', () => { if (misses.length) start(misses); });
})();
