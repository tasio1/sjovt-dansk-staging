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
  const data = window.SVAR_DATA?.rounds;
  const nonempty = s => typeof s === 'string' && s.trim() === s && s.length > 0;
  const ids = new Set(), keys = ['id','setting','speaker','line','goal','correct','wrong1','wrong2','why1','why2','followup'];
  const names = new Set();
  if (!Array.isArray(data) || data.length !== 3 || !data.every(a => {
    if (!nonempty(a?.name) || names.has(a.name) || !Array.isArray(a.items) || a.items.length !== 6) return false;
    names.add(a.name);
    return a.items.every(q => {
      if (!q || !keys.every(k => nonempty(q[k])) || !/^[HSA][1-6]$/.test(q.id) || ids.has(q.id) || new Set([q.correct,q.wrong1,q.wrong2]).size !== 3) return false;
      ids.add(q.id); return true;
    });
  })) { by('unavailable').hidden = false; return; }
  let round = [], misses = [], cursor = 0, right = 0, locked = false;
  function show(id, focus) {
    for (const section of ['intro', 'play', 'result']) by(section).hidden = section !== id;
    by(focus).focus();
  }
  function start(rows) {
    round = rows.slice(); misses = []; cursor = 0; right = 0;
    render(); show('play', 'question');
  }
  function render() {
    locked = false; by('feedback').replaceChildren(); by('next').hidden = true;
    const q = round[cursor];
    by('counter').textContent = `Opgave ${cursor + 1} af ${round.length}`;
    by('question').textContent = q.setting;
    by('speaker').textContent = q.speaker + ' siger:';
    by('utterance').textContent = q.line;
    by('goal').textContent = 'Din opgave: ' + q.goal;
    by('next').textContent = cursor + 1 === round.length ? 'Se resultat' : 'Videre';
    const items = [{text:q.correct,correct:true},{text:q.wrong1,why:q.why1},{text:q.wrong2,why:q.why2}];
    const rotation = (Number(q.id.slice(1)) + 'HSA'.indexOf(q.id[0])) % items.length;
    items.push(...items.splice(0,rotation));
    const nodes = items.map((item, index) => button(item.text, () => {
      if (locked) return;
      locked = true;
      if (item.correct) right++;
      else misses.push(q);
      for (let i=0;i<nodes.length;i++) {
        nodes[i].setAttribute('aria-disabled','true'); nodes[i].tabIndex=-1;
        if(items[i].correct) nodes[i].dataset.match='true';
        if(i===index) nodes[i].dataset.chosen='true';
      }
      const blocks=[el('p',item.correct?'Rigtigt! Dit svar hjælper dig videre.':'Ikke helt. '+item.why)];
      if(!item.correct) blocks.push(el('p','Et svar, der passer: '+q.correct));
      blocks.push(el('p',q.speaker+' kunne svare: “'+q.followup+'”'));
      by('feedback').replaceChildren(...blocks);
      by('next').hidden=false;by('next').focus();
    }));
    by('choices').replaceChildren(...nodes);
  }
  for(const a of data) by('rounds').append(button(a.name,()=>start(a.items)));
  const menu=()=>show('intro','intro-title');
  by('back').addEventListener('click',menu);by('menu').addEventListener('click',menu);
  by('next').addEventListener('click',()=>{
    if(!locked)return;
    if(++cursor<round.length){render();by('question').focus();return;}
    locked=false;by('score').textContent=`${right} af ${round.length} rigtige.`;
    by('retry').hidden=misses.length===0;show('result','result-title');
  });
  by('retry').addEventListener('click',()=>{if(misses.length)start(misses);});
})();
