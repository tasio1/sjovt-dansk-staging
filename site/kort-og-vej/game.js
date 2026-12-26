(() => {
  'use strict';
  const DA={"next":"Videre","resultNext":"Se resultat","resultTitle":"Runden er slut","retry":"Øv mine fejl","back":"Vælg kort","related":"Øv videre","unavailable":"Opgaverne kunne ikke indlæses. Prøv at genindlæse siden.","counter":"Opgave {n} af {total}","score":"{n} af {total} rigtige.","right":"Rigtigt!","wrong":"Ikke helt.","section":"Læsning · A1–A2","title":"Kort og vej","introTitle":"Kan du finde vej?","intro":"Find startstedet på kortet. Læs ruten trin for trin, og vælg, hvor du ender.","meta":"6 opgaver pr. kort · Ingen tidtagning","question":"Hvor ender du?","row":"Række","mapTip":"Nord er op mod kortets øverste række. Følg felterne ét ad gangen.","helpTitle":"Hjælp til ordene","goStraight":"Fortsæt i samme retning.","turn":"Drej fra den retning, du går i, ikke fra kanten af kortet.","related1":"Øv præpositioner","related2":"Prøv længere danske tekster","map0":"Bymidten","map1":"Ved havnen","map2":"I kvarteret","mapCaption":"Kort: {map}","mapCounter":"{n} / {total} · {map}","loadError":"Kortene kunne ikke indlæses. Prøv at genindlæse siden.","rightPath":"Rigtigt! Du ender ved {target}. Undervejs: {path}.","wrongPath":"Ikke helt. Du ender ved {target}. Undervejs: {path}.","mapScore":"Du fandt vej i {n} af {total} opgaver."};
  const fmt=(v,vars={})=>String(v??'').replace(/\{([A-Za-z][A-Za-z0-9_]*)\}/g,(m,k)=>Object.prototype.hasOwnProperty.call(vars,k)?String(vars[k]):m);
  const localFallback={get:()=> 'da',t:(k,v={})=>fmt(DA[k],v),set:(n,k,v={})=>{if(n){n.textContent=fmt(DA[k],v);n.lang='da';}},setItem:(n,id,f,d)=>{if(n){n.textContent=d;n.lang='da';}},item:(id,f,d)=>({text:d,lang:'da'}),setParts:(n,k,v={},langs={})=>{if(!n)return;n.lang='da';const pattern=String(DA[k]??''),fragment=n.ownerDocument.createDocumentFragment();let end=0;for(const m of pattern.matchAll(/\{([A-Za-z][A-Za-z0-9_]*)\}/g)){fragment.append(pattern.slice(end,m.index));const value=Object.prototype.hasOwnProperty.call(v,m[1])?v[m[1]]:m[0];if(langs[m[1]]){const span=n.ownerDocument.createElement('span');span.lang=langs[m[1]];span.textContent=String(value);fragment.append(span);}else fragment.append(String(value));end=m.index+m[0].length;}fragment.append(pattern.slice(end));n.replaceChildren(fragment);},paint:()=>{},watch:fn=>{fn();return ()=>{};}};
  const L=window.SjovtGameLocale?.create({...window.BatchLocale,da:{...window.BatchLocale?.da,messages:DA}})||localFallback;
  L.paint();

  const get = id => document.getElementById(id);
  const names = ['nord','øst','syd','vest'];
  const deltas = [[0,-1],[1,0],[0,1],[-1,0]];
  const steps = {F:'Gå ét felt ligeud.', L:'Drej til venstre, og gå ét felt.', R:'Drej til højre, og gå ét felt.'};
  const text = (tag, value) => Object.assign(document.createElement(tag), {textContent:value});
  const btn = (label, action) => {
    const b = text('button',label);
    b.type='button'; b.className='sd-btn sd-btn--ghost'; b.addEventListener('click',action); return b;
  };
  function trace([start,facing,route]) {
    const seen=[start];
    let x=start%3,y=Math.floor(start/3);
    for(const action of route) {
      facing=(facing+(action==='L'?3:action==='R'?1:0))%4;
      const [dx,dy]=deltas[facing]; x+=dx; y+=dy;
      if(x<0||x>2||y<0||y>2) throw Error('Ruten forlader kortet');
      seen.push(3*y+x);
    }
    return seen;
  }
  let maps,routes;
  try {
    ({maps,routes}=window.KortData);
    if(maps.length!==3||routes.length!==3||maps.some(m=>!m.name||m.cells.length!==9||new Set(m.cells).size!==9)||routes.some(rr=>rr.length!==6||rr.some(r=>!Number.isInteger(r[0])||r[0]<0||r[0]>8||!Number.isInteger(r[1])||r[1]<0||r[1]>3||!/^[FLR]{2,3}$/.test(r[2])||new Set(trace(r)).size!==r[2].length+1))) throw Error('Ugyldige kortdata');
  } catch {
    L.set(get('maps'),'loadError');return;
  }
  let map=0, queue=[], current=0, score=0, missed=[], answered=false,lastCorrect=null;
  const show=(id,focus)=> {
    for(const p of ['intro','play','result']) get(p).hidden=p!==id;
    get(focus).focus();
  };
  function round(which,ids) {
    map=which;queue=[...ids];current=0;score=0;missed=[];paint();
  }
  function paint() {
    answered=false;lastCorrect=null;
    const rid=queue[current], rule=routes[map][rid], [start,facing,route]=rule;
    const {name,cells}=maps[map];
    const path=trace(rule), end=path.at(-1);
    L.set(get('counter'),'mapCounter',{n:current+1,total:queue.length,map:L.t('map'+map)});
    get('start').textContent='Start ved '+cells[start]+'. Vend mod '+names[facing]+'.';get('start').lang='da';
    get('directions').replaceChildren(...Array.from(route,key=>text('li',steps[key])));get('directions').lang='da';
    L.set(get('caption'),'mapCaption',{map:L.t('map'+map)});
    get('grid').lang='da';get('grid').replaceChildren(...['Nord','Midten','Syd'].map((label,y)=>{
      const row=document.createElement('tr');
      const h=text('th',label);h.scope='row';row.append(h);
      for(let x=0;x<3;x++) {
        const i=3*y+x, td=text('td',cells[i]);
        if(i===start) td.append(document.createElement('br'),text('strong','START '+['↑','→','↓','←'][facing]));
        row.append(td);
      }
      return row;
    }));
    const wrong=[0,1,2,3,4,5,6,7,8].filter(n=>n!==start&&n!==end);
    const options=[wrong[(rid+map)%wrong.length],wrong[(rid+map+3)%wrong.length]];
    options.splice((rid+map)%3,0,end);
    get('choices').lang='da';get('choices').replaceChildren(...options.map(i=>btn(cells[i],()=>answer(i))));
    get('help').open=false; get('feedback').textContent='';get('next').hidden=true;
    L.set(get('next'),current===queue.length-1?'resultNext':'next');
    show('play','question');
    function answer(i) {
      if(answered) return;
      answered=true;
      if(i===end) score++; else missed.push(rid);
      for(const b of get('choices').children) b.setAttribute('aria-disabled','true');
      lastCorrect=i===end;paintFeedback();
      get('next').hidden=false;
    }
  }
  function result() {
    L.set(get('score'),'mapScore',{n:score,total:queue.length});
    get('retry').hidden=missed.length===0;show('result','result-title');
  }
  get('next').addEventListener('click',()=>{if(answered){current++;current<queue.length?paint():result();}});
  get('retry').addEventListener('click',()=>round(map,missed));
  for(const id of ['menu','back']) get(id).addEventListener('click',()=>show('intro','intro-title'));
  function paintFeedback(){if(lastCorrect===null)return;const path=trace(routes[map][queue[current]]),cells=maps[map].cells;L.setParts(get('feedback'),lastCorrect?'rightPath':'wrongPath',{target:cells[path.at(-1)],path:path.map(n=>cells[n]).join(' → ')},{target:'da',path:'da'});}
  maps.forEach((m,i)=>{const b=btn(m.name,()=>round(i,[0,1,2,3,4,5]));b.dataset.localeMap=i;get('maps').append(b);});
  L.watch(()=>{L.paint();for(const b of get('maps').children)L.set(b,'map'+b.dataset.localeMap);if(!get('play').hidden&&queue[current]!==undefined){L.set(get('counter'),'mapCounter',{n:current+1,total:queue.length,map:L.t('map'+map)});L.set(get('caption'),'mapCaption',{map:L.t('map'+map)});L.set(get('next'),current===queue.length-1?'resultNext':'next');if(answered)paintFeedback();}if(!get('result').hidden)L.set(get('score'),'mapScore',{n:score,total:queue.length});});
})();
