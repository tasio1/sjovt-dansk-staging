(() => {
  'use strict';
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
    get('maps').textContent='Kortene kunne ikke indlæses. Prøv at genindlæse siden.';return;
  }
  let map=0, queue=[], current=0, score=0, missed=[], answered=false;
  const show=(id,focus)=> {
    for(const p of ['intro','play','result']) get(p).hidden=p!==id;
    get(focus).focus();
  };
  function round(which,ids) {
    map=which;queue=[...ids];current=0;score=0;missed=[];paint();
  }
  function paint() {
    answered=false;
    const rid=queue[current], rule=routes[map][rid], [start,facing,route]=rule;
    const {name,cells}=maps[map];
    const path=trace(rule), end=path.at(-1);
    get('counter').textContent=(current+1)+' / '+queue.length+' · '+name;
    get('start').textContent='Start ved '+cells[start]+'. Vend mod '+names[facing]+'.';
    get('directions').replaceChildren(...Array.from(route,key=>text('li',steps[key])));
    get('caption').textContent='Kort: '+name;
    get('grid').replaceChildren(...['Nord','Midten','Syd'].map((label,y)=>{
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
    get('choices').replaceChildren(...options.map(i=>btn(cells[i],()=>answer(i))));
    get('help').open=false; get('feedback').textContent='';get('next').hidden=true;
    get('next').textContent=current===queue.length-1?'Se resultat':'Videre';
    show('play','question');
    function answer(i) {
      if(answered) return;
      answered=true;
      if(i===end) score++; else missed.push(rid);
      for(const b of get('choices').children) b.setAttribute('aria-disabled','true');
      get('feedback').textContent=(i===end?'Rigtigt! ':'Ikke helt. ')+'Du ender ved '+cells[end]+'. Undervejs: '+path.map(n=>cells[n]).join(' → ')+'.';
      get('next').hidden=false;
    }
  }
  function result() {
    get('score').textContent='Du fandt vej i '+score+' af '+queue.length+' opgaver.';
    get('retry').hidden=missed.length===0;show('result','result-title');
  }
  get('next').addEventListener('click',()=>{if(answered){current++;current<queue.length?paint():result();}});
  get('retry').addEventListener('click',()=>round(map,missed));
  for(const id of ['menu','back']) get(id).addEventListener('click',()=>show('intro','intro-title'));
  maps.forEach((m,i)=>get('maps').append(btn(m.name,()=>round(i,[0,1,2,3,4,5]))));
})();
