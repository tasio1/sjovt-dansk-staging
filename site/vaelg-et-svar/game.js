(() => {
  'use strict';
  const DA={"next":"Videre","resultNext":"Se resultat","resultTitle":"Runden er slut","retry":"Øv mine fejl","back":"Vælg runde","related":"Øv videre","unavailable":"Opgaverne kunne ikke indlæses. Prøv at genindlæse siden.","counter":"Opgave {n} af {total}","score":"{n} af {total} rigtige.","right":"Rigtigt!","wrong":"Ikke helt.","section":"Samtale · A2","title":"Vælg et svar","introTitle":"Bliv i samtalen","intro":"Hvad kan du sige, når du ikke forstår noget? Vælg et svar, der hjælper dig videre på dansk.","meta":"6 fiktive samtaler pr. runde · Ingen tidtagning","question":"Hvad siger du?","helpTitle":"Tip til samtalen","help":"Vil du høre noget igen? Bed om en gentagelse. Er et ord nyt? Spørg til betydningen. Vil du skrive det korrekt? Bed om stavningen. Du kan også tjekke en bestemt oplysning.","resultNote":"Prøv at sige nogle af svarene højt, så du kan bruge dem i en rigtig samtale.","related1":"Øv danske vendinger","related2":"Læs korte beskeder","round0":"Hverdag","round1":"På holdet","round2":"På arbejdet","speakerSays":"{speaker} siger:","goal":"Din opgave: {goal}","correctReply":"Rigtigt! Dit svar hjælper dig videre.","wrongReply":"Ikke helt. {why}","suggestion":"Et svar, der passer: {answer}","followup":"{speaker} kunne svare: “{line}”"};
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
  let round = [], misses = [], cursor = 0, right = 0, locked = false,lastItem=null;
  function show(id, focus) {
    for (const section of ['intro', 'play', 'result']) by(section).hidden = section !== id;
    by(focus).focus();
  }
  function start(rows) {
    round = rows.slice(); misses = []; cursor = 0; right = 0;
    render(); show('play', 'question');
  }
  function render() {
    locked = false;lastItem=null; by('feedback').replaceChildren(); by('next').hidden = true;
    const q = round[cursor];
    L.set(by('counter'),'counter',{n:cursor+1,total:round.length});
    paintPrompt(q);
    by('utterance').textContent=q.line;by('utterance').lang='da';
    L.set(by('next'),cursor+1===round.length?'resultNext':'next');
    const items = [{text:q.correct,correct:true},{text:q.wrong1,why:q.why1,whyKey:'why1'},{text:q.wrong2,why:q.why2,whyKey:'why2'}];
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
      lastItem=item;paintFeedback();
      by('next').hidden=false;by('next').focus();
    }));
    nodes.forEach(n=>n.lang='da');by('choices').replaceChildren(...nodes);
  }
  function paintPrompt(q){L.setItem(by('question'),q.id,'setting',q.setting);const speaker=L.item(q.id,'speaker',q.speaker),goal=L.item(q.id,'goal',q.goal);L.setParts(by('speaker'),'speakerSays',{speaker:speaker.text},{speaker:speaker.lang});L.setParts(by('goal'),'goal',{goal:goal.text},{goal:goal.lang});}
  function paintFeedback(){const q=round[cursor];if(!lastItem||!q)return;const status=el('p',''),blocks=[status];if(lastItem.correct)L.set(status,'correctReply');else{const why=L.item(q.id,lastItem.whyKey,lastItem.why);L.setParts(status,'wrongReply',{why:why.text},{why:why.lang});const answer=el('p','');L.setParts(answer,'suggestion',{answer:q.correct},{answer:'da'});blocks.push(answer);}const speaker=L.item(q.id,'speaker',q.speaker),reply=el('p','');L.setParts(reply,'followup',{speaker:speaker.text,line:q.followup},{speaker:speaker.lang,line:'da'});blocks.push(reply);by('feedback').replaceChildren(...blocks);}
  for(const [index,a] of data.entries()){const b=button(a.name,()=>start(a.items));b.dataset.localeRound=index;by('rounds').append(b);}
  L.watch(()=>{L.paint();for(const b of by('rounds').children)L.set(b,'round'+b.dataset.localeRound);if(!by('play').hidden&&round[cursor]){L.set(by('counter'),'counter',{n:cursor+1,total:round.length});paintPrompt(round[cursor]);L.set(by('next'),cursor+1===round.length?'resultNext':'next');if(locked)paintFeedback();}if(!by('result').hidden)L.set(by('score'),'score',{n:right,total:round.length});});
  const menu=()=>show('intro','intro-title');
  by('back').addEventListener('click',menu);by('menu').addEventListener('click',menu);
  by('next').addEventListener('click',()=>{
    if(!locked)return;
    if(++cursor<round.length){render();by('question').focus();return;}
    locked=false;L.set(by('score'),'score',{n:right,total:round.length});
    by('retry').hidden=misses.length===0;show('result','result-title');
  });
  by('retry').addEventListener('click',()=>{if(misses.length)start(misses);});
})();
