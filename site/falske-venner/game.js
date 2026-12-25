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
  const data = window.FV_DATA?.rounds;
  const nonempty = s => typeof s === 'string' && s.trim().length > 0;
  const ids = new Set(), names = new Set();
  const keys = ['id','lemma','setting','before','target','after','correct','trap','wrong','explanation'];
  if (!Array.isArray(data) || data.length !== 3 || !data.every((a, i) => {
    if (!nonempty(a?.name) || names.has(a.name) || !Array.isArray(a.items) || a.items.length !== 6) return false;
    names.add(a.name);
    return a.items.every((q,j) => {
      if (!q || !keys.every(k => nonempty(q[k])) || q.id !== 'hag'[i]+(j+1) || ids.has(q.id) || new Set([q.correct,q.trap,q.wrong].map(x=>x.trim().toLowerCase())).size!==3 || q.before.includes(q.target+' ') || q.target.trim()!==q.target) return false;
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
    locked = false; by('feedback').replaceChildren(); by('next').hidden = true; by('help').open = false;
    const q = round[cursor];
    by('counter').textContent = 'Opgave '+(cursor+1)+' af '+round.length;
    by('question').textContent = q.setting;
    by('utterance').replaceChildren(document.createTextNode(q.before),el('mark',q.target),document.createTextNode(q.after));
    by('next').textContent = cursor + 1 === round.length ? 'Se resultat' : 'Videre';
    const items = [{text:q.correct,correct:true},{text:q.trap},{text:q.wrong}];
    const rotation = (Number(q.id.slice(1)) + 'hag'.indexOf(q.id[0])) % items.length;
    items.push(...items.splice(0,rotation));
    const nodes = items.map((item, index) => {
      const b = button(item.text, () => {
        if (locked) return; locked = true;
        if (item.correct) right++; else misses.push(q);
        for (let i=0;i<nodes.length;i++) {
          nodes[i].setAttribute('aria-disabled','true'); nodes[i].tabIndex=-1;
          if(items[i].correct) nodes[i].dataset.match='true';
          if(i===index) nodes[i].dataset.chosen='true';
        }
        const meaning = el('p','Betydning her: ');
        const gloss=el('span',q.correct);gloss.lang='en';meaning.append(gloss);
        const trap=el('p','Engelsk fælde: ');
        const falseFriend=el('span',q.trap);falseFriend.lang='en';trap.append(falseFriend);
        by('feedback').replaceChildren(el('p',item.correct?'Korrekt.':'Ikke helt.'),meaning,trap,el('p',q.explanation));
        by('next').hidden=false;by('next').focus();
      });
      b.lang='en'; return b;
    });
    by('choices').replaceChildren(...nodes);
  }
  for(const a of data) by('rounds').append(button(a.name,()=>start(a.items)));
  const menu=()=>show('intro','intro-title');
  by('back').addEventListener('click',menu);by('menu').addEventListener('click',menu);
  by('next').addEventListener('click',()=>{
    if(!locked)return;
    if(++cursor<round.length){render();by('question').focus();return;}
    locked=false;by('score').textContent=right+' af '+round.length+' rigtige.';
    by('retry').hidden=misses.length===0;show('result','result-title');
  });
  by('retry').addEventListener('click',()=>{if(misses.length)start(misses);});
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.repeat||by('play').hidden||locked||!/^[123]$/.test(e.key))return;
    if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)||document.activeElement?.isContentEditable)return;
    e.preventDefault();by('choices').children[Number(e.key)-1]?.click();
  });
})();
