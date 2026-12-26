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
  "Tidsmaskinen": [
    "Time machine",
    "Машина часу",
    "Wehikuł czasu"
  ],
  "Tempo": [
    "Pace",
    "Темп",
    "Tempo"
  ],
  "Nutid eller datid?": [
    "Present or past tense?",
    "Теперішній чи минулий час?",
    "Czas teraźniejszy czy przeszły?"
  ],
  "Datid eller perfektum?": [
    "Past tense or present perfect?",
    "Минулий час чи перфект?",
    "Czas przeszły czy przeszły złożony (perfekt)?"
  ],
  "Før fortiden": [
    "Before the past",
    "Раніше в минулому",
    "Przed przeszłością"
  ],
  "Fremtidsværkstedet": [
    "Future workshop",
    "Майстерня майбутнього часу",
    "Warsztat czasu przyszłego"
  ],
  "Modalcentralen": [
    "Modal verb centre",
    "Центр модальних дієслів",
    "Centrum czasowników modalnych"
  ],
  "Hvis-portalen": [
    "Conditional portal",
    "Портал умовних речень",
    "Portal zdań warunkowych"
  ],
  "At eller ikke at?": [
    "At or no at?",
    "At чи без at?",
    "At czy bez at?"
  ],
  "Aktiv eller passiv?": [
    "Active or passive voice?",
    "Активний чи пасивний стан?",
    "Strona czynna czy bierna?"
  ],
  "Kommandoværkstedet": [
    "Imperative workshop",
    "Майстерня наказового способу",
    "Warsztat trybu rozkazującego"
  ],
  "Træn verbernes former → Magiske verber": [
    "Practise verb forms → Magiske verber",
    "Попрактикуйте форми дієслів → Magiske verber",
    "Ćwicz formy czasowników → Magiske verber"
  ],
  "Træn ordstilling → Ordstillingsdetektiven": [
    "Practise word order → Ordstillingsdetektiven",
    "Попрактикуйте порядок слів → Ordstillingsdetektiven",
    "Ćwicz szyk wyrazów → Ordstillingsdetektiven"
  ],
  "Træn bindeord → Konjunktion Crush": [
    "Practise linking words → Konjunktion Crush",
    "Попрактикуйте сполучники → Konjunktion Crush",
    "Ćwicz spójniki → Konjunktion Crush"
  ],
  "Nulstil al fremgang i Tidsmaskinen? Det kan ikke fortrydes.": [
    "Reset all progress in Tidsmaskinen? This cannot be undone.",
    "Скинути весь прогрес у Tidsmaskinen? Цю дію неможливо скасувати.",
    "Zresetować wszystkie postępy w Tidsmaskinen? Tej czynności nie można cofnąć."
  ],
  "Datid": [
    "Past",
    "Минуле",
    "Przeszłość"
  ],
  "Nu": [
    "Now",
    "Зараз",
    "Teraz"
  ],
  "Fremtid": [
    "Future",
    "Майбутнє",
    "Przyszłość"
  ],
  "Start": [
    "Start",
    "Початок",
    "Start"
  ],
  "Slut": [
    "End",
    "Кінець",
    "Koniec"
  ],
  "Tidspunkt": [
    "Point in time",
    "Момент часу",
    "Moment w czasie"
  ],
  "Først": [
    "First",
    "Спочатку",
    "Najpierw"
  ],
  "Så": [
    "Then",
    "Потім",
    "Potem"
  ],
  "stadig sandt": [
    "still true",
    "досі актуально",
    "nadal prawdziwe"
  ],
  "første hændelse": [
    "first event",
    "перша подія",
    "pierwsze zdarzenie"
  ],
  "anden hændelse": [
    "second event",
    "друга подія",
    "drugie zdarzenie"
  ],
  "Aktivt: igangværende, fra datid til nu": [
    "Active: ongoing, from the past to now",
    "Активно: триває від минулого донині",
    "Aktywne: trwające, od przeszłości do teraz"
  ],
  "Aktivt: afsluttet i datid": [
    "Active: completed in the past",
    "Активно: завершено в минулому",
    "Aktywne: zakończone w przeszłości"
  ],
  "Aktivt: den første hændelse (pluskvamperfektum)": [
    "Active: the first event (past perfect)",
    "Активно: перша подія (плюсквамперфект)",
    "Aktywne: pierwsze zdarzenie (czas zaprzeszły)"
  ],
  "Fremtid (nutid bruges om det planlagte)": [
    "Future (present tense for plans)",
    "Майбутнє (теперішній час для планів)",
    "Przyszłość (czas teraźniejszy dla planów)"
  ],
  "Nu (gælder altid)": [
    "Now (always true)",
    "Зараз (завжди актуально)",
    "Teraz (zawsze prawdziwe)"
  ],
  "Nutid bruges om fortiden": [
    "Present tense used for the past",
    "Теперішній час для минулого",
    "Czas teraźniejszy użyty dla przeszłości"
  ],
  "Nu og Fremtid (åben betingelse)": [
    "Now and future (open condition)",
    "Зараз і майбутнє (відкрита умова)",
    "Teraz i przyszłość (warunek otwarty)"
  ],
  "Nu (tænkt situation)": [
    "Now (hypothetical situation)",
    "Зараз (уявна ситуація)",
    "Teraz (sytuacja hipotetyczna)"
  ],
  "Datid (det skete ikke)": [
    "Past (did not happen)",
    "Минуле (не відбулося)",
    "Przeszłość (nie wydarzyło się)"
  ],
  "Datid og Nu (betingelse i fortiden, følge nu)": [
    "Past and now (past condition, present consequence)",
    "Минуле й сьогодення (умова в минулому, наслідок зараз)",
    "Przeszłość i teraz (warunek w przeszłości, skutek teraz)"
  ],
  "Ingen at": [
    "No at",
    "Без at",
    "Bez at"
  ],
  "At": [
    "At",
    "At",
    "At"
  ],
  "For at": [
    "For at",
    "For at",
    "For at"
  ],
  "Ved at": [
    "Ved at",
    "Ved at",
    "Ved at"
  ],
  "Til at": [
    "Til at",
    "Til at",
    "Til at"
  ],
  "Andre": [
    "Other",
    "Інші",
    "Inne"
  ],
  "infinitiv uden at": [
    "infinitive without at",
    "інфінітив без at",
    "bezokolicznik bez at"
  ],
  "at + infinitiv": [
    "at + infinitive",
    "at + інфінітив",
    "at + bezokolicznik"
  ],
  "fast forbindelse": [
    "fixed expression",
    "сталий вираз",
    "stałe wyrażenie"
  ],
  "for at": [
    "for at",
    "for at",
    "for at"
  ],
  "ved at": [
    "ved at",
    "ved at",
    "ved at"
  ],
  "til at": [
    "til at",
    "til at",
    "til at"
  ],
  "uden at": [
    "uden at",
    "uden at",
    "uden at"
  ],
  "Aktiv": [
    "Active",
    "Активний стан",
    "Strona czynna"
  ],
  "S-passiv": [
    "S-passive",
    "Пасив із -s",
    "Pasiv z -s"
  ],
  "Blive": [
    "Blive",
    "Blive",
    "Blive"
  ],
  "blive-passiv": [
    "blive-passive",
    "Пасив із blive",
    "pasiv z blive"
  ],
  "tilstand (resultat)": [
    "state (result)",
    "стан (результат)",
    "stan (rezultat)"
  ],
  "s-passiv": [
    "s-passive",
    "пасив із -s",
    "pasiv z -s"
  ],
  "s-form": [
    "s-form",
    "форма з -s",
    "forma z -s"
  ],
  "ikke passiv": [
    "not passive",
    "не пасив",
    "nie strona bierna"
  ],
  "aktiv": [
    "active",
    "активний стан",
    "strona czynna"
  ],
  "Bydeform": [
    "Imperative",
    "Наказовий спосіб",
    "Tryb rozkazujący"
  ],
  "Aktivt: bydeform (du henvender dig direkte)": [
    "Active: imperative (addressing someone directly)",
    "Активно: наказовий спосіб (пряме звертання до когось)",
    "Aktywne: tryb rozkazujący (zwracasz się bezpośrednio do kogoś)"
  ],
  "Aktivt: {detail}": [
    "Active: {detail}",
    "Активно: {detail}",
    "Aktywne: {detail}"
  ],
  "Konstruktion: {detail}": [
    "Construction: {detail}",
    "Конструкція: {detail}",
    "Konstrukcja: {detail}"
  ],
  "Oversigt: {zones}.": [
    "Overview: {zones}.",
    "Огляд: {zones}.",
    "Przegląd: {zones}."
  ],
  "Tidslinje med datid, nu og fremtid.": [
    "Timeline with past, present and future.",
    "Часова шкала: минуле, теперішнє та майбутнє.",
    "Oś czasu z przeszłością, teraźniejszością i przyszłością."
  ],
  "Begynder: {start}. Gælder stadig nu.": [
    "Starts: {start}. Still applies now.",
    "Початок: {start}. Досі актуально.",
    "Zaczyna się: {start}. Nadal obowiązuje teraz."
  ],
  "Afsluttet i fortiden: {start}{end}.": [
    "Completed in the past: {start}{end}.",
    "Завершено в минулому: {start}{end}.",
    "Zakończone w przeszłości: {start}{end}."
  ],
  " til {end}": [
    " to {end}",
    " до {end}",
    " do {end}"
  ],
  "To hændelser i fortiden. Først: {start}. Så: {end}.": [
    "Two past events. First: {start}. Then: {end}.",
    "Дві події в минулому. Спочатку: {start}. Потім: {end}.",
    "Dwa zdarzenia w przeszłości. Najpierw: {start}. Potem: {end}."
  ],
  "Ingen opgaver på dette niveau": [
    "No exercises at this level",
    "На цьому рівні немає завдань",
    "Brak zadań na tym poziomie"
  ],
  "Træning": [
    "Practice",
    "Тренування",
    "Trening"
  ],
  "Med tid": [
    "Timed",
    "На час",
    "Na czas"
  ],
  "Åbner efter {n} rigtige svar": [
    "Unlocks after {n} correct answers",
    "Відкриється після {n} правильних відповідей",
    "Odblokowuje się po {n} poprawnych odpowiedziach"
  ],
  "Med tid, åbner efter {n} rigtige svar": [
    "Timed, unlocks after {n} correct answers",
    "На час: відкриється після {n} правильних відповідей",
    "Na czas, odblokowuje się po {n} poprawnych odpowiedziach"
  ],
  "Der er ingen opgaver til dette valg. Vælg et andet niveau.": [
    "There are no exercises for this selection. Choose another level.",
    "Для цього вибору немає завдань. Виберіть інший рівень.",
    "Brak zadań dla tego wyboru. Wybierz inny poziom."
  ],
  "Læs tidslinjen, og vælg formen.": [
    "Read the timeline and choose the form.",
    "Прочитайте часову шкалу й виберіть форму.",
    "Przeczytaj oś czasu i wybierz formę."
  ],
  "Tiden er gået.": [
    "Time is up.",
    "Час вичерпано.",
    "Czas minął."
  ],
  "Tiden er gået. Rigtigt svar: {answer}. {note}": [
    "Time is up. Correct answer: {answer}. {note}",
    "Час вичерпано. Правильна відповідь: {answer}. {note}",
    "Czas minął. Poprawna odpowiedź: {answer}. {note}"
  ],
  "også:": [
    "also:",
    "також:",
    "również:"
  ],
  "Byg hele sætningen.": [
    "Build the whole sentence.",
    "Складіть повне речення.",
    "Zbuduj całe zdanie."
  ],
  "Sæt ordene i rækkefølge": [
    "Put the words in order",
    "Розташуйте слова в правильному порядку",
    "Ułóż słowa we właściwej kolejności"
  ],
  "Din sætning": [
    "Your sentence",
    "Ваше речення",
    "Twoje zdanie"
  ],
  "Ord": [
    "Words",
    "Слова",
    "Słowa"
  ],
  "Tjek": [
    "Check",
    "Перевірити",
    "Sprawdź"
  ],
  "Svarmuligheder, felt {i} af {n}": [
    "Answer options, field {i} of {n}",
    "Варіанти відповіді, поле {i} із {n}",
    "Opcje odpowiedzi, pole {i} z {n}"
  ],
  "Tidsmaskinen: øv danske tider i sammenhæng": [
    "Tidsmaskinen: practise Danish tenses in context",
    "Tidsmaskinen: практикуйте данські часи в контексті",
    "Tidsmaskinen: ćwicz duńskie czasy w kontekście"
  ],
  "Tidsmaskinen sender dig gennem tidslinjen med gratis øvelser på A2–C1-niveau. I stedet for at bøje verber isoleret vælger du den rigtige tid i en hel sammenhæng: nutid eller datid, førnutid, førdatid og fremtid, samt modalverber som kan, skal og vil. Fordi dansk ikke har én fast fremtidsform, træner du også, hvornår man bruger nutid med et tidsord, skal til planer, og kommer til at til gæt om fremtiden.": [
    "Travel along the timeline in Tidsmaskinen with free A2–C1 exercises. Instead of conjugating verbs in isolation, choose the correct tense in context: present, past, present perfect, past perfect and future, and modal verbs such as kan, skal and vil. Danish has no single fixed future form, so practise present tense with a time expression, skal for plans, and kommer til at for future predictions.",
    "Подорожуйте часовою шкалою в Tidsmaskinen із безкоштовними вправами рівнів A2–C1. Замість дієвідмінювання поза контекстом вибирайте потрібний час у реченні: теперішній, минулий, перфект, плюсквамперфект і майбутній, а також модальні дієслова на кшталт kan, skal та vil. У данській немає єдиної сталої форми майбутнього часу, тому практикуйте теперішній час із зазначенням часу, skal для планів і kommer til at для прогнозів.",
    "Podróżuj wzdłuż osi czasu w Tidsmaskinen dzięki bezpłatnym ćwiczeniom na poziomach A2–C1. Zamiast odmieniać czasowniki w oderwaniu od kontekstu, wybieraj właściwy czas w zdaniu: teraźniejszy, przeszły, przeszły złożony (perfekt), zaprzeszły i przyszły, a także czasowniki modalne, takie jak kan, skal i vil. Duński nie ma jednej stałej formy czasu przyszłego, dlatego ćwicz czas teraźniejszy z wyrażeniem czasu, skal dla planów oraz kommer til at dla prognoz dotyczących przyszłości."
  ],
  "Ofte stillede spørgsmål": [
    "Frequently asked questions",
    "Поширені запитання",
    "Najczęściej zadawane pytania"
  ],
  "Hvordan dannes fremtid på dansk?": [
    "How is the future expressed in Danish?",
    "Як виразити майбутній час данською?",
    "Jak wyraża się czas przyszły w języku duńskim?"
  ],
  "Ofte med nutid og et tidsord (I morgen arbejder jeg), ellers med skal til planer (Jeg skal til Aarhus) eller kommer til at til gæt (Det kommer til at regne).": [
    "Often with present tense and a time expression (I morgen arbejder jeg), or with skal for plans (Jeg skal til Aarhus) or kommer til at for predictions (Det kommer til at regne).",
    "Часто теперішнім часом із зазначенням часу (I morgen arbejder jeg), або за допомогою skal для планів (Jeg skal til Aarhus) чи kommer til at для прогнозів (Det kommer til at regne).",
    "Często czasem teraźniejszym z wyrażeniem czasu (I morgen arbejder jeg), albo za pomocą skal dla planów (Jeg skal til Aarhus), albo kommer til at dla przewidywań (Det kommer til at regne)."
  ],
  "Hvornår bruger man datid, og hvornår førnutid?": [
    "When do you use past tense and present perfect?",
    "Коли вживати минулий час, а коли перфект?",
    "Kiedy używa się czasu przeszłego, a kiedy przeszłego złożonego (perfekt)?"
  ],
  "Datid bruges om noget afsluttet på et bestemt tidspunkt (i går, sidste år), mens førnutid bruges, når det stadig har betydning nu, eller det er en oplevelse uden bestemt tidspunkt.": [
    "Use past tense for something completed at a specific time (i går, sidste år), and present perfect when it still matters now or is an experience without a specific time.",
    "Минулий час вживають для того, що завершилося в конкретний момент (i går, sidste år), а перфект — коли це досі має значення або йдеться про досвід без зазначення часу.",
    "Czasu przeszłego używa się dla czegoś zakończonego w konkretnym momencie (i går, sidste år), a czasu przeszłego złożonego (perfekt) — gdy to nadal ma znaczenie teraz albo chodzi o doświadczenie bez wskazania konkretnego momentu."
  ],
  "Hvad er modalverber?": [
    "What are modal verbs?",
    "Що таке модальні дієслова?",
    "Czym są czasowniki modalne?"
  ],
  "Hjælpeverber som kan, skal, vil og må, der ændrer betydningen af hovedverbet og har deres egne bøjningsmønstre.": [
    "Auxiliary verbs such as kan, skal, vil and må that change the meaning of the main verb and have their own conjugation patterns.",
    "Допоміжні дієслова, як-от kan, skal, vil та må, які змінюють значення основного дієслова й мають власні схеми дієвідмінювання.",
    "Czasowniki posiłkowe, takie jak kan, skal, vil i må, które zmieniają znaczenie czasownika głównego i mają własne wzorce odmiany."
  ],
  "Hvilket niveau er Tidsmaskinen til?": [
    "What level is Tidsmaskinen for?",
    "Для якого рівня призначена Tidsmaskinen?",
    "Dla jakiego poziomu jest Tidsmaskinen?"
  ],
  "Spillet spænder fra A2 til C1, fra de grundlæggende tider til de mere avancerede sammenhænge.": [
    "The game covers A2 to C1, from basic tenses to more advanced contexts.",
    "Гра охоплює рівні від A2 до C1: від базових часів до складніших контекстів.",
    "Gra obejmuje poziomy od A2 do C1, od podstawowych czasów po bardziej zaawansowane konteksty."
  ],
  "Read the guide in English: Danish verb tenses →": [
    "Read the guide in English: Danish verb tenses →",
    "Прочитайте посібник англійською: часи дієслів у данській →",
    "Przeczytaj przewodnik po angielsku: czasy duńskich czasowników →"
  ],
  "Magiske Verber – øv bøjning af verber →": [
    "Magiske Verber – practise verb conjugation →",
    "Magiske Verber — попрактикуйте дієвідмінювання →",
    "Magiske Verber – ćwicz odmianę czasowników →"
  ],
  "Sætningsmaskinen – øv ledsætninger →": [
    "Sætningsmaskinen – practise subordinate clauses →",
    "Sætningsmaskinen — попрактикуйте підрядні речення →",
    "Sætningsmaskinen – ćwicz zdania podrzędne →"
  ]
});
  const notes={da:{},en:{},uk:{},pl:{}};
  for(const rows of Object.values(root.TIDS_DATA||{}))for(const item of rows){
    if(!item.note)continue;
    notes.da[item.id]=item.note;
    notes.en[item.id]=(root.TidsLocaleNotes?.[item.note]||[])[0]??null;
    notes.uk[item.id]=(root.TidsLocaleNotes?.[item.note]||[])[1]??null;
    notes.pl[item.id]=(root.TidsLocaleNotes?.[item.note]||[])[2]??null;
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
  root.TidsLocale={get,t,bind,note,noteText,paint,notes,pairs,unbind,computed};
})(typeof window==='undefined'?globalThis:window);
