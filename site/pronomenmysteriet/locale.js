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
  "Pronomenmysteriet": [
    "The pronoun mystery",
    "Загадка займенників"
  ],
  "Opklar sagen: hvem peger ordet på?": [
    "Solve the case: who does the word refer to?",
    "Розкрийте справу: на кого вказує слово?"
  ],
  "Subjekt eller objekt": [
    "Subject or object",
    "Підмет чи додаток"
  ],
  "Min, mit eller mine": [
    "Min, mit or mine",
    "Min, mit чи mine"
  ],
  "Sin eller hans?": [
    "Sin or hans?",
    "Sin чи hans?"
  ],
  "Den, det eller de?": [
    "Den, det or de?",
    "Den, det чи de?"
  ],
  "Nogen, nogle eller noget?": [
    "Nogen, nogle or noget?",
    "Nogen, nogle чи noget?"
  ],
  "Demonstrativsporet": [
    "Demonstrative pronouns",
    "Вказівні займенники"
  ],
  "Træn sætningsled → Ordstillingsdetektiven": [
    "Practise sentence parts → Ordstillingsdetektiven",
    "Попрактикуйте члени речення → Ordstillingsdetektiven"
  ],
  "Usikker på en- og et-ord? → En/Et-træner": [
    "Not sure about en- and et-words? → En/Et-træner",
    "Не впевнені щодо слів роду en або et? → En/Et-træner"
  ],
  "Træn mængdeord → Bøjningsværkstedet": [
    "Practise quantity words → Bøjningsværkstedet",
    "Попрактикуйте слова кількості → Bøjningsværkstedet"
  ],
  "Træn bøjning → Bøjningsværkstedet": [
    "Practise inflection → Bøjningsværkstedet",
    "Попрактикуйте словозміну → Bøjningsværkstedet"
  ],
  "Der er ingen opgaver til dette valg. Vælg et andet niveau.": [
    "There are no exercises for this selection. Choose another level.",
    "Для цього вибору немає завдань. Виберіть інший рівень."
  ],
  "Hvem ejer hvad": [
    "Who owns what",
    "Кому що належить"
  ],
  "Subjekt": [
    "Subject",
    "Підмет"
  ],
  "Ejer": [
    "Owner",
    "Власник"
  ],
  "Ejet": [
    "Possession",
    "Що належить"
  ],
  "Sag {n} · {mode}": [
    "Case {n} · {mode}",
    "Справа {n} · {mode}"
  ],
  "Sagen er afsluttet": [
    "Case solved",
    "Справу завершено"
  ],
  "Pronomenmysteriet: øv danske pronominer": [
    "Pronomenmysteriet: practise Danish pronouns",
    "Pronomenmysteriet: практикуйте данські займенники"
  ],
  "Pronomenmysteriet gør pronominer til en detektivsag: gratis øvelser på A2–B2-niveau, hvor du opklarer, hvilket ord der passer. Du træner jeg eller mig, min, mit eller mine, og det drilske sin eller hans, hvor kun sammenhængen afslører det rigtige svar. Du øver også den, det eller de, og forskellen på nogen, nogle og noget. Hver opgave er en lille sag, du skal løse ved at læse sætningen omhyggeligt.": [
    "Pronomenmysteriet turns pronouns into detective cases: free A2–B2 exercises where you work out which word fits. Practise jeg or mig, min, mit or mine, and the tricky sin or hans, where only the context reveals the right answer. You also practise den, det or de and the difference between nogen, nogle and noget. Each exercise is a little case to solve by reading the sentence carefully.",
    "Pronomenmysteriet перетворює займенники на детективні справи: у безкоштовних вправах рівня A2–B2 ви з’ясовуєте, яке слово підходить. Практикуйте jeg або mig, min, mit або mine та складний вибір sin чи hans, де лише контекст підказує правильну відповідь. Також тренуйте den, det або de та розрізняйте nogen, nogle і noget. Кожне завдання — невелика справа, яку потрібно розкрити, уважно прочитавши речення."
  ],
  "Ofte stillede spørgsmål": [
    "Frequently asked questions",
    "Поширені запитання"
  ],
  "Hvornår bruger man sin i stedet for hans?": [
    "When do you use sin instead of hans?",
    "Коли вживати sin замість hans?"
  ],
  "Sin bruges, når noget tilhører sætningens eget subjekt, og subjektet er han, hun, den, det eller et navn: Peter vasker sin bil betyder hans egen bil.": [
    "Use sin when something belongs to the sentence’s own subject, and the subject is han, hun, den, det or a name: Peter vasker sin bil means his own car.",
    "Вживайте sin, коли щось належить власне підмету речення, а підмет — han, hun, den, det або ім’я: Peter vasker sin bil означає його власну машину."
  ],
  "Hvad er forskellen på nogen og nogle?": [
    "What is the difference between nogen and nogle?",
    "Яка різниця між nogen та nogle?"
  ],
  "I skrift betyder nogle noget i positive udsagn (Jeg har nogle venner), mens nogen betyder noget i spørgsmål og benægtelser (Har du nogen børn?) eller nogen som person.": [
    "In writing, nogle means some in positive statements (Jeg har nogle venner), while nogen means any in questions and negatives (Har du nogen børn?) or someone when referring to a person.",
    "У писемному мовленні nogle означає невизначену кількість у стверджувальних реченнях (Jeg har nogle venner), а nogen — невизначену кількість у запитаннях і запереченнях (Har du nogen børn?) або невизначену особу."
  ],
  "Hvornår er det den, og hvornår det?": [
    "When do you use den and when det?",
    "Коли вживати den, а коли det?"
  ],
  "Det følger navneordets køn: den for en-ord (bilen – den) og det for et-ord (huset – det).": [
    "It follows the noun’s gender: den for en-words (bilen – den) and det for et-words (huset – det).",
    "Форма залежить від роду іменника: den для слів роду en (bilen – den), det для слів роду et (huset – det)."
  ],
  "Hvilket niveau er Pronomenmysteriet til?": [
    "What level is Pronomenmysteriet for?",
    "Для якого рівня призначена Pronomenmysteriet?"
  ],
  "Spillet passer til A2–B2-niveau, fra de grundlæggende pronominer til de svære sin/hans-sager.": [
    "The game suits A2–B2, from basic pronouns to challenging sin/hans cases.",
    "Гра підходить для рівнів A2–B2: від основних займенників до складних завдань із sin/hans."
  ],
  "Read the guide in English: Danish pronouns →": [
    "Read the guide in English: Danish pronouns →",
    "Прочитайте посібник англійською: данські займенники →"
  ],
  "Ordstillingsdetektiven – øv dansk ordstilling →": [
    "Ordstillingsdetektiven – practise Danish word order →",
    "Ordstillingsdetektiven — попрактикуйте порядок слів у данській →"
  ]
});
  const polishPairs={
  "Tal og tid": "Liczby i czas",
  "Klokken, tal, årstal og datoer – på dansk.": "Ucz się mówić o godzinie, liczbach, latach i datach po duńsku.",
  "Nulstil fremskridt": "Zresetuj postępy",
  "NULSTIL": "RESETUJ",
  "Spil": "Graj",
  "Tilstand": "Tryb",
  "Emne": "Temat",
  "Niveau": "Poziom",
  "Tilbage til start": "Powrót do startu",
  "Tilbage": "Wstecz",
  "Klokken": "Podawanie godziny",
  "Tal": "Liczby",
  "Årstal og ordenstal": "Lata i liczebniki porządkowe",
  "Aflæs uret": "Odczytaj zegar",
  "Find uret": "Znajdź zegar",
  "Digitalt ur": "Zegar cyfrowy",
  "Bosskamp 50–99": "Walka z bossem 50–99",
  "Hundreder": "Setki",
  "Årstal": "Lata",
  "Ordenstal": "Liczebniki porządkowe",
  "Datoer": "Daty",
  "Priser": "Ceny",
  "Alle": "Wszystkie",
  "Usikker på en og et? → En/Et-træner": "Nie jesteś pewny en i et? → En/Et-træner",
  "Vil du nulstille alle fremskridt? Det kan ikke fortrydes.": "Czy chcesz zresetować wszystkie postępy? Tej czynności nie można cofnąć.",
  "Fremskridt nulstillet.": "Postępy zresetowane.",
  "Der er ingen opgaver til dette valg. Vælg et andet emne eller niveau.": "Brak zadań dla tego wyboru. Wybierz inny temat lub poziom.",
  "← TILBAGE": "← WSTECZ",
  "Opgave": "Zadanie",
  "Opgave {n} · {mode}": "Zadanie {n} · {mode}",
  "Hvad er klokken?": "Która jest godzina?",
  "Find det rigtige ur.": "Znajdź właściwy zegar.",
  "Hvilket ord passer til tallet?": "Które słowo pasuje do liczby?",
  "Skriv tallet med bogstaver.": "Zapisz liczbę słownie.",
  "Skriv tallet med cifre.": "Zapisz liczbę cyframi.",
  "Vælg, hvordan årstallet siges.": "Wybierz, jak wymawia się ten rok.",
  "Skriv årstallet med cifre.": "Zapisz rok cyframi.",
  "Vælg ordenstallet.": "Wybierz liczebnik porządkowy.",
  "Vælg det rigtige ordenstal.": "Wybierz właściwy liczebnik porządkowy.",
  "Vælg, hvordan datoen siges.": "Wybierz, jak wymawia się tę datę.",
  "Vælg, hvordan prisen siges.": "Wybierz, jak wymawia się tę cenę.",
  "Skriv prisen med cifre.": "Zapisz cenę cyframi.",
  "Analogt ur. Opgaven er visuel; vælg Digitalt ur for en tekstversion.": "Zegar analogowy. To zadanie jest wizualne; wybierz Zegar cyfrowy, aby uzyskać wersję tekstową.",
  "tomt felt": "puste pole",
  "Lyt til opgaven": "Odsłuchaj zadanie",
  "Lyt til det rigtige svar": "Odsłuchaj poprawną odpowiedź",
  "ingen dansk stemme fundet på denne enhed": "Nie znaleziono duńskiego głosu na tym urządzeniu",
  "Svarmuligheder": "Opcje odpowiedzi",
  "Svar {n}: ur {time}": "Odpowiedź {n}: zegar {time}",
  "Rigtigt.": "Poprawnie.",
  "Forkert. Rigtigt svar: {answer}. {note}": "Niepoprawnie. Poprawna odpowiedź: {answer}. {note}",
  "Dit svar": "Twoja odpowiedź",
  "Svar": "Odpowiedz",
  "Skriv et svar.": "Wpisz odpowiedź.",
  "Rigtigt svar:": "Poprawna odpowiedź:",
  "Du skrev: {answer}": "Wpisano: {answer}",
  "Videre": "Dalej",
  "Runden er slut": "Runda zakończona",
  "Rigtige": "Poprawne",
  "Præcision": "Dokładność",
  "Øv disse igen": "Przećwicz je ponownie",
  "Spil igen": "Zagraj ponownie",
  "Gentag fejl": "Przećwicz błędne odpowiedzi",
  "Til start": "Do startu",
  "Øv videre": "Ćwicz dalej",
  "En/Et-træner – øv en eller et →": "En/Et-træner – ćwicz en lub et →",
  "Tidsmaskinen – øv tider på dansk →": "Tidsmaskinen – ćwicz czasy w języku duńskim →",
  "Pronomenmysteriet": "Tajemnica zaimków",
  "Opklar sagen: hvem peger ordet på?": "Rozwiąż zagadkę: do kogo odnosi się to słowo?",
  "Subjekt eller objekt": "Podmiot czy dopełnienie",
  "Min, mit eller mine": "Min, mit czy mine",
  "Sin eller hans?": "Sin czy hans?",
  "Den, det eller de?": "Den, det czy de?",
  "Nogen, nogle eller noget?": "Nogen, nogle czy noget?",
  "Demonstrativsporet": "Zaimki wskazujące",
  "Træn sætningsled → Ordstillingsdetektiven": "Przećwicz części zdania → Ordstillingsdetektiven",
  "Usikker på en- og et-ord? → En/Et-træner": "Nie wiesz, kiedy użyć en lub et? → En/Et-træner",
  "Træn mængdeord → Bøjningsværkstedet": "Przećwicz wyrażenia ilościowe → Bøjningsværkstedet",
  "Træn bøjning → Bøjningsværkstedet": "Przećwicz odmianę wyrazów → Bøjningsværkstedet",
  "Der er ingen opgaver til dette valg. Vælg et andet niveau.": "Dla tego wyboru nie ma zadań. Wybierz inny poziom.",
  "Hvem ejer hvad": "Do kogo co należy?",
  "Subjekt": "Podmiot",
  "Ejer": "Właściciel",
  "Ejet": "Przedmiot posiadania",
  "Sag {n} · {mode}": "Sprawa {n} · {mode}",
  "Sagen er afsluttet": "Sprawa rozwiązana",
  "Pronomenmysteriet: øv danske pronominer": "Pronomenmysteriet: przećwicz duńskie zaimki",
  "Pronomenmysteriet gør pronominer til en detektivsag: gratis øvelser på A2–B2-niveau, hvor du opklarer, hvilket ord der passer. Du træner jeg eller mig, min, mit eller mine, og det drilske sin eller hans, hvor kun sammenhængen afslører det rigtige svar. Du øver også den, det eller de, og forskellen på nogen, nogle og noget. Hver opgave er en lille sag, du skal løse ved at læse sætningen omhyggeligt.": "W grze Pronomenmysteriet zaimki stają się detektywistycznymi zagadkami. Dzięki bezpłatnym ćwiczeniom na poziomie A2–B2 dowiesz się, które słowo pasuje do zdania. Przećwiczysz jeg lub mig, min, mit lub mine oraz trudny wybór między sin i hans, gdzie tylko kontekst wskazuje właściwą odpowiedź. Przećwiczysz również den, det i de oraz różnice między nogen, nogle i noget. Każde zadanie to mała sprawa, którą rozwiążesz, uważnie czytając zdanie.",
  "Ofte stillede spørgsmål": "Najczęściej zadawane pytania",
  "Hvornår bruger man sin i stedet for hans?": "Kiedy używa się sin zamiast hans?",
  "Sin bruges, når noget tilhører sætningens eget subjekt, og subjektet er han, hun, den, det eller et navn: Peter vasker sin bil betyder hans egen bil.": "Użyj sin, gdy coś należy do podmiotu tego samego zdania, a podmiotem jest han, hun, den, det lub imię: Peter vasker sin bil oznacza, że Peter myje swój własny samochód.",
  "Hvad er forskellen på nogen og nogle?": "Jaka jest różnica między nogen a nogle?",
  "I skrift betyder nogle noget i positive udsagn (Jeg har nogle venner), mens nogen betyder noget i spørgsmål og benægtelser (Har du nogen børn?) eller nogen som person.": "W języku pisanym nogle oznacza nieokreśloną liczbę osób lub rzeczy w zdaniach twierdzących (Jeg har nogle venner), a nogen wyraża nieokreśloną liczbę w pytaniach i przeczeniach (Har du nogen børn?) lub oznacza nieokreśloną osobę.",
  "Hvornår er det den, og hvornår det?": "Kiedy używa się den, a kiedy det?",
  "Det følger navneordets køn: den for en-ord (bilen – den) og det for et-ord (huset – det).": "Forma zależy od rodzaju rzeczownika: den dla rzeczowników rodzaju wspólnego en (bilen – den), a det dla rodzaju nijakiego et (huset – det).",
  "Hvilket niveau er Pronomenmysteriet til?": "Jaki jest poziom gry Pronomenmysteriet?",
  "Spillet passer til A2–B2-niveau, fra de grundlæggende pronominer til de svære sin/hans-sager.": "Gra jest przeznaczona dla osób na poziomie A2–B2: od podstawowych zaimków po trudniejsze zagadki z sin i hans.",
  "Read the guide in English: Danish pronouns →": "Przeczytaj po angielsku: przewodnik po duńskich zaimkach →",
  "Ordstillingsdetektiven – øv dansk ordstilling →": "Ordstillingsdetektiven – przećwicz duński szyk wyrazów →"
};
  for(const key of Object.keys(pairs))pairs[key].push(polishPairs[key]);
  const notes={da:{},en:{},uk:{},pl:{}};
  for(const rows of Object.values(root.PRONOMEN_DATA||{}))for(const item of rows){
    if(!item.note)continue;
    notes.da[item.id]=item.note;
    notes.en[item.id]=(root.PronomenLocaleNotes?.[item.note]||[])[0]??null;
    notes.uk[item.id]=(root.PronomenLocaleNotes?.[item.note]||[])[1]??null;
    notes.pl[item.id]=(root.PronomenLocaleNotes?.[item.note]||[])[2]??null;
  }
  function get(){const s=root.Sjovt;const l=s&&s.locale&&s.locale.get();return l==='en'||l==='uk'||l==='pl'?l:'da';}
  function t(s,vars={},lang=get()){return (lang==='da'?s:((pairs[s]||[])[lang==='pl'?2:lang==='uk'?1:0]||s)).replace(/\{(\w+)\}/g,(_,k)=>typeof vars[k]==='function'?vars[k]():vars[k]??'');}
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
  function gloss(node,item){track(node,'gloss',()=>{const l=get(),g=root.PronomenLocaleGloss?.[item.id]; const translated=(l==='uk'||l==='pl')&&g?.source===item.gloss_en&&g[l]; node.textContent=translated||item.gloss_en; node.lang=translated?l:'en';});}
  function unbind(n,a){const v=bindings.get(n);if(v)delete v[a];}
  root.PronomenLocale={get,t,bind,note,noteText,paint,notes,pairs,unbind,computed,gloss};
})(typeof window==='undefined'?globalThis:window);
