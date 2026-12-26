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
  const support=window.Sjovt?.locale;
  const DANISH={"gameName":"Faste makkerpar","section":"Ordværkstedet · A2–B1","title":"Ord der passer sammen","introBefore":"På dansk siger vi for eksempel ","introAfter":". Vælg det udsagnsord blandt de tre, der passer bedst i sætningen.","roundMeta":"6 sætninger pr. runde · Ingen tidtagning","unavailable":"Opgaverne kunne ikke indlæses. Prøv at genindlæse siden.","question":"Vælg et ord","counter":"Opgave {n} af {total}","next":"Videre","resultNext":"Se resultat","back":"Vælg runde","help":"Tip","helpBody":"Ord hænger ofte sammen i faste udtryk. Læs hele sætningen, og prøv de tre udsagnsord med ordene omkring hullet.","resultTitle":"Runden er slut","score":"{n} af {total} rigtige.","resultNote":"Prøv at bruge nogle af ordparrene i dine egne sætninger.","retry":"Øv mine fejl","related":"Øv videre","related1":"Øv sammensatte ord i Ordværkstedet","related2":"Øv danske vendinger","right":"Rigtigt!","wrong":"Ikke helt. Prøv at huske ordparret.","pair":"Makkerpar: ","round0":"Hjemme","round1":"I undervisningen","round2":"På arbejdet"};
  const catalog=window.MakkerLocale || {};
  const code=()=>support?.get() || 'da';
  const text=(key,vars={})=>{
    const translation=catalog[code()]?.[key], fallback=DANISH[key];
    const value=typeof translation==='string' && translation.trim()?translation:fallback;
    return {value:String(value??'').replace(/\{(n|total)\}/g,(_,name)=>String(vars[name]??'')),lang:typeof translation==='string'&&translation.trim()?code():'da'};
  };
  const set=(node,key,vars)=>{const entry=text(key,vars);node.textContent=entry.value;node.lang=entry.lang;};
  const localized=(key,vars)=>{const node=document.createElement('p');set(node,key,vars);return node;};
  const setIntro=()=>{
    const p=by('intro-title').nextElementSibling, strong=p.querySelector('strong');
    const before=document.createElement('span'),after=document.createElement('span');
    set(before,'introBefore');set(after,'introAfter');strong.lang='da';
    p.replaceChildren(before,strong,after);
    for(const [selector,key] of [
      ['header .sd-label','section'],['header h1','gameName'],['#intro-title','title'],['#intro .sd-muted','roundMeta'],['#unavailable','unavailable'],
      ['#back','back'],['#help summary','help'],['#help p','helpBody'],['#result-title','resultTitle'],
      ['#score + p','resultNote'],['#retry','retry'],['#menu','back'],['.sd-next-h','related'],
      ['.sd-next li:first-child a','related1'],['.sd-next li:last-child a','related2']
    ])set(document.querySelector(selector),key);
    document.querySelector('.sd-next').setAttribute('aria-label',text('related').value);
    document.querySelector('.sd-next').lang=text('related').lang;
  };
  const picker=by('locale-picker');
  // Cached pre-pilot HTML may not yet have the locale picker.
  if(support&&picker){
    // Full site has primary header flags; the standalone/no-bar and stale
    // CSS/shared-JS versions keep the native support-language selector.
    if(support.flagsAvailable?.()&&support.bindNotice)support.bindNotice(picker,true);
    else support.bindSelect(picker,true);
  }
  setIntro();
  const data = window.MAKKER_DATA?.rounds;
  const validText=v=>typeof v==='string'&&v.trim().length>0;
  const readyIds=Array.isArray(data)?data.flatMap(r=>r.items||[]).map(item=>item.id):[];
  const enUkReady=readyIds.length===18 && ['en','uk'].every(l=>Object.keys(DANISH).every(key=>validText(catalog[l]?.[key]))&&readyIds.every(id=>validText(catalog.explanations?.[l]?.[id]))&&readyIds.every(id=>validText(catalog.settings?.[l]?.[id])))&&readyIds.every(id=>validText(catalog.settings?.da?.[id]));
  const plReady=enUkReady && Object.keys(DANISH).every(key=>validText(catalog.pl?.[key]))&&readyIds.every(id=>validText(catalog.explanations?.pl?.[id]))&&readyIds.every(id=>validText(catalog.settings?.pl?.[id]));
  if(plReady)support?.markReady?.(["da","en","uk","pl"]);
  else if(enUkReady)support?.markReady?.();

  const nonempty = s => typeof s === 'string' && s.trim() === s && s.length > 0;
  const ids = new Set(), keys = ['id','setting','sentence','correct','wrong1','wrong2','chunk','explanation','complete'];
  const names = new Set();
  if (!Array.isArray(data) || data.length !== 3 || !data.every(a => {
    if (!nonempty(a?.name) || names.has(a.name) || !Array.isArray(a.items) || a.items.length !== 6) return false;
    names.add(a.name);
    return a.items.every(q => {
      if (!q || !keys.every(k => nonempty(q[k])) || !/^[HSA][1-6]$/.test(q.id) || ids.has(q.id) || q.sentence.split('___').length!==2 || q.sentence.replace('___',q.correct)!==q.complete || new Set([q.correct,q.wrong1,q.wrong2]).size !== 3) return false;
      ids.add(q.id); return true;
    });
  })) { by('unavailable').hidden = false; return; }
  let round = [], misses = [], cursor = 0, right = 0, locked = false, lastCorrect = null;
  function show(id, focus) {
    for (const section of ['intro', 'play', 'result']) by(section).hidden = section !== id;
    by(focus).focus();
  }
  function start(rows) {
    round = rows.slice(); misses = []; cursor = 0; right = 0;
    render(); show('play', 'question');
  }
  function render() {
    locked = false; lastCorrect=null; by('feedback').replaceChildren(); by('next').hidden = true;
    const q = round[cursor];
    set(by('counter'),'counter',{n:cursor+1,total:round.length});
    paintSetting(q);
    by('utterance').textContent = q.sentence;
    set(by('next'),cursor+1===round.length?'resultNext':'next');
    const items = [{text:q.correct,correct:true},{text:q.wrong1},{text:q.wrong2}];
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
      lastCorrect=item.correct; paintFeedback();

      by('next').hidden=false;by('next').focus();
    }));
    for(const node of nodes)node.lang='da';
    by('choices').replaceChildren(...nodes);
  }
  function paintSetting(q){const value=catalog.settings?.[code()]?.[q.id];const translated=typeof value==='string'&&value.trim();by('question').textContent=translated?value:q.setting;by('question').lang=translated?code():'da';}
  function paintFeedback(){
    const q=round[cursor];if(!q||lastCorrect===null)return;
    const complete=el('p',q.complete);complete.lang='da';
    const pair=document.createElement('p'),label=document.createElement('span'),chunk=document.createElement('span');
    set(label,'pair'); // trailing space intentionally separates the label from Danish target.
    chunk.textContent=q.chunk;chunk.lang='da';pair.append(label,chunk);
    const explanation=catalog.explanations?.[code()]?.[q.id];
    const valid=typeof explanation==='string'&&explanation.trim();
    const why=el('p',valid?explanation:q.explanation);why.lang=valid?code():'da';
    by('feedback').replaceChildren(localized(lastCorrect?'right':'wrong'),complete,pair,why);
  }
  for(const [index,a] of data.entries()){
    const b=button(a.name,()=>start(a.items));b.dataset.round=String(index);set(b,'round'+index);by('rounds').append(b);
  }
  window.addEventListener('sd:localechange',()=>{
    setIntro();
    for(const b of by('rounds').children)set(b,'round'+b.dataset.round);
    if(!by('play').hidden && round[cursor]){
      paintSetting(round[cursor]);
      set(by('counter'),'counter',{n:cursor+1,total:round.length});
      set(by('next'),cursor+1===round.length?'resultNext':'next');
      if(locked)paintFeedback();
    }
    if(!by('result').hidden)set(by('score'),'score',{n:right,total:round.length});
  });
  const menu=()=>show('intro','intro-title');
  by('back').addEventListener('click',menu);by('menu').addEventListener('click',menu);
  by('next').addEventListener('click',()=>{
    if(!locked)return;
    if(++cursor<round.length){render();by('question').focus();return;}
    locked=false;set(by('score'),'score',{n:right,total:round.length});
    by('retry').hidden=misses.length===0;show('result','result-title');
  });
  by('retry').addEventListener('click',()=>{if(misses.length)start(misses);});
})();
