(() => {
  'use strict';
  const DA={"next":"Videre","resultNext":"Se resultat","resultTitle":"Runden er slut","retry":"Øv mine fejl","back":"Vælg runde","related":"Øv videre","unavailable":"Opgaverne kunne ikke indlæses. Prøv at genindlæse siden.","counter":"Opgave {n} af {total}","score":"{n} af {total} rigtige.","right":"Rigtigt!","wrong":"Ikke helt.","section":"Stavning · A2–B1","title":"Nutids-r-værksted","introTitle":"Skal der -r på?","introBefore":"Brug ordprøven: Tænk på, om ","or":" eller ","introAfter":" passer grammatisk. Se bort fra betydningen. Vælg derefter, om det markerede ord skal ændres.","meta":"8 sætninger pr. runde · 2 point pr. sætning · Ingen tidtagning","question":"Læs sætningen","proofTitle":"1. Hvilket prøveord passer?","proofNote":"Tænk kun på grammatikken.","editTitle":"2. Ret eller behold?","related1":"Øv dansk stavning","related2":"Øv verbernes tider","round0":"Fritid","round1":"Skole","round2":"Arbejde","sentenceCounter":"Sætning {n} af {total}","keep":"Behold: {word}","change":"Ret til: {word}","proofRight":"Rigtigt. Prøveordet er {word}. {cue}","proofWrong":"Ikke helt. Prøveordet er {word}. {cue}","editRight":"Rigtigt. {note}","editWrong":"Ikke helt. {note}","noteKeep":"Ordet var allerede skrevet rigtigt.","notePresent":"Der mangler -r i nutid.","noteInf":"Der skal ikke -r på navnemåden.","points":"{n} af {total} point.","perfect":"{n} af {total} sætninger med begge svar rigtige."};
  const fmt=(v,vars={})=>String(v??'').replace(/\{([A-Za-z][A-Za-z0-9_]*)\}/g,(m,k)=>Object.prototype.hasOwnProperty.call(vars,k)?String(vars[k]):m);
  const localFallback={get:()=> 'da',t:(k,v={})=>fmt(DA[k],v),set:(n,k,v={})=>{if(n){n.textContent=fmt(DA[k],v);n.lang='da';}},setItem:(n,id,f,d)=>{if(n){n.textContent=d;n.lang='da';}},item:(id,f,d)=>({text:d,lang:'da'}),setParts:(n,k,v={},langs={})=>{if(!n)return;n.lang='da';const pattern=String(DA[k]??''),fragment=n.ownerDocument.createDocumentFragment();let end=0;for(const m of pattern.matchAll(/\{([A-Za-z][A-Za-z0-9_]*)\}/g)){fragment.append(pattern.slice(end,m.index));const value=Object.prototype.hasOwnProperty.call(v,m[1])?v[m[1]]:m[0];if(langs[m[1]]){const span=n.ownerDocument.createElement('span');span.lang=langs[m[1]];span.textContent=String(value);fragment.append(span);}else fragment.append(String(value));end=m.index+m[0].length;}fragment.append(pattern.slice(end));n.replaceChildren(fragment);},paint:()=>{},watch:fn=>{fn();return ()=>{};}};
  const L=window.SjovtGameLocale?.create({...window.BatchLocale,da:{...window.BatchLocale?.da,messages:DA}})||localFallback;
  L.paint();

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
  let round=[],misses=[],cursor=0,points=0,perfect=0,phase='menu',proofCorrect=false,lastEditCorrect=null;
  const proofButtons=Array.from(by('proof').querySelectorAll('button'));
  const editButtons=[by('keep'),by('change')];
  const spelling=(q,r)=>q.base+(r?'r':'');
  function show(id,focus){for(const s of ['intro','play','result'])by(s).hidden=s!==id;by(focus).focus();}
  function resetButtons(buttons){for(const b of buttons){b.removeAttribute('aria-disabled');b.removeAttribute('data-match');b.tabIndex=0;}}
  function lockButtons(buttons,correct){for(const b of buttons){b.setAttribute('aria-disabled','true');b.tabIndex=-1;if(b===correct)b.dataset.match='true';}}
  function start(rows){round=rows.slice();misses=[];cursor=points=perfect=0;render();show('play','question');}
  function render(){
    phase='proof';proofCorrect=false;lastEditCorrect=null;
    const q=round[cursor];
    L.set(by('counter'),'sentenceCounter',{n:cursor+1,total:round.length});
    by('before').textContent=q.before;by('word').textContent=spelling(q,q.shownR);by('after').textContent=q.after;
    paintEditChoices(q);
    resetButtons(proofButtons);resetButtons(editButtons);
    by('proof-feedback').textContent='';by('edit-feedback').replaceChildren();by('edit').hidden=true;by('next').hidden=true;
    L.set(by('next'),cursor+1===round.length?'resultNext':'next');
  }
  for(const b of proofButtons)b.addEventListener('click',()=>{
    if(phase!=='proof')return;
    const q=round[cursor],p=q.present?'present':'inf',word=q.present?'spiser':'spise';
    proofCorrect=b.dataset.form===p;if(proofCorrect)points++;
    lockButtons(proofButtons,proofButtons.find(x=>x.dataset.form===p));
    paintProof();
    phase='edit';by('edit').hidden=false;by('edit-title').focus();
  });
  for(const [index,b] of editButtons.entries())b.addEventListener('click',()=>{
    if(phase!=='edit')return;
    const q=round[cursor];
    const keep=q.present===q.shownR,editCorrect=(index===0)===keep;
    if(editCorrect)points++;
    if(proofCorrect&&editCorrect)perfect++;else misses.push(q);
    lockButtons(editButtons,editButtons[keep?0:1]);
    lastEditCorrect=editCorrect;paintEdit();
    phase='done';by('next').hidden=false;by('next').focus();
  });
  function paintEditChoices(q){L.setParts(by('keep'),'keep',{word:spelling(q,q.shownR)},{word:'da'});L.setParts(by('change'),'change',{word:spelling(q,!q.shownR)},{word:'da'});}
  function paintProof(){const q=round[cursor];if(!q)return;const cue=L.item(q.id,'cue',q.cue);L.setParts(by('proof-feedback'),proofCorrect?'proofRight':'proofWrong',{word:q.present?'spiser':'spise',cue:cue.text},{word:'da',cue:cue.lang});}
  function paintEdit(){const q=round[cursor];if(!q||lastEditCorrect===null)return;const note=L.t(q.present===q.shownR?'noteKeep':q.present?'notePresent':'noteInf');const status=el('p',''),fixed=el('p',q.before+spelling(q,q.present)+q.after);fixed.lang='da';L.set(status,lastEditCorrect?'editRight':'editWrong',{note});by('edit-feedback').replaceChildren(status,fixed);}
  for(const [index,a] of data.entries()){const b=el('button',a.name,'sd-btn sd-btn--ghost');b.type='button';b.dataset.localeRound=index;b.addEventListener('click',()=>start(a.items));by('rounds').append(b);}
  L.watch(()=>{L.paint();for(const b of by('rounds').children)L.set(b,'round'+b.dataset.localeRound);if(!by('play').hidden&&round[cursor]){L.set(by('counter'),'sentenceCounter',{n:cursor+1,total:round.length});paintEditChoices(round[cursor]);L.set(by('next'),cursor+1===round.length?'resultNext':'next');if(phase==='edit'||phase==='done')paintProof();if(phase==='done')paintEdit();}if(phase==='result'){L.set(by('score'),'points',{n:points,total:round.length*2});L.set(by('summary'),'perfect',{n:perfect,total:round.length});}});
  const menu=()=>{phase='menu';show('intro','intro-title');};
  by('back').addEventListener('click',menu);by('menu').addEventListener('click',menu);
  by('next').addEventListener('click',()=>{
    if(phase!=='done')return;
    if(++cursor<round.length){render();by('question').focus();return;}
    phase='result';L.set(by('score'),'points',{n:points,total:round.length*2});
    L.set(by('summary'),'perfect',{n:perfect,total:round.length});
    by('retry').hidden=misses.length===0;show('result','result-title');
  });
  by('retry').addEventListener('click',()=>{if(phase==='result'&&misses.length)start(misses);});
})();
