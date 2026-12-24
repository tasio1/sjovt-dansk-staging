(function () {
  'use strict';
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
    $('last').textContent = last ? `Sidste runde: ${last.score} af ${count} · ${modeNames[last.mode]}` : '';
    $('saved-actions').hidden = !last;
    $('saved-misses').hidden = !last?.missed.length;
    $('play').textContent = hasFresh(selected) ? 'Spil' : 'Start forfra';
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
    round.locked = false;
    if (!round.practice) used.add(item.id);
    $('mode-label').textContent = round.practice ? 'Øv mine fejl' : modeNames[round.mode];
    $('counter').textContent = `${round.index + 1} / ${round.queue.length}`;
    const [before, after] = item.context.split('___');
    const blank = document.createElement('span');
    blank.setAttribute('aria-hidden', 'true');
    blank.textContent = '___';
    const spokenBlank = document.createElement('span');
    spokenBlank.className = 'ow-sr';
    spokenBlank.textContent = 'blankt felt';
    $('prompt').replaceChildren(before, blank, spokenBlank, after);
    const correctSide = (round.firstSide + round.index) % 2;
    const alternate = item.choices.find(value => value !== item.correct);
    choices.forEach((button, i) => {
      button.disabled = false;
      button.removeAttribute('data-answer');
      button.classList.remove('sd-fx-correct', 'sd-fx-wrong');
      button.textContent = i === correctSide ? item.correct : alternate;
    });
    $('next').hidden = true;
    $('feedback').textContent = '';
    $('hint').hidden = false;
    $('hint').setAttribute('aria-expanded', 'false');
    $('hint-text').hidden = true;
    $('hint-text').textContent = item.hintDa;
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
    $('feedback').textContent = correct
      ? `✓ Rigtigt. ${item.explanationDa}`
      : `✗ Ikke helt. Det rigtige svar er „${item.correct}“. ${item.explanationDa}`;
    $('next').hidden = false;
    $('next').textContent = round.index + 1 === round.queue.length ? 'Se resultat' : 'Videre';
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
    $('result-title').textContent = final.practice ? 'Fejltræning færdig' : 'Runden er slut';
    $('score').textContent = `${final.score} af ${final.queue.length}`;
    $('misses').hidden = final.missed.length === 0;
    $('replay').textContent = hasFresh(final.mode) ? 'Spil igen' : 'Start forfra';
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
    $('play').textContent = hasFresh(selected) ? 'Spil' : 'Start forfra';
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
    if (!window.confirm('Vil du slette dit gemte resultat for Ordværkstedet?')) return;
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
  window.Sjovt?.watchScreens('.ow-panel');
})();
