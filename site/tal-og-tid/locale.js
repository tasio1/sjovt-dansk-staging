/* Locale support only; assessed Danish data, IDs and scores are untouched. */
(function(root){
  'use strict';
  const pairs = {
    'Tal og tid':['Numbers and time','Числа й час'],
    'Klokken, tal, årstal og datoer – på dansk.':['Tell time, read numbers, years and dates in Danish.','Вчіться називати час, числа, роки й дати данською.'],
    'Nulstil fremskridt':['Reset progress','Скинути прогрес'],
    'NULSTIL':['RESET','СКИНУТИ'],
    'Spil':['Play','Грати'],
    'Tilstand':['Mode','Режим'],
    'Emne':['Topic','Тема'],
    'Niveau':['Level','Рівень'],
    'Tilbage til start':['Back to start','На початок'],
    'Tilbage':['Back','Назад'],
    'Klokken':['Telling the time','Час'],
    'Tal':['Numbers','Числа'],
    'Årstal og ordenstal':['Years and ordinal numbers','Роки й порядкові числівники'],
    'Aflæs uret':['Read the clock','Визначте час за годинником'],
    'Find uret':['Find the clock','Знайдіть годинник'],
    'Digitalt ur':['Digital clock','Цифровий годинник'],
    'Bosskamp 50–99':['Boss challenge 50–99','Випробування 50–99'],
    'Hundreder':['Hundreds','Сотні'],
    'Årstal':['Years','Роки'],
    'Ordenstal':['Ordinal numbers','Порядкові числівники'],
    'Datoer':['Dates','Дати'],
    'Priser':['Prices','Ціни'],
    'Alle':['All','Усі'],
    'Usikker på en og et? → En/Et-træner':['Not sure about en and et? → En/Et-træner','Не впевнені щодо en та et? → En/Et-træner'],
    'Vil du nulstille alle fremskridt? Det kan ikke fortrydes.':['Reset all progress? This cannot be undone.','Скинути весь прогрес? Цю дію неможливо скасувати.'],
    'Fremskridt nulstillet.':['Progress reset.','Прогрес скинуто.'],
    'Der er ingen opgaver til dette valg. Vælg et andet emne eller niveau.':['There are no exercises for this selection. Choose another topic or level.','Для цього вибору немає завдань. Виберіть іншу тему або рівень.'],
    '← TILBAGE':['← BACK','← НАЗАД'],
    'Opgave':['Exercise','Завдання'],
    'Opgave {n} · {mode}':['Exercise {n} · {mode}','Завдання {n} · {mode}'],
    'Hvad er klokken?':['What time is it?','Котра година?'],
    'Find det rigtige ur.':['Find the correct clock.','Знайдіть годинник із правильним часом.'],
    'Hvilket ord passer til tallet?':['Which word matches the number?','Яке слово відповідає числу?'],
    'Skriv tallet med bogstaver.':['Write the number in words.','Напишіть число словами.'],
    'Skriv tallet med cifre.':['Write the number in digits.','Запишіть число цифрами.'],
    'Vælg, hvordan årstallet siges.':['Choose how to say the year.','Виберіть, як назвати рік.'],
    'Skriv årstallet med cifre.':['Write the year in digits.','Запишіть рік цифрами.'],
    'Vælg ordenstallet.':['Choose the ordinal number.','Виберіть порядковий числівник.'],
    'Vælg det rigtige ordenstal.':['Choose the correct ordinal number.','Виберіть правильний порядковий числівник.'],
    'Vælg, hvordan datoen siges.':['Choose how to say the date.','Виберіть, як назвати дату.'],
    'Vælg, hvordan prisen siges.':['Choose how to say the price.','Виберіть, як назвати ціну.'],
    'Skriv prisen med cifre.':['Write the price in digits.','Запишіть ціну цифрами.'],
    'Analogt ur. Opgaven er visuel; vælg Digitalt ur for en tekstversion.':['Analogue clock. This exercise is visual; choose Digital clock for a text version.','Аналоговий годинник. Це візуальне завдання; виберіть «Цифровий годинник», щоб отримати текстовий варіант.'],
    'tomt felt':['Blank field','Порожнє поле'],
    'Lyt til opgaven':['Listen to the exercise','Прослухати завдання'],
    'Lyt til det rigtige svar':['Listen to the correct answer','Прослухати правильну відповідь'],
    'ingen dansk stemme fundet på denne enhed':['No Danish voice found on this device','На цьому пристрої не знайдено данського голосу'],
    'Svarmuligheder':['Answer options','Варіанти відповіді'],
    'Svar {n}: ur {time}':['Answer {n}: clock {time}','Відповідь {n}: годинник {time}'],
    'Rigtigt.':['Correct.','Правильно.'],
    'Forkert. Rigtigt svar: {answer}. {note}':['Incorrect. Correct answer: {answer}. {note}','Неправильно. Правильна відповідь: {answer}. {note}'],
    'Dit svar':['Your answer','Ваша відповідь'],
    'Svar':['Answer','Відповісти'],
    'Skriv et svar.':['Enter an answer.','Введіть відповідь.'],
    'Rigtigt svar:':['Correct answer:','Правильна відповідь:'],
    'Du skrev: {answer}':['You wrote: {answer}','Ви написали: {answer}'],
    'Videre':['Next','Далі'],
    'Runden er slut':['Round complete','Раунд завершено'],
    'Rigtige':['Correct','Правильні відповіді'],
    'Præcision':['Accuracy','Точність'],
    'Øv disse igen':['Practise these again','Спробуйте ці завдання ще раз'],
    'Spil igen':['Play again','Грати знову'],
    'Gentag fejl':['Review mistakes','Опрацювати помилки'],
    'Til start':['Back to start','На початок'],
    'Øv videre':['Keep practising','Продовжити навчання'],
    'En/Et-træner – øv en eller et →':['En/Et-træner – practise en or et →','En/Et-træner — попрактикуйте en або et →'],
    'Tidsmaskinen – øv tider på dansk →':['Tidsmaskinen – practise Danish tenses →','Tidsmaskinen — попрактикуйте часи дієслів →']
  };
  const exact = {
    'Tredive (30), ikke "tretyve".':['Tredive (30), not "tretyve".','Tredive (30), а не "tretyve".'],
    'Fyrre (40) er et eget ord, ikke "firetyve".':['Fyrre (40) is a separate word, not "firetyve".','Fyrre (40) — окреме слово, не "firetyve".'],
    'Nul (0) staves med u i midten.':['Nul (0) has u in the middle.','У слові nul (0) посередині пишемо u.'],
    'Ved navneord bruges en eller et: en bil, et hus.':['Use en or et with nouns: en bil, et hus.','З іменниками вживають en або et: en bil, et hus.'],
    'To (2) staves t-o; tallet 12 er tolv, ikke "toten".':['To (2) is spelled t-o; 12 is tolv, not "toten".','To (2) пишемо t-o; 12 — tolv, а не "toten".'],
    'Tre (3) hører sammen med tretten (13) og tredive (30).':['Tre (3) is related to tretten (13) and tredive (30).','Tre (3) споріднене з tretten (13) і tredive (30).'],
    'Fire (4) bliver til fjor- i fjorten (14).':['Fire (4) becomes fjor- in fjorten (14).','Fire (4) змінюється на fjor- у fjorten (14).'],
    'Fem (5) og femten (15) hænger sammen: fem + ten.':['Fem (5) and femten (15) are related: fem + ten.','Fem (5) і femten (15) пов’язані: fem + ten.'],
    'Seks (6) staves med ks; 16 er seksten.':['Seks (6) is spelled with ks; 16 is seksten.','Seks (6) пишемо з ks; 16 — seksten.'],
    'Syv (7) staves med y og v; 17 er sytten.':['Syv (7) is spelled with y and v; 17 is sytten.','Syv (7) пишемо з y та v; 17 — sytten.'],
    'Otte (8) har dobbelt t; 18 er atten.':['Otte (8) has a double t; 18 is atten.','Otte (8) має подвоєне t; 18 — atten.'],
    'Ni (9) er kort; 19 er nitten med dobbelt t.':['Ni (9) is short; 19 is nitten with a double t.','Ni (9) — коротке слово; 19 — nitten із подвоєним t.'],
    'Ti (10): de næste tiere hedder tyve, tredive og fyrre.':['Ti (10): the next tens are tyve, tredive and fyrre.','Ti (10): наступні десятки — tyve, tredive та fyrre.'],
    'Elleve og tolv er egne ord; de følger ikke mønstret med -ten.':['Elleve and tolv are separate words; they do not follow the -ten pattern.','Elleve і tolv — окремі слова; вони не утворюються за моделлю з -ten.'],
    'Tretten: tre + ten med dobbelt t.':['Tretten: tre + ten with a double t.','Tretten: tre + ten, із подвоєним t.'],
    'Fjorten: fire ændrer sig til fjor- foran -ten.':['Fjorten: fire changes to fjor- before -ten.','Fjorten: fire змінюється на fjor- перед -ten.'],
    'Femten: fem + ten.':['Femten: fem + ten.','Femten: fem + ten.'],
    'Seksten: seks + ten.':['Seksten: seks + ten.','Seksten: seks + ten.'],
    'Sytten: syv bliver til sy- (ikke "syvten").':['Sytten: syv becomes sy- (not "syvten").','Sytten: syv змінюється на sy- (не "syvten").'],
    'Atten: otte bliver til at- (ikke "otteten").':['Atten: otte becomes at- (not "otteten").','Atten: otte змінюється на at- (не "otteten").'],
    'Nitten: ni + tten med dobbelt t.':['Nitten: ni + tten with a double t.','Nitten: ni + tten, із подвоєним t.'],
    'Tyve (20) er grundtallet for 50–90: halvtreds, tres, halvfjerds, firs, halvfems.':['Tyve (20) is the base for 50–90: halvtreds, tres, halvfjerds, firs, halvfems.','Tyve (20) — основа чисел 50–90: halvtreds, tres, halvfjerds, firs, halvfems.'],
    'Hundrede (100) kan også siges "et hundrede".':['Hundrede (100) can also be said as "et hundrede".','Hundrede (100) також можна сказати "et hundrede".'],
    'Årstallet 2000 siges "totusind".':['The year 2000 is pronounced "totusind".','Рік 2000 називають "totusind".'],
    'Tredje (3.) er uregelmæssigt: ikke "treende".':['Tredje (3rd) is irregular: not "treende".','Tredje (3-й) має неправильну форму: не "treende".'],
    'Fjerde (4.) er uregelmæssigt: ikke "fireende".':['Fjerde (4th) is irregular: not "fireende".','Fjerde (4-й) має неправильну форму: не "fireende".'],
    'Femte (5.): fem + -te, ikke "femende".':['Femte (5th): fem + -te, not "femende".','Femte (5-й): fem + -te, не "femende".'],
    'Sjette (6.) er uregelmæssigt: ikke "seksende".':['Sjette (6th) is irregular: not "seksende".','Sjette (6-й) має неправильну форму: не "seksende".'],
    'Ellevte og tolvte (11. og 12.) er uregelmæssige og ender på -te.':['Ellevte and tolvte (11th and 12th) are irregular and end in -te.','Ellevte та tolvte (11-й і 12-й) мають неправильні форми із закінченням -te.'],
    'Tyvende (20.): tyve + -ende.':['Tyvende (20th): tyve + -ende.','Tyvende (20-й): tyve + -ende.'],
    'Tredivte (30.) og enogtredivte (31.) ender på -te, ikke -ende.':['Tredivte (30th) and enogtredivte (31st) end in -te, not -ende.','Tredivte (30-й) і enogtredivte (31-й) мають закінчення -te, не -ende.'],
    'Helligdage hedder første og anden: første juledag, anden juledag.':['Holiday days are named første and anden: første juledag, anden juledag.','Дні свят називають første та anden: første juledag, anden juledag.'],
    'Ved 1 hedder det "en krone" i ental; fra 2 og op hedder det "kroner".':['Use singular "en krone" for 1; from 2 upwards use "kroner".','Для 1 вживайте однину "en krone"; від 2 і більше — "kroner".'],
    'Ordenstallet 6. er uregelmæssigt: sjette, ikke "seksende".':['The ordinal 6th is irregular: sjette, not "seksende".','Порядковий числівник 6-й має неправильну форму: sjette, не "seksende".'],
    'Ordenstallene 11. og 12. er uregelmæssige: ellevte, tolvte.':['The 11th and 12th ordinals are irregular: ellevte, tolvte.','Порядкові числівники 11-й і 12-й мають неправильні форми: ellevte, tolvte.']
  };
  const rules = [
    [/^Hel time: klokken \+ timetallet, så (.+) er (\d+:\d+)\.$/,'Full hour: klokken + the hour number, so $1 is $2.','Повна година: klokken + число години, тому $1 — це $2.'],
    [/^(.+?) = (\d+:\d+): halv tæller frem mod den næste time \(([^)]+)\), ikke fra den forrige\.$/,'$1 = $2: halv refers to the coming hour ($3), not the previous one.','$1 = $2: halv стосується наступної години ($3), а не попередньої.'],
    [/^(.+?) = (\d+:\d+): (fem|ti) minutter (før|efter) (.+?)\.$/,'$1 = $2: $3 minutes $4 $5.','$1 = $2: $3 хвилин $4 $5.'],
    [/^(.+?) = (\d+:\d+): (fem|ti) minutter (før|efter) (.+?) \(også sagt "(.+?)"\)\.$/,'$1 = $2: $3 minutes $4 $5 (also said as "$6").','$1 = $2: $3 хвилин $4 $5 (також кажуть "$6").'],
    [/^(.+?) = (\d+:\d+): et kvarter (før|efter) (.+)\.$/,'$1 = $2: a quarter of an hour $3 $4.','$1 = $2: чверть години $3 $4.'],
    [/^Enerne siges først: (.+)\. Efter tallet står "kroner" i flertal\.$/,'Say the ones first: $1. After the number use the plural "kroner".','Спершу називайте одиниці: $1. Після числа вживайте множину "kroner".'],
    [/^Enerne siges først: (.+?)\.(.*)$/,'Say the ones first: $1.$2','Спершу називайте одиниці: $1.$2'],
    [/^I tal over hundrede står "og" foran de sidste to cifre: (.+)$/,'For numbers above one hundred, put "og" before the last two digits: $1','У числах понад сто "og" ставте перед останніми двома цифрами: $1'],
    [/^Tallet før "hundrede" siges først: (.+)$/,'Say the number before "hundrede" first: $1','Спершу називайте число перед "hundrede": $1'],
    [/^Hundredtallet siges først, og "og" (?:står foran|kommer før) de sidste to cifre: (.+)$/,'Say the hundreds first, and put "og" before the last two digits: $1','Спершу називайте сотні, а перед останніми двома цифрами ставте "og": $1'],
    [/^Årstal før 2000 siges i hundreder: (.+)$/,'Years before 2000 are said in hundreds: $1','Роки до 2000 називайте сотнями: $1'],
    [/^Årstal efter 2000 siges som "totusind og \.\.\." plus de to sidste cifre: (.+)$/,'Years after 2000 are said as "totusind og ..." plus the last two digits: $1','Роки після 2000 називайте "totusind og ..." та останні дві цифри: $1'],
    [/^Datoer og rækkefølge siges med ordenstal: (.+), ikke (.+)\.$/,'Dates and order use ordinal numbers: $1, not $2.','Для дат і порядку вживайте порядкові числівники: $1, не $2.'],
    [/^(.+ \(\d+\.\)): dannet med -ende\.$/,'$1: formed with -ende.','$1: утворено за допомогою -ende.'],
    [/^(.+ \(\d+\.\)): 13.–19\. ender på -ende\.$/,'$1: 13th–19th end in -ende.','$1: числівники від 13-го до 19-го мають закінчення -ende.'],
    [/^Ordenstal i 20’erne: enerne først, (?:og )?så tyvende: (.+)$/,'Ordinal numbers in the twenties: say the ones first, then tyvende: $1','Порядкові числівники від 21-го до 29-го: спершу одиниці, потім tyvende: $1'],
    [/^Datoer siges med ordenstal: (.+), ikke med grundtallet\.$/,'Dates use ordinal numbers: $1, not cardinal numbers.','Для дат вживайте порядкові числівники: $1, а не кількісні.'],
    [/^Datoer siges med ordenstal: (.+), ikke (.+)\.$/,'Dates use ordinal numbers: $1, not $2.','Для дат вживайте порядкові числівники: $1, не $2.'],
    [/^Rækkefølge udtrykkes med ordenstal: (.+), ikke (.+)\.$/,'Order uses ordinal numbers: $1, not $2.','Порядок виражають порядковими числівниками: $1, не $2.'],
    [/^Rækkefølge udtrykkes med ordenstal: (.+)$/,'Order uses ordinal numbers: $1','Порядок виражають порядковими числівниками: $1'],
    [/^(.+) er et fælleskønsord(.*), så 2\. hedder anden(.*)$/,'$1 is a common-gender noun$2, so the 2nd is anden$3','$1 — іменник загального роду$2, тому 2-й — anden$3'],
    [/^(.+) er et intetkønsord(.*), så 2\. hedder andet(.*)$/,'$1 is a neuter noun$2, so the 2nd is andet$3','$1 — іменник середнього роду$2, тому 2-й — andet$3'],
    [/^Efter et regentnavn skrives ordenstallet med stort: (.+)$/,'After a monarch’s name, capitalise the ordinal number: $1','Після імені монарха пишіть порядковий числівник з великої літери: $1'],
    [/^Gentagelser tælles med ordenstal: (.+)$/,'Repetitions use ordinal numbers: $1','Повторення рахують порядковими числівниками: $1'],
    [/^Etager tælles med ordenstal: (.+)$/,'Floors use ordinal numbers: $1','Поверхи позначають порядковими числівниками: $1'],
    [/^Ordenstal på 7.–10\. ender på -ende: (.+)$/,'The 7th–10th ordinals end in -ende: $1','Порядкові числівники від 7-го до 10-го мають закінчення -ende: $1'],
    [/^Klassetrin siges med ordenstal: (.+)$/,'School year levels use ordinal numbers: $1','Номери шкільних класів називають порядковими числівниками: $1'],
    [/^Århundreder siges med ordenstal: (.+)$/,'Centuries use ordinal numbers: $1','Століття називають порядковими числівниками: $1'],
    [/^Efter et tal over 1 står "kroner" i flertal: (.+)$/,'After a number greater than 1 use plural "kroner": $1','Після числа, більшого за 1, вживайте множину "kroner": $1'],
    [/^Kroner og øre siges hver for sig, forbundet med "og": (.+)$/,'Say kroner and øre separately, connecting them with "og": $1','Називайте kroner та øre окремо, сполучаючи їх словом "og": $1'],
    [/^([A-ZÆØÅa-zæøå]+ = \d+ \([\d½ ×]+\)\.)$/,'$1','$1']
  ];
  function translateNote(source, lang){
    if(lang==='da')return source;
    const i=lang==='uk'?1:0;
    if(exact[source])return exact[source][i];
    let prefix='';
    source=source.replace(/^Kl\. (\d+) står som (\d+) på det analoge ur\. /,(_m,a,b)=>{
      prefix=lang==='uk'?'На аналоговому годиннику '+a+' год. відповідає позначці '+b+'. ':'On the analogue clock, '+a+' is shown as '+b+'. ';return '';
    }).replace(/^Kl\. 00 er midnat og står som 12 på det analoge ur\. /,()=>{prefix=lang==='uk'?'00:00 — це північ, на аналоговому годиннику вона позначена числом 12. ':'00 is midnight and appears as 12 on the analogue clock. ';return '';});
    for(const [re,en,uk] of rules){
      const m=source.match(re); if(!m)continue;
      if(re.source.includes('minutter')||re.source.includes('et kvarter')){
        const translate=(x)=>({fem:lang==='uk'?'п’ять':'five',ti:lang==='uk'?'десять':'ten',før:lang==='uk'?'до':'before',efter:lang==='uk'?'після':'after'}[x]||'«'+x+'»');
        if(re.source.includes('minutter')){m[3]=translate(m[3]);m[4]=translate(m[4]);m[5]='«'+m[5]+'»';}
        else {m[3]=translate(m[3]);m[4]='«'+m[4]+'»';}
      }
      return prefix+(i?uk:en).replace(/\$(\d+)/g,(_,n)=>m[+n]||'');
    }
    return null;
  }
  const notes={da:{},en:{},uk:{}};
  for(const rows of Object.values(root.TALOGTID_DATA||{}))for(const item of rows){
    if(!item.note)continue;
    for(const locale of ['da','en','uk'])notes[locale][item.id]=translateNote(item.note,locale);
  }
  function get(){const s=root.Sjovt;const l=s&&s.locale&&s.locale.get();return l==='en'||l==='uk'?l:'da';}
  function t(s,vars={},lang=get()){return (lang==='da'?s:((pairs[s]||[])[lang==='uk'?1:0]||s)).replace(/\{(\w+)\}/g,(_,k)=>typeof vars[k]==='function'?vars[k]():vars[k]??'');}
  const bindings=new Map();
  function track(node,attr,fn){if(!bindings.has(node))bindings.set(node,{});bindings.get(node)[attr]=fn;fn();}
  function bind(node,s,vars={},attr='textContent'){track(node,attr,()=>{if(attr==='textContent'){node.textContent=t(s,vars);node.lang=get();}else node.setAttribute(attr,t(s,vars));});return node;}
  function note(node,item){track(node,'note',()=>{const l=get(),v=notes[l][item.id];node.textContent=v??item.note;node.lang=v==null?'da':l;});}
  function noteText(item){return notes[get()][item.id]??item.note;}
  function prune(){for(const node of bindings.keys())if(!node.isConnected)bindings.delete(node);}
  if(root.MutationObserver&&root.document)new root.MutationObserver(prune).observe(root.document.documentElement,{childList:true,subtree:true});
  function paint(){for(const [node,attrs] of bindings){if(!node.isConnected){bindings.delete(node);continue;}for(const fn of Object.values(attrs))fn();}}
  if(root.addEventListener)root.addEventListener('sd:localechange',paint);
  function unbind(n,a){const v=bindings.get(n);if(v)delete v[a];}
  root.TalOgTidLocale={get,t,bind,note,noteText,paint,notes,pairs,unbind};
})(typeof window==='undefined'?globalThis:window);
