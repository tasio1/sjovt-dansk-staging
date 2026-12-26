/* Translation catalog for Danish learning support; source data is untouched. */
(function(root){
'use strict';
  const pairs = {
    'Tal og tid':['Numbers and time','Числа й час','Liczby i czas'],
    'Klokken, tal, årstal og datoer – på dansk.':['Tell time, read numbers, years and dates in Danish.','Вчіться називати час, числа, роки й дати данською.','Ucz się mówić o godzinie, liczbach, latach i datach po duńsku.'],
    'Nulstil fremskridt':['Reset progress','Скинути прогрес','Zresetuj postępy'],
    'NULSTIL':['RESET','СКИНУТИ','RESETUJ'],
    'Spil':['Play','Грати','Graj'],
    'Tilstand':['Mode','Режим','Tryb'],
    'Emne':['Topic','Тема','Temat'],
    'Niveau':['Level','Рівень','Poziom'],
    'Tilbage til start':['Back to start','На початок','Powrót do startu'],
    'Tilbage':['Back','Назад','Wstecz'],
    'Klokken':['Telling the time','Час','Podawanie godziny'],
    'Tal':['Numbers','Числа','Liczby'],
    'Årstal og ordenstal':['Years and ordinal numbers','Роки й порядкові числівники','Lata i liczebniki porządkowe'],
    'Aflæs uret':['Read the clock','Визначте час за годинником','Odczytaj zegar'],
    'Find uret':['Find the clock','Знайдіть годинник','Znajdź zegar'],
    'Digitalt ur':['Digital clock','Цифровий годинник','Zegar cyfrowy'],
    'Bosskamp 50–99':['Boss challenge 50–99','Випробування 50–99','Walka z bossem 50–99'],
    'Hundreder':['Hundreds','Сотні','Setki'],
    'Årstal':['Years','Роки','Lata'],
    'Ordenstal':['Ordinal numbers','Порядкові числівники','Liczebniki porządkowe'],
    'Datoer':['Dates','Дати','Daty'],
    'Priser':['Prices','Ціни','Ceny'],
    'Alle':['All','Усі','Wszystkie'],
    'Usikker på en og et? → En/Et-træner':['Not sure about en and et? → En/Et-træner','Не впевнені щодо en та et? → En/Et-træner','Nie jesteś pewny en i et? → En/Et-træner'],
    'Vil du nulstille alle fremskridt? Det kan ikke fortrydes.':['Reset all progress? This cannot be undone.','Скинути весь прогрес? Цю дію неможливо скасувати.','Czy chcesz zresetować wszystkie postępy? Tej czynności nie można cofnąć.'],
    'Fremskridt nulstillet.':['Progress reset.','Прогрес скинуто.','Postępy zresetowane.'],
    'Der er ingen opgaver til dette valg. Vælg et andet emne eller niveau.':['There are no exercises for this selection. Choose another topic or level.','Для цього вибору немає завдань. Виберіть іншу тему або рівень.','Brak zadań dla tego wyboru. Wybierz inny temat lub poziom.'],
    '← TILBAGE':['← BACK','← НАЗАД','← WSTECZ'],
    'Opgave':['Exercise','Завдання','Zadanie'],
    'Opgave {n} · {mode}':['Exercise {n} · {mode}','Завдання {n} · {mode}','Zadanie {n} · {mode}'],
    'Hvad er klokken?':['What time is it?','Котра година?','Która jest godzina?'],
    'Find det rigtige ur.':['Find the correct clock.','Знайдіть годинник із правильним часом.','Znajdź właściwy zegar.'],
    'Hvilket ord passer til tallet?':['Which word matches the number?','Яке слово відповідає числу?','Które słowo pasuje do liczby?'],
    'Skriv tallet med bogstaver.':['Write the number in words.','Напишіть число словами.','Zapisz liczbę słownie.'],
    'Skriv tallet med cifre.':['Write the number in digits.','Запишіть число цифрами.','Zapisz liczbę cyframi.'],
    'Vælg, hvordan årstallet siges.':['Choose how to say the year.','Виберіть, як назвати рік.','Wybierz, jak wymawia się ten rok.'],
    'Skriv årstallet med cifre.':['Write the year in digits.','Запишіть рік цифрами.','Zapisz rok cyframi.'],
    'Vælg ordenstallet.':['Choose the ordinal number.','Виберіть порядковий числівник.','Wybierz liczebnik porządkowy.'],
    'Vælg det rigtige ordenstal.':['Choose the correct ordinal number.','Виберіть правильний порядковий числівник.','Wybierz właściwy liczebnik porządkowy.'],
    'Vælg, hvordan datoen siges.':['Choose how to say the date.','Виберіть, як назвати дату.','Wybierz, jak wymawia się tę datę.'],
    'Vælg, hvordan prisen siges.':['Choose how to say the price.','Виберіть, як назвати ціну.','Wybierz, jak wymawia się tę cenę.'],
    'Skriv prisen med cifre.':['Write the price in digits.','Запишіть ціну цифрами.','Zapisz cenę cyframi.'],
    'Analogt ur. Opgaven er visuel; vælg Digitalt ur for en tekstversion.':['Analogue clock. This exercise is visual; choose Digital clock for a text version.','Аналоговий годинник. Це візуальне завдання; виберіть «Цифровий годинник», щоб отримати текстовий варіант.','Zegar analogowy. To zadanie jest wizualne; wybierz Zegar cyfrowy, aby uzyskać wersję tekstową.'],
    'tomt felt':['Blank field','Порожнє поле','puste pole'],
    'Lyt til opgaven':['Listen to the exercise','Прослухати завдання','Odsłuchaj zadanie'],
    'Lyt til det rigtige svar':['Listen to the correct answer','Прослухати правильну відповідь','Odsłuchaj poprawną odpowiedź'],
    'ingen dansk stemme fundet på denne enhed':['No Danish voice found on this device','На цьому пристрої не знайдено данського голосу','Nie znaleziono duńskiego głosu na tym urządzeniu'],
    'Svarmuligheder':['Answer options','Варіанти відповіді','Opcje odpowiedzi'],
    'Svar {n}: ur {time}':['Answer {n}: clock {time}','Відповідь {n}: годинник {time}','Odpowiedź {n}: zegar {time}'],
    'Rigtigt.':['Correct.','Правильно.','Poprawnie.'],
    'Forkert. Rigtigt svar: {answer}. {note}':['Incorrect. Correct answer: {answer}. {note}','Неправильно. Правильна відповідь: {answer}. {note}','Niepoprawnie. Poprawna odpowiedź: {answer}. {note}'],
    'Dit svar':['Your answer','Ваша відповідь','Twoja odpowiedź'],
    'Svar':['Answer','Відповісти','Odpowiedz'],
    'Skriv et svar.':['Enter an answer.','Введіть відповідь.','Wpisz odpowiedź.'],
    'Rigtigt svar:':['Correct answer:','Правильна відповідь:','Poprawna odpowiedź:'],
    'Du skrev: {answer}':['You wrote: {answer}','Ви написали: {answer}','Wpisano: {answer}'],
    'Videre':['Next','Далі','Dalej'],
    'Runden er slut':['Round complete','Раунд завершено','Runda zakończona'],
    'Rigtige':['Correct','Правильні відповіді','Poprawne'],
    'Præcision':['Accuracy','Точність','Dokładność'],
    'Øv disse igen':['Practise these again','Спробуйте ці завдання ще раз','Przećwicz je ponownie'],
    'Spil igen':['Play again','Грати знову','Zagraj ponownie'],
    'Gentag fejl':['Review mistakes','Опрацювати помилки','Przećwicz błędne odpowiedzi'],
    'Til start':['Back to start','На початок','Do startu'],
    'Øv videre':['Keep practising','Продовжити навчання','Ćwicz dalej'],
    'En/Et-træner – øv en eller et →':['En/Et-træner – practise en or et →','En/Et-træner — попрактикуйте en або et →','En/Et-træner – ćwicz en lub et →'],
    'Tidsmaskinen – øv tider på dansk →':['Tidsmaskinen – practise Danish tenses →','Tidsmaskinen — попрактикуйте часи дієслів →','Tidsmaskinen – ćwicz czasy w języku duńskim →']
  };
  Object.assign(pairs,{
  "Bøjningsværkstedet": [
    "Inflection workshop",
    "Майстерня словозміни",
    "Warsztat odmiany"
  ],
  "Bøjnings­værkstedet": [
    "Inflection workshop",
    "Майстерня словозміни",
    "Warsztat odmiany"
  ],
  "Bøj hele navneordsgruppen — former, artikler, tillægsord og mængder.": [
    "Practise the whole noun phrase — forms, articles, adjectives and quantities.",
    "Практикуйте всю іменникову групу: форми, артиклі, прикметники та кількісні слова.",
    "Ćwicz całą grupę rzeczownikową — formy, rodzajniki, przymiotniki i określenia ilości."
  ],
  "Vælg værksted": [
    "Choose a workshop",
    "Виберіть майстерню",
    "Wybierz warsztat"
  ],
  "Vælg tilstand": [
    "Choose a mode",
    "Виберіть режим",
    "Wybierz tryb"
  ],
  "Vælg niveau": [
    "Choose a level",
    "Виберіть рівень",
    "Wybierz poziom"
  ],
  "Fire former": [
    "Four forms",
    "Чотири форми",
    "Cztery formy"
  ],
  "De fire navneordsformer": [
    "The four noun forms",
    "Чотири форми іменника",
    "Cztery formy rzeczownika"
  ],
  "Byg navneordet": [
    "Build the noun phrase",
    "Складіть іменникову групу",
    "Zbuduj grupę rzeczownikową"
  ],
  "Byg hele navneordsgruppen": [
    "Build the whole noun phrase",
    "Складіть повну іменникову групу",
    "Zbuduj całą grupę rzeczownikową"
  ],
  "Adjektiv­værkstedet": [
    "Adjective workshop",
    "Майстерня прикметників",
    "Warsztat przymiotników"
  ],
  "Tillægsordets bøjning": [
    "Adjective inflection",
    "Словозміна прикметників",
    "Odmiana przymiotnika"
  ],
  "Sammenlignings­pressen": [
    "Comparison press",
    "Ступені порівняння",
    "Prasa porównań"
  ],
  "Gradbøjning": [
    "Degrees of comparison",
    "Ступені порівняння",
    "Stopniowanie"
  ],
  "Bestemt eller ubestemt?": [
    "Definite or indefinite?",
    "Визначена чи невизначена форма?",
    "Forma określona czy nieokreślona?"
  ],
  "Bestemthed i kontekst": [
    "Definiteness in context",
    "Визначеність у контексті",
    "Określoność w kontekście"
  ],
  "Mængde­værkstedet": [
    "Quantity workshop",
    "Майстерня кількісних слів",
    "Warsztat określeń ilości"
  ],
  "Mængdeord": [
    "Quantity words",
    "Кількісні слова",
    "Określenia ilości"
  ],
  "Vil du nulstille alle fremskridt i Bøjningsværkstedet? Det kan ikke fortrydes.": [
    "Reset all progress in Bøjningsværkstedet? This cannot be undone.",
    "Скинути весь прогрес у Bøjningsværkstedet? Цю дію неможливо скасувати.",
    "Czy chcesz zresetować wszystkie postępy w Bøjningsværkstedet? Tej czynności nie można cofnąć."
  ],
  "Kommer snart": [
    "Coming soon",
    "Незабаром",
    "Już wkrótce"
  ],
  " · kommer snart": [
    " · coming soon",
    " · незабаром",
    " · już wkrótce"
  ],
  "Denne tilstand er endnu ikke klar. Prøv Fire former.": [
    "This mode is not ready yet. Try Four forms.",
    "Цей режим ще не готовий. Спробуйте «Чотири форми».",
    "Ten tryb nie jest jeszcze gotowy. Spróbuj trybu Cztery formy."
  ],
  "en-ord": [
    "en-word",
    "рід en",
    "słowo en"
  ],
  "et-ord": [
    "et-word",
    "рід et",
    "słowo et"
  ],
  "ubestemt ental": [
    "indefinite singular",
    "невизначена однина",
    "liczba pojedyncza nieokreślona"
  ],
  "bestemt ental": [
    "definite singular",
    "визначена однина",
    "liczba pojedyncza określona"
  ],
  "ubestemt flertal": [
    "indefinite plural",
    "невизначена множина",
    "liczba mnoga nieokreślona"
  ],
  "bestemt flertal": [
    "definite plural",
    "визначена множина",
    "liczba mnoga określona"
  ],
  "Skriv formen: {form}.": [
    "Write the form: {form}.",
    "Напишіть форму: {form}.",
    "Zapisz formę: {form}."
  ],
  "Skriv {form}": [
    "Write {form}",
    "Напишіть: {form}",
    "Zapisz: {form}"
  ],
  "Ental": [
    "Singular",
    "Однина",
    "Liczba pojedyncza"
  ],
  "Flertal": [
    "Plural",
    "Множина",
    "Liczba mnoga"
  ],
  "Ubestemt": [
    "Indefinite",
    "Невизначена форма",
    "Nieokreślona"
  ],
  "Bestemt": [
    "Definite",
    "Визначена форма",
    "Określona"
  ],
  "ental": [
    "singular",
    "однина",
    "liczba pojedyncza"
  ],
  "flertal": [
    "plural",
    "множина",
    "liczba mnoga"
  ],
  "bestemt": [
    "definite",
    "визначена форма",
    "określona"
  ],
  "ubestemt": [
    "indefinite",
    "невизначена форма",
    "nieokreślona"
  ],
  "Sæt i pressen": [
    "Press to check",
    "Перевірити форму",
    "Sprawdź formę"
  ],
  "Skriv tillægsordet i den rigtige form.": [
    "Write the adjective in its correct form.",
    "Напишіть прикметник у правильній формі.",
    "Zapisz przymiotnik w poprawnej formie."
  ],
  "Skriv tillægsordets form": [
    "Write the adjective form",
    "Напишіть форму прикметника",
    "Zapisz formę przymiotnika"
  ],
  "Bøj": [
    "Inflect",
    "Змінити форму",
    "Odmień"
  ],
  "Byg navneordsgruppen — tryk på brikkerne i rigtig rækkefølge.": [
    "Build the noun phrase — select the tiles in the correct order.",
    "Складіть іменникову групу: виберіть плитки в правильному порядку.",
    "Zbuduj grupę rzeczownikową — wybierz kafelki we właściwej kolejności."
  ],
  "artikel": [
    "Article",
    "Артикль",
    "Rodzajnik"
  ],
  "tillægsord": [
    "Adjective",
    "Прикметник",
    "Przymiotnik"
  ],
  "navneord": [
    "Noun",
    "Іменник",
    "Rzeczownik"
  ],
  "plads": [
    "Slot",
    "Поле",
    "Miejsce"
  ],
  "{slot} (tom)": [
    "{slot} (empty)",
    "{slot} (порожнє)",
    "{slot} (puste)"
  ],
  "{slot}: {word} — tryk for at fjerne": [
    "{slot}: {word} — select to remove",
    "{slot}: {word} — натисніть, щоб прибрати",
    "{slot}: {word} — kliknij, aby usunąć"
  ],
  "Gradbøj tillægsordet: grundform → komparativ → superlativ.": [
    "Compare the adjective: base form → comparative → superlative.",
    "Утворіть ступені порівняння прикметника: основна форма → вищий → найвищий ступінь.",
    "Odmień przymiotnik przez stopnie: forma podstawowa → stopień wyższy → stopień najwyższy."
  ],
  "grundform": [
    "Base form",
    "Основна форма",
    "Forma podstawowa"
  ],
  "komparativ": [
    "Comparative",
    "Вищий ступінь",
    "Stopień wyższy"
  ],
  "superlativ": [
    "Superlative",
    "Найвищий ступінь",
    "Stopień najwyższy"
  ],
  "mellemrum": [
    "Blank",
    "Пропуск",
    "Odstęp"
  ],
  "Forkert. Rigtigt svar: {answer}": [
    "Incorrect. Correct answer: {answer}",
    "Неправильно. Правильна відповідь: {answer}",
    "Niepoprawnie. Poprawna odpowiedź: {answer}"
  ],
  "Rigtigt!": [
    "Correct!",
    "Правильно!",
    "Poprawnie!"
  ],
  "Runden er færdig": [
    "Round complete",
    "Раунд завершено",
    "Runda zakończona"
  ],
  "→ Problemer med navneordsformer? → En/Et-træner": [
    "→ Having trouble with noun forms? → En/Et-træner",
    "→ Складнощі з формами іменників? → En/Et-træner",
    "→ Masz problem z formami rzeczowników? → En/Et-træner"
  ],
  "Bøjningsværkstedet: flertal, bestemt form og tillægsord": [
    "Bøjningsværkstedet: plural, definite form and adjectives",
    "Bøjningsværkstedet: множина, визначена форма та прикметники",
    "Bøjningsværkstedet: liczba mnoga, forma określona i przymiotniki"
  ],
  "Bøjningsværkstedet samler de bøjninger, der hænger sammen med et dansk navneord, i ét gratis spil på A1–B2-niveau: flertal (en bil → biler), bestemt form (en bil → bilen) og tillægsordets endelse (en stor bil, et stort hus). Du øver også gradbøjning, altså hvordan et tillægsord ændrer sig fra stor til større og størst. Fordi de fire bøjninger hænger sammen, er det en fordel at træne dem samlet i stedet for hver for sig.": [
    "Bøjningsværkstedet combines inflection patterns associated with Danish nouns in one free A1–B2 game: plural (en bil → biler), definite form (en bil → bilen), and adjective endings (en stor bil, et stort hus). You also practise degrees of comparison: how an adjective changes from stor to større and størst. Because the four forms are related, it is useful to practise them together rather than separately.",
    "Bøjningsværkstedet об’єднує пов’язані з данським іменником форми в одній безкоштовній грі рівнів A1–B2: множину (en bil → biler), визначену форму (en bil → bilen) та закінчення прикметників (en stor bil, et stort hus). Ви також практикуєте ступені порівняння, тобто як прикметник змінюється від stor до større та størst. Оскільки чотири форми пов’язані, їх корисно вивчати разом, а не окремо.",
    "Bøjningsværkstedet łączy w jednej bezpłatnej grze na poziomie A1–B2 odmiany związane z duńskim rzeczownikiem: liczbę mnogą (en bil → biler), formę określoną (en bil → bilen) i końcówkę przymiotnika (en stor bil, et stort hus). Ćwiczysz tu także stopniowanie, czyli to, jak przymiotnik zmienia się od stor do større i størst. Ponieważ te cztery odmiany są ze sobą powiązane, warto ćwiczyć je razem, a nie osobno."
  ],
  "Ofte stillede spørgsmål": [
    "Frequently asked questions",
    "Поширені запитання",
    "Najczęściej zadawane pytania"
  ],
  "Hvorfor skal jeg lære flertal, bestemt form og tillægsord sammen?": [
    "Why learn the plural, definite form and adjectives together?",
    "Чому множину, визначену форму та прикметники варто вивчати разом?",
    "Dlaczego warto uczyć się liczby mnogiej, formy określonej i przymiotników razem?"
  ],
  "Alle fire bøjninger afhænger af, om ordet er en et-ord eller et en-ord, så det er lettere at lære mønstrene, når du ser dem i sammenhæng.": [
    "All four forms depend on whether the noun is an et-word or en-word, so the patterns are easier to learn in context.",
    "Усі чотири форми залежать від того, чи іменник належить до роду et або en, тому моделі легше вивчати в контексті.",
    "Wszystkie cztery formy zależą od tego, czy rzeczownik jest słowem et czy en, dlatego łatwiej jest nauczyć się tych wzorców w kontekście."
  ],
  "Hvordan bøjer man et tillægsord på dansk?": [
    "How do you inflect an adjective in Danish?",
    "Як змінюються прикметники в данській?",
    "Jak odmienia się przymiotnik w języku duńskim?"
  ],
  "Tillægsordet følger navneordets køn og tal: en stor bil, et stort hus, og store biler i flertal.": [
    "Adjectives agree with the noun’s gender and number: en stor bil, et stort hus and store biler in the plural.",
    "Прикметник узгоджується з родом і числом іменника: en stor bil, et stort hus і store biler у множині.",
    "Przymiotnik dopasowuje się do rodzaju i liczby rzeczownika: en stor bil, et stort hus oraz store biler w liczbie mnogiej."
  ],
  "Hvad er gradbøjning?": [
    "What are degrees of comparison?",
    "Що таке ступені порівняння?",
    "Czym jest stopniowanie?"
  ],
  "Det er, når et tillægsord ændrer form for at sammenligne: stor, større, størst.": [
    "An adjective changes form to make a comparison: stor, større, størst.",
    "Прикметник змінює форму для порівняння: stor, større, størst.",
    "Przymiotnik zmienia formę, aby wyrazić porównanie: stor, større, størst."
  ],
  "Hvilket niveau passer til Bøjningsværkstedet?": [
    "What level is Bøjningsværkstedet for?",
    "Для якого рівня призначена Bøjningsværkstedet?",
    "Dla jakiego poziomu jest Bøjningsværkstedet?"
  ],
  "Spillet dækker A1 til B2, fra de mest almindelige mønstre til undtagelserne.": [
    "The game covers A1 to B2, from the most common patterns to exceptions.",
    "Гра охоплює рівні від A1 до B2: від найпоширеніших моделей до винятків.",
    "Gra obejmuje poziomy od A1 do B2, od najczęstszych wzorców po wyjątki."
  ],
  "Magiske Verber – øv bøjning af verber →": [
    "Magiske Verber – practise verb conjugation →",
    "Magiske Verber — попрактикуйте дієвідмінювання →",
    "Magiske Verber – ćwicz odmianę czasowników →"
  ]
});
  const notes={da:{},en:{},uk:{},pl:{}};
  for(const rows of Object.values(root.BOEJNINGS_DATA||{}))for(const item of rows){
    if(!item.note)continue;
    const triple=root.BoejningTranslateNote?root.BoejningTranslateNote(item.note):null;
    notes.da[item.id]=item.note; notes.en[item.id]=triple?.[0]??null; notes.uk[item.id]=triple?.[1]??null; notes.pl[item.id]=triple?.[2]??null;
  }
  function idx(lang){return lang==='pl'?2:lang==='uk'?1:0;}
  function get(){const s=root.Sjovt;const l=s&&s.locale&&s.locale.get();return l==='en'||l==='uk'||l==='pl'?l:'da';}
  function t(s,vars={},lang=get()){return (lang==='da'?s:((pairs[s]||[])[idx(lang)]||s)).replace(/\{(\w+)\}/g,(_,k)=>typeof vars[k]==='function'?vars[k]():vars[k]??'');}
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
