(() => {
  'use strict';
  const by = id => document.getElementById(id);
  const el = (tag,text,cls) => {const node=document.createElement(tag);node.textContent=text;if(cls)node.className=cls;return node;};
  const data = window.NUTIDS_DATA?.rounds;
  const nonempty = s => typeof s === 'string' && s.trim().length > 0;
  const ids = new Set(), names = new Set();
  if (!Array.isArray(data) || data.length !== 3 || !data.every(a => {
    if(!nonempty(a?.name)||names.has(a.name)||!Array.isArray(a.items)||a.items.length!==8)return false;
    names.add(a.name);
    return a.items.every(q=>{
      if(!q||!nonempty(q.id)||!/^[fsa][1-8]$/.test(q.id)||ids.has(q.id)||![q.before,q.after,q.cue].every(nonempty)||!nonempty(q.base)||!/^\p{L}+re$/u.test(q.base)||typeof q.present!=='boolean'||typeof q.shownR!=='boolean')return false;
      ids.add(q.id);return true;
    })&&a.items.filter(q=>q.present).length===4&&a.items.filter(q=>q.present===q.shownR).length===4;
  })){by('unavailable').hidden=false;return;}
  let round=[],misses=[],cursor=0,points=0,perfect=0,phase='menu',proofCorrect=false;
  const proofButtons=Array.from(by('proof').querySelectorAll('button'));
  const editButtons=[by('keep'),by('change')];
  const spelling=(q,r)=>q.base+(r?'r':'');
  function show(id,focus){for(const s of ['intro','play','result'])by(s).hidden=s!==id;by(focus).focus();}
  function resetButtons(buttons){for(const b of buttons){b.removeAttribute('aria-disabled');b.removeAttribute('data-match');b.tabIndex=0;}}
  function lockButtons(buttons,correct){for(const b of buttons){b.setAttribute('aria-disabled','true');b.tabIndex=-1;if(b===correct)b.dataset.match='true';}}
  function start(rows){round=rows.slice();misses=[];cursor=points=perfect=0;render();show('play','question');}
  function render(){
    phase='proof';proofCorrect=false;
    const q=round[cursor];
    by('counter').textContent=`Sætning ${cursor+1} af ${round.length}`;
    by('before').textContent=q.before;by('word').textContent=spelling(q,q.shownR);by('after').textContent=q.after;
    by('keep').textContent='Behold: '+spelling(q,q.shownR);by('change').textContent='Ret til: '+spelling(q,!q.shownR);
    resetButtons(proofButtons);resetButtons(editButtons);
    by('proof-feedback').textContent='';by('edit-feedback').replaceChildren();by('edit').hidden=true;by('next').hidden=true;
    by('next').textContent=cursor+1===round.length?'Se resultat':'Videre';
  }
  for(const b of proofButtons)b.addEventListener('click',()=>{
    if(phase!=='proof')return;
    const q=round[cursor],p=q.present?'present':'inf',word=q.present?'spiser':'spise';
    proofCorrect=b.dataset.form===p;if(proofCorrect)points++;
    lockButtons(proofButtons,proofButtons.find(x=>x.dataset.form===p));
    by('proof-feedback').textContent=(proofCorrect?'Rigtigt. ':'Ikke helt. ')+'Prøveordet er '+word+'. '+q.cue;
    phase='edit';by('edit').hidden=false;by('edit-title').focus();
  });
  for(const [index,b] of editButtons.entries())b.addEventListener('click',()=>{
    if(phase!=='edit')return;
    const q=round[cursor];
    const keep=q.present===q.shownR,editCorrect=(index===0)===keep;
    if(editCorrect)points++;
    if(proofCorrect&&editCorrect)perfect++;else misses.push(q);
    lockButtons(editButtons,editButtons[keep?0:1]);
    const note=keep?'Ordet var allerede skrevet rigtigt.':(q.present?'Der mangler -r i nutid.':'Der skal ikke -r på navnemåden.');
    const fixed=el('p',q.before+spelling(q,q.present)+q.after);
    by('edit-feedback').replaceChildren(el('p',(editCorrect?'Rigtigt. ':'Ikke helt. ')+note),fixed);
    phase='done';by('next').hidden=false;by('next').focus();
  });
  for(const a of data){
    const b=el('button',a.name,'sd-btn sd-btn--ghost');b.type='button';b.addEventListener('click',()=>start(a.items));by('rounds').append(b);
  }
  const menu=()=>{phase='menu';show('intro','intro-title');};
  by('back').addEventListener('click',menu);by('menu').addEventListener('click',menu);
  by('next').addEventListener('click',()=>{
    if(phase!=='done')return;
    if(++cursor<round.length){render();by('question').focus();return;}
    phase='result';by('score').textContent=`${points} af ${round.length*2} point.`;
    by('summary').textContent=`${perfect} af ${round.length} sætninger med begge svar rigtige.`;
    by('retry').hidden=misses.length===0;show('result','result-title');
  });
  by('retry').addEventListener('click',()=>{if(phase==='result'&&misses.length)start(misses);});
})();
