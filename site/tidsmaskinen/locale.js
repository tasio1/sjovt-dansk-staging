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
  "Tidsmaskinen": [
    "Time machine",
    "Машина часу"
  ],
  "Tempo": [
    "Pace",
    "Темп"
  ],
  "Nutid eller datid?": [
    "Present or past tense?",
    "Теперішній чи минулий час?"
  ],
  "Datid eller perfektum?": [
    "Past tense or present perfect?",
    "Минулий час чи перфект?"
  ],
  "Før fortiden": [
    "Before the past",
    "Раніше в минулому"
  ],
  "Fremtidsværkstedet": [
    "Future workshop",
    "Майстерня майбутнього часу"
  ],
  "Modalcentralen": [
    "Modal verb centre",
    "Центр модальних дієслів"
  ],
  "Hvis-portalen": [
    "Conditional portal",
    "Портал умовних речень"
  ],
  "At eller ikke at?": [
    "At or no at?",
    "At чи без at?"
  ],
  "Aktiv eller passiv?": [
    "Active or passive voice?",
    "Активний чи пасивний стан?"
  ],
  "Kommandoværkstedet": [
    "Imperative workshop",
    "Майстерня наказового способу"
  ],
  "Træn verbernes former → Magiske verber": [
    "Practise verb forms → Magiske verber",
    "Попрактикуйте форми дієслів → Magiske verber"
  ],
  "Træn ordstilling → Ordstillingsdetektiven": [
    "Practise word order → Ordstillingsdetektiven",
    "Попрактикуйте порядок слів → Ordstillingsdetektiven"
  ],
  "Træn bindeord → Konjunktion Crush": [
    "Practise linking words → Konjunktion Crush",
    "Попрактикуйте сполучники → Konjunktion Crush"
  ],
  "Nulstil al fremgang i Tidsmaskinen? Det kan ikke fortrydes.": [
    "Reset all progress in Tidsmaskinen? This cannot be undone.",
    "Скинути весь прогрес у Tidsmaskinen? Цю дію неможливо скасувати."
  ],
  "Datid": [
    "Past",
    "Минуле"
  ],
  "Nu": [
    "Now",
    "Зараз"
  ],
  "Fremtid": [
    "Future",
    "Майбутнє"
  ],
  "Start": [
    "Start",
    "Початок"
  ],
  "Slut": [
    "End",
    "Кінець"
  ],
  "Tidspunkt": [
    "Point in time",
    "Момент часу"
  ],
  "Først": [
    "First",
    "Спочатку"
  ],
  "Så": [
    "Then",
    "Потім"
  ],
  "stadig sandt": [
    "still true",
    "досі актуально"
  ],
  "første hændelse": [
    "first event",
    "перша подія"
  ],
  "anden hændelse": [
    "second event",
    "друга подія"
  ],
  "Aktivt: igangværende, fra datid til nu": [
    "Active: ongoing, from the past to now",
    "Активно: триває від минулого донині"
  ],
  "Aktivt: afsluttet i datid": [
    "Active: completed in the past",
    "Активно: завершено в минулому"
  ],
  "Aktivt: den første hændelse (pluskvamperfektum)": [
    "Active: the first event (past perfect)",
    "Активно: перша подія (плюсквамперфект)"
  ],
  "Fremtid (nutid bruges om det planlagte)": [
    "Future (present tense for plans)",
    "Майбутнє (теперішній час для планів)"
  ],
  "Nu (gælder altid)": [
    "Now (always true)",
    "Зараз (завжди актуально)"
  ],
  "Nutid bruges om fortiden": [
    "Present tense used for the past",
    "Теперішній час для минулого"
  ],
  "Nu og Fremtid (åben betingelse)": [
    "Now and future (open condition)",
    "Зараз і майбутнє (відкрита умова)"
  ],
  "Nu (tænkt situation)": [
    "Now (hypothetical situation)",
    "Зараз (уявна ситуація)"
  ],
  "Datid (det skete ikke)": [
    "Past (did not happen)",
    "Минуле (не відбулося)"
  ],
  "Datid og Nu (betingelse i fortiden, følge nu)": [
    "Past and now (past condition, present consequence)",
    "Минуле й сьогодення (умова в минулому, наслідок зараз)"
  ],
  "Ingen at": [
    "No at",
    "Без at"
  ],
  "At": [
    "At",
    "At"
  ],
  "For at": [
    "For at",
    "For at"
  ],
  "Ved at": [
    "Ved at",
    "Ved at"
  ],
  "Til at": [
    "Til at",
    "Til at"
  ],
  "Andre": [
    "Other",
    "Інші"
  ],
  "infinitiv uden at": [
    "infinitive without at",
    "інфінітив без at"
  ],
  "at + infinitiv": [
    "at + infinitive",
    "at + інфінітив"
  ],
  "fast forbindelse": [
    "fixed expression",
    "сталий вираз"
  ],
  "for at": [
    "for at",
    "for at"
  ],
  "ved at": [
    "ved at",
    "ved at"
  ],
  "til at": [
    "til at",
    "til at"
  ],
  "uden at": [
    "uden at",
    "uden at"
  ],
  "Aktiv": [
    "Active",
    "Активний стан"
  ],
  "S-passiv": [
    "S-passive",
    "Пасив із -s"
  ],
  "Blive": [
    "Blive",
    "Blive"
  ],
  "blive-passiv": [
    "blive-passive",
    "Пасив із blive"
  ],
  "tilstand (resultat)": [
    "state (result)",
    "стан (результат)"
  ],
  "s-passiv": [
    "s-passive",
    "пасив із -s"
  ],
  "s-form": [
    "s-form",
    "форма з -s"
  ],
  "ikke passiv": [
    "not passive",
    "не пасив"
  ],
  "aktiv": [
    "active",
    "активний стан"
  ],
  "Bydeform": [
    "Imperative",
    "Наказовий спосіб"
  ],
  "Aktivt: bydeform (du henvender dig direkte)": [
    "Active: imperative (addressing someone directly)",
    "Активно: наказовий спосіб (пряме звертання до когось)"
  ],
  "Aktivt: {detail}": [
    "Active: {detail}",
    "Активно: {detail}"
  ],
  "Konstruktion: {detail}": [
    "Construction: {detail}",
    "Конструкція: {detail}"
  ],
  "Oversigt: {zones}.": [
    "Overview: {zones}.",
    "Огляд: {zones}."
  ],
  "Tidslinje med datid, nu og fremtid.": [
    "Timeline with past, present and future.",
    "Часова шкала: минуле, теперішнє та майбутнє."
  ],
  "Begynder: {start}. Gælder stadig nu.": [
    "Starts: {start}. Still applies now.",
    "Початок: {start}. Досі актуально."
  ],
  "Afsluttet i fortiden: {start}{end}.": [
    "Completed in the past: {start}{end}.",
    "Завершено в минулому: {start}{end}."
  ],
  " til {end}": [
    " to {end}",
    " до {end}"
  ],
  "To hændelser i fortiden. Først: {start}. Så: {end}.": [
    "Two past events. First: {start}. Then: {end}.",
    "Дві події в минулому. Спочатку: {start}. Потім: {end}."
  ],
  "Ingen opgaver på dette niveau": [
    "No exercises at this level",
    "На цьому рівні немає завдань"
  ],
  "Træning": [
    "Practice",
    "Тренування"
  ],
  "Med tid": [
    "Timed",
    "На час"
  ],
  "Åbner efter {n} rigtige svar": [
    "Unlocks after {n} correct answers",
    "Відкриється після {n} правильних відповідей"
  ],
  "Med tid, åbner efter {n} rigtige svar": [
    "Timed, unlocks after {n} correct answers",
    "На час: відкриється після {n} правильних відповідей"
  ],
  "Der er ingen opgaver til dette valg. Vælg et andet niveau.": [
    "There are no exercises for this selection. Choose another level.",
    "Для цього вибору немає завдань. Виберіть інший рівень."
  ],
  "Læs tidslinjen, og vælg formen.": [
    "Read the timeline and choose the form.",
    "Прочитайте часову шкалу й виберіть форму."
  ],
  "Tiden er gået.": [
    "Time is up.",
    "Час вичерпано."
  ],
  "Tiden er gået. Rigtigt svar: {answer}. {note}": [
    "Time is up. Correct answer: {answer}. {note}",
    "Час вичерпано. Правильна відповідь: {answer}. {note}"
  ],
  "også:": [
    "also:",
    "також:"
  ],
  "Byg hele sætningen.": [
    "Build the whole sentence.",
    "Складіть повне речення."
  ],
  "Sæt ordene i rækkefølge": [
    "Put the words in order",
    "Розташуйте слова в правильному порядку"
  ],
  "Din sætning": [
    "Your sentence",
    "Ваше речення"
  ],
  "Ord": [
    "Words",
    "Слова"
  ],
  "Tjek": [
    "Check",
    "Перевірити"
  ],
  "Svarmuligheder, felt {i} af {n}": [
    "Answer options, field {i} of {n}",
    "Варіанти відповіді, поле {i} із {n}"
  ],
  "Tidsmaskinen: øv danske tider i sammenhæng": [
    "Tidsmaskinen: practise Danish tenses in context",
    "Tidsmaskinen: практикуйте данські часи в контексті"
  ],
  "Tidsmaskinen sender dig gennem tidslinjen med gratis øvelser på A2–C1-niveau. I stedet for at bøje verber isoleret vælger du den rigtige tid i en hel sammenhæng: nutid eller datid, førnutid, førdatid og fremtid, samt modalverber som kan, skal og vil. Fordi dansk ikke har én fast fremtidsform, træner du også, hvornår man bruger nutid med et tidsord, skal til planer, og kommer til at til gæt om fremtiden.": [
    "Travel along the timeline in Tidsmaskinen with free A2–C1 exercises. Instead of conjugating verbs in isolation, choose the correct tense in context: present, past, present perfect, past perfect and future, and modal verbs such as kan, skal and vil. Danish has no single fixed future form, so practise present tense with a time expression, skal for plans, and kommer til at for future predictions.",
    "Подорожуйте часовою шкалою в Tidsmaskinen із безкоштовними вправами рівнів A2–C1. Замість дієвідмінювання поза контекстом вибирайте потрібний час у реченні: теперішній, минулий, перфект, плюсквамперфект і майбутній, а також модальні дієслова на кшталт kan, skal та vil. У данській немає єдиної сталої форми майбутнього часу, тому практикуйте теперішній час із зазначенням часу, skal для планів і kommer til at для прогнозів."
  ],
  "Ofte stillede spørgsmål": [
    "Frequently asked questions",
    "Поширені запитання"
  ],
  "Hvordan dannes fremtid på dansk?": [
    "How is the future expressed in Danish?",
    "Як виразити майбутній час данською?"
  ],
  "Ofte med nutid og et tidsord (I morgen arbejder jeg), ellers med skal til planer (Jeg skal til Aarhus) eller kommer til at til gæt (Det kommer til at regne).": [
    "Often with present tense and a time expression (I morgen arbejder jeg), or with skal for plans (Jeg skal til Aarhus) or kommer til at for predictions (Det kommer til at regne).",
    "Часто теперішнім часом із зазначенням часу (I morgen arbejder jeg), або за допомогою skal для планів (Jeg skal til Aarhus) чи kommer til at для прогнозів (Det kommer til at regne)."
  ],
  "Hvornår bruger man datid, og hvornår førnutid?": [
    "When do you use past tense and present perfect?",
    "Коли вживати минулий час, а коли перфект?"
  ],
  "Datid bruges om noget afsluttet på et bestemt tidspunkt (i går, sidste år), mens førnutid bruges, når det stadig har betydning nu, eller det er en oplevelse uden bestemt tidspunkt.": [
    "Use past tense for something completed at a specific time (i går, sidste år), and present perfect when it still matters now or is an experience without a specific time.",
    "Минулий час вживають для того, що завершилося в конкретний момент (i går, sidste år), а перфект — коли це досі має значення або йдеться про досвід без зазначення часу."
  ],
  "Hvad er modalverber?": [
    "What are modal verbs?",
    "Що таке модальні дієслова?"
  ],
  "Hjælpeverber som kan, skal, vil og må, der ændrer betydningen af hovedverbet og har deres egne bøjningsmønstre.": [
    "Auxiliary verbs such as kan, skal, vil and må that change the meaning of the main verb and have their own conjugation patterns.",
    "Допоміжні дієслова, як-от kan, skal, vil та må, які змінюють значення основного дієслова й мають власні схеми дієвідмінювання."
  ],
  "Hvilket niveau er Tidsmaskinen til?": [
    "What level is Tidsmaskinen for?",
    "Для якого рівня призначена Tidsmaskinen?"
  ],
  "Spillet spænder fra A2 til C1, fra de grundlæggende tider til de mere avancerede sammenhænge.": [
    "The game covers A2 to C1, from basic tenses to more advanced contexts.",
    "Гра охоплює рівні від A2 до C1: від базових часів до складніших контекстів."
  ],
  "Read the guide in English: Danish verb tenses →": [
    "Read the guide in English: Danish verb tenses →",
    "Прочитайте посібник англійською: часи дієслів у данській →"
  ],
  "Magiske Verber – øv bøjning af verber →": [
    "Magiske Verber – practise verb conjugation →",
    "Magiske Verber — попрактикуйте дієвідмінювання →"
  ],
  "Sætningsmaskinen – øv ledsætninger →": [
    "Sætningsmaskinen – practise subordinate clauses →",
    "Sætningsmaskinen — попрактикуйте підрядні речення →"
  ]
});
  const notes={da:{},en:{},uk:{}};
  for(const rows of Object.values(root.TIDS_DATA||{}))for(const item of rows){
    if(!item.note)continue;
    notes.da[item.id]=item.note;
    notes.en[item.id]=(root.TidsLocaleNotes?.[item.note]||[])[0]??null;
    notes.uk[item.id]=(root.TidsLocaleNotes?.[item.note]||[])[1]??null;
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
  root.TidsLocale={get,t,bind,note,noteText,paint,notes,pairs,unbind,computed};
})(typeof window==='undefined'?globalThis:window);
