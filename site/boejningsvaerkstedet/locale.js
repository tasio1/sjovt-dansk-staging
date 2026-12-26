/* Translation catalog for Danish learning support; source data is untouched. */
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
  Object.assign(pairs,{
  "Bøjningsværkstedet": [
    "Inflection workshop",
    "Майстерня словозміни"
  ],
  "Bøjnings­værkstedet": [
    "Inflection workshop",
    "Майстерня словозміни"
  ],
  "Bøj hele navneordsgruppen — former, artikler, tillægsord og mængder.": [
    "Practise the whole noun phrase — forms, articles, adjectives and quantities.",
    "Практикуйте всю іменникову групу: форми, артиклі, прикметники та кількісні слова."
  ],
  "Vælg værksted": [
    "Choose a workshop",
    "Виберіть майстерню"
  ],
  "Vælg tilstand": [
    "Choose a mode",
    "Виберіть режим"
  ],
  "Vælg niveau": [
    "Choose a level",
    "Виберіть рівень"
  ],
  "Fire former": [
    "Four forms",
    "Чотири форми"
  ],
  "De fire navneordsformer": [
    "The four noun forms",
    "Чотири форми іменника"
  ],
  "Byg navneordet": [
    "Build the noun phrase",
    "Складіть іменникову групу"
  ],
  "Byg hele navneordsgruppen": [
    "Build the whole noun phrase",
    "Складіть повну іменникову групу"
  ],
  "Adjektiv­værkstedet": [
    "Adjective workshop",
    "Майстерня прикметників"
  ],
  "Tillægsordets bøjning": [
    "Adjective inflection",
    "Словозміна прикметників"
  ],
  "Sammenlignings­pressen": [
    "Comparison press",
    "Ступені порівняння"
  ],
  "Gradbøjning": [
    "Degrees of comparison",
    "Ступені порівняння"
  ],
  "Bestemt eller ubestemt?": [
    "Definite or indefinite?",
    "Визначена чи невизначена форма?"
  ],
  "Bestemthed i kontekst": [
    "Definiteness in context",
    "Визначеність у контексті"
  ],
  "Mængde­værkstedet": [
    "Quantity workshop",
    "Майстерня кількісних слів"
  ],
  "Mængdeord": [
    "Quantity words",
    "Кількісні слова"
  ],
  "Vil du nulstille alle fremskridt i Bøjningsværkstedet? Det kan ikke fortrydes.": [
    "Reset all progress in Bøjningsværkstedet? This cannot be undone.",
    "Скинути весь прогрес у Bøjningsværkstedet? Цю дію неможливо скасувати."
  ],
  "Kommer snart": [
    "Coming soon",
    "Незабаром"
  ],
  " · kommer snart": [
    " · coming soon",
    " · незабаром"
  ],
  "Denne tilstand er endnu ikke klar. Prøv Fire former.": [
    "This mode is not ready yet. Try Four forms.",
    "Цей режим ще не готовий. Спробуйте «Чотири форми»."
  ],
  "en-ord": [
    "en-word",
    "рід en"
  ],
  "et-ord": [
    "et-word",
    "рід et"
  ],
  "ubestemt ental": [
    "indefinite singular",
    "невизначена однина"
  ],
  "bestemt ental": [
    "definite singular",
    "визначена однина"
  ],
  "ubestemt flertal": [
    "indefinite plural",
    "невизначена множина"
  ],
  "bestemt flertal": [
    "definite plural",
    "визначена множина"
  ],
  "Skriv formen: {form}.": [
    "Write the form: {form}.",
    "Напишіть форму: {form}."
  ],
  "Skriv {form}": [
    "Write {form}",
    "Напишіть: {form}"
  ],
  "Ental": [
    "Singular",
    "Однина"
  ],
  "Flertal": [
    "Plural",
    "Множина"
  ],
  "Ubestemt": [
    "Indefinite",
    "Невизначена форма"
  ],
  "Bestemt": [
    "Definite",
    "Визначена форма"
  ],
  "ental": [
    "singular",
    "однина"
  ],
  "flertal": [
    "plural",
    "множина"
  ],
  "bestemt": [
    "definite",
    "визначена форма"
  ],
  "ubestemt": [
    "indefinite",
    "невизначена форма"
  ],
  "Sæt i pressen": [
    "Press to check",
    "Перевірити форму"
  ],
  "Skriv tillægsordet i den rigtige form.": [
    "Write the adjective in its correct form.",
    "Напишіть прикметник у правильній формі."
  ],
  "Skriv tillægsordets form": [
    "Write the adjective form",
    "Напишіть форму прикметника"
  ],
  "Bøj": [
    "Inflect",
    "Змінити форму"
  ],
  "Byg navneordsgruppen — tryk på brikkerne i rigtig rækkefølge.": [
    "Build the noun phrase — select the tiles in the correct order.",
    "Складіть іменникову групу: виберіть плитки в правильному порядку."
  ],
  "artikel": [
    "Article",
    "Артикль"
  ],
  "tillægsord": [
    "Adjective",
    "Прикметник"
  ],
  "navneord": [
    "Noun",
    "Іменник"
  ],
  "plads": [
    "Slot",
    "Поле"
  ],
  "{slot} (tom)": [
    "{slot} (empty)",
    "{slot} (порожнє)"
  ],
  "{slot}: {word} — tryk for at fjerne": [
    "{slot}: {word} — select to remove",
    "{slot}: {word} — натисніть, щоб прибрати"
  ],
  "Gradbøj tillægsordet: grundform → komparativ → superlativ.": [
    "Compare the adjective: base form → comparative → superlative.",
    "Утворіть ступені порівняння прикметника: основна форма → вищий → найвищий ступінь."
  ],
  "grundform": [
    "Base form",
    "Основна форма"
  ],
  "komparativ": [
    "Comparative",
    "Вищий ступінь"
  ],
  "superlativ": [
    "Superlative",
    "Найвищий ступінь"
  ],
  "mellemrum": [
    "Blank",
    "Пропуск"
  ],
  "Forkert. Rigtigt svar: {answer}": [
    "Incorrect. Correct answer: {answer}",
    "Неправильно. Правильна відповідь: {answer}"
  ],
  "Rigtigt!": [
    "Correct!",
    "Правильно!"
  ],
  "Runden er færdig": [
    "Round complete",
    "Раунд завершено"
  ],
  "→ Problemer med navneordsformer? → En/Et-træner": [
    "→ Having trouble with noun forms? → En/Et-træner",
    "→ Складнощі з формами іменників? → En/Et-træner"
  ],
  "Bøjningsværkstedet: flertal, bestemt form og tillægsord": [
    "Bøjningsværkstedet: plural, definite form and adjectives",
    "Bøjningsværkstedet: множина, визначена форма та прикметники"
  ],
  "Bøjningsværkstedet samler de bøjninger, der hænger sammen med et dansk navneord, i ét gratis spil på A1–B2-niveau: flertal (en bil → biler), bestemt form (en bil → bilen) og tillægsordets endelse (en stor bil, et stort hus). Du øver også gradbøjning, altså hvordan et tillægsord ændrer sig fra stor til større og størst. Fordi de fire bøjninger hænger sammen, er det en fordel at træne dem samlet i stedet for hver for sig.": [
    "Bøjningsværkstedet combines inflection patterns associated with Danish nouns in one free A1–B2 game: plural (en bil → biler), definite form (en bil → bilen), and adjective endings (en stor bil, et stort hus). You also practise degrees of comparison: how an adjective changes from stor to større and størst. Because the four forms are related, it is useful to practise them together rather than separately.",
    "Bøjningsværkstedet об’єднує пов’язані з данським іменником форми в одній безкоштовній грі рівнів A1–B2: множину (en bil → biler), визначену форму (en bil → bilen) та закінчення прикметників (en stor bil, et stort hus). Ви також практикуєте ступені порівняння, тобто як прикметник змінюється від stor до større та størst. Оскільки чотири форми пов’язані, їх корисно вивчати разом, а не окремо."
  ],
  "Ofte stillede spørgsmål": [
    "Frequently asked questions",
    "Поширені запитання"
  ],
  "Hvorfor skal jeg lære flertal, bestemt form og tillægsord sammen?": [
    "Why learn the plural, definite form and adjectives together?",
    "Чому множину, визначену форму та прикметники варто вивчати разом?"
  ],
  "Alle fire bøjninger afhænger af, om ordet er en et-ord eller et en-ord, så det er lettere at lære mønstrene, når du ser dem i sammenhæng.": [
    "All four forms depend on whether the noun is an et-word or en-word, so the patterns are easier to learn in context.",
    "Усі чотири форми залежать від того, чи іменник належить до роду et або en, тому моделі легше вивчати в контексті."
  ],
  "Hvordan bøjer man et tillægsord på dansk?": [
    "How do you inflect an adjective in Danish?",
    "Як змінюються прикметники в данській?"
  ],
  "Tillægsordet følger navneordets køn og tal: en stor bil, et stort hus, og store biler i flertal.": [
    "Adjectives agree with the noun’s gender and number: en stor bil, et stort hus and store biler in the plural.",
    "Прикметник узгоджується з родом і числом іменника: en stor bil, et stort hus і store biler у множині."
  ],
  "Hvad er gradbøjning?": [
    "What are degrees of comparison?",
    "Що таке ступені порівняння?"
  ],
  "Det er, når et tillægsord ændrer form for at sammenligne: stor, større, størst.": [
    "An adjective changes form to make a comparison: stor, større, størst.",
    "Прикметник змінює форму для порівняння: stor, større, størst."
  ],
  "Hvilket niveau passer til Bøjningsværkstedet?": [
    "What level is Bøjningsværkstedet for?",
    "Для якого рівня призначена Bøjningsværkstedet?"
  ],
  "Spillet dækker A1 til B2, fra de mest almindelige mønstre til undtagelserne.": [
    "The game covers A1 to B2, from the most common patterns to exceptions.",
    "Гра охоплює рівні від A1 до B2: від найпоширеніших моделей до винятків."
  ],
  "Magiske Verber – øv bøjning af verber →": [
    "Magiske Verber – practise verb conjugation →",
    "Magiske Verber — попрактикуйте дієвідмінювання →"
  ]
});
  const notes={da:{},en:{},uk:{}};
  for(const rows of Object.values(root.BOEJNINGS_DATA||{}))for(const item of rows){
    if(!item.note)continue;
    const pair=root.BoejningTranslateNote?root.BoejningTranslateNote(item.note):null;
    notes.da[item.id]=item.note; notes.en[item.id]=pair?.[0]??null; notes.uk[item.id]=pair?.[1]??null;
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
  function computed(n,fn,a='textContent'){track(n,a,()=>{if(a==='textContent'){n.textContent=fn();n.lang=get();}else n.setAttribute(a,fn());});}
  function unbind(n,a){const v=bindings.get(n);if(v)delete v[a];}
  root.BoejningLocale={get,t,bind,note,noteText,paint,notes,pairs,unbind,computed};
})(typeof window==='undefined'?globalThis:window);
