/* Dansk Mester support-language presentation only. Original item/key data stays in the game. */
(function(root){
'use strict';
const messages={
  "Dansk Mester": {
    "en": "Danish Master",
    "uk": "Майстер данської",
    "pl": "Mistrz duńskiego"
  },
  "Hjem": {
    "en": "Home",
    "uk": "Головна",
    "pl": "Strona główna"
  },
  "Statistik": {
    "en": "Statistics",
    "uk": "Статистика",
    "pl": "Statystyki"
  },
  "Emblemer": {
    "en": "Badges",
    "uk": "Відзнаки",
    "pl": "Odznaki"
  },
  "Dage i træk": {
    "en": "Day streak",
    "uk": "Днів поспіль",
    "pl": "Dni z rzędu"
  },
  "Verbalkombinationer": {
    "en": "Verb combinations",
    "uk": "Дієслівні сполучення",
    "pl": "Kombinacje czasownikowe"
  },
  "verber med præposition": {
    "en": "verbs with prepositions",
    "uk": "дієслова з прийменниками",
    "pl": "czasowniki z przyimkami"
  },
  "Vendinger og faste udtryk": {
    "en": "Expressions and set phrases",
    "uk": "Вислови та сталі фрази",
    "pl": "Zwroty i stałe wyrażenia"
  },
  "idiomer og faste hverdagsudtryk": {
    "en": "idioms and everyday expressions",
    "uk": "ідіоми й повсякденні вислови",
    "pl": "idiomy i codzienne zwroty"
  },
  "Dagligdagen": {
    "en": "Everyday life",
    "uk": "Повсякденне життя",
    "pl": "Codzienne życie"
  },
  "Kommunikation": {
    "en": "Communication",
    "uk": "Спілкування",
    "pl": "Komunikacja"
  },
  "Arbejde og erhverv": {
    "en": "Work and professions",
    "uk": "Робота й професії",
    "pl": "Praca i zawody"
  },
  "Følelser og tanker": {
    "en": "Feelings and thoughts",
    "uk": "Почуття й думки",
    "pl": "Uczucia i myśli"
  },
  "Socialt liv": {
    "en": "Social life",
    "uk": "Соціальне життя",
    "pl": "Życie towarzyskie"
  },
  "Blandet repetition for øvede": {
    "en": "Mixed revision for advanced learners",
    "uk": "Змішане повторення для досвідчених",
    "pl": "Powtórka mieszana dla zaawansowanych"
  },
  "Hverdagsreaktioner": {
    "en": "Everyday reactions",
    "uk": "Повсякденні реакції",
    "pl": "Codzienne reakcje"
  },
  "Enighed og uenighed": {
    "en": "Agreement and disagreement",
    "uk": "Згода й незгода",
    "pl": "Zgoda i niezgoda"
  },
  "Arbejde og møder": {
    "en": "Work and meetings",
    "uk": "Робота й зустрічі",
    "pl": "Praca i spotkania"
  },
  "Almindelige idiomer": {
    "en": "Common idioms",
    "uk": "Поширені ідіоми",
    "pl": "Popularne idiomy"
  },
  "Typisk danske udtryk": {
    "en": "Typically Danish expressions",
    "uk": "Типові данські вислови",
    "pl": "Typowo duńskie wyrażenia"
  },
  "Problemløsning": {
    "en": "Problem solving",
    "uk": "Розв’язання проблем",
    "pl": "Rozwiązywanie problemów"
  },
  "Sociale situationer": {
    "en": "Social situations",
    "uk": "Соціальні ситуації",
    "pl": "Sytuacje towarzyskie"
  },
  "Stærke, modersmålsagtige vendinger": {
    "en": "Natural, expressive phrases",
    "uk": "Виразні природні вислови",
    "pl": "Naturalne, wyraziste zwroty"
  },
  "Dansk på arbejdspladsen": {
    "en": "Danish at work",
    "uk": "Данська на роботі",
    "pl": "Duński w pracy"
  },
  "Udtryk, du hører hele tiden": {
    "en": "Expressions you hear all the time",
    "uk": "Вислови, які чуєте постійно",
    "pl": "Wyrażenia, które słyszysz bez przerwy"
  },
  "udtryk": {
    "en": "expressions",
    "uk": "висловів",
    "pl": "wyrażeń"
  },
  "mestret": {
    "en": "mastered",
    "uk": "опановано",
    "pl": "opanowano"
  },
  "Fortsæt, hvor du slap": {
    "en": "Pick up where you left off",
    "uk": "Продовжити з місця зупинки",
    "pl": "Wróć do miejsca, w którym przerwano naukę"
  },
  "Fortsæt →": {
    "en": "Continue →",
    "uk": "Продовжити →",
    "pl": "Kontynuuj →"
  },
  "Hej! Er du klar til at lære dansk?": {
    "en": "Hi! Ready to learn Danish?",
    "uk": "Привіт! Готові вивчати данську?",
    "pl": "Cześć! Czas na naukę duńskiego?"
  },
  "Lær verber med præposition og hverdagsvendinger, som danskerne bruger dem. Vælg et forløb for at komme i gang.": {
    "en": "Learn verbs with prepositions and everyday expressions as Danes use them. Choose a learning path to get started.",
    "uk": "Вивчайте дієслова з прийменниками та повсякденні вислови, як їх уживають данці. Оберіть навчальний напрям, щоб почати.",
    "pl": "Ucz się czasowników z przyimkami i codziennych zwrotów tak, jak używają ich Duńczycy. Wybierz ścieżkę nauki, aby zacząć."
  },
  "Hurtig øvelse": {
    "en": "Quick practice",
    "uk": "Швидка практика",
    "pl": "Szybkie ćwiczenie"
  },
  "Blandet repetition (alt)": {
    "en": "Mixed revision (all)",
    "uk": "Змішане повторення (усе)",
    "pl": "Powtórka mieszana (wszystko)"
  },
  "Svage ord": {
    "en": "Weak words",
    "uk": "Складні слова",
    "pl": "Trudne słowa"
  },
  "Øv dig lidt mere først, så finder vi dine svage ord.": {
    "en": "Practise a little more first, then we can identify your weak words.",
    "uk": "Спочатку трохи більше попрактикуйтеся, тоді ми визначимо складні для вас слова.",
    "pl": "Poćwicz najpierw trochę więcej, a wtedy znajdziemy twoje trudne słowa."
  },
  "Blandet repetition": {
    "en": "Mixed revision",
    "uk": "Змішане повторення",
    "pl": "Powtórka mieszana"
  },
  "Få 80 % i den forrige kategori for at låse op": {
    "en": "Get 80% in the previous category to unlock this one",
    "uk": "Наберіть 80% у попередній категорії, щоб відкрити цю",
    "pl": "Zdobądź 80% w poprzedniej kategorii, aby ją odblokować"
  },
  "KLARET": {
    "en": "COMPLETE",
    "uk": "ВИКОНАНО",
    "pl": "UKOŃCZONO"
  },
  "LÅST": {
    "en": "LOCKED",
    "uk": "ЗАКРИТО",
    "pl": "ZABLOKOWANE"
  },
  "Alle niveauer": {
    "en": "All levels",
    "uk": "Усі рівні",
    "pl": "Wszystkie poziomy"
  },
  "← Tilbage": {
    "en": "← Back",
    "uk": "← Назад",
    "pl": "← Wstecz"
  },
  "CEFR-niveau:": {
    "en": "CEFR level:",
    "uk": "Рівень CEFR:",
    "pl": "Poziom CEFR:"
  },
  "CEFR-niveau": {
    "en": "CEFR level",
    "uk": "Рівень CEFR",
    "pl": "Poziom CEFR"
  },
  "Start med kategori 1": {
    "en": "Start with category 1",
    "uk": "Почати з категорії 1",
    "pl": "Zacznij od kategorii 1"
  },
  "Flervalg": {
    "en": "Multiple choice",
    "uk": "Вибір відповіді",
    "pl": "Wybór wielokrotny"
  },
  "Vælg den rigtige betydning": {
    "en": "Choose the correct meaning",
    "uk": "Оберіть правильне значення",
    "pl": "Wybierz właściwe znaczenie"
  },
  "Vendekort": {
    "en": "Flashcards",
    "uk": "Картки",
    "pl": "Fiszki"
  },
  "Vend kortet og tjek dig selv": {
    "en": "Turn over the card and check yourself",
    "uk": "Переверніть картку й перевірте себе",
    "pl": "Odwróć kartę i sprawdź się"
  },
  "Find par": {
    "en": "Match pairs",
    "uk": "Знайдіть пари",
    "pl": "Dopasuj pary"
  },
  "Forbind dansk ↔ engelsk": {
    "en": "Match Danish ↔ English",
    "uk": "Поєднайте данську ↔ англійську",
    "pl": "Połącz duński ↔ angielski"
  },
  "Tidsudfordring": {
    "en": "Timed challenge",
    "uk": "Завдання на час",
    "pl": "Wyzwanie na czas"
  },
  "Slå uret": {
    "en": "Beat the timer",
    "uk": "Встигніть до завершення часу",
    "pl": "Pokonaj czas"
  },
  "Hele forløbet blandet": {
    "en": "Mix the entire learning path",
    "uk": "Змішайте весь навчальний напрям",
    "pl": "Wymieszaj całą ścieżkę nauki"
  },
  "Intervalrepetition": {
    "en": "Spaced repetition",
    "uk": "Інтервальне повторення",
    "pl": "Powtórki interwałowe"
  },
  "Gentag det, der er på tide": {
    "en": "Review items that are due",
    "uk": "Повторіть те, що настав час повторити",
    "pl": "Powtórz to, na co przyszedł czas"
  },
  "Ret op på de svage punkter": {
    "en": "Work on weak points",
    "uk": "Опрацюйте складні місця",
    "pl": "Popracuj nad słabymi punktami"
  },
  "Ingen udtryk i denne kategori passer til niveauet – prøv »Alle niveauer«.": {
    "en": "No expressions in this category match the level. Try “All levels”.",
    "uk": "У цій категорії немає висловів для цього рівня. Спробуйте «Усі рівні».",
    "pl": "W tej kategorii nie ma wyrażeń pasujących do tego poziomu. Spróbuj „Wszystkie poziomy”."
  },
  "Ingen udtryk passer til niveauet – prøv »Alle niveauer«.": {
    "en": "No expressions match the level. Try “All levels”.",
    "uk": "Немає висловів для цього рівня. Спробуйте «Усі рівні».",
    "pl": "Żadne wyrażenia nie pasują do tego poziomu. Spróbuj „Wszystkie poziomy”."
  },
  "Der er ikke nok svage ord endnu – øv dig videre!": {
    "en": "There are not enough weak words yet. Keep practising!",
    "uk": "Ще недостатньо складних слів. Продовжуйте практикуватися!",
    "pl": "Jeszcze nie ma wystarczająco dużo trudnych słów. Ćwicz dalej!"
  },
  "✕ Afslut": {
    "en": "✕ Exit",
    "uk": "✕ Вийти",
    "pl": "✕ Zakończ"
  },
  "Dansk → engelsk": {
    "en": "Danish → English",
    "uk": "Данська → англійська",
    "pl": "Duński → angielski"
  },
  "Engelsk → dansk": {
    "en": "English → Danish",
    "uk": "Англійська → данська",
    "pl": "Angielski → duński"
  },
  "Tiden er gået!": {
    "en": "Time is up!",
    "uk": "Час вийшов!",
    "pl": "Czas minął!"
  },
  "Godt klaret!": {
    "en": "Well done!",
    "uk": "Молодці!",
    "pl": "Dobra robota!"
  },
  "Flot arbejde!": {
    "en": "Great work!",
    "uk": "Чудова робота!",
    "pl": "Świetna robota!"
  },
  "Fremragende!": {
    "en": "Excellent!",
    "uk": "Відмінно!",
    "pl": "Doskonale!"
  },
  "Du lærer hurtigt!": {
    "en": "You are learning quickly!",
    "uk": "Ви швидко навчаєтеся!",
    "pl": "Szybko się uczysz!"
  },
  "Perfekt!": {
    "en": "Perfect!",
    "uk": "Ідеально!",
    "pl": "Idealnie!"
  },
  "Sådan!": {
    "en": "That's it!",
    "uk": "Так тримати!",
    "pl": "Tak trzymaj!"
  },
  "Prøv igen!": {
    "en": "Try again!",
    "uk": "Спробуйте ще раз!",
    "pl": "Spróbuj ponownie!"
  },
  "Ikke helt — øv videre!": {
    "en": "Not quite. Keep practising!",
    "uk": "Не зовсім. Продовжуйте практикуватися!",
    "pl": "Niezupełnie. Ćwicz dalej!"
  },
  "Næsten!": {
    "en": "Almost!",
    "uk": "Майже!",
    "pl": "Prawie!"
  },
  "tryk på kortet for at vende det": {
    "en": "tap the card to turn it over",
    "uk": "натисніть картку, щоб перевернути її",
    "pl": "dotknij karty, aby ją odwrócić"
  },
  "Dansk": {
    "en": "Danish",
    "uk": "Данська",
    "pl": "Duński"
  },
  "Engelsk": {
    "en": "English",
    "uk": "Англійська",
    "pl": "Angielski"
  },
  "tryk for at se svaret": {
    "en": "tap to see the answer",
    "uk": "натисніть, щоб побачити відповідь",
    "pl": "dotknij, aby zobaczyć odpowiedź"
  },
  "vidste du det?": {
    "en": "did you know it?",
    "uk": "ви знали відповідь?",
    "pl": "czy znałeś odpowiedź?"
  },
  "Jeg øver stadig": {
    "en": "I’m still practising",
    "uk": "Я ще практикуюся",
    "pl": "Nadal ćwiczę"
  },
  "Det vidste jeg": {
    "en": "I knew it",
    "uk": "Я знав(-ла) відповідь",
    "pl": "Znałem(-am) to"
  },
  "tryk på et dansk udtryk og derefter på den engelske betydning.": {
    "en": "tap a Danish expression and then its English meaning.",
    "uk": "натисніть данський вислів, а потім його англійське значення.",
    "pl": "dotknij duńskiego wyrażenia, a potem jego angielskiego znaczenia."
  },
  "Fremragende! Alle par er fundet!": {
    "en": "Excellent! All pairs found!",
    "uk": "Відмінно! Усі пари знайдено!",
    "pl": "Doskonale! Wszystkie pary znalezione!"
  },
  "Rigtigt par:": {
    "en": "Correct pair:",
    "uk": "Правильна пара:",
    "pl": "Poprawna para:"
  },
  "Alle par er fundet!": {
    "en": "All pairs found!",
    "uk": "Усі пари знайдено!",
    "pl": "Wszystkie pary znalezione!"
  },
  "Godt forsøg!": {
    "en": "Good try!",
    "uk": "Гарна спроба!",
    "pl": "Dobra próba!"
  },
  "Bliv ved — du lærer!": {
    "en": "Keep going — you’re learning!",
    "uk": "Не зупиняйтеся — ви навчаєтеся!",
    "pl": "Nie poddawaj się — uczysz się!"
  },
  "Rigtige": {
    "en": "Correct",
    "uk": "Правильно",
    "pl": "Poprawne"
  },
  "Træfsikkerhed": {
    "en": "Accuracy",
    "uk": "Точність",
    "pl": "Dokładność"
  },
  "Optjent XP": {
    "en": "XP earned",
    "uk": "Зароблено XP",
    "pl": "Zdobyte XP"
  },
  "↻ Spil igen": {
    "en": "↻ Play again",
    "uk": "↻ Грати ще раз",
    "pl": "↻ Zagraj ponownie"
  },
  "Din statistik": {
    "en": "Your statistics",
    "uk": "Ваша статистика",
    "pl": "Twoje statystyki"
  },
  "runder spillet": {
    "en": "rounds played",
    "uk": "зіграно раундів",
    "pl": "rozegranych rund"
  },
  "Lært i alt": {
    "en": "Total learned",
    "uk": "Усього вивчено",
    "pl": "Łącznie nauczono"
  },
  "Bedste serie": {
    "en": "Best streak",
    "uk": "Найкраща серія",
    "pl": "Najlepsza seria"
  },
  "XP i alt": {
    "en": "Total XP",
    "uk": "Усього XP",
    "pl": "Łącznie XP"
  },
  "Kategorier klaret": {
    "en": "Categories completed",
    "uk": "Виконано категорій",
    "pl": "Ukończone kategorie"
  },
  "Samlet beherskelse": {
    "en": "Overall mastery",
    "uk": "Загальне опанування",
    "pl": "Ogólne opanowanie"
  },
  "Daglig fremgang (svar pr. dag)": {
    "en": "Daily progress (answers per day)",
    "uk": "Щоденний прогрес (відповідей за день)",
    "pl": "Postęp dzienny (odpowiedzi na dzień)"
  },
  "Dine svageste udtryk": {
    "en": "Your weakest expressions",
    "uk": "Найскладніші для вас вислови",
    "pl": "Twoje najsłabsze wyrażenia"
  },
  "Spil et par runder for at se, hvor du skal øve dig mere.": {
    "en": "Play a few rounds to see where you need more practice.",
    "uk": "Зіграйте кілька раундів, щоб побачити, що потрібно попрактикувати.",
    "pl": "Zagraj kilka rund, aby zobaczyć, co wymaga więcej ćwiczeń."
  },
  "Dine stærkeste udtryk": {
    "en": "Your strongest expressions",
    "uk": "Ваші найкраще опановані вислови",
    "pl": "Twoje najmocniejsze wyrażenia"
  },
  "Ingen data endnu – kom i gang med at øve!": {
    "en": "No data yet — start practising!",
    "uk": "Ще немає даних — почніть практикуватися!",
    "pl": "Jeszcze brak danych — zacznij ćwiczyć!"
  },
  "Data": {
    "en": "Data",
    "uk": "Дані",
    "pl": "Dane"
  },
  "Nulstil alle fremskridt": {
    "en": "Reset all progress",
    "uk": "Скинути весь прогрес",
    "pl": "Zresetuj cały postęp"
  },
  "Vil du nulstille alle fremskridt, al XP og alle dage i træk?": {
    "en": "Do you want to reset all progress, XP and streaks?",
    "uk": "Скинути весь прогрес, XP та серії днів?",
    "pl": "Czy chcesz zresetować cały postęp, XP i serie dni?"
  },
  "Fremskridt nulstillet": {
    "en": "Progress reset",
    "uk": "Прогрес скинуто",
    "pl": "Postęp zresetowany"
  },
  "Første skridt": {
    "en": "First step",
    "uk": "Перший крок",
    "pl": "Pierwszy krok"
  },
  "3 dage i træk": {
    "en": "3-day streak",
    "uk": "3 дні поспіль",
    "pl": "3 dni z rzędu"
  },
  "7 dage i træk": {
    "en": "7-day streak",
    "uk": "7 днів поспіль",
    "pl": "7 dni z rzędu"
  },
  "90 % rigtige": {
    "en": "90% correct",
    "uk": "90% правильних відповідей",
    "pl": "90% poprawnych odpowiedzi"
  },
  "Verbernybegynder": {
    "en": "Verb beginner",
    "uk": "Початківець у дієсловах",
    "pl": "Początkujący w czasownikach"
  },
  "Vendingsnybegynder": {
    "en": "Expression beginner",
    "uk": "Початківець у висловах",
    "pl": "Początkujący w wyrażeniach"
  },
  "Verbermester": {
    "en": "Verb master",
    "uk": "Майстер дієслів",
    "pl": "Mistrz czasowników"
  },
  "Vendingsmester": {
    "en": "Expression master",
    "uk": "Майстер висловів",
    "pl": "Mistrz wyrażeń"
  },
  "50 lært": {
    "en": "50 learned",
    "uk": "Вивчено 50",
    "pl": "Nauczono 50"
  },
  "Perfekt runde": {
    "en": "Perfect round",
    "uk": "Ідеальний раунд",
    "pl": "Idealna runda"
  },
  "Lyt": {
    "en": "Listen",
    "uk": "Слухати",
    "pl": "Słuchaj"
  },
  "Vendekort: tryk på Enter for at vende kortet": {
    "en": "Flashcard: press Enter to turn it over",
    "uk": "Картка: натисніть Enter, щоб перевернути її",
    "pl": "Fiszka: naciśnij Enter, aby ją odwrócić"
  },
  "Øv videre": {
    "en": "Keep practising",
    "uk": "Продовжити вправи",
    "pl": "Ćwicz dalej"
  },
  "Dansk Mester: lær danske hverdagsvendinger": {
    "en": "Danish Master: learn everyday Danish expressions",
    "uk": "Майстер данської: вивчайте повсякденні данські вислови",
    "pl": "Mistrz duńskiego: ucz się codziennych duńskich zwrotów"
  },
  "Dansk Mester er gratis øvelser i danske hverdagsvendinger for dig, der er ny til sproget på A1–A2-niveau. Du træner de faste udtryk, du bruger hver dag: hilsner, småsnak, og verber, der altid følges af en bestemt præposition, som at glæde sig til eller at være bange for. I stedet for at lære ordene enkeltvis øver du hele vendingen på én gang, så den sidder fast, når du skal bruge den i en rigtig samtale.": {
    "en": "Danish Master offers free exercises in everyday Danish for A1–A2 beginners. Practise greetings, small talk and verbs that go with a particular preposition, such as “at glæde sig til” or “at være bange for”. Instead of learning words individually, practise the entire expression so you can remember it in a real conversation.",
    "uk": "Майстер данської пропонує безкоштовні вправи з повсякденних данських висловів для початківців рівня A1–A2. Практикуйте привітання, невимушені розмови та дієслова з певним прийменником, наприклад «at glæde sig til» або «at være bange for». Замість окремих слів вивчайте цілі вислови, щоб запам’ятати їх для справжньої розмови.",
    "pl": "Mistrz duńskiego to bezpłatne ćwiczenia z codziennego duńskiego dla początkujących na poziomie A1–A2. Ćwicz powitania, pogawędki oraz czasowniki, które zawsze łączą się z określonym przyimkiem, jak „at glæde sig til” czy „at være bange for”. Zamiast uczyć się pojedynczych słów, ćwicz cały zwrot naraz, aby zapamiętać go na potrzeby prawdziwej rozmowy."
  },
  "Ofte stillede spørgsmål": {
    "en": "Frequently asked questions",
    "uk": "Поширені запитання",
    "pl": "Najczęściej zadawane pytania"
  },
  "Hvorfor er det vigtigt at lære hele vendinger og ikke bare enkeltord?": {
    "en": "Why is learning whole expressions rather than individual words important?",
    "uk": "Чому важливо вивчати цілі вислови, а не лише окремі слова?",
    "pl": "Dlaczego ważne jest uczenie się całych zwrotów, a nie pojedynczych słów?"
  },
  "Mange danske udtryk giver ikke mening ord for ord, og verber med fast præposition (som vente på eller tænke på) skal læres som én enhed for at blive brugt rigtigt.": {
    "en": "Many Danish expressions do not make sense word for word. Verbs with fixed prepositions (such as “vente på” or “tænke på”) should be learned as a unit to use them correctly.",
    "uk": "Багато данських висловів не мають сенсу при дослівному перекладі. Дієслова зі сталими прийменниками (наприклад «vente på» або «tænke på») слід вивчати як одне ціле, щоб уживати їх правильно.",
    "pl": "Wiele duńskich wyrażeń nie ma sensu, jeśli tłumaczyć je słowo po słowie. Czasowniki ze stałym przyimkiem (jak „vente på” czy „tænke på”) należy uczyć się jako całości, aby używać ich poprawnie."
  },
  "Hvilket niveau er Dansk Mester til?": {
    "en": "Which level is Danish Master for?",
    "uk": "Для якого рівня Майстер данської?",
    "pl": "Dla jakiego poziomu jest Mistrz duńskiego?"
  },
  "Spillet er lavet til begyndere på A1–A2-niveau, der vil kunne klare en almindelig samtale.": {
    "en": "The game is made for A1–A2 beginners who want to manage an ordinary conversation.",
    "uk": "Гра створена для початківців A1–A2, які хочуть підтримувати звичайну розмову.",
    "pl": "Gra jest przeznaczona dla początkujących na poziomie A1–A2, którzy chcą poradzić sobie ze zwykłą rozmową."
  },
  "Kan jeg bruge spillet, hvis jeg lige er startet med at lære dansk?": {
    "en": "Can I play if I have just started learning Danish?",
    "uk": "Чи можна грати, якщо я щойно почав(-ла) вивчати данську?",
    "pl": "Czy mogę grać, jeśli dopiero zacząłem(-ęłam) uczyć się duńskiego?"
  },
  "Ja. Dansk Mester starter med de mest grundlæggende hilsner og vendinger, så det er et godt sted at begynde.": {
    "en": "Yes. Danish Master starts with the most basic greetings and expressions, so it is a good starting point.",
    "uk": "Так. Майстер данської починається з найпростіших привітань і висловів, тож це гарний початок.",
    "pl": "Tak. Mistrz duńskiego zaczyna od najbardziej podstawowych powitań i zwrotów, więc to dobry punkt wyjścia."
  },
  "Hvad er forskellen på Dansk Mester og Idiomjægeren?": {
    "en": "What is the difference between Danish Master and Idiom Hunter?",
    "uk": "Чим відрізняються Майстер данської та Мисливець за ідіомами?",
    "pl": "Czym różnią się Mistrz duńskiego i Łowca idiomów?"
  },
  "Dansk Mester træner hverdagssprog til begyndere, mens Idiomjægeren er for viderekomne og handler om idiomer og talemåder, der ikke skal forstås bogstaveligt.": {
    "en": "Danish Master practises everyday language for beginners, while Idiom Hunter is for advanced learners and covers expressions not meant literally.",
    "uk": "Майстер данської навчає повсякденної мови початківців, а Мисливець за ідіомами призначений для досвідчених учнів і охоплює ідіоми, які не слід розуміти дослівно.",
    "pl": "Mistrz duńskiego ćwiczy codzienny język dla początkujących, podczas gdy Łowca idiomów jest dla zaawansowanych i dotyczy idiomów oraz powiedzeń, których nie należy rozumieć dosłownie."
  },
  "Præpositionsmester – øv i, på, til og af →": {
    "en": "Preposition Master – practise i, på, til and af →",
    "uk": "Майстер прийменників — практикуйте i, på, til та af →",
    "pl": "Mistrz przyimków – ćwicz i, på, til i af →"
  },
  "Idiomjægeren – danske talemåder og idiomer →": {
    "en": "Idiom Hunter – Danish sayings and idioms →",
    "uk": "Мисливець за ідіомами — данські вислови та ідіоми →",
    "pl": "Łowca idiomów – duńskie powiedzenia i idiomy →"
  }
};
const notes={
  "verbs|stå op": {
    "da": "Bruges om at komme ud af sengen om morgenen.",
    "en": "Used for getting out of bed in the morning.",
    "uk": "Вживається, коли людина вранці встає з ліжка.",
    "pl": "Używane, gdy ktoś rano wstaje z łóżka."
  },
  "verbs|gå ud": {
    "da": "Bruges om at forlade hjemmet, fx for at være sammen med andre.",
    "en": "Used for leaving home, for example to spend time with others.",
    "uk": "Вживається, коли виходять з дому, наприклад, щоб провести час з іншими.",
    "pl": "Używane, gdy ktoś wychodzi z domu, na przykład żeby spędzić czas z innymi."
  },
  "verbs|komme ind": {
    "da": "Bruges både om at træde ind og om at bede nogen komme indenfor.",
    "en": "Used both when entering and when inviting someone inside.",
    "uk": "Вживається і коли заходять усередину, і коли запрошують когось увійти.",
    "pl": "Używane zarówno przy wchodzeniu, jak i przy zapraszaniu kogoś do środka."
  },
  "verbs|komme tilbage": {
    "da": "At vende tilbage til et sted, man har været væk fra.",
    "en": "To return to a place you have been away from.",
    "uk": "Повернутися до місця, де вас певний час не було.",
    "pl": "Wrócić do miejsca, z którego się wyjechało."
  },
  "verbs|tage af sted": {
    "da": "At drage af sted – ofte når man begynder på en tur.",
    "en": "To set off, often when beginning a journey.",
    "uk": "Вирушити, часто на початку подорожі.",
    "pl": "Wyruszyć, często na początku podróży."
  },
  "verbs|holde op": {
    "da": "Bruges til at få nogen til at stoppe med noget: »Hold op!«",
    "en": "Used to tell someone to stop doing something: “Hold op!”",
    "uk": "Вживається, щоб попросити когось припинити щось робити: «Hold op!»",
    "pl": "Używane, by powiedzieć komuś, żeby przestał coś robić: „Hold op!”"
  },
  "verbs|blive ved": {
    "da": "At fortsætte med noget og ikke give op.",
    "en": "To keep doing something and not give up.",
    "uk": "Продовжувати щось робити й не здаватися.",
    "pl": "Robić coś dalej i się nie poddawać."
  },
  "verbs|gå i gang": {
    "da": "Det almindelige udtryk for at begynde på en opgave eller et projekt.",
    "en": "The usual expression for starting a task or project.",
    "uk": "Звичайний вислів, коли починають завдання або проєкт.",
    "pl": "Zwykłe wyrażenie oznaczające rozpoczęcie zadania lub projektu."
  },
  "verbs|tale om": {
    "da": "Lidt mere formelt end »snakke om« – bruges, når man drøfter et emne alvorligt.",
    "en": "Slightly more formal than “snakke om”; used when discussing a topic seriously.",
    "uk": "Трохи формальніше, ніж «snakke om»; вживається під час серйозного обговорення теми.",
    "pl": "Nieco bardziej formalne niż „snakke om”; używane, gdy poważnie omawia się jakiś temat."
  },
  "verbs|snakke om": {
    "da": "Hverdagsudgaven, når man taler løst om noget med venner.",
    "en": "The everyday version, used for casual conversations with friends.",
    "uk": "Повсякденний варіант для невимушеної розмови з друзями.",
    "pl": "Wersja codzienna, używana w swobodnych rozmowach z przyjaciółmi."
  },
  "verbs|spørge om": {
    "da": "Bruges, når man stiller et spørgsmål om et bestemt emne eller en bestemt ting.",
    "en": "Used when asking a question about a specific topic or thing.",
    "uk": "Вживається, коли ставлять запитання про певну тему чи річ.",
    "pl": "Używane, gdy pyta się o konkretny temat lub rzecz."
  },
  "verbs|bede om": {
    "da": "Bruges, når man anmoder om noget, fx hjælp – ikke bare stiller et spørgsmål.",
    "en": "Used to request something, such as help, rather than simply asking a question.",
    "uk": "Вживається, коли просять про щось, наприклад, про допомогу, а не просто ставлять запитання.",
    "pl": "Używane, gdy prosi się o coś, na przykład o pomoc, a nie tylko zadaje pytanie."
  },
  "verbs|høre om": {
    "da": "Bruges, når man har fået nyheder eller oplysninger om noget.",
    "en": "Used when you have heard news or information about something.",
    "uk": "Вживається, коли ви почули новини або дізналися щось про певну справу.",
    "pl": "Używane, gdy usłyszało się jakieś wiadomości lub informacje o czymś."
  },
  "verbs|komme med": {
    "da": "Har to betydninger: at tage med nogen eller at byde ind med en idé eller et forslag.",
    "en": "Two meanings: go along with someone, or contribute an idea or suggestion.",
    "uk": "Має два значення: піти разом із кимось або запропонувати ідею чи рішення.",
    "pl": "Dwa znaczenia: iść z kimś razem albo zaproponować pomysł lub sugestię."
  },
  "verbs|tænke på": {
    "da": "At have nogen eller noget i tankerne.",
    "en": "To have someone or something on your mind.",
    "uk": "Думати про когось або щось, мати це на думці.",
    "pl": "Mieć kogoś lub coś na myśli."
  },
  "verbs|tænke over": {
    "da": "Mere eftertænksomt end »tænke på« – at overveje noget grundigt.",
    "en": "More reflective than “tænke på”: to consider something carefully.",
    "uk": "Глибше розмірковування, ніж «tænke på»: ретельно обдумувати щось.",
    "pl": "Bardziej refleksyjne niż „tænke på”: dokładnie coś przemyśleć."
  },
  "verbs|arbejde med": {
    "da": "Bruges om at arbejde sammen med en person eller med et værktøj eller projekt.",
    "en": "Used for working with a person, a tool or a project.",
    "uk": "Вживається, коли працюють із людиною, інструментом або над проєктом.",
    "pl": "Używane, gdy pracuje się z osobą, narzędziem lub nad projektem."
  },
  "verbs|begynde på": {
    "da": "Bruges om at gå i gang med en bestemt opgave: »begynde på« en opgave, men »begynde med at« + infinitiv.",
    "en": "Use “begynde på” for starting a specific task, but “begynde med at” before an infinitive.",
    "uk": "Для початку конкретного завдання вживають «begynde på», а перед інфінітивом — «begynde med at».",
    "pl": "Użyj „begynde på” przy rozpoczynaniu konkretnego zadania, ale „begynde med at” przed bezokolicznikiem."
  },
  "verbs|fortsætte med": {
    "da": "Bruges om at føre noget videre, som allerede er i gang.",
    "en": "Used for continuing something that is already underway.",
    "uk": "Вживається, коли продовжують те, що вже розпочато.",
    "pl": "Używane przy kontynuowaniu czegoś, co już się zaczęło."
  },
  "verbs|deltage i": {
    "da": "Lidt formelt verbum for at tage del i en begivenhed, et møde eller en aktivitet.",
    "en": "A slightly formal verb for taking part in an event, meeting or activity.",
    "uk": "Трохи формальне дієслово зі значенням брати участь у події, зустрічі чи діяльності.",
    "pl": "Nieco formalny czasownik oznaczający uczestnictwo w wydarzeniu, spotkaniu lub zajęciu."
  },
  "verbs|lykkes med": {
    "da": "Bruges upersonligt: »Det lykkedes mig at …« eller »Det lykkedes med projektet.«",
    "en": "Used impersonally: “Det lykkedes mig at …” or “Det lykkedes med projektet.”",
    "uk": "Вживається в безособових конструкціях: «Det lykkedes mig at …» або «Det lykkedes med projektet.»",
    "pl": "Używane bezosobowo: „Det lykkedes mig at …” albo „Det lykkedes med projektet.”"
  },
  "verbs|hjælpe med": {
    "da": "Bruges om at hjælpe nogen med en opgave – med »med«, ikke »til«.",
    "en": "Help someone with a task: use “med”, not “til”.",
    "uk": "Допомогти комусь із завданням: вживайте «med», а не «til».",
    "pl": "Pomóc komuś w zadaniu: użyj „med”, nie „til”."
  },
  "verbs|sørge for": {
    "da": "At sikre sig, at noget bliver gjort – meget almindeligt på arbejdspladsen.",
    "en": "To make sure something gets done; very common in the workplace.",
    "uk": "Подбати, щоб щось було зроблено; дуже поширений вислів на роботі.",
    "pl": "Zadbać, żeby coś zostało zrobione; bardzo częste w pracy."
  },
  "verbs|afhænge af": {
    "da": "Bruges om noget, der afhænger af noget andet, fx »Det afhænger af vejret«.",
    "en": "Used for something depending on something else, e.g. “Det afhænger af vejret”.",
    "uk": "Вживається, коли щось залежить від іншого, наприклад: «Det afhænger af vejret».",
    "pl": "Używane, gdy coś zależy od czegoś innego, np. „Det afhænger af vejret”."
  },
  "verbs|være interesseret i": {
    "da": "Bruges om interesse for et emne, en hobby eller et menneske.",
    "en": "Used for interest in a topic, hobby or person.",
    "uk": "Вживається для вираження інтересу до теми, заняття чи людини.",
    "pl": "Używane, gdy mówi się o zainteresowaniu tematem, hobby lub osobą."
  },
  "verbs|være god til": {
    "da": "Bruges om evner og talenter – husk »til«, ikke »i« eller »med«.",
    "en": "Used for abilities and talents. Remember “til”, not “i” or “med”.",
    "uk": "Вживається щодо здібностей і талантів. Запам’ятайте «til», а не «i» чи «med».",
    "pl": "Używane przy umiejętnościach i talentach. Pamiętaj: „til”, nie „i” ani „med”."
  },
  "verbs|være dårlig til": {
    "da": "Det modsatte af »være god til« – samme præposition »til«.",
    "en": "The opposite of “være god til”, with the same preposition “til”.",
    "uk": "Протилежність «være god til» із тим самим прийменником «til».",
    "pl": "Przeciwieństwo „være god til”, z tym samym przyimkiem „til”."
  },
  "verbs|være bange for": {
    "da": "Bruges om frygt for noget bestemt, med præpositionen »for«.",
    "en": "Used for fear of something specific, with the preposition “for”.",
    "uk": "Вживається, коли бояться чогось конкретного, з прийменником «for».",
    "pl": "Używane przy strachu przed czymś konkretnym, z przyimkiem „for”."
  },
  "verbs|være glad for": {
    "da": "Et meget almindeligt udtryk for at være glad for noget.",
    "en": "A very common expression for being pleased about something.",
    "uk": "Дуже поширений вислів, коли щось тішить людину.",
    "pl": "Bardzo częste wyrażenie oznaczające zadowolenie z czegoś."
  },
  "verbs|være træt af": {
    "da": "Bruges om at have fået nok af noget – ikke om at være fysisk træt. Husk »af«.",
    "en": "Means having had enough of something, not being physically tired. Remember “af”.",
    "uk": "Означає, що щось набридло, а не фізичну втому. Запам’ятайте «af».",
    "pl": "Oznacza, że ktoś ma czegoś dość, a nie że jest fizycznie zmęczony. Pamiętaj: „af”."
  },
  "verbs|tro på": {
    "da": "At have tillid til en idé, en person eller en mulighed.",
    "en": "To have faith in an idea, person or possibility.",
    "uk": "Вірити в ідею, людину чи можливість.",
    "pl": "Wierzyć w pomysł, osobę lub możliwość."
  },
  "verbs|drømme om": {
    "da": "Bruges både om rigtige drømme, når man sover, og om håb og forhåbninger.",
    "en": "Used both for dreams while sleeping and for hopes or aspirations.",
    "uk": "Вживається і щодо снів, і щодо мрій та сподівань.",
    "pl": "Używane zarówno przy snach podczas spania, jak i przy nadziejach czy marzeniach."
  },
  "verbs|stole på": {
    "da": "At kunne regne med nogen eller have tillid til nogen eller noget.",
    "en": "To be able to rely on or trust someone or something.",
    "uk": "Могти покластися на когось чи щось або довіряти їм.",
    "pl": "Móc polegać na kimś lub czymś albo komuś ufać."
  },
  "verbs|være med": {
    "da": "Et enkelt og meget almindeligt udtryk for at deltage i noget.",
    "en": "A simple, very common expression for taking part in something.",
    "uk": "Простий і дуже поширений вислів для участі в чомусь.",
    "pl": "Proste i bardzo częste wyrażenie oznaczające uczestnictwo w czymś."
  },
  "verbs|tage med": {
    "da": "Bruges, når man tager nogen eller noget med sig.",
    "en": "Used when taking someone or something along with you.",
    "uk": "Вживається, коли беруть когось або щось із собою.",
    "pl": "Używane, gdy zabiera się kogoś lub coś ze sobą."
  },
  "verbs|gå med": {
    "da": "Bruges om at følge med nogen, deltage i en aktivitet eller sige ja til en plan.",
    "en": "Used for going along with someone, joining an activity or agreeing to a plan.",
    "uk": "Вживається, коли йдуть із кимось, долучаються до діяльності або погоджуються на план.",
    "pl": "Używane przy towarzyszeniu komuś, dołączaniu do zajęcia lub zgadzaniu się na plan."
  },
  "verbs|være enig i": {
    "da": "Man er »enig i« en sag, en holdning eller et udsagn, men »enig med« en person.",
    "en": "Use “enig i” for an issue, opinion or statement, but “enig med” for a person.",
    "uk": "Вживайте «enig i» щодо питання, думки чи твердження, а «enig med» — щодо людини.",
    "pl": "Użyj „enig i” w odniesieniu do sprawy, opinii lub stwierdzenia, a „enig med” w odniesieniu do osoby."
  },
  "verbs|være uenig i": {
    "da": "Det modsatte af »være enig i« – man er »uenig i« en sag og »uenig med« en person.",
    "en": "The opposite of “være enig i”: “uenig i” an issue, “uenig med” a person.",
    "uk": "Протилежність «være enig i»: «uenig i» щодо питання, «uenig med» щодо людини.",
    "pl": "Przeciwieństwo „være enig i”: „uenig i” sprawa, „uenig med” osoba."
  },
  "verbs|passe på": {
    "da": "Bruges både som advarsel (»Pas på!«) og om at tage sig af nogen eller noget.",
    "en": "Used both as a warning (“Pas på!”) and for looking after someone or something.",
    "uk": "Вживається і як попередження («Pas på!»), і для позначення турботи про когось чи щось.",
    "pl": "Używane zarówno jako ostrzeżenie („Pas på!”), jak i przy opiekowaniu się kimś lub czymś."
  },
  "verbs|tage sig af": {
    "da": "En lidt mere formel måde at sige, at man tager ansvar for nogen eller noget.",
    "en": "A slightly more formal way to say that you take responsibility for someone or something.",
    "uk": "Трохи формальніший спосіб сказати, що ви берете відповідальність за когось чи щось.",
    "pl": "Nieco bardziej formalny sposób powiedzenia, że bierze się odpowiedzialność za kogoś lub coś."
  },
  "verbs|høre til": {
    "da": "Bruges om at tilhøre en gruppe eller kategori – mere abstrakt end at eje noget.",
    "en": "Used for belonging to a group or category; more abstract than owning something.",
    "uk": "Означає належність до групи чи категорії, а не володіння річчю.",
    "pl": "Używane przy przynależności do grupy lub kategorii; bardziej abstrakcyjne niż posiadanie czegoś."
  },
  "verbs|vente på": {
    "da": "Bruges om at vente på en person, en begivenhed eller en ting – husk »på«.",
    "en": "Used when waiting for a person, event or thing. Remember “på”.",
    "uk": "Вживається, коли чекають людину, подію чи річ. Запам’ятайте «på».",
    "pl": "Używane przy czekaniu na osobę, wydarzenie lub rzecz. Pamiętaj: „på”."
  },
  "verbs|lede efter": {
    "da": "Bruges om aktivt at lede efter noget, man har mistet eller har brug for.",
    "en": "Used for actively looking for something you have lost or need.",
    "uk": "Вживається, коли активно шукають щось загублене або необхідне.",
    "pl": "Używane przy aktywnym szukaniu czegoś, co się zgubiło lub czego się potrzebuje."
  },
  "verbs|søge efter": {
    "da": "Mere formelt end »lede efter« – bruges ofte om job eller oplysninger.",
    "en": "More formal than “lede efter”; often used for jobs or information.",
    "uk": "Формальніше, ніж «lede efter»; часто вживається щодо пошуку роботи або інформації.",
    "pl": "Bardziej formalne niż „lede efter”; często używane w odniesieniu do pracy lub informacji."
  },
  "verbs|kigge på": {
    "da": "Den afslappede hverdagsudgave af »se på«.",
    "en": "The casual everyday version of “se på”.",
    "uk": "Невимушений повсякденний варіант «se på».",
    "pl": "Swobodna, codzienna wersja „se på”."
  },
  "verbs|se på": {
    "da": "Ligner »kigge på«, men bruges også om at følge med i fx tv eller en situation.",
    "en": "Similar to “kigge på”, but also used for watching TV or observing a situation.",
    "uk": "Схоже на «kigge på», але вживається також щодо перегляду телебачення або спостереження за ситуацією.",
    "pl": "Podobne do „kigge på”, ale używane też przy oglądaniu telewizji lub obserwowaniu sytuacji."
  },
  "verbs|finde ud af": {
    "da": "Et meget almindeligt udtryk, hvor verbet »finde« og småordene »ud« og »af« hører sammen: at opdage eller regne noget ud.",
    "en": "A very common expression combining “finde”, “ud” and “af”: discover or work something out.",
    "uk": "Дуже поширений вислів із «finde», «ud» і «af»: дізнатися або розібратися в чомусь.",
    "pl": "Bardzo częste wyrażenie łączące „finde”, „ud” i „af”: odkryć coś lub to rozgryźć."
  },
  "verbs|gå efter": {
    "da": "Bruges om at jagte et mål eller vælge en bestemt mulighed, fx »gå efter drømmen«.",
    "en": "Used for pursuing a goal or choosing a specific option, e.g. “gå efter drømmen”.",
    "uk": "Вживається, коли прагнуть мети або обирають певний варіант, наприклад: «gå efter drømmen».",
    "pl": "Używane przy dążeniu do celu lub wyborze konkretnej opcji, np. „gå efter drømmen”."
  },
  "verbs|komme over": {
    "da": "Bruges overført om at komme sig over en modgang, en sygdom eller en svær følelse.",
    "en": "Used figuratively for recovering from a setback, illness or difficult feeling.",
    "uk": "У переносному значенні — оговтатися після невдачі, хвороби чи важкого переживання.",
    "pl": "Używane przenośnie przy dochodzeniu do siebie po niepowodzeniu, chorobie lub trudnym uczuciu."
  },
  "verbs|slippe af med": {
    "da": "Et idiomatisk udtryk med tre dele: at blive fri for noget eller skille sig af med det.",
    "en": "A three-part idiomatic expression: to get free of or get rid of something.",
    "uk": "Ідіоматичний вислів із трьох частин: позбутися чогось або звільнитися від цього.",
    "pl": "Trzyczęściowe wyrażenie idiomatyczne: uwolnić się od czegoś lub się tego pozbyć."
  },
  "phrases|Det kan godt være": {
    "da": "Et uforpligtende svar, der høfligt anerkender en mulighed uden helt at give sig.",
    "en": "A non-committal answer that politely acknowledges a possibility without fully agreeing.",
    "uk": "Необов’язкова відповідь, яка ввічливо визнає можливість, але не означає повної згоди.",
    "pl": "Niezobowiązująca odpowiedź, która grzecznie dopuszcza możliwość, nie w pełni się zgadzając."
  },
  "phrases|Det kommer an på": {
    "da": "Et af de mest almindelige forbehold – efterfølges af hvad, hvem eller om.",
    "en": "One of the most common qualifications; followed by what, who or whether.",
    "uk": "Один із найпоширеніших висловів-застережень; далі вживають «що», «хто» або «чи».",
    "pl": "Jedno z najczęstszych zastrzeżeń; po nim następuje co, kto albo czy."
  },
  "phrases|Det går nok": {
    "da": "En typisk dansk beroligelse: rolig optimisme med en undertone af »det skal nok gå«.",
    "en": "Typical Danish reassurance: calm optimism, with the sense that it will work out.",
    "uk": "Типове данське заспокоєння: стриманий оптимізм і думка, що все владнається.",
    "pl": "Typowe duńskie pocieszenie: spokojny optymizm z przekonaniem, że wszystko się ułoży."
  },
  "phrases|Det er lige meget": {
    "da": "Bruges hele tiden for »lad det være« eller »det gør ingen forskel«.",
    "en": "Used constantly to mean “leave it” or “it makes no difference”.",
    "uk": "Часто вживається у значенні «облиш» або «це не має значення».",
    "pl": "Używane bardzo często w znaczeniu „zostaw to” albo „to nie ma znaczenia”."
  },
  "phrases|Det er i orden": {
    "da": "Det faste udtryk for at acceptere noget eller give tilladelse.",
    "en": "A set expression for accepting something or giving permission.",
    "uk": "Сталі слова для прийняття чогось або надання дозволу.",
    "pl": "Stałe wyrażenie oznaczające akceptację czegoś lub udzielenie pozwolenia."
  },
  "phrases|Det lyder godt": {
    "da": "En venlig bekræftelse, når man siger ja til en plan eller et forslag.",
    "en": "A friendly confirmation when agreeing to a plan or suggestion.",
    "uk": "Дружнє підтвердження, коли погоджуються на план чи пропозицію.",
    "pl": "Przyjazne potwierdzenie, gdy zgadza się na plan lub propozycję."
  },
  "phrases|Det giver mening": {
    "da": "Bruges, når man har forstået en forklaring.",
    "en": "Used when you have understood an explanation.",
    "uk": "Вживається, коли ви зрозуміли пояснення.",
    "pl": "Używane, gdy zrozumiało się wyjaśnienie."
  },
  "phrases|Det er klart": {
    "da": "En sikker bekræftelse: »selvfølgelig« eller »naturligvis«.",
    "en": "A confident confirmation: “of course” or “naturally”.",
    "uk": "Упевнене підтвердження: «звісно» або «природно».",
    "pl": "Pewne potwierdzenie: „oczywiście” albo „naturalnie”."
  },
  "phrases|Det er fair nok": {
    "da": "Lånt fra engelsk, men helt almindeligt på dansk – bruges, når man accepterer noget uden at være begejstret.",
    "en": "Borrowed from English but common in Danish, used to accept something without enthusiasm.",
    "uk": "Запозичено з англійської, але звично данською; вживають, коли приймають щось без особливого захоплення.",
    "pl": "Zapożyczone z angielskiego, ale powszechne w duńskim; używane, gdy akceptuje się coś bez entuzjazmu."
  },
  "phrases|Helt sikkert": {
    "da": "Et stærkt, eftertrykkeligt ja, der bruges både formelt og afslappet.",
    "en": "A strong, emphatic yes, used both formally and casually.",
    "uk": "Сильне, наголошене «так», яке вживається і формально, і невимушено.",
    "pl": "Mocne, zdecydowane „tak”, używane zarówno formalnie, jak i swobodnie."
  },
  "phrases|Det er jeg enig i": {
    "da": "Man er »enig i« en sag (»Det er jeg enig i«), men »enig med« en person (»Jeg er enig med dig«).",
    "en": "Use “enig i” for an issue (“Det er jeg enig i”), but “enig med” for a person (“Jeg er enig med dig”).",
    "uk": "Вживайте «enig i» щодо питання («Det er jeg enig i»), а «enig med» — щодо людини («Jeg er enig med dig»).",
    "pl": "Użyj „enig i” w odniesieniu do sprawy („Det er jeg enig i”), a „enig med” w odniesieniu do osoby („Jeg er enig med dig”)."
  },
  "phrases|Det er jeg ikke enig i": {
    "da": "Den direkte benægtelse af »enig i« – høflig og neutral, også på arbejdet.",
    "en": "The direct negative form of “enig i”; polite and neutral, including at work.",
    "uk": "Пряма заперечна форма «enig i»; ввічлива й нейтральна, зокрема на роботі.",
    "pl": "Bezpośrednia forma przecząca „enig i”; grzeczna i neutralna, również w pracy."
  },
  "phrases|Du har ret": {
    "da": "Et af de mest grundlæggende udtryk for enighed – man »har ret«.",
    "en": "A basic expression of agreement: in Danish you “har ret”.",
    "uk": "Один із базових висловів згоди: данською кажуть «har ret».",
    "pl": "Podstawowe wyrażenie zgody: po duńsku mówi się „har ret”."
  },
  "phrases|Det tror jeg ikke": {
    "da": "En blød, personlig uenighed – »tror« udtrykker en formodning og lyder høfligt.",
    "en": "A gentle personal disagreement; “tror” expresses a belief or assumption and sounds polite.",
    "uk": "М’яка особиста незгода; «tror» виражає припущення й звучить ввічливо.",
    "pl": "Łagodny, osobisty brak zgody; „tror” wyraża przekonanie lub przypuszczenie i brzmi grzecznie."
  },
  "phrases|Det kan du have ret i": {
    "da": "En diplomatisk indrømmelse – »kan« gør det til en mulighed frem for fuld enighed.",
    "en": "A diplomatic concession: “kan” makes it a possibility rather than full agreement.",
    "uk": "Дипломатична поступка: «kan» вказує на можливість, а не повну згоду.",
    "pl": "Dyplomatyczne ustępstwo: „kan” sprawia, że to tylko możliwość, a nie pełna zgoda."
  },
  "phrases|Det synes jeg også": {
    "da": "»Synes« bruges om meninger og personlige synspunkter.",
    "en": "“Synes” is used for opinions and personal views.",
    "uk": "«Synes» вживають щодо думок і особистих поглядів.",
    "pl": "„Synes” używa się przy opiniach i osobistych poglądach."
  },
  "phrases|Det synes jeg ikke": {
    "da": "Det negative modstykke til »synes jeg« – en høflig uenighed, der ikke lyder skarp.",
    "en": "The negative counterpart of “synes jeg”: polite disagreement without sounding harsh.",
    "uk": "Заперечний варіант «synes jeg»: ввічлива незгода, яка не звучить різко.",
    "pl": "Przecząca wersja „synes jeg”: grzeczny brak zgody, który nie brzmi ostro."
  },
  "phrases|Det er jeg med på": {
    "da": "Uformelt udtryk for, at man gerne vil deltage eller bakke op.",
    "en": "An informal expression for being willing to participate or support something.",
    "uk": "Неформальний вислів, коли готові долучитися чи підтримати щось.",
    "pl": "Nieformalne wyrażenie oznaczające gotowość do udziału w czymś lub poparcia czegoś."
  },
  "phrases|Det er en god idé": {
    "da": "En enkel og almindelig bekræftelse.",
    "en": "A simple and common expression of approval.",
    "uk": "Простий і поширений вислів схвалення.",
    "pl": "Proste i powszechne wyrażenie aprobaty."
  },
  "phrases|Det er ikke så enkelt": {
    "da": "Bruges til høfligt at sige, at et forslag forenkler tingene for meget.",
    "en": "Used to say politely that a suggestion oversimplifies things.",
    "uk": "Вживається, щоб ввічливо сказати, що пропозиція надто спрощує ситуацію.",
    "pl": "Używane, by grzecznie powiedzieć, że propozycja zbytnio upraszcza sprawę."
  },
  "phrases|Lad os komme i gang": {
    "da": "Det idiomatiske udtryk for at begynde – høres i starten af næsten alle danske møder.",
    "en": "An idiomatic expression for starting, heard at the beginning of many Danish meetings.",
    "uk": "Ідіоматичний вислів для початку роботи, який часто чути на данських зустрічах.",
    "pl": "Idiomatyczne wyrażenie oznaczające rozpoczęcie, słyszane na początku wielu duńskich spotkań."
  },
  "phrases|Vi tager den senere": {
    "da": "Bruges til at udskyde et punkt til senere i drøftelsen.",
    "en": "Used to postpone a point until later in the discussion.",
    "uk": "Вживається, коли відкладають питання до пізнішого етапу обговорення.",
    "pl": "Używane, by odłożyć jakiś punkt na później w dyskusji."
  },
  "phrases|Vi følger op på det": {
    "da": "»Følge op« bruges meget i det danske arbejdssprog.",
    "en": "“Følge op” is very common in Danish workplace language.",
    "uk": "«Følge op» дуже поширене в данському робочому мовленні.",
    "pl": "„Følge op” jest bardzo częste w duńskim języku biurowym."
  },
  "phrases|Vi holder kontakten": {
    "da": "En varm afslutning på mails og møder.",
    "en": "A warm closing for emails and meetings.",
    "uk": "Тепле завершення листування або зустрічі.",
    "pl": "Ciepłe zakończenie e-maili i spotkań."
  },
  "phrases|Hvad tænker du": {
    "da": "En enkel opfordring til at sige sin mening – »tænker« betyder her »mener« eller »føler«.",
    "en": "A simple invitation to share an opinion: “tænker” here means “think/feel” in the sense of an opinion.",
    "uk": "Просте запрошення висловити думку: «tænker» тут означає «вважаєте» або «відчуваєте».",
    "pl": "Proste zaproszenie do podzielenia się opinią; „tænker” oznacza tu „myśleć/czuć” w sensie posiadania zdania."
  },
  "phrases|Det skal vi se på": {
    "da": "Et høfligt løfte om at undersøge sagen – »se på« betyder her »undersøge«.",
    "en": "A polite promise to look into the matter; “se på” means investigate here.",
    "uk": "Ввічлива обіцянка розглянути справу; «se på» тут означає дослідити або розглянути.",
    "pl": "Grzeczna obietnica zajęcia się sprawą; „se på” oznacza tu zbadać."
  },
  "phrases|Det er på plads": {
    "da": "Et meget almindeligt udtryk for, at noget er ordnet eller afklaret.",
    "en": "A common expression meaning that something is arranged or clarified.",
    "uk": "Дуже поширений вислів зі значенням, що щось владнано або з’ясовано.",
    "pl": "Powszechne wyrażenie oznaczające, że coś jest załatwione albo wyjaśnione."
  },
  "phrases|Vi er på rette spor": {
    "da": "Bruges, når tingene går i den rigtige retning.",
    "en": "Used when things are moving in the right direction.",
    "uk": "Вживається, коли справи рухаються в правильному напрямку.",
    "pl": "Używane, gdy sprawy idą we właściwym kierunku."
  },
  "phrases|Det kræver lidt arbejde": {
    "da": "En diplomatisk måde at sige, at noget ikke er helt færdigt.",
    "en": "A diplomatic way to say that something is not quite finished.",
    "uk": "Дипломатичний спосіб сказати, що щось ще не завершено.",
    "pl": "Dyplomatyczny sposób powiedzenia, że coś nie jest jeszcze gotowe."
  },
  "phrases|Der er styr på det": {
    "da": "En beroligende vending, der viser, at alt er under kontrol.",
    "en": "A reassuring expression showing that everything is under control.",
    "uk": "Заспокійливий вислів, який показує, що все під контролем.",
    "pl": "Uspokajające wyrażenie pokazujące, że wszystko jest pod kontrolą."
  },
  "phrases|At have travlt": {
    "da": "Det almindelige udtryk for at have meget at lave – ikke »at være optaget«.",
    "en": "The usual expression for having a lot to do, rather than “at være optaget”.",
    "uk": "Звичайний вислів, коли багато справ, а не «at være optaget».",
    "pl": "Zwykłe wyrażenie oznaczające mnóstwo zajęć, w przeciwieństwie do „at være optaget”."
  },
  "phrases|At være på farten": {
    "da": "Bruges om en, der altid er i bevægelse og aktiv.",
    "en": "Used of someone who is constantly on the move and active.",
    "uk": "Вживається щодо людини, яка постійно в русі й активна.",
    "pl": "Używane o kimś, kto ciągle jest w ruchu i aktywny."
  },
  "phrases|At slå to fluer med ét smæk": {
    "da": "Den danske version af idiomet – med fluer, ikke fugle.",
    "en": "The Danish version of the idiom: with flies, not birds.",
    "uk": "Данський варіант ідіоми: з мухами, а не птахами.",
    "pl": "Duńska wersja idiomu: z muchami, nie z ptakami."
  },
  "phrases|At tage tyren ved hornene": {
    "da": "Bruges, når man dristigt går i kødet på et svært problem.",
    "en": "Used when boldly tackling a difficult problem.",
    "uk": "Вживається, коли сміливо беруться за складну проблему.",
    "pl": "Używane, gdy odważnie bierze się za trudny problem."
  },
  "phrases|At gå lige til sagen": {
    "da": "Afspejler den danske direkthed i kommunikationen.",
    "en": "Reflects the Danish directness in communication.",
    "uk": "Відображає характерну данську прямоту у спілкуванні.",
    "pl": "Odzwierciedla duńską bezpośredniość w komunikacji."
  },
  "phrases|At have ben i næsen": {
    "da": "Et farverigt idiom om en, der har rygrad og viljestyrke.",
    "en": "A colourful idiom for someone with backbone and determination.",
    "uk": "Образна ідіома про людину із характером і силою волі.",
    "pl": "Barwny idiom opisujący kogoś z charakterem i determinacją."
  },
  "phrases|At have is i maven": {
    "da": "Beskriver en, der bevarer roen under pres.",
    "en": "Describes someone who stays calm under pressure.",
    "uk": "Описує людину, яка зберігає спокій під тиском.",
    "pl": "Opisuje kogoś, kto zachowuje spokój pod presją."
  },
  "phrases|At være på tynd is": {
    "da": "Bruges om at være i en risikabel eller usikker situation.",
    "en": "Used for being in a risky or uncertain situation.",
    "uk": "Вживається, коли перебувають у ризикованій або невизначеній ситуації.",
    "pl": "Używane przy ryzykownej lub niepewnej sytuacji."
  },
  "phrases|At få kolde fødder": {
    "da": "At miste modet eller tøve, inden man forpligter sig.",
    "en": "To lose courage or hesitate before making a commitment.",
    "uk": "Втратити рішучість або вагатися перед тим, як взяти на себе зобов’язання.",
    "pl": "Stracić odwagę albo zawahać się przed podjęciem zobowiązania."
  },
  "phrases|At gå over gevind": {
    "da": "Ordret »at gå over gevindet« (som en skrue) – bruges om at gå for vidt eller overdrive.",
    "en": "Literally going beyond the thread of a screw; used for going too far or exaggerating.",
    "uk": "Буквально — вийти за межі різьби гвинта; означає зайти надто далеко або перебільшити.",
    "pl": "Dosłownie wyjść poza gwint śruby; używane przy przesadzaniu lub posunięciu się za daleko."
  },
  "phrases|Pyt": {
    "da": "Et typisk dansk udtryk, når man vil lade en lille irritation ligge – »pyt med det« er den fulde form.",
    "en": "Typical Danish expression when letting a small annoyance go; full form: “pyt med det”.",
    "uk": "Типовий данський вислів, коли вирішують не зважати на дрібну прикрість; повна форма — «pyt med det».",
    "pl": "Typowe duńskie wyrażenie, gdy odpuszcza się drobną irytację; pełna forma: „pyt med det”."
  },
  "phrases|Nå": {
    "da": "Et alsidigt udråbsord for forståelse, lille overraskelse eller overgang i samtalen.",
    "en": "A versatile interjection for understanding, mild surprise or a transition in conversation.",
    "uk": "Багатозначний вигук для позначення розуміння, легкого здивування або переходу в розмові.",
    "pl": "Wszechstronny wykrzyknik wyrażający zrozumienie, lekkie zaskoczenie lub przejście w rozmowie."
  },
  "phrases|Nå ja": {
    "da": "Bruges, når man pludselig kommer i tanke om noget eller erkender, at man havde glemt det.",
    "en": "Used when suddenly remembering something or realizing you had forgotten it.",
    "uk": "Вживається, коли раптом згадують щось або усвідомлюють, що забули.",
    "pl": "Używane, gdy nagle się coś przypomina albo uświadamia sobie, że się o tym zapomniało."
  },
  "phrases|Nå okay": {
    "da": "En afslappet accept – blødere end blot »okay«, og viser, at man tager det til sig.",
    "en": "A casual acceptance, softer than simply “okay”, showing that you have taken it in.",
    "uk": "Невимушене прийняття, м’якше за просте «okay», яке показує, що ви зрозуміли сказане.",
    "pl": "Swobodna akceptacja, łagodniejsza niż samo „okay”, pokazująca, że coś zostało przyjęte do wiadomości."
  },
  "phrases|Sådan er det": {
    "da": "En afdæmpet dansk måde at acceptere noget, man ikke kan ændre.",
    "en": "An understated Danish way to accept something you cannot change.",
    "uk": "Стриманий данський спосіб прийняти те, чого не можна змінити.",
    "pl": "Powściągliwy duński sposób pogodzenia się z czymś, czego nie da się zmienić."
  },
  "phrases|Det må tiden vise": {
    "da": "Bruges, når udfaldet er uvist, og kun fremtiden kan give svaret.",
    "en": "Used when the result is uncertain and only the future can tell.",
    "uk": "Вживається, коли результат невідомий і лише майбутнє дасть відповідь.",
    "pl": "Używane, gdy wynik jest niepewny i tylko przyszłość da odpowiedź."
  },
  "phrases|Det er ikke så ringe endda": {
    "da": "»Ringe« betyder »dårlig«, så udtrykket er en underdrivelse for »ret godt« – typisk dansk.",
    "en": "“Ringe” means poor; the expression understates something quite good, typically Danish.",
    "uk": "«Ringe» означає «поганий»; вислів применшує оцінку чогось досить доброго, що типово для данців.",
    "pl": "„Ringe” znaczy „słaby”; wyrażenie to niedoszacowuje czegoś całkiem dobrego, co jest typowo duńskie."
  },
  "phrases|Det kunne være værre": {
    "da": "Typisk dansk afdæmpet optimisme – man tager en ufuldkommen situation uden at klage.",
    "en": "Typical Danish understated optimism: accepting an imperfect situation without complaining.",
    "uk": "Типовий стриманий данський оптимізм: приймати недосконалу ситуацію без скарг.",
    "pl": "Typowy duński powściągliwy optymizm: przyjęcie niedoskonałej sytuacji bez narzekania."
  },
  "phrases|Ingen ko på isen": {
    "da": "Bruges, når der ikke er grund til bekymring. Hele udtrykket er »Der er ingen ko på isen«.",
    "en": "Used when there is no reason to worry. The full expression is “Der er ingen ko på isen”.",
    "uk": "Вживається, коли немає причин хвилюватися. Повний вислів — «Der er ingen ko på isen».",
    "pl": "Używane, gdy nie ma powodu do zmartwień. Pełne wyrażenie brzmi „Der er ingen ko på isen”."
  },
  "phrases|Det går fremad": {
    "da": "Et optimistisk udtryk for, at tingene skrider frem.",
    "en": "An optimistic expression indicating that things are progressing.",
    "uk": "Оптимістичний вислів про те, що справи просуваються вперед.",
    "pl": "Optymistyczne wyrażenie wskazujące, że sprawy idą do przodu."
  },
  "phrases|Finde ud af det": {
    "da": "»Finde ud af« er et af de mest almindelige udtryk for at regne noget ud.",
    "en": "“Finde ud af” is one of the most common expressions for working something out.",
    "uk": "«Finde ud af» — один із найпоширеніших висловів, коли потрібно щось з’ясувати.",
    "pl": "„Finde ud af” to jedno z najczęstszych wyrażeń oznaczających rozgryzienie czegoś."
  },
  "phrases|Tage hånd om noget": {
    "da": "Betyder, at man selv aktivt tager ansvar for noget.",
    "en": "Means actively taking responsibility for something yourself.",
    "uk": "Означає самому активно брати відповідальність за щось.",
    "pl": "Oznacza samodzielne, aktywne wzięcie za coś odpowiedzialności."
  },
  "phrases|Komme til bunds i noget": {
    "da": "Bruges om at undersøge et problem grundigt.",
    "en": "Used when investigating a problem thoroughly.",
    "uk": "Вживається, коли ґрунтовно досліджують проблему.",
    "pl": "Używane przy dokładnym badaniu problemu."
  },
  "phrases|Få styr på noget": {
    "da": "»Styr« betyder kontrol – et vigtigt udtryk på danske arbejdspladser om at få orden på noget.",
    "en": "“Styr” means control; an important Danish workplace expression for bringing something into order.",
    "uk": "«Styr» означає контроль; важливий робочий вислів данською, коли потрібно навести лад у справі.",
    "pl": "„Styr” znaczy kontrola; ważne duńskie wyrażenie biurowe oznaczające uporządkowanie czegoś."
  },
  "phrases|Løse problemet": {
    "da": "Et enkelt og direkte udtryk, der bruges både i hverdagen og på arbejdet.",
    "en": "A simple, direct expression used both in everyday life and at work.",
    "uk": "Простий і прямий вислів, уживаний і в повсякденні, і на роботі.",
    "pl": "Proste, bezpośrednie wyrażenie używane zarówno w codziennym życiu, jak i w pracy."
  },
  "phrases|Tage ansvar": {
    "da": "Et almindeligt udtryk i dansk arbejdskultur, hvor man sætter pris på ansvarlighed.",
    "en": "Common in Danish workplace culture, where responsibility is valued.",
    "uk": "Поширений у данській робочій культурі, де цінують відповідальність.",
    "pl": "Powszechne w duńskiej kulturze pracy, gdzie ceni się odpowiedzialność."
  },
  "phrases|Tage en beslutning": {
    "da": "På dansk »tager« man en beslutning – ikke »laver« eller »gør« den.",
    "en": "In Danish you “tager” a decision, not “laver” or “gør” it.",
    "uk": "Данською рішення «tager», а не «laver» чи «gør».",
    "pl": "Po duńsku decyzję się „tager”, a nie „laver” czy „gør”."
  },
  "phrases|Holde hovedet koldt": {
    "da": "Bruges om at bevare overblikket og tænke klart under pres.",
    "en": "Used for keeping an overview and thinking clearly under pressure.",
    "uk": "Вживається, коли зберігають загальне бачення й ясно мислять під тиском.",
    "pl": "Używane przy zachowaniu rozeznania i jasnym myśleniu pod presją."
  },
  "phrases|Komme videre": {
    "da": "Bruges om at komme videre efter et problem, en svær periode eller det nuværende trin.",
    "en": "Used for moving on after a problem, difficult period or the current step.",
    "uk": "Вживається, коли рухаються далі після проблеми, складного періоду або поточного етапу.",
    "pl": "Używane przy przechodzeniu dalej po problemie, trudnym okresie lub obecnym etapie."
  },
  "phrases|Se mulighederne": {
    "da": "Opfordrer til at fokusere på løsninger frem for forhindringer.",
    "en": "Encourages focusing on solutions rather than obstacles.",
    "uk": "Закликає зосередитися на рішеннях, а не на перешкодах.",
    "pl": "Zachęca do skupienia się na rozwiązaniach, a nie na przeszkodach."
  },
  "phrases|Hvordan går det": {
    "da": "Den almindelige, afslappede hilsen – »hvordan har du det?« i hverdagen.",
    "en": "The usual relaxed greeting: asking how someone is in everyday life.",
    "uk": "Звичайне невимушене привітання: запитання, як у людини справи.",
    "pl": "Zwykłe, swobodne powitanie: pytanie, jak komuś się wiedzie na co dzień."
  },
  "phrases|Hvad så": {
    "da": "En meget uformel hilsen mellem venner – »hvad nyt?«",
    "en": "A very informal greeting between friends: “what’s new?”",
    "uk": "Дуже неформальне привітання між друзями: «що нового?»",
    "pl": "Bardzo nieformalne powitanie między przyjaciółmi: „co nowego?”"
  },
  "phrases|Det var hyggeligt": {
    "da": "»Var« + »hyggeligt« (intetkøn af »hyggelig«) – siges efter en social sammenkomst for at vise, at man nød den.",
    "en": "“Var” + “hyggeligt” (neuter form of “hyggelig”); said after a social gathering to show you enjoyed it.",
    "uk": "«Var» + «hyggeligt» (форма середнього роду від «hyggelig»); кажуть після зустрічі, щоб показати, що було приємно.",
    "pl": "„Var” + „hyggeligt” (forma nijaka od „hyggelig”); mówi się to po spotkaniu towarzyskim, by pokazać, że było miło."
  },
  "phrases|Vi ses": {
    "da": "Den almindelige, afslappede afsked – »vi ses senere«.",
    "en": "The usual relaxed farewell: see you later.",
    "uk": "Звичайне невимушене прощання: побачимося пізніше.",
    "pl": "Zwykłe, swobodne pożegnanie: do zobaczenia."
  },
  "phrases|Pas på dig selv": {
    "da": "En varm afsked til mennesker, man holder af.",
    "en": "A warm farewell to people you care about.",
    "uk": "Тепле прощання з людьми, які вам небайдужі.",
    "pl": "Ciepłe pożegnanie z osobami, na których nam zależy."
  },
  "phrases|Hav en god dag": {
    "da": "En høflig og venlig afsked – »hav« er bydemåde af »have«.",
    "en": "A polite, friendly farewell; “hav” is the imperative of “have”.",
    "uk": "Ввічливе й дружнє прощання; «hav» — наказовий спосіб дієслова «have».",
    "pl": "Grzeczne, przyjazne pożegnanie; „hav” to tryb rozkazujący od „have”."
  },
  "phrases|God arbejdslyst": {
    "da": "En typisk dansk afsked til en, der skal i gang med at arbejde.",
    "en": "A typical Danish farewell wishing someone well as they start work.",
    "uk": "Типове данське побажання людині, яка починає працювати.",
    "pl": "Typowe duńskie pożegnanie życzące komuś powodzenia na początku pracy."
  },
  "phrases|Velbekomme": {
    "da": "Siges efter maden som svar på »tak for mad« – ikke som almindeligt »selv tak«.",
    "en": "Said after a meal in reply to “tak for mad”, not as a general “you’re welcome”.",
    "uk": "Кажуть після їжі у відповідь на «tak for mad», а не як звичайне «будь ласка».",
    "pl": "Mówi się to po posiłku w odpowiedzi na „tak for mad”, a nie jako ogólne „proszę bardzo”."
  },
  "phrases|Det var så lidt": {
    "da": "Det beskedne danske svar på tak, der gør indsatsen mindre, end den var.",
    "en": "A modest Danish response to thanks that downplays the effort.",
    "uk": "Скромна данська відповідь на подяку, яка применшує значення докладених зусиль.",
    "pl": "Skromna duńska odpowiedź na podziękowanie, która bagatelizuje włożony wysiłek."
  },
  "phrases|Tak for sidst": {
    "da": "En venlig dansk skik: man takker for sidste gang, man mødtes.",
    "en": "A friendly Danish custom: thanking someone for the last time you met.",
    "uk": "Дружній данський звичай: подякувати за попередню зустріч.",
    "pl": "Przyjazny duński zwyczaj: podziękowanie komuś za ostatnie spotkanie."
  },
  "phrases|Det er ikke min kop te": {
    "da": "Lånt fra engelsk – bruges på samme måde om noget, man ikke er så vild med.",
    "en": "Borrowed from English, used in the same way for something you do not especially like.",
    "uk": "Запозичено з англійської; так само вживається щодо чогось, що вам не дуже подобається.",
    "pl": "Zapożyczone z angielskiego, używane podobnie o czymś, co nam szczególnie nie odpowiada."
  },
  "phrases|Der er noget om snakken": {
    "da": "Bruges til at anerkende, at en påstand eller et rygte har noget på sig.",
    "en": "Used to acknowledge that a claim or rumour has some truth to it.",
    "uk": "Вживається, коли визнають, що в твердженні або чутці є частка правди.",
    "pl": "Używane, by przyznać, że w jakimś twierdzeniu lub plotce jest ziarno prawdy."
  },
  "phrases|Det er lettere sagt end gjort": {
    "da": "Samme opbygning som på engelsk – let i teorien, men svært i praksis.",
    "en": "Same structure as English: easy in theory but difficult in practice.",
    "uk": "Та сама структура, що в англійській: легко в теорії, але складно на практиці.",
    "pl": "Taka sama struktura jak po angielsku: łatwe w teorii, ale trudne w praktyce."
  },
  "phrases|Man skal ikke male fanden på væggen": {
    "da": "Ordret »man skal ikke male fanden på væggen« – en advarsel mod at forestille sig det værste.",
    "en": "Literally “do not paint the devil on the wall”; a warning against imagining the worst.",
    "uk": "Буквально «не малюйте диявола на стіні» — застереження від уявлення найгіршого.",
    "pl": "Dosłownie „nie maluj diabła na ścianie”; ostrzeżenie przed wyobrażaniem sobie najgorszego."
  },
  "phrases|Rom blev ikke bygget på én dag": {
    "da": "Det danske ordsprog bruges til at opmuntre til tålmodighed.",
    "en": "The Danish proverb is used to encourage patience.",
    "uk": "Данське прислів’я, яке закликає до терпіння.",
    "pl": "To duńskie przysłowie zachęca do cierpliwości."
  },
  "phrases|Øvelse gør mester": {
    "da": "Det klassiske ordsprog, der opmuntrer til at holde ved.",
    "en": "The classic proverb encouraging perseverance and practice.",
    "uk": "Класичне прислів’я, яке заохочує наполегливо практикуватися.",
    "pl": "Klasyczne przysłowie zachęcające do wytrwałości i ćwiczenia."
  },
  "phrases|Bedre sent end aldrig": {
    "da": "Ordsproget bruges, når nogen kommer for sent, men dog kommer.",
    "en": "Used when someone arrives late but at least does arrive.",
    "uk": "Вживається, коли хтось запізнюється, але все-таки приходить.",
    "pl": "Używane, gdy ktoś przychodzi spóźniony, ale jednak przychodzi."
  },
  "phrases|Ingen regel uden undtagelse": {
    "da": "Et tankevækkende udtryk om, at alle regler har undtagelser.",
    "en": "A thought-provoking expression: all rules have exceptions.",
    "uk": "Вислів, що спонукає задуматися: у кожного правила є винятки.",
    "pl": "Skłaniające do refleksji wyrażenie: każda zasada ma wyjątki."
  },
  "phrases|Tiden flyver": {
    "da": "Bruges, når tiden er gået overraskende hurtigt.",
    "en": "Used when time has passed surprisingly quickly.",
    "uk": "Вживається, коли час минув напрочуд швидко.",
    "pl": "Używane, gdy czas minął zaskakująco szybko."
  },
  "phrases|Små skridt tæller også": {
    "da": "Et opmuntrende udtryk: selv små fremskridt tæller.",
    "en": "An encouraging expression: even small progress matters.",
    "uk": "Підбадьорливий вислів: навіть маленькі кроки мають значення.",
    "pl": "Zachęcające wyrażenie: nawet mały postęp się liczy."
  },
  "phrases|Jeg vender tilbage": {
    "da": "Det faste udtryk på arbejdet, når man lover at svare senere.",
    "en": "A set workplace expression promising to respond later.",
    "uk": "Сталі слова на роботі, коли обіцяють відповісти пізніше.",
    "pl": "Stałe wyrażenie biurowe obiecujące odpowiedź później."
  },
  "phrases|Lad os tage et møde": {
    "da": "Man kan både »tage« og »holde« et møde – begge dele bruges.",
    "en": "Both “tage et møde” and “holde et møde” are used.",
    "uk": "Вживають і «tage et møde», і «holde et møde».",
    "pl": "Używa się zarówno „tage et møde”, jak i „holde et møde”."
  },
  "phrases|Vi er enige om retningen": {
    "da": "Bruges til at bekræfte, at man er enige om kursen, uden at gå i detaljer.",
    "en": "Used to confirm agreement on the overall direction without going into detail.",
    "uk": "Вживається, щоб підтвердити згоду щодо загального напрямку, не вдаючись у подробиці.",
    "pl": "Używane, by potwierdzić zgodę co do ogólnego kierunku bez wchodzenia w szczegóły."
  },
  "phrases|Hvad er status": {
    "da": "Et direkte og effektivt spørgsmål på danske arbejdspladser om, hvor langt man er.",
    "en": "A direct, efficient workplace question about how far things have progressed.",
    "uk": "Пряме й ефективне робоче запитання про стан справ і досягнутий прогрес.",
    "pl": "Bezpośrednie, rzeczowe pytanie biurowe o to, jak daleko posunęły się sprawy."
  },
  "phrases|Det er en prioritet": {
    "da": "Bruges, når noget skal tages hånd om hurtigt.",
    "en": "Used when something needs to be dealt with quickly.",
    "uk": "Вживається, коли з чимось потрібно оперативно розібратися.",
    "pl": "Używane, gdy czymś trzeba zająć się szybko."
  },
  "phrases|Vi er næsten i mål": {
    "da": "En motiverende vending, når man snart er færdig.",
    "en": "A motivating expression when the work is almost done.",
    "uk": "Мотивувальний вислів, коли робота майже завершена.",
    "pl": "Motywujące wyrażenie, gdy praca jest niemal skończona."
  },
  "phrases|Vi mangler lige det sidste": {
    "da": "»Mangler« betyder her, at der stadig er noget tilbage.",
    "en": "“Mangler” here means that something is still left to do.",
    "uk": "«Mangler» тут означає, що ще щось залишилося зробити.",
    "pl": "„Mangler” oznacza tu, że coś jeszcze zostało do zrobienia."
  },
  "phrases|Det ser lovende ud": {
    "da": "»Lovende« kommer af »love« – bruges om tidlig optimisme omkring et projekt.",
    "en": "“Lovende” comes from “love”; used for early optimism about a project.",
    "uk": "«Lovende» походить від «love»; вживається для вираження початкового оптимізму щодо проєкту.",
    "pl": "„Lovende” pochodzi od „love”; używane przy wczesnym optymizmie co do projektu."
  },
  "phrases|Det er et godt spørgsmål": {
    "da": "Både en høflig anerkendelse og en måde at få tid til at tænke sig om.",
    "en": "Both a polite acknowledgement and a way to gain time to think.",
    "uk": "І ввічливе визнання запитання, і спосіб виграти час на роздуми.",
    "pl": "Zarówno grzeczne uznanie pytania, jak i sposób na zyskanie czasu do namysłu."
  },
  "phrases|Lad os holde det simpelt": {
    "da": "Afspejler, at danske arbejdspladser foretrækker praktiske løsninger uden unødig pynt.",
    "en": "Reflects Danish workplaces’ preference for practical solutions without unnecessary embellishment.",
    "uk": "Відображає перевагу практичних рішень без зайвого ускладнення на данських робочих місцях.",
    "pl": "Odzwierciedla preferencję duńskich miejsc pracy dla praktycznych rozwiązań bez zbędnych ozdobników."
  },
  "phrases|Det skal nok gå": {
    "da": "En beroligende vending: »det skal nok ordne sig«.",
    "en": "A reassuring expression: things will work out.",
    "uk": "Заспокійливий вислів: усе владнається.",
    "pl": "Uspokajające wyrażenie: wszystko się ułoży."
  },
  "phrases|Det tror jeg": {
    "da": "En enkel bekræftelse – »tror« udtrykker personlig overbevisning, ikke sikker viden.",
    "en": "A simple affirmation; “tror” expresses personal belief, not certain knowledge.",
    "uk": "Просте підтвердження; «tror» виражає особисте переконання, а не достеменне знання.",
    "pl": "Proste potwierdzenie; „tror” wyraża osobiste przekonanie, a nie pewną wiedzę."
  },
  "phrases|Det ved jeg ikke": {
    "da": "Et af de vigtigste udtryk – »ved« kommer af »vide«, ikke af »tænke«.",
    "en": "One of the most important expressions; “ved” comes from “vide”, not “tænke”.",
    "uk": "Один із найважливіших висловів; «ved» походить від «vide», а не від «tænke».",
    "pl": "Jedno z najważniejszych wyrażeń; „ved” pochodzi od „vide”, a nie od „tænke”."
  },
  "phrases|Det har du ret i": {
    "da": "Lidt mere eftertrykkeligt end »du har ret« – »i« peger tilbage på det, der blev sagt.",
    "en": "More emphatic than “du har ret”; “i” refers back to what was said.",
    "uk": "Наголошеніше за «du har ret»; «i» відсилає до сказаного раніше.",
    "pl": "Bardziej dobitne niż „du har ret”; „i” odnosi się do tego, co zostało powiedziane."
  },
  "phrases|Det kan jeg godt forstå": {
    "da": "Et medfølende svar, der viser forståelse – »godt« afdæmper og understreger på én gang.",
    "en": "An empathetic response showing understanding; “godt” softens and emphasizes at the same time.",
    "uk": "Співчутлива відповідь, що показує розуміння; «godt» водночас пом’якшує й підсилює вислів.",
    "pl": "Empatyczna odpowiedź pokazująca zrozumienie; „godt” jednocześnie łagodzi i podkreśla wypowiedź."
  },
  "phrases|Det er helt fint": {
    "da": "»Helt« betyder »fuldstændig« – bruges til at berolige nogen.",
    "en": "“Helt” means completely; used to reassure someone.",
    "uk": "«Helt» означає «повністю»; вживається, щоб заспокоїти когось.",
    "pl": "„Helt” znaczy „całkowicie”; używane, by kogoś uspokoić."
  },
  "phrases|Det passer ikke": {
    "da": "Bruges til at rette en faktuel fejl – mindre konfronterende end »du tager fejl«.",
    "en": "Used to correct a factual error; less confrontational than “du tager fejl”.",
    "uk": "Вживається для виправлення фактичної помилки; менш конфронтаційно, ніж «du tager fejl».",
    "pl": "Używane do poprawienia błędu rzeczowego; mniej konfrontacyjne niż „du tager fejl”."
  },
  "phrases|Hvad mener du": {
    "da": "Bruges, når man vil have noget uddybet, fordi det er uklart.",
    "en": "Used to ask someone to clarify something because it is unclear.",
    "uk": "Вживається, коли просять когось уточнити незрозуміле.",
    "pl": "Używane, by poprosić kogoś o wyjaśnienie czegoś niejasnego."
  },
  "phrases|Det er ikke sikkert": {
    "da": "Nyttigt til at udtrykke usikkerhed – det tager forbehold for en påstand.",
    "en": "Useful for expressing uncertainty or qualifying a claim.",
    "uk": "Корисний вислів для вираження невпевненості або застереження щодо твердження.",
    "pl": "Przydatne do wyrażenia niepewności lub zastrzeżenia wobec twierdzenia."
  },
  "phrases|Nu giver det mening": {
    "da": "Bruges, når en forklaring endelig falder på plads.",
    "en": "Used when an explanation finally becomes clear.",
    "uk": "Вживається, коли пояснення нарешті стає зрозумілим.",
    "pl": "Używane, gdy wyjaśnienie w końcu staje się jasne."
  }
};

const own=(o,k)=>o&&Object.prototype.hasOwnProperty.call(o,k)?o[k]:undefined;
const lang=()=>['en','uk','pl'].includes(root.Sjovt?.locale?.get?.())?root.Sjovt.locale.get():'da';
const norm=v=>String(v??'').replace(/&shy;|\u00ad/g,'');
const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function entry(da){const code=lang(),key=norm(da),row=own(messages,key);if(code==='da')return {text:String(da??'').replace(/&shy;/g,'\u00ad'),lang:'da'};if(row&&row[code])return {text:row[code],lang:code};let m;
 if((m=key.match(/^Dage i træk: (\d+)$/)))return {text:(code==='en'?'Day streak: ':code==='pl'?'Dni z rzędu: ':'Днів поспіль: ')+m[1],lang:code};
 if((m=key.match(/^Samlet beherskelse: (\d+) % – nye kategorier låses op ved 80 %\.$/)))return {text:code==='en'?'Overall mastery: '+m[1]+'% — new categories unlock at 80%.':code==='pl'?'Opanowanie ogólne: '+m[1]+'% — nowe kategorie odblokowują się przy 80%.':'Загальне опанування: '+m[1]+'% — нові категорії відкриваються за 80%.',lang:code};
 if((m=key.match(/^Viser kun niveau (\w+)$/)))return {text:(code==='en'?'Showing level ':code==='pl'?'Pokazano poziom ':'Показано рівень ')+m[1],lang:code};
 if((m=key.match(/^(\d+) udtryk • fremgang (\d+) % • vælg en spiltype$/)))return {text:code==='en'?m[1]+' expressions • progress '+m[2]+'% • choose a game mode':code==='pl'?'Wyrażenia: '+m[1]+' • postęp '+m[2]+'% • wybierz tryb gry':m[1]+' висловів • прогрес '+m[2]+'% • оберіть режим гри',lang:code};
 if((m=key.match(/^(.+) — blandet$/)))return {text:entry(m[1]).text+(code==='en'?' — mixed':code==='pl'?' — mieszane':' — змішане'),lang:code};
 if((m=key.match(/^Nyt emblem: (.+)$/)))return {text:(code==='en'?'New badge: ':code==='pl'?'Nowa odznaka: ':'Нова відзнака: ')+entry(m[1]).text,lang:code};
 if((m=key.match(/^Flot husket i »(.+)«\.$/)))return {text:code==='en'?'Well remembered in “'+entry(m[1]).text+'”.':code==='pl'?'Świetnie zapamiętane w „'+entry(m[1]).text+'”.':'Чудово запам’ятовано в «'+entry(m[1]).text+'».',lang:code};
 if((m=key.match(/^Låst op: (.+)$/)))return {text:(code==='en'?'Unlocked: ':code==='pl'?'Odblokowano: ':'Відкрито: ')+entry(m[1]).text,lang:code};
 if((m=key.match(/^(\d+) svar$/)))return {text:code==='pl'?'Odpowiedzi: '+m[1]:m[1]+(code==='en'?' answers':' відповідей'),lang:code};
 if((m=key.match(/^(\d+\/\d+) emblemer optjent$/)))return {text:code==='en'?m[1]+' badges earned':code==='pl'?'Zdobyte odznaki: '+m[1]:'Зароблено відзнак: '+m[1],lang:code};
 return {text:String(da??'').replace(/&shy;/g,'\u00ad'),lang:'da'};}
function noteEntry(id,da){const code=lang(),v=own(notes,id);return v&&v[code]?{text:v[code],lang:code}:{text:da??v?.da??'',lang:'da'};}
function ui(da){const e=entry(da);return '<span data-dm-loc="'+escape(da)+'" lang="'+e.lang+'">'+escape(e.text)+'</span>';}
function note(path,item){const id=path+'|'+item.da,e=noteEntry(id,item.note);return '<span data-dm-note="'+escape(id)+'" lang="'+e.lang+'">'+escape(e.text)+'</span>';}
function mark(node,da){if(!node)return;const e=entry(da);node.dataset.dmLoc=da;node.lang=e.lang;if(node.textContent!==e.text)node.textContent=e.text;}
function node(da){const n=document.createElement('span');mark(n,da);return n;}
function attr(name,da){return name+'="'+escape(entry(da).text)+'" data-dm-'+name+'="'+escape(da)+'"';}
function markAttr(n,name,da){if(n){n.setAttribute('data-dm-'+name,da);n.setAttribute(name,entry(da).text);}}
const dayNames={da:["S","M","T","O","T","F","L"],en:["Su","Mo","Tu","We","Th","Fr","Sa"],uk:["Нд","Пн","Вт","Ср","Чт","Пт","Сб"],pl:["Nd","Pn","Wt","Śr","Cz","Pt","So"]};function day(i){const c=lang();return '<span data-dm-day="'+i+'" lang="'+c+'">'+dayNames[c][i]+'</span>';}function paint(){for(const n of document.querySelectorAll('[data-dm-day]')){n.lang=lang();n.textContent=dayNames[lang()][Number(n.dataset.dmDay)];}for(const n of document.querySelectorAll('[data-dm-loc]'))if(!n.children.length)mark(n,n.dataset.dmLoc);for(const n of document.querySelectorAll('[data-dm-note]')){const e=noteEntry(n.dataset.dmNote,n.textContent);n.lang=e.lang;if(n.textContent!==e.text)n.textContent=e.text;}for(const name of ['aria-label','title','placeholder'])for(const n of document.querySelectorAll('[data-dm-'+name+']'))markAttr(n,name,n.getAttribute('data-dm-'+name));}
const ready=Object.keys(notes).length===150&&Object.keys(messages).length===131&&[...Object.values(notes),...Object.values(messages)].every(v=>v.en?.trim()&&v.uk?.trim());
const plReady=ready&&[...Object.values(notes),...Object.values(messages)].every(v=>v.pl?.trim());root.DanskMesterSupport=Object.freeze({ready,plReady,ui,note,mark,node,attr,markAttr,day,text:da=>entry(da).text,paint,notes,messages});
root.addEventListener('sd:localechange',paint);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',paint);else paint();
})(window);
