(function () {
  'use strict';
  const DA={"next":"Videre","resultNext":"Se resultat","resultTitle":"Runden er slut","retry":"Øv mine fejl","back":"Vælg runde","related":"Øv videre","unavailable":"Opgaverne kunne ikke indlæses. Prøv at genindlæse siden.","counter":"Opgave {n} af {total}","score":"{n} af {total} rigtige.","right":"Rigtigt!","wrong":"Ikke helt.","section":"Ordværkstedet · A2–B1","title":"Sammensatte ord","menuTitle":"Vælg en runde","intro":"Vælg den rigtige stavemåde i seks sætninger. Du spiller uden tid.","modeLegend":"Spiltype","modebuild":"Byg ordet","buildNote":"Find ét sammensat ord.","modemixed":"Et ord eller flere?","mixedNote":"Skeln mellem sammensatte ord og ordgrupper.","play":"Spil","savedMisses":"Øv mine fejl fra sidst","reset":"Nulstil resultat","hint":"Hint","listen":"Lyt igen","speechNote":"Oplæsning er ikke tilgængelig. Du kan stadig spille.","menu":"Menu","replay":"Spil igen","errorTitle":"Spillet kunne ikke indlæses","error":"Prøv at genindlæse siden, eller gå tilbage til de andre spil.","errorBack":"Tilbage til Sjovt Dansk","ruleTitle":"Husk reglen","rule1":" er et sammensat ord. I ","rule2":" beskriver ","rule3":" posen, så ordene står hver for sig.","ruleLink":"Øv også en og et","related1":"Øv faste makkerpar i Ordværkstedet","related2":"Øv en og et","choose":"Vælg den rigtige stavemåde","last":"Sidste runde: {n} af {total} · {mode}","startOver":"Start forfra","rightExplain":"✓ Rigtigt. {why}","wrongExplain":"✗ Ikke helt. Det rigtige svar er „{answer}“. {why}","mistakesDone":"Fejltræning færdig","briefScore":"{n} af {total}","resetConfirm":"Vil du slette dit gemte resultat for Ordværkstedet?"};
  const fmt=(v,vars={})=>String(v??'').replace(/\{([A-Za-z][A-Za-z0-9_]*)\}/g,(m,k)=>Object.prototype.hasOwnProperty.call(vars,k)?String(vars[k]):m);
  const localFallback={get:()=> 'da',t:(k,v={})=>fmt(DA[k],v),set:(n,k,v={})=>{if(n){n.textContent=fmt(DA[k],v);n.lang='da';}},setItem:(n,id,f,d)=>{if(n){n.textContent=d;n.lang='da';}},item:(id,f,d)=>({text:d,lang:'da'}),setParts:(n,k,v={},langs={})=>{if(!n)return;n.lang='da';const pattern=String(DA[k]??''),fragment=n.ownerDocument.createDocumentFragment();let end=0;for(const m of pattern.matchAll(/\{([A-Za-z][A-Za-z0-9_]*)\}/g)){fragment.append(pattern.slice(end,m.index));const value=Object.prototype.hasOwnProperty.call(v,m[1])?v[m[1]]:m[0];if(langs[m[1]]){const span=n.ownerDocument.createElement('span');span.lang=langs[m[1]];span.textContent=String(value);fragment.append(span);}else fragment.append(String(value));end=m.index+m[0].length;}fragment.append(pattern.slice(end));n.replaceChildren(fragment);},paint:()=>{},watch:fn=>{fn();return ()=>{};}};
  const L=window.SjovtGameLocale?.create({...window.BatchLocale,da:{...window.BatchLocale?.da,messages:DA}})||localFallback;
  L.paint();

  const $ = id => document.getElementById(id);
  const screens = ['menu', 'round', 'result', 'unavailable'];
  const modeNames = { build: 'Byg ordet', mixed: 'Et ord eller flere?' };
  const choices = [...document.querySelectorAll('.ow-choice')];
  const modes = [...document.querySelectorAll('[name="mode"]')];
  const count = 6;
  const core = window.DanskCore;
  const effects = window.Sjovt?.fx;
  const pack = window.ORDVAERKSTEDET_DATA;
  const key = 'sd:sammensatte-ord:v1';
  const tone = [{ frequency: 523, duration: .1 }, { frequency: 659, duration: .14, delay: .08 }];

  function show(screen, focus) {
    for (const name of screens) $(name).hidden = name !== screen;
    if (focus) $(focus).focus();
  }
  if (!core || !window.OrdvaerkstedetPack?.canPlay(pack)) {
    show('unavailable', 'error-title');
    return;
  }

  const store = core.store.namespace(key);
  const byId = new Map(pack.map(item => [item.id, item]));
  const validMode = mode => mode === 'build' || mode === 'mixed';
  const used = new Set();
  let selected = 'build';
  let last = null;
  let round = null;
  let final = null;

  function restore() {
    const saved = store.get('state');
    if (!saved || typeof saved !== 'object') return;
    if (validMode(saved.mode)) selected = saved.mode;
    const r = saved.last;
    if (!r || !validMode(r.mode) || !Number.isInteger(r.score) || r.score < 0 || r.score > count
        || !Array.isArray(r.missed)) return;
    const missed = [...new Set(r.missed)].filter(id => byId.get(id)?.mode === r.mode);
    // Keep an old score but only show practice for items still in the pack.
    last = { mode: r.mode, score: r.score, missed: missed.slice(0, count - r.score) };
  }
  function save() { store.set('state', { mode: selected, last }); }
  function paintMenu(focus) {
    for (const radio of modes) radio.checked = radio.value === selected;
    $('last').hidden = !last;
    if(last)L.set($('last'),'last',{n:last.score,total:count,mode:L.t('mode'+last.mode)});else $('last').textContent='';
    $('saved-actions').hidden = !last;
    $('saved-misses').hidden = !last?.missed.length;
    L.set($('play'),hasFresh(selected)?'play':'startOver');
    show('menu', focus ? 'menu-title' : null);
  }

  function shuffled(list) {
    const items = list.slice();
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }
  function fresh(mode) {
    return pack.filter(item => item.mode === mode && !used.has(item.id));
  }
  function hasFresh(mode) {
    const pool = fresh(mode);
    if (mode === 'build') return pool.length >= count;
    const groups = pool.filter(item => item.correct.includes(' ')).length;
    return groups >= 3 && pool.length - groups >= 3;
  }
  function start(mode, practiceItems) {
    let queue;
    if (practiceItems) {
      queue = practiceItems.map(id => byId.get(id)).filter(item => item?.mode === mode);
    } else {
      if (!hasFresh(mode)) {
        // A deliberate new pass after the available items have been seen.
        for (const item of pack) if (item.mode === mode) used.delete(item.id);
      }
      const pool = shuffled(fresh(mode));
      queue = mode === 'build' ? pool.slice(0, count) : shuffled([
        ...pool.filter(item => item.correct.includes(' ')).slice(0, 3),
        ...pool.filter(item => !item.correct.includes(' ')).slice(0, 3)
      ]);
    }
    if (!queue.length) return;
    round = { mode, queue, practice: Boolean(practiceItems), index: 0,
      score: 0, missed: [], locked: false, firstSide: Math.random() < .5 ? 0 : 1 };
    show('round');
    paintItem();
  }
  function stopSpeech() {
    try { window.speechSynthesis?.cancel(); } catch { /* Optional speech API. */ }
  }
  function speechAvailable() {
    try { return core.tts.hasDanishVoice(); } catch { return false; }
  }
  function paintItem() {
    const item = round.queue[round.index];
    round.locked=false;round.lastCorrect=null;
    if (!round.practice) used.add(item.id);
    L.set($('mode-label'),round.practice?'retry':'mode'+round.mode);
    $('counter').textContent = `${round.index + 1} / ${round.queue.length}`;
    const [before, after] = item.context.split('___');
    const blank = document.createElement('span');
    blank.setAttribute('aria-hidden', 'true');
    blank.textContent = '___';
    const spokenBlank = document.createElement('span');
    spokenBlank.className = 'ow-sr';
    spokenBlank.textContent = 'blankt felt';
    $('prompt').replaceChildren(before, blank, spokenBlank, after);$('prompt').lang='da';
    const correctSide = (round.firstSide + round.index) % 2;
    const alternate = item.choices.find(value => value !== item.correct);
    choices.forEach((button, i) => {
      button.disabled = false;
      button.removeAttribute('data-answer');
      button.classList.remove('sd-fx-correct', 'sd-fx-wrong');
      button.textContent = i === correctSide ? item.correct : alternate;button.lang='da';
    });
    $('next').hidden = true;
    $('feedback').textContent = '';
    $('hint').hidden = false;
    $('hint').setAttribute('aria-expanded', 'false');
    $('hint-text').hidden = true;
    L.setItem($('hint-text'),item.id,'hintDa',item.hintDa);
    const available = speechAvailable();
    $('listen').hidden = !available;
    $('speech-note').hidden = available;
    $('prompt').focus();
  }
  function answer(button) {
    if (!round || round.locked || $('round').hidden) return;
    round.locked = true;
    const item = round.queue[round.index];
    const correct = button.textContent === item.correct;
    if (correct) round.score++;
    else round.missed.push(item.id);
    choices.forEach(choice => {
      if (choice.textContent === item.correct) choice.dataset.answer = 'correct';
      else if (choice === button) choice.dataset.answer = 'incorrect';
    });
    if (correct) {
      effects?.correct(button);
      core.ui.sound.sequence(tone);
    } else {
      effects?.wrong(button);
    }
    round.lastCorrect=correct;paintFeedback();
    $('next').hidden = false;
    L.set($('next'),round.index+1===round.queue.length?'resultNext':'next');
    $('next').focus();
    for (const choice of choices) choice.disabled = true;
    $('hint').hidden = true;
    $('hint-text').hidden = true;
  }
  function finish() {
    final = round;
    round = null;
    if (!final.practice) {
      last = { mode: final.mode, score: final.score, missed: [...final.missed] };
      save();
    }
    paintResult();
    $('misses').hidden = final.missed.length === 0;
    L.set($('replay'),hasFresh(final.mode)?'replay':'startOver');
    show('result');
    $('score').setAttribute('tabindex', '-1');
    $('score').setAttribute('aria-label', $('result-title').textContent + ': ' + $('score').textContent);
    $('score').focus();
  }
  function backToMenu() {
    stopSpeech();
    round = null;
    paintMenu(true);
  }

  restore();
  paintMenu(false);
  for (const radio of modes) radio.addEventListener('change', () => {
    selected = radio.value;
    L.set($('play'),hasFresh(selected)?'play':'startOver');
    save();
  });
  for (const choice of choices) choice.addEventListener('click', () => answer(choice));
  $('play').addEventListener('click', () => start(selected));
  $('hint').addEventListener('click', () => {
    $('hint-text').hidden = !$('hint-text').hidden;
    $('hint').setAttribute('aria-expanded', String(!$('hint-text').hidden));
  });
  $('listen').addEventListener('click', () => {
    if (!round) return;
    if (!speechAvailable()) {
      $('speech-note').hidden = false;
      return;
    }
    const prompt = round.queue[round.index].context.replace('___', ' … ').replace(/\s+/g, ' ');
    void core.tts.speak(prompt, { rate: .9, raw: true });
  });
  $('next').addEventListener('click', () => {
    if (!round?.locked) return;
    stopSpeech();
    round.index++;
    if (round.index === round.queue.length) finish();
    else paintItem();
  });
  $('replay').addEventListener('click', () => { if (final) start(final.mode); });
  $('misses').addEventListener('click', () => { if (final?.missed.length) start(final.mode, final.missed); });
  $('saved-misses').addEventListener('click', () => { if (last?.missed.length) start(last.mode, last.missed); });
  $('menu-round').addEventListener('click', backToMenu);
  $('menu-result').addEventListener('click', backToMenu);
  $('reset').addEventListener('click', () => {
    if (!window.confirm(L.t('resetConfirm'))) return;
    store.remove('state');
    selected = 'build';
    last = null;
    used.clear();
    paintMenu(true);
  });
  const syncSpeech = () => {
    if (!round) return;
    const available = speechAvailable();
    if (!available && document.activeElement === $('listen')) $('prompt').focus();
    $('listen').hidden = !available;
    $('speech-note').hidden = available;
  };
  if (core.tts.isAvailable()) window.speechSynthesis?.addEventListener?.('voiceschanged', syncSpeech);
  function paintFeedback(){if(!round||round.lastCorrect===null)return;const item=round.queue[round.index],why=L.item(item.id,'explanationDa',item.explanationDa);L.setParts($('feedback'),round.lastCorrect?'rightExplain':'wrongExplain',{answer:item.correct,why:why.text},{answer:'da',why:why.lang});}
  function paintResult(){if(!final)return;L.set($('result-title'),final.practice?'mistakesDone':'resultTitle');L.set($('score'),'briefScore',{n:final.score,total:final.queue.length});L.set($('replay'),hasFresh(final.mode)?'replay':'startOver');$('score').setAttribute('aria-label',$('result-title').textContent+': '+$('score').textContent);}
  L.watch(()=>{L.paint();if(!$('menu').hidden){if(last)L.set($('last'),'last',{n:last.score,total:count,mode:L.t('mode'+last.mode)});L.set($('play'),hasFresh(selected)?'play':'startOver');}if(round&&!$('round').hidden){const item=round.queue[round.index];L.set($('mode-label'),round.practice?'retry':'mode'+round.mode);L.setItem($('hint-text'),item.id,'hintDa',item.hintDa);L.set($('next'),round.index+1===round.queue.length?'resultNext':'next');if(round.locked)paintFeedback();}if(final&&!$('result').hidden)paintResult();});
  window.Sjovt?.watchScreens('.ow-panel');
})();
