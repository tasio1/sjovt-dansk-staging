(function (root) {
  'use strict';
  const kinds = ['day', 'time', 'place'];
  const slots = {
    day: {
      question: 'Hvilken dag gælder nu?', hint: 'Læs ugedagen i begge beskeder. Se så på den nye besked igen.',
      label: v => v, explain: (a, b) => `Nu er det ${b}, ikke ${a}.`,
      valid: v => /^(mandag|tirsdag|onsdag|torsdag|fredag|lørdag|søndag)$/.test(v)
    },
    time: {
      question: 'Hvad tid gælder nu?', hint: 'Find »kl.« og tallet efter i hver besked.',
      label: v => 'kl. ' + v, explain: (a, b) => `Den nye tid er kl. ${b} i stedet for kl. ${a}.`,
      valid: v => /^(?:[0-9]|1\d|2[0-3])\.[0-5]\d$/.test(v)
    },
    place: {
      question: 'Hvilket sted gælder nu?', hint: 'Læs, hvor det skal ske, i begge beskeder. Hvad står der i den nye?',
      label: v => v, explain: (a, b) => `Den nye besked siger »${b}« i stedet for »${a}«.`,
      valid: v => /^(?:i|ved|på|over|foran|bag) [a-zæøå0-9 ]+$/u.test(v)
    }
  };
  const clean = v => typeof v === 'string' && v === v.normalize('NFC').trim() && v !== ''
    && !/[\ufffd\u0000-\u001f]/u.test(v);
  function validate(pack) {
    if (!Array.isArray(pack) || pack.length !== 24) return false;
    const ids = new Set(), templates = new Set(), totals = { day:0, time:0, place:0 };
    for (const row of pack) {
      if (!row || typeof row.id !== 'string' || !/^BJ\d{2}$/.test(row.id) || ids.has(row.id)
          || !kinds.includes(row.kind) || !clean(row.template)
          || row.template.split('{værdi}').length !== 2 || row.template.length > 100
          || templates.has(row.template) || !clean(row.old) || !clean(row.new)
          || row.old === row.new || !slots[row.kind].valid(row.old) || !slots[row.kind].valid(row.new)) return false;
      ids.add(row.id);
      templates.add(row.template);
      totals[row.kind]++;
    }
    return kinds.every(kind => totals[kind] === 8);
  }
  const format = (item, value) => item.template.replace('{værdi}', value);
  root.BeskedjagtenPack = { validate, format };
  if (!root.document) return;
  const DA={"next":"Videre","resultNext":"Se resultat","resultTitle":"Runden er slut","retry":"Øv mine fejl","back":"Vælg runde","related":"Øv videre","unavailable":"Opgaverne kunne ikke indlæses. Prøv at genindlæse siden.","counter":"Opgave {n} af {total}","score":"{n} af {total} rigtige.","right":"Rigtigt!","wrong":"Ikke helt.","section":"Læsning · A1–A2","title":"Beskedjagten","introTitle":"Hvad er ændret?","intro":"Læs den gamle og den nye besked. Vælg det, der gælder nu.","meta":"6 opgaver · Ingen tidtagning","start":"Spil","mode":"Find ændringen","old":"Gammel besked","new":"Ny besked","hint":"Hint","menu":"Menu","replay":"Spil igen","errorTitle":"Spillet kunne ikke indlæses","errorBody":"Genindlæs siden, eller gå tilbage til de andre spil.","errorBack":"Tilbage til Sjovt Dansk","readingTip":"Læsetip","tipBody":"Sammenlign én ting ad gangen: Hvilken dag? Hvad tid? Hvor?","tipLink":"Prøv længere tekster på B1–B2","related1":"Læs en indkøbsliste","related2":"Læs længere tekster","notices":"Beskeder","startOver":"Start forfra","dayQuestion":"Hvilken dag gælder nu?","dayHint":"Læs ugedagen i begge beskeder. Se så på den nye besked igen.","timeQuestion":"Hvad tid gælder nu?","timeHint":"Find »kl.« og tallet efter i hver besked.","placeQuestion":"Hvilket sted gælder nu?","placeHint":"Læs, hvor det skal ske, i begge beskeder. Hvad står der i den nye?","rightMark":"✓ Rigtigt.","wrongMark":"✗ Ikke helt.","dayExplain":"{status} Nu er det {b}, ikke {a}.","timeExplain":"{status} Den nye tid er kl. {b} i stedet for kl. {a}.","placeExplain":"{status} Den nye besked siger »{b}« i stedet for »{a}«.","mistakesDone":"Fejltræning færdig","briefScore":"{n} af {total}","firstScore":"Første runde: {n} af {total}"};
  const fmt=(v,vars={})=>String(v??'').replace(/\{([A-Za-z][A-Za-z0-9_]*)\}/g,(m,k)=>Object.prototype.hasOwnProperty.call(vars,k)?String(vars[k]):m);
  const localFallback={get:()=> 'da',t:(k,v={})=>fmt(DA[k],v),set:(n,k,v={})=>{if(n){n.textContent=fmt(DA[k],v);n.lang='da';}},setItem:(n,id,f,d)=>{if(n){n.textContent=d;n.lang='da';}},item:(id,f,d)=>({text:d,lang:'da'}),setParts:(n,k,v={},langs={})=>{if(!n)return;n.lang='da';const pattern=String(DA[k]??''),fragment=n.ownerDocument.createDocumentFragment();let end=0;for(const m of pattern.matchAll(/\{([A-Za-z][A-Za-z0-9_]*)\}/g)){fragment.append(pattern.slice(end,m.index));const value=Object.prototype.hasOwnProperty.call(v,m[1])?v[m[1]]:m[0];if(langs[m[1]]){const span=n.ownerDocument.createElement('span');span.lang=langs[m[1]];span.textContent=String(value);fragment.append(span);}else fragment.append(String(value));end=m.index+m[0].length;}fragment.append(pattern.slice(end));n.replaceChildren(fragment);},paint:()=>{},watch:fn=>{fn();return ()=>{};}};
  const L=window.SjovtGameLocale?.create({...window.BatchLocale,da:{...window.BatchLocale?.da,messages:DA}})||localFallback;
  L.paint();

  const $ = id => document.getElementById(id);
  const screens = ['intro', 'play', 'result', 'error'];
  const pack = root.BESKEDJAGTEN_DATA;
  const buttons = [...document.querySelectorAll('.bj-choice')];
  const count = 6;
  function show(id, focus) {
    for (const screen of screens) $(screen).hidden = screen !== id;
    if (focus) $(focus).focus();
  }
  if (!validate(pack)) {
    show('error', 'error-title');
    return;
  }
  const seen = new Set();
  let round = null;
  let final = null;
  let original = null;
  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; --i) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function more() { return kinds.every(k => pack.filter(r => r.kind === k && !seen.has(r.id)).length >= 2); }
  function newKey(defaultKey){return more()?defaultKey:'startOver';}
  function start(misses) {
    if (misses && misses.length === 0) return;
    if (!misses) {
      if (!more()) seen.clear();
      original = null;
    }
    const items = misses ? shuffle(misses) : shuffle(kinds.flatMap(k => shuffle(
      pack.filter(item => item.kind === k && !seen.has(item.id))
    ).slice(0,2)));
    const half = Math.floor(items.length / 2);
    round = {
      items, misses:[], score:0, index:0, locked:false, review:Boolean(misses),
      order:shuffle(items.map((_, i) => i < half || (i === half && items.length % 2 === 1 && Math.random() < .5)))
    };
    show('play');
    paint();
  }
  function current() { return round.items[round.index]; }
  function paint() {
    const row = current(), slot = slots[row.kind];
    round.locked = false;round.lastCorrect=null;
    L.set($('mode-label'),round.review?'retry':'mode');
    $('counter').textContent = `${round.index + 1} / ${round.items.length}`;
    $('old').textContent = format(row, row.old);
    $('new').textContent = format(row, row.new);
    L.set($('question'),row.kind+'Question');
    const order = round.order[round.index] ? [row.new,row.old] : [row.old,row.new];
    buttons.forEach((button, i) => {
      button.disabled = false;
      button.removeAttribute('data-result');
      button.classList.remove('sd-fx-correct','sd-fx-wrong');
      button.textContent = slot.label(order[i]);
    });
    $('next').hidden = true;
    $('feedback').textContent = '';
    $('hint').hidden = false;
    $('hint').setAttribute('aria-expanded', 'false');
    $('hint-note').hidden = true;
    L.set($('hint-note'),row.kind+'Hint');
    // Focus before the two notices so keyboard/screen-reader readers can review them in order.
    $('question').focus({ preventScroll:true });
    $('play').scrollIntoView({ block:'start', behavior:'instant' });
  }
  function answer(button) {
    if (!round || round.locked) return;
    round.locked = true;
    const row = current(), slot = slots[row.kind];
    const expected = slot.label(row.new);
    const correct = button.textContent === expected;
    if (correct) round.score++;
    else round.misses.push(row);
    for (const choice of buttons) {
      if (choice.textContent === expected) choice.dataset.result = 'correct';
      else if (choice === button) choice.dataset.result = 'incorrect';
    }
    if (correct) root.Sjovt?.fx.correct(button);
    else root.Sjovt?.fx.wrong(button);
    round.lastCorrect=correct;paintFeedback();
    $('hint').hidden = true;
    $('hint-note').hidden = true;
    L.set($('next'),round.index+1===round.items.length?'resultNext':'next');
    $('next').hidden = false;
    $('next').focus();
    for (const choice of buttons) choice.disabled = true;
  }
  function finish() {
    final = round;
    round = null;
    if (!final.review) {
      for (const item of final.items) seen.add(item.id);
      original = final.score;
    }
    paintResult();
    $('first-score').hidden = !final.review;
    $('misses').hidden = final.misses.length === 0;
    L.set($('replay'),newKey('replay'));
    show('result');
    $('score').tabIndex = -1;
    $('score').setAttribute('aria-label', $('result-title').textContent + ': ' + $('score').textContent);
    $('score').focus();
  }
  function menu() {
    round = null;
    L.set($('start'),newKey('start'));
    show('intro','intro-title');
  }
  $('start').addEventListener('click', () => start());
  $('back').addEventListener('click', menu);
  $('result-menu').addEventListener('click', menu);
  $('replay').addEventListener('click', () => start());
  $('misses').addEventListener('click', () => { if (final?.misses.length) start(final.misses); });
  $('hint').addEventListener('click', () => {
    $('hint-note').hidden = !$('hint-note').hidden;
    $('hint').setAttribute('aria-expanded', String(!$('hint-note').hidden));
  });
  $('next').addEventListener('click', () => {
    if (!round?.locked) return;
    round.index++;
    if (round.index === round.items.length) finish();
    else paint();
  });
  for (const button of buttons) button.addEventListener('click', () => answer(button));
  function paintFeedback(){if(!round||round.lastCorrect===null)return;const row=current();L.setParts($('feedback'),row.kind+'Explain',{status:L.t(round.lastCorrect?'rightMark':'wrongMark'),a:row.old,b:row.new},{a:'da',b:'da'});}
  function paintResult(){if(!final)return;L.set($('result-title'),final.review?'mistakesDone':'resultTitle');L.set($('score'),'briefScore',{n:final.score,total:final.items.length});if(final.review)L.set($('first-score'),'firstScore',{n:original,total:count});else $('first-score').textContent='';L.set($('replay'),newKey('replay'));$('score').setAttribute('aria-label',$('result-title').textContent+': '+$('score').textContent);}
  L.watch(()=>{L.paint();L.set($('start'),newKey('start'));if(round&&!$('play').hidden){const row=current();L.set($('mode-label'),round.review?'retry':'mode');L.set($('question'),row.kind+'Question');L.set($('hint-note'),row.kind+'Hint');L.set($('next'),round.index+1===round.items.length?'resultNext':'next');if(round.locked)paintFeedback();}if(final&&!$('result').hidden)paintResult();});
})(globalThis);
