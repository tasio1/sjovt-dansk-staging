(() => {
  'use strict';
  const DA={"next":"Videre","resultNext":"Se resultat","resultTitle":"Runden er slut","retry":"Øv mine fejl","back":"Vælg afdeling","related":"Øv videre","unavailable":"Opgaverne kunne ikke indlæses. Prøv at genindlæse siden.","counter":"Opgave {n} af {total}","score":"{n} af {total} rigtige.","right":"Rigtigt!","wrong":"Ikke helt.","section":"Hverdagsdansk · A1–A2","title":"Butikslisten","introTitle":"Hvad skal i kurven?","intro":"Læs én linje på listen. Vælg det skilt, der viser samme tal, enhed og vare. Skiltene er fiktive; du skal ikke regne om.","meta":"6 opgaver pr. afdeling · Ingen tidtagning","question":"Find det rigtige skilt","helpTitle":"Hjælp til enhederne","gram":"gram","kilo":"kilo","liter":"liter","milliliter":"milliliter.","packExplain":"fortæller, hvordan varen er pakket.","related1":"Læs korte beskeder","related2":"Øv tal på dansk","aisle0":"Frugt og grønt","aisle1":"Køl","aisle2":"Kolonialvarer","rightTarget":"Rigtigt: {target}.","wrong0":"Tallet passer ikke. Der står {target} på listen.","wrong1":"Enheden passer ikke. Der står {target} på listen.","wrong2":"Varen passer ikke. Der står {target} på listen."};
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
  const data = window.BUTIKSLISTEN?.aisles;
  const validTriple = v => Array.isArray(v) && v.length === 3 && v.every(s => typeof s === 'string' && s.trim() === s && s.length > 0) && /^[1-9]\d*$/.test(v[0]);
  const ids = new Set();
  if (!Array.isArray(data) || data.length !== 3 || !data.every(a =>
    typeof a?.name === 'string' && a.name && Array.isArray(a.items) && a.items.length === 6 && a.items.every(q => {
      if (!q || typeof q.id !== 'string' || ids.has(q.id) || !validTriple(q.target) || !validTriple(q.alternates) || q.target.some((s, i) => s === q.alternates[i])) return false;
      ids.add(q.id); return true;
    }))) { by('unavailable').hidden = false; return; }
  let round = [], misses = [], cursor = 0, right = 0, locked = false, lastField = null;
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
    locked = false; lastField = null; by('feedback').textContent = ''; by('next').hidden = true;
    const q = round[cursor];
    L.set(by('counter'),'counter',{n:cursor+1,total:round.length});
    by('shopping').textContent = label(q.target);by('shopping').lang='da';
    L.set(by('next'),cursor+1===round.length?'resultNext':'next');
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
      lastField=field;paintFeedback();
      by('next').hidden = false; by('next').focus();
    }));
    nodes.forEach(n=>n.lang='da');by('choices').replaceChildren(...nodes);
  }
  function paintFeedback(){const q=round[cursor];if(lastField!==null&&q)L.setParts(by('feedback'),lastField===-1?'rightTarget':'wrong'+lastField,{target:label(q.target)},{target:'da'});}
  for(const [index,a] of data.entries()){const b=button(a.name,()=>start(a.items));b.dataset.localeAisle=index;by('aisles').append(b);}
  L.watch(()=>{L.paint();for(const b of by('aisles').children)L.set(b,'aisle'+b.dataset.localeAisle);if(!by('play').hidden&&round[cursor]){L.set(by('counter'),'counter',{n:cursor+1,total:round.length});L.set(by('next'),cursor+1===round.length?'resultNext':'next');if(locked)paintFeedback();}if(!by('result').hidden)L.set(by('score'),'score',{n:right,total:round.length});});
  const menu = () => show('intro', 'intro-title');
  by('back').addEventListener('click', menu);
  by('menu').addEventListener('click', menu);
  by('next').addEventListener('click', () => {
    if (!locked) return;
    if (++cursor < round.length) { render(); by('question').focus(); return; }
    locked = false;
    L.set(by('score'),'score',{n:right,total:round.length});
    by('retry').hidden = misses.length === 0;
    show('result', 'result-title');
  });
  by('retry').addEventListener('click', () => { if (misses.length) start(misses); });
})();
