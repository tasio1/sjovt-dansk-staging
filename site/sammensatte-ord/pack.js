(function (root) {
  'use strict';
  const normal = value => value.normalize('NFC').trim().replace(/\s+/gu, ' ').toLowerCase();
  const text = value => typeof value === 'string' && value.trim() !== '' && !value.includes('\ufffd');
  const letters = /^[a-zæøåé]+(?: [a-zæøåé]+)*$/iu;
  function canPlay(pack) {
    if (!Array.isArray(pack) || pack.length !== 24) return false;
    const ids = new Set(), prompts = new Set(), modeCounts = { build: 0, mixed: 0 };
    let groups = 0;
    for (const item of pack) {
      if (!item || !/^S\d{3}$/.test(item.id) || ids.has(item.id)
          || !['build', 'mixed'].includes(item.mode) || !['A2', 'B1'].includes(item.level)
          || ![item.context, item.hintDa, item.explanationDa, item.correct].every(text)
          || item.context.split('___').length !== 2 || /_{4}/.test(item.context)
          || prompts.has(normal(item.context))
          || !Array.isArray(item.choices) || item.choices.length !== 2
          || !item.choices.every(choice => text(choice) && letters.test(choice))
          || item.choices.filter(choice => choice === item.correct).length !== 1) return false;
      const [a, b] = item.choices.map(normal);
      if (a === b || a.replaceAll(' ', '') !== b.replaceAll(' ', '')
          || a.includes(' ') === b.includes(' ')) return false;
      const group = item.correct.includes(' ');
      if (group && item.mode === 'build') return false;
      if (group) groups++;
      ids.add(item.id);
      prompts.add(normal(item.context));
      modeCounts[item.mode]++;
    }
    return modeCounts.build === 12 && modeCounts.mixed === 12 && groups === 6;
  }
  root.OrdvaerkstedetPack = { canPlay };
})(globalThis);
