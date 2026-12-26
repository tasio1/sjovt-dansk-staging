(() => {
  'use strict';
  const DA={"next":"Videre","resultNext":"Se resultat","resultTitle":"Runden er slut","retry":"Øv mine fejl","back":"Vælg runde","related":"Øv videre","unavailable":"Opgaverne kunne ikke indlæses. Prøv at genindlæse siden.","counter":"Opgave {n} af {total}","score":"{n} af {total} rigtige.","right":"Rigtigt!","wrong":"Ikke helt.","section":"Ordværkstedet · A2–B1","title":"Falske venner","introTitle":"Ligner ordet engelsk?","intro":"Falske venner ligner engelske ord, men har en anden betydning på dansk. Læs sætningen og vælg, hvad det markerede ord betyder på engelsk.","meta":"For dig, der kan lidt engelsk · 3 runder · 6 opgaver pr. runde","question":"Hvad betyder ordet?","goal":"Vælg betydningen på engelsk.","helpTitle":"Tip: Læs sammenhængen","help":"Se på ordene omkring det markerede ord. Handler sætningen om et sted, en person eller en handling? Vælg betydningen, som passer til situationen.","resultNote":"Prøv at bruge de markerede ord i dine egne danske sætninger.","related1":"Øv faste danske ordpar","related2":"Øv danske vendinger","round0":"Hverdag","round1":"Arbejde og fritid","round2":"Gentagelse","correct":"Korrekt.","meaning":"Betydning her: {meaning}","trap":"Engelsk fælde: {trap}"};
  const fmt=(v,vars={})=>String(v??'').replace(/\{([A-Za-z][A-Za-z0-9_]*)\}/g,(m,k)=>Object.prototype.hasOwnProperty.call(vars,k)?String(vars[k]):m);
  const localFallback={get:()=> 'da',t:(k,v={})=>fmt(DA[k],v),set:(n,k,v={})=>{if(n){n.textContent=fmt(DA[k],v);n.lang='da';}},setItem:(n,id,f,d)=>{if(n){n.textContent=d;n.lang='da';}},item:(id,f,d)=>({text:d,lang:'da'}),setParts:(n,k,v={},langs={})=>{if(!n)return;n.lang='da';const pattern=String(DA[k]??''),fragment=n.ownerDocument.createDocumentFragment();let end=0;for(const m of pattern.matchAll(/\{([A-Za-z][A-Za-z0-9_]*)\}/g)){fragment.append(pattern.slice(end,m.index));const value=Object.prototype.hasOwnProperty.call(v,m[1])?v[m[1]]:m[0];if(langs[m[1]]){const span=n.ownerDocument.createElement('span');span.lang=langs[m[1]];span.textContent=String(value);fragment.append(span);}else fragment.append(String(value));end=m.index+m[0].length;}fragment.append(pattern.slice(end));n.replaceChildren(fragment);},paint:()=>{},watch:fn=>{fn();return ()=>{};}};
  const L=window.SjovtGameLocale?.create({...window.BatchLocale,da:{...window.BatchLocale?.da,messages:DA}})||localFallback;
  L.paint();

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
  let round = [], misses = [], cursor = 0, right = 0, locked = false,lastCorrect=null;
  function show(id, focus) {
    for (const section of ['intro', 'play', 'result']) by(section).hidden = section !== id;
    by(focus).focus();
  }
  function start(rows) {
    round = rows.slice(); misses = []; cursor = 0; right = 0;
    render(); show('play', 'question');
  }
  function render() {
    locked = false;lastCorrect=null; by('feedback').replaceChildren(); by('next').hidden = true; by('help').open = false;
    const q = round[cursor];
    L.set(by('counter'),'counter',{n:cursor+1,total:round.length});
    L.setItem(by('question'),q.id,'setting',q.setting);
    by('utterance').replaceChildren(document.createTextNode(q.before),el('mark',q.target),document.createTextNode(q.after));by('utterance').lang='da';
    L.set(by('next'),cursor+1===round.length?'resultNext':'next');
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
        lastCorrect=Boolean(item.correct);paintFeedback();
        by('next').hidden=false;by('next').focus();
      });
      b.lang='en'; return b;
    });
    by('choices').replaceChildren(...nodes);
  }
  function paintFeedback(){const q=round[cursor];if(lastCorrect===null||!q)return;const status=el('p',''),meaning=el('p',''),trap=el('p',''),why=el('p','');L.set(status,lastCorrect?'correct':'wrong');L.setParts(meaning,'meaning',{meaning:q.correct},{meaning:'en'});L.setParts(trap,'trap',{trap:q.trap},{trap:'en'});L.setItem(why,q.id,'explanation',q.explanation);by('feedback').replaceChildren(status,meaning,trap,why);}
  for(const [index,a] of data.entries()){const b=button(a.name,()=>start(a.items));b.dataset.localeRound=index;by('rounds').append(b);}
  L.watch(()=>{L.paint();for(const b of by('rounds').children)L.set(b,'round'+b.dataset.localeRound);if(!by('play').hidden&&round[cursor]){const q=round[cursor];L.set(by('counter'),'counter',{n:cursor+1,total:round.length});L.setItem(by('question'),q.id,'setting',q.setting);L.set(by('next'),cursor+1===round.length?'resultNext':'next');if(locked)paintFeedback();}if(!by('result').hidden)L.set(by('score'),'score',{n:right,total:round.length});});
  const menu=()=>show('intro','intro-title');
  by('back').addEventListener('click',menu);by('menu').addEventListener('click',menu);
  by('next').addEventListener('click',()=>{
    if(!locked)return;
    if(++cursor<round.length){render();by('question').focus();return;}
    locked=false;L.set(by('score'),'score',{n:right,total:round.length});
    by('retry').hidden=misses.length===0;show('result','result-title');
  });
  by('retry').addEventListener('click',()=>{if(misses.length)start(misses);});
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.repeat||by('play').hidden||locked||!/^[123]$/.test(e.key))return;
    if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)||document.activeElement?.isContentEditable)return;
    e.preventDefault();by('choices').children[Number(e.key)-1]?.click();
  });
})();
