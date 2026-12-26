/* Preposition Master support-language presentation only. Original item and rule data remains in the game. */
(function(root){
'use strict';
const messages={
  "Præpositionsmester": {
    "en": "Preposition Master",
    "uk": "Майстер прийменників",
    "pl": "Mistrz przyimków"
  },
  "Bliv god til de danske småord!": {
    "en": "Get better at Danish little words!",
    "uk": "Опануйте маленькі слова данської мови!",
    "pl": "Opanuj duńskie małe słówka!"
  },
  "Vælg en øvelse": {
    "en": "Choose an exercise",
    "uk": "Оберіть вправу",
    "pl": "Wybierz ćwiczenie"
  },
  "CEFR-niveau:": {
    "en": "CEFR level:",
    "uk": "Рівень CEFR:",
    "pl": "Poziom CEFR:"
  },
  "Alle niveauer": {
    "en": "All levels",
    "uk": "Усі рівні",
    "pl": "Wszystkie poziomy"
  },
  "A1 – Begynder": {
    "en": "A1 – Beginner",
    "uk": "A1 — початковий",
    "pl": "A1 – Początkujący"
  },
  "A2 – Grundlæggende": {
    "en": "A2 – Elementary",
    "uk": "A2 — базовий",
    "pl": "A2 – Podstawowy"
  },
  "B1 – Selvstændig": {
    "en": "B1 – Independent",
    "uk": "B1 — самостійний",
    "pl": "B1 – Samodzielny"
  },
  "B2 – Avanceret": {
    "en": "B2 – Advanced",
    "uk": "B2 — просунутий",
    "pl": "B2 – Zaawansowany"
  },
  "Din fremgang": {
    "en": "Your progress",
    "uk": "Ваш прогрес",
    "pl": "Twoje postępy"
  },
  "Nybegynder": {
    "en": "Beginner",
    "uk": "Початківець",
    "pl": "Początkujący"
  },
  "Lærling": {
    "en": "Apprentice",
    "uk": "Учень",
    "pl": "Uczeń"
  },
  "Øvet": {
    "en": "Practised",
    "uk": "Досвідчений",
    "pl": "Wprawny"
  },
  "Rutineret": {
    "en": "Experienced",
    "uk": "Вправний",
    "pl": "Doświadczony"
  },
  "Ekspert": {
    "en": "Expert",
    "uk": "Експерт",
    "pl": "Ekspert"
  },
  "Mester": {
    "en": "Master",
    "uk": "Майстер",
    "pl": "Mistrz"
  },
  "Stormester": {
    "en": "Grandmaster",
    "uk": "Гросмейстер",
    "pl": "Arcymistrz"
  },
  "Præpositionslegende": {
    "en": "Preposition legend",
    "uk": "Легенда прийменників",
    "pl": "Legenda przyimków"
  },
  "Udfyld hullet": {
    "en": "Fill the gap",
    "uk": "Заповніть пропуск",
    "pl": "Uzupełnij lukę"
  },
  "Skriv den rigtige præposition": {
    "en": "Write the correct preposition",
    "uk": "Напишіть правильний прийменник",
    "pl": "Wpisz właściwy przyimek"
  },
  "Flervalg": {
    "en": "Multiple choice",
    "uk": "Вибір відповіді",
    "pl": "Wielokrotny wybór"
  },
  "Vælg mellem fire": {
    "en": "Choose from four",
    "uk": "Оберіть один із чотирьох",
    "pl": "Wybierz spośród czterech"
  },
  "Træk og slip": {
    "en": "Drag and drop",
    "uk": "Перетягніть і відпустіть",
    "pl": "Przeciągnij i upuść"
  },
  "Træk & slip": {
    "en": "Drag and drop",
    "uk": "Перетягніть і відпустіть",
    "pl": "Przeciągnij i upuść"
  },
  "Træk præpositionen ind": {
    "en": "Drag the preposition into place",
    "uk": "Перетягніть прийменник на місце",
    "pl": "Przeciągnij przyimek na miejsce"
  },
  "Find fejlen": {
    "en": "Find the mistake",
    "uk": "Знайдіть помилку",
    "pl": "Znajdź błąd"
  },
  "Hvilket ord er forkert?": {
    "en": "Which word is wrong?",
    "uk": "Яке слово неправильне?",
    "pl": "Które słowo jest błędne?"
  },
  "Ret sætningen": {
    "en": "Correct the sentence",
    "uk": "Виправте речення",
    "pl": "Popraw zdanie"
  },
  "Skriv den korrekt": {
    "en": "Write it correctly",
    "uk": "Напишіть правильно",
    "pl": "Napisz poprawnie"
  },
  "Oversættelse": {
    "en": "Translation",
    "uk": "Переклад",
    "pl": "Tłumaczenie"
  },
  "Engelsk → dansk": {
    "en": "English → Danish",
    "uk": "Англійська → данська",
    "pl": "Angielski → duński"
  },
  "Forvekslingspar": {
    "en": "Confusable pairs",
    "uk": "Пари, які легко сплутати",
    "pl": "Pary mylonych przyimków"
  },
  "i vs på, af vs fra ...": {
    "en": "i vs på, af vs fra ...",
    "uk": "i чи på, af чи fra ...",
    "pl": "i czy på, af czy fra ..."
  },
  "Lynrunde": {
    "en": "Speed round",
    "uk": "Швидкісний раунд",
    "pl": "Runda na czas"
  },
  "60 sekunder!": {
    "en": "60 seconds!",
    "uk": "60 секунд!",
    "pl": "60 sekund!"
  },
  "Gentag fejl": {
    "en": "Review mistakes",
    "uk": "Повторіть помилки",
    "pl": "Powtórz błędy"
  },
  "Træn dine fejl": {
    "en": "Practise your mistakes",
    "uk": "Опрацюйте помилки",
    "pl": "Ćwicz swoje błędy"
  },
  "Statistik": {
    "en": "Statistics",
    "uk": "Статистика",
    "pl": "Statystyka"
  },
  "Se din fremgang": {
    "en": "See your progress",
    "uk": "Перегляньте прогрес",
    "pl": "Zobacz swoje postępy"
  },
  "Nøjagtighed": {
    "en": "Accuracy",
    "uk": "Точність",
    "pl": "Dokładność"
  },
  "Nuværende serie": {
    "en": "Current streak",
    "uk": "Поточна серія",
    "pl": "Obecna seria"
  },
  "Bedste serie": {
    "en": "Best streak",
    "uk": "Найкраща серія",
    "pl": "Najlepsza seria"
  },
  "Spørgsmål i alt": {
    "en": "Total questions",
    "uk": "Усього завдань",
    "pl": "Łącznie pytań"
  },
  "← Tilbage": {
    "en": "← Back",
    "uk": "← Назад",
    "pl": "← Wstecz"
  },
  "Rigtigt svar:": {
    "en": "Correct answer:",
    "uk": "Правильна відповідь:",
    "pl": "Poprawna odpowiedź:"
  },
  "TIP": {
    "en": "HINT",
    "uk": "ПІДКАЗКА",
    "pl": "WSKAZÓWKA"
  },
  "Fejlen:": {
    "en": "Mistake:",
    "uk": "Помилка:",
    "pl": "Błąd:"
  },
  "Korrekt:": {
    "en": "Correct:",
    "uk": "Правильно:",
    "pl": "Poprawnie:"
  },
  "Skriv den præposition, der mangler:": {
    "en": "Write the missing preposition:",
    "uk": "Напишіть пропущений прийменник:",
    "pl": "Wpisz brakujący przyimek:"
  },
  "fx i, på, til ...": {
    "en": "e.g. i, på, til ...",
    "uk": "наприклад i, på, til ...",
    "pl": "np. i, på, til ..."
  },
  "Tjek svar": {
    "en": "Check answer",
    "uk": "Перевірити відповідь",
    "pl": "Sprawdź odpowiedź"
  },
  "Spring over": {
    "en": "Skip",
    "uk": "Пропустити",
    "pl": "Pomiń"
  },
  "Næste →": {
    "en": "Next →",
    "uk": "Далі →",
    "pl": "Dalej →"
  },
  "Vælg den rigtige præposition:": {
    "en": "Choose the correct preposition:",
    "uk": "Оберіть правильний прийменник:",
    "pl": "Wybierz właściwy przyimek:"
  },
  "slip her": {
    "en": "drop here",
    "uk": "перетягніть сюди",
    "pl": "upuść tutaj"
  },
  "Træk den rigtige præposition ind i sætningen:": {
    "en": "Drag the correct preposition into the sentence:",
    "uk": "Перетягніть правильний прийменник у речення:",
    "pl": "Przeciągnij właściwy przyimek do zdania:"
  },
  "På mobil: tryk på en brik for at placere den.": {
    "en": "On mobile: tap a tile to place it.",
    "uk": "На телефоні: натисніть плитку, щоб вставити її.",
    "pl": "Na telefonie: dotknij kafelka, aby go umieścić."
  },
  "Én præposition er forkert. Tryk på det forkerte ord:": {
    "en": "One preposition is wrong. Tap the incorrect word:",
    "uk": "Один прийменник неправильний. Натисніть неправильне слово:",
    "pl": "Jeden przyimek jest błędny. Dotknij niepoprawnego słowa:"
  },
  "Denne sætning har en forkert præposition. Skriv den korrekt:": {
    "en": "This sentence contains an incorrect preposition. Write it correctly:",
    "uk": "У цьому реченні неправильний прийменник. Напишіть речення правильно:",
    "pl": "To zdanie zawiera błędny przyimek. Napisz je poprawnie:"
  },
  "Skriv hele den rettede sætning ...": {
    "en": "Write the whole corrected sentence ...",
    "uk": "Напишіть усе виправлене речення ...",
    "pl": "Napisz całe poprawione zdanie ..."
  },
  "Tip: du kan også bare skrive den rigtige præposition.": {
    "en": "Hint: you can also write just the correct preposition.",
    "uk": "Підказка: можна написати лише правильний прийменник.",
    "pl": "Wskazówka: możesz też napisać po prostu poprawny przyimek."
  },
  "Vis svar": {
    "en": "Show answer",
    "uk": "Показати відповідь",
    "pl": "Pokaż odpowiedź"
  },
  "Oversæt til dansk:": {
    "en": "Translate into Danish:",
    "uk": "Перекладіть данською:",
    "pl": "Przetłumacz na duński:"
  },
  "Skriv på dansk ...": {
    "en": "Write in Danish ...",
    "uk": "Напишіть данською ...",
    "pl": "Napisz po duńsku ..."
  },
  "Vælg et par, du vil træne:": {
    "en": "Choose a pair to practise:",
    "uk": "Оберіть пару для практики:",
    "pl": "Wybierz parę do ćwiczenia:"
  },
  "Hvilken passer her?": {
    "en": "Which one fits here?",
    "uk": "Який прийменник підходить?",
    "pl": "Który pasuje tutaj?"
  },
  "Point": {
    "en": "Points",
    "uk": "Бали",
    "pl": "Punkty"
  },
  "Point:": {
    "en": "Points:",
    "uk": "Бали:",
    "pl": "Punkty:"
  },
  "Tiden er gået!": {
    "en": "Time is up!",
    "uk": "Час вийшов!",
    "pl": "Czas minął!"
  },
  "Rekord": {
    "en": "Record",
    "uk": "Рекорд",
    "pl": "Rekord"
  },
  "Rigtige": {
    "en": "Correct",
    "uk": "Правильно",
    "pl": "Poprawne"
  },
  "Spil igen": {
    "en": "Play again",
    "uk": "Грати ще раз",
    "pl": "Zagraj ponownie"
  },
  "Menu": {
    "en": "Menu",
    "uk": "Меню",
    "pl": "Menu"
  },
  "Ingen fejl at gentage!": {
    "en": "No mistakes to review!",
    "uk": "Немає помилок для повторення!",
    "pl": "Brak błędów do powtórzenia!"
  },
  "Når du laver fejl, samles de her, så du kan øve dem igen.": {
    "en": "When you make mistakes, they are collected here so you can practise them again.",
    "uk": "Коли ви робите помилки, вони збираються тут, щоб ви могли ще раз їх опрацювати.",
    "pl": "Gdy popełnisz błędy, zbierają się tutaj do ponownego przećwiczenia."
  },
  "Tilbage til menu": {
    "en": "Back to menu",
    "uk": "Назад до меню",
    "pl": "Powrót do menu"
  },
  "Færdig ✓": {
    "en": "Done ✓",
    "uk": "Готово ✓",
    "pl": "Gotowe ✓"
  },
  "Der er ikke data nok endnu": {
    "en": "Not enough data yet",
    "uk": "Ще недостатньо даних",
    "pl": "Jeszcze za mało danych"
  },
  "XP i alt": {
    "en": "Total XP",
    "uk": "Усього XP",
    "pl": "Łącznie XP"
  },
  "Lynrunde-rekord": {
    "en": "Speed round record",
    "uk": "Рекорд швидкісного раунду",
    "pl": "Rekord rundy na czas"
  },
  "Svageste præpositioner": {
    "en": "Weakest prepositions",
    "uk": "Найскладніші прийменники",
    "pl": "Najsłabsze przyimki"
  },
  "Stærkeste præpositioner": {
    "en": "Strongest prepositions",
    "uk": "Найкраще опановані прийменники",
    "pl": "Najmocniejsze przyimki"
  },
  "Alle præpositioner": {
    "en": "All prepositions",
    "uk": "Усі прийменники",
    "pl": "Wszystkie przyimki"
  },
  "Nulstil alle fremskridt": {
    "en": "Reset all progress",
    "uk": "Скинути весь прогрес",
    "pl": "Zresetuj cały postęp"
  },
  "Er du sikker? Al din fremgang slettes.": {
    "en": "Are you sure? All your progress will be deleted.",
    "uk": "Ви впевнені? Увесь ваш прогрес буде видалено.",
    "pl": "Czy na pewno? Cały twój postęp zostanie usunięty."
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
  "Super!": {
    "en": "Super!",
    "uk": "Супер!",
    "pl": "Super!"
  },
  "Perfekt!": {
    "en": "Perfect!",
    "uk": "Ідеально!",
    "pl": "Perfekcyjnie!"
  },
  "Sådan!": {
    "en": "That's it!",
    "uk": "Так тримати!",
    "pl": "Właśnie tak!"
  },
  "Du er en mester!": {
    "en": "You are a master!",
    "uk": "Ви справжній майстер!",
    "pl": "Jesteś mistrzem!"
  },
  "Prøv igen!": {
    "en": "Try again!",
    "uk": "Спробуйте ще раз!",
    "pl": "Spróbuj ponownie!"
  },
  "Næsten!": {
    "en": "Almost!",
    "uk": "Майже!",
    "pl": "Prawie!"
  },
  "Ikke helt!": {
    "en": "Not quite!",
    "uk": "Не зовсім!",
    "pl": "Niezupełnie!"
  },
  "Det lærer du!": {
    "en": "You’ll learn it!",
    "uk": "Ви це опануєте!",
    "pl": "Nauczysz się tego!"
  },
  "Lyt til sætningen": {
    "en": "Listen to the sentence",
    "uk": "Прослухайте речення",
    "pl": "Posłuchaj zdania"
  },
  "Bolig": {
    "en": "Housing",
    "uk": "Житло",
    "pl": "Mieszkanie"
  },
  "Arbejde": {
    "en": "Work",
    "uk": "Робота",
    "pl": "Praca"
  },
  "Møder": {
    "en": "Meetings",
    "uk": "Зустрічі",
    "pl": "Spotkania"
  },
  "Familie": {
    "en": "Family",
    "uk": "Сім’я",
    "pl": "Rodzina"
  },
  "Indkøb": {
    "en": "Shopping",
    "uk": "Покупки",
    "pl": "Zakupy"
  },
  "Rejse": {
    "en": "Travel",
    "uk": "Подорожі",
    "pl": "Podróże"
  },
  "Hjem": {
    "en": "Home",
    "uk": "Домівка",
    "pl": "Dom"
  },
  "Mad": {
    "en": "Food",
    "uk": "Їжа",
    "pl": "Jedzenie"
  },
  "Transport": {
    "en": "Transport",
    "uk": "Транспорт",
    "pl": "Transport"
  },
  "Høflighed": {
    "en": "Politeness",
    "uk": "Ввічливість",
    "pl": "Uprzejmość"
  },
  "Følelser": {
    "en": "Feelings",
    "uk": "Почуття",
    "pl": "Uczucia"
  },
  "Samfund": {
    "en": "Society",
    "uk": "Суспільство",
    "pl": "Społeczeństwo"
  },
  "Sundhed": {
    "en": "Health",
    "uk": "Здоров’я",
    "pl": "Zdrowie"
  },
  "Fritid": {
    "en": "Leisure",
    "uk": "Дозвілля",
    "pl": "Czas wolny"
  },
  "Samtale": {
    "en": "Conversation",
    "uk": "Розмова",
    "pl": "Rozmowa"
  },
  "Tid": {
    "en": "Time",
    "uk": "Час",
    "pl": "Czas"
  },
  "Kultur": {
    "en": "Culture",
    "uk": "Культура",
    "pl": "Kultura"
  },
  "Hverdag": {
    "en": "Everyday life",
    "uk": "Повсякденне життя",
    "pl": "Codzienność"
  },
  "Præpositionsmester: øv danske præpositioner": {
    "en": "Preposition Master: practise Danish prepositions",
    "uk": "Майстер прийменників: практикуйте данські прийменники",
    "pl": "Mistrz przyimków: ćwicz duńskie przyimki"
  },
  "Præpositionsmester er gratis øvelser i de danske præpositioner for dig på A2–B1-niveau. I quiz og spil træner du de små ord, der driller de fleste, der lærer dansk: i eller på for steder og tid, til for retning, og de faste udtryk, hvor verbet altid følges af samme præposition, som at vente på eller at tænke på. Du ser ordet i en rigtig sætning, så du lærer mønstret, ikke bare reglen.": {
    "en": "Preposition Master offers free Danish preposition exercises for A2–B1 learners. Quizzes and games practise the little words that challenge many learners: i or på for places and time, til for direction, and set expressions where a verb always takes the same preposition, such as “at vente på” or “at tænke på”. You see the word in a real sentence so you learn the pattern, not just the rule.",
    "uk": "Майстер прийменників пропонує безкоштовні вправи з данських прийменників для рівня A2–B1. У вікторинах та іграх ви практикуєте слова, які часто викликають труднощі: i або på для місця й часу, til для напрямку та сталі вислови, у яких дієслово завжди вживається з тим самим прийменником, наприклад «at vente på» або «at tænke på». Ви бачите слово у справжньому реченні й вивчаєте мовний зразок, а не лише правило.",
    "pl": "Mistrz przyimków oferuje bezpłatne ćwiczenia z duńskich przyimków dla osób uczących się na poziomie A2–B1. Quizy i gry pozwalają ćwiczyć małe słówka, które sprawiają trudność wielu uczącym się: i lub på dla miejsc i czasu, til dla kierunku oraz stałe wyrażenia, w których czasownik zawsze łączy się z tym samym przyimkiem, na przykład „at vente på” lub „at tænke på”. Widzisz dane słowo w prawdziwym zdaniu, dzięki czemu uczysz się wzorca, a nie tylko reguły."
  },
  "Ofte stillede spørgsmål": {
    "en": "Frequently asked questions",
    "uk": "Поширені запитання",
    "pl": "Najczęściej zadawane pytania"
  },
  "Hvornår bruger man i, og hvornår på?": {
    "en": "When do you use i and when på?",
    "uk": "Коли вживають i, а коли på?",
    "pl": "Kiedy używa się i, a kiedy på?"
  },
  "I bruges typisk om noget lukket eller et land og en by (i Danmark, i køkkenet), mens på bruges om overflader, de fleste øer og mange arbejdspladser (på bordet, på Fyn, på biblioteket).": {
    "en": "I is typically used for enclosed spaces, countries and cities (i Danmark, i køkkenet), whereas på is used for surfaces, most islands and many workplaces (på bordet, på Fyn, på biblioteket).",
    "uk": "I зазвичай вживають для замкнених просторів, країн і міст (i Danmark, i køkkenet), а på — для поверхонь, більшості островів та багатьох робочих місць (på bordet, på Fyn, på biblioteket).",
    "pl": "I zwykle używa się w odniesieniu do zamkniętych przestrzeni, krajów i miast (i Danmark, i køkkenet), natomiast på używa się w odniesieniu do powierzchni, większości wysp i wielu miejsc pracy (på bordet, på Fyn, på biblioteket)."
  },
  "Hvorfor har nogle verber en fast præposition?": {
    "en": "Why do some verbs have a fixed preposition?",
    "uk": "Чому деякі дієслова мають сталий прийменник?",
    "pl": "Dlaczego niektóre czasowniki mają stały przyimek?"
  },
  "Mange danske verber hører sammen med én bestemt præposition, som vente på eller glæde sig til, og den skal læres sammen med verbet som én enhed.": {
    "en": "Many Danish verbs go with one particular preposition, such as “vente på” or “glæde sig til”. Learn the preposition and verb together as a unit.",
    "uk": "Багато данських дієслів поєднуються з конкретним прийменником, наприклад «vente på» або «glæde sig til». Прийменник слід вивчати разом із дієсловом як одне ціле.",
    "pl": "Wiele duńskich czasowników łączy się z jednym konkretnym przyimkiem, na przykład „vente på” lub „glæde sig til”. Ucz się przyimka razem z czasownikiem jako jednej całości."
  },
  "Hvilket niveau er Præpositionsmester til?": {
    "en": "Which level is Preposition Master for?",
    "uk": "Для якого рівня Майстер прийменників?",
    "pl": "Dla jakiego poziomu jest Mistrz przyimków?"
  },
  "Spillet passer til A2–B1-niveau, når du kender de grundlæggende sætninger og vil have styr på de små ord.": {
    "en": "The game suits A2–B1 learners who know basic sentences and want to master the little words.",
    "uk": "Гра підходить для рівня A2–B1, коли ви знаєте базові речення й хочете опанувати ці маленькі слова.",
    "pl": "Gra jest odpowiednia dla osób na poziomie A2–B1, które znają podstawowe zdania i chcą opanować te małe słówka."
  },
  "Er der en engelsk forklaring af præpositionerne?": {
    "en": "Is there an English explanation of the prepositions?",
    "uk": "Чи є англійське пояснення прийменників?",
    "pl": "Czy jest angielskie wyjaśnienie przyimków?"
  },
  "Ja, der er en engelsk guide til i, på, til og af, som du kan læse før eller efter, du spiller.": {
    "en": "Yes, there is an English guide to i, på, til and af that you can read before or after playing.",
    "uk": "Так, є англомовний посібник з i, på, til та af, який можна прочитати до або після гри.",
    "pl": "Tak, dostępny jest angielski przewodnik po i, på, til i af, który możesz przeczytać przed grą lub po niej."
  },
  "Read the guide in English: Danish prepositions →": {
    "en": "Read the guide in English: Danish prepositions →",
    "uk": "Прочитайте англійський посібник: данські прийменники →",
    "pl": "Przeczytaj przewodnik po angielsku: duńskie przyimki →"
  },
  "Øv videre": {
    "en": "Keep practising",
    "uk": "Продовжити вправи",
    "pl": "Ćwicz dalej"
  },
  "Dansk Mester – danske fraser og verber med præposition →": {
    "en": "Danish Master – Danish phrases and verbs with prepositions →",
    "uk": "Майстер данської — данські вислови й дієслова з прийменниками →",
    "pl": "Mistrz duńskiego – duńskie frazy i czasowniki z przyimkami →"
  },
  "Forbindeord – få teksten til at hænge sammen →": {
    "en": "Linking words – make your text coherent →",
    "uk": "Слова-зв’язки — зробіть текст зв’язним →",
    "pl": "Spójniki – spraw, by tekst był spójny →"
  }
};
const notes={
  "Byer, lande og boliger tager 'i': man bor i en by eller i et hus.": {
    "en": "Cities, countries and homes take “i”: man bor i en by eller i et hus.",
    "uk": "Міста, країни та житло вживаються з «i»: man bor i en by eller i et hus.",
    "pl": "Miasta, kraje i miejsca zamieszkania łączą się z „i”: man bor i en by eller i et hus."
  },
  "Inde i lukkede rum bruger man 'i': i kantinen, i biografen.": {
    "en": "Use “i” inside enclosed spaces: i kantinen, i biografen.",
    "uk": "У замкнених приміщеннях вживають «i»: i kantinen, i biografen.",
    "pl": "Wewnątrz zamkniętych pomieszczeń używa się „i”: i kantinen, i biografen."
  },
  "Måneder og årstider tager 'i': i januar, i sommer.": {
    "en": "Months and seasons take “i”: i januar, i sommer.",
    "uk": "Назви місяців і пір року вживаються з «i»: i januar, i sommer.",
    "pl": "Miesiące i pory roku łączą się z „i”: i januar, i sommer."
  },
  "Faste udtryk med aktivitet: gå i skole, i kirke, i byen.": {
    "en": "Set expressions for activities: gå i skole, i kirke, i byen.",
    "uk": "Сталі вислови, пов’язані з діяльністю: gå i skole, i kirke, i byen.",
    "pl": "Stałe wyrażenia dotyczące czynności: gå i skole, i kirke, i byen."
  },
  "Inde i en beholder eller butik: i kurven, i køleskabet.": {
    "en": "Inside a container or shop: i kurven, i køleskabet.",
    "uk": "Усередині ємності або магазину: i kurven, i køleskabet.",
    "pl": "Wewnątrz pojemnika lub sklepu: i kurven, i køleskabet."
  },
  "Inde i et køretøj eller rum: i bilen, i toget.": {
    "en": "Inside a vehicle or space: i bilen, i toget.",
    "uk": "Усередині транспортного засобу або простору: i bilen, i toget.",
    "pl": "Wewnątrz pojazdu lub pomieszczenia: i bilen, i toget."
  },
  "Mange arbejdspladser og institutioner tager 'på': på kontoret, på hospitalet.": {
    "en": "Many workplaces and institutions take “på”: på kontoret, på hospitalet.",
    "uk": "Багато назв робочих місць і установ вживаються з «på»: på kontoret, på hospitalet.",
    "pl": "Wiele miejsc pracy i instytucji łączy się z „på”: på kontoret, på hospitalet."
  },
  "Oven på en flade bruger man 'på': på bordet, på gulvet.": {
    "en": "Use “på” on top of a surface: på bordet, på gulvet.",
    "uk": "На поверхні вживають «på»: på bordet, på gulvet.",
    "pl": "Na powierzchni używa się „på”: på bordet, på gulvet."
  },
  "Åbne steder og pladser tager ofte 'på': på stationen, på torvet.": {
    "en": "Open places and squares often take “på”: på stationen, på torvet.",
    "uk": "Відкриті місця й площі часто вживаються з «på»: på stationen, på torvet.",
    "pl": "Otwarte miejsca i place często łączą się z „på”: på stationen, på torvet."
  },
  "Faste tilstandsudtryk: på arbejde, på ferie, på kursus.": {
    "en": "Set expressions for a state or situation: på arbejde, på ferie, på kursus.",
    "uk": "Сталі вислови на позначення стану чи ситуації: på arbejde, på ferie, på kursus.",
    "pl": "Stałe wyrażenia dotyczące stanu lub sytuacji: på arbejde, på ferie, på kursus."
  },
  "På en overflade eller skærm: på listen, på tavlen.": {
    "en": "On a surface or screen: på listen, på tavlen.",
    "uk": "На поверхні або екрані: på listen, på tavlen.",
    "pl": "Na powierzchni lub ekranie: på listen, på tavlen."
  },
  "Særlige boligudtryk tager 'på': på landet, på femte sal, på hotel.": {
    "en": "Special expressions for where one lives or stays take “på”: på landet, på femte sal, på hotel.",
    "uk": "Окремі сталі вислови про місце проживання чи перебування вживаються з «på»: på landet, på femte sal, på hotel.",
    "pl": "Specjalne wyrażenia dotyczące miejsca zamieszkania lub pobytu łączą się z „på”: på landet, på femte sal, på hotel."
  },
  "Bevægelse mod et mål eller en begivenhed tager 'til': til mødet, til lægen.": {
    "en": "Movement towards a destination or event takes “til”: til mødet, til lægen.",
    "uk": "Рух до пункту призначення або події вимагає «til»: til mødet, til lægen.",
    "pl": "Ruch w kierunku celu lub wydarzenia łączy się z „til”: til mødet, til lægen."
  },
  "'Glæde sig til' styrer altid 'til' + det man ser frem til.": {
    "en": "“Glæde sig til” always takes “til” before the thing you look forward to.",
    "uk": "«Glæde sig til» завжди вживається з «til» перед тим, чого ви з нетерпінням чекаєте.",
    "pl": "„Glæde sig til” zawsze łączy się z „til” + to, na co się cieszymy."
  },
  "Modtageren af noget får 'til': give noget til nogen.": {
    "en": "The recipient of something takes “til”: give noget til nogen.",
    "uk": "Одержувача чогось позначають прийменником «til»: give noget til nogen.",
    "pl": "Odbiorca czegoś łączy się z „til”: give noget til nogen."
  },
  "Måltider som formål tager 'til': hvad skal vi have til frokost.": {
    "en": "Meals as a purpose take “til”: hvad skal vi have til frokost.",
    "uk": "Призначення щодо прийому їжі позначають «til»: hvad skal vi have til frokost.",
    "pl": "Posiłek jako cel łączy się z „til”: hvad skal vi have til frokost."
  },
  "Modtageren af et brev eller en besked får »til«.": {
    "en": "The recipient of a letter or message takes “til”.",
    "uk": "Одержувача листа або повідомлення позначають «til».",
    "pl": "Odbiorca listu lub wiadomości łączy się z „til”."
  },
  "Målet for en fast tur tager »til«: cykle til arbejde.": {
    "en": "A regular trip’s destination takes “til”: cykle til arbejde.",
    "uk": "Пункт призначення звичної поїздки позначають «til»: cykle til arbejde.",
    "pl": "Cel stałej trasy łączy się z „til”: cykle til arbejde."
  },
  "Man siger altid »tak for« noget.": {
    "en": "Always say “tak for” something.",
    "uk": "Завжди кажуть «tak for» щось.",
    "pl": "Zawsze mówi się „tak for” coś."
  },
  "»Bange for« efterfølges af det, man frygter.": {
    "en": "“Bange for” is followed by the thing one fears.",
    "uk": "Після «bange for» називають те, чого бояться.",
    "pl": "Po „bange for” następuje to, czego się obawiamy."
  },
  "Når man kæmper på en sags side, bruger man »for«: kæmpe for en god sag.": {
    "en": "When fighting for a cause, use “for”: kæmpe for en god sag.",
    "uk": "Коли борються за певну справу, вживають «for»: kæmpe for en god sag.",
    "pl": "Gdy walczy się w obronie jakiejś sprawy, używa się „for”: kæmpe for en god sag."
  },
  "Til gavn for nogen eller noget: godt for helbredet.": {
    "en": "For the benefit of someone or something: godt for helbredet.",
    "uk": "На користь когось або чогось: godt for helbredet.",
    "pl": "Na korzyść kogoś lub czegoś: godt for helbredet."
  },
  "»For« kan betyde »mere end passende«: for meget, for hårdt, for længe.": {
    "en": "“For” can mean “more than appropriate”: for meget, for hårdt, for længe.",
    "uk": "«For» може означати «надмірно»: for meget, for hårdt, for længe.",
    "pl": "„For” może oznaczać „bardziej niż stosowne”: for meget, for hårdt, for længe."
  },
  "'Interessere sig for' styrer altid 'for'.": {
    "en": "“Interessere sig for” always takes “for”.",
    "uk": "«Interessere sig for» завжди вживається з «for».",
    "pl": "„Interessere sig for” zawsze łączy się z „for”."
  },
  "'Ansvarlig for' styrer altid 'for'.": {
    "en": "“Ansvarlig for” always takes “for”.",
    "uk": "«Ansvarlig for» завжди вживається з «for».",
    "pl": "„Ansvarlig for” zawsze łączy się z „for”."
  },
  "Transportmidlet står med »med«: tage med bussen, med toget.": {
    "en": "Means of transport takes “med”: tage med bussen, med toget.",
    "uk": "Транспортний засіб позначають «med»: tage med bussen, med toget.",
    "pl": "Środek transportu łączy się z „med”: tage med bussen, med toget."
  },
  "'Sammen med' angiver selskab: bo sammen med nogen.": {
    "en": "“Sammen med” indicates company: bo sammen med nogen.",
    "uk": "«Sammen med» позначає спільне перебування: bo sammen med nogen.",
    "pl": "„Sammen med” oznacza towarzystwo: bo sammen med nogen."
  },
  "'Hjælpe med' styrer 'med' + det man hjælper med.": {
    "en": "“Hjælpe med” takes “med” before the thing one helps with.",
    "uk": "«Hjælpe med» вживається з «med» перед завданням, із яким допомагають.",
    "pl": "„Hjælpe med” łączy się z „med” + to, w czym się pomaga."
  },
  "Ledsagelse eller tilbehør: kaffe med mælk, kaffe med en ven.": {
    "en": "Accompaniment or addition: kaffe med mælk, kaffe med en ven.",
    "uk": "Супровід або додаток: kaffe med mælk, kaffe med en ven.",
    "pl": "Towarzyszenie lub dodatek: kaffe med mælk, kaffe med en ven."
  },
  "Betalingsmåden tager »med«: betale med kort.": {
    "en": "Payment method takes “med”: betale med kort.",
    "uk": "Спосіб оплати позначають «med»: betale med kort.",
    "pl": "Sposób płatności łączy się z „med”: betale med kort."
  },
  "'Tilfreds med' styrer altid 'med'.": {
    "en": "“Tilfreds med” always takes “med”.",
    "uk": "«Tilfreds med» завжди вживається з «med».",
    "pl": "„Tilfreds med” zawsze łączy się z „med”."
  },
  "Materiale noget er lavet af: lavet af træ.": {
    "en": "Material something is made of: lavet af træ.",
    "uk": "Матеріал, із якого щось виготовлено: lavet af træ.",
    "pl": "Materiał, z którego coś jest zrobione: lavet af træ."
  },
  "'Træt af' = led ved noget, styrer 'af'.": {
    "en": "“Træt af” means fed up with something and takes “af”.",
    "uk": "«Træt af» означає, що щось набридло, і вживається з «af».",
    "pl": "„Træt af” oznacza, że ktoś ma czegoś dość, i łączy się z „af”."
  },
  "Mængde af en helhed: halvdelen af klassen.": {
    "en": "A quantity or part of a whole: halvdelen af klassen.",
    "uk": "Кількість або частина цілого: halvdelen af klassen.",
    "pl": "Ilość lub część całości: halvdelen af klassen."
  },
  "Stå af et køretøj: stå af bussen (modsat 'stige på').": {
    "en": "Getting off a vehicle: stå af bussen (the opposite of “stige på”).",
    "uk": "Вихід із транспортного засобу: stå af bussen (протилежність «stige på»).",
    "pl": "Wysiadanie z pojazdu: stå af bussen (przeciwieństwo „stige på”)."
  },
  "'Afhænge af' styrer altid 'af'.": {
    "en": "“Afhænge af” always takes “af”.",
    "uk": "«Afhænge af» завжди вживається з «af».",
    "pl": "„Afhænge af” zawsze łączy się z „af”."
  },
  "'Holde af' = være glad for, styrer 'af'.": {
    "en": "“Holde af” means to be fond of and takes “af”.",
    "uk": "«Holde af» означає любити або відчувати прихильність і вживається з «af».",
    "pl": "„Holde af” oznacza być do kogoś przywiązanym i łączy się z „af”."
  },
  "Emne man taler om: tale om politik.": {
    "en": "The subject being discussed: tale om politik.",
    "uk": "Тема розмови: tale om politik.",
    "pl": "Temat, o którym się mówi: tale om politik."
  },
  "Tid, der går, før noget sker, tager »om«: om en time.": {
    "en": "Time before something happens takes “om”: om en time.",
    "uk": "Час, через який щось станеться, позначають «om»: om en time.",
    "pl": "Czas, który upłynie, zanim coś się stanie, łączy się z „om”: om en time."
  },
  "'Handle om' = have som emne, styrer 'om'.": {
    "en": "“Handle om” means to be about and takes “om”.",
    "uk": "«Handle om» означає стосуватися певної теми й вживається з «om».",
    "pl": "„Handle om” oznacza dotyczyć czegoś i łączy się z „om”."
  },
  "'Drømme om' styrer altid 'om'.": {
    "en": "“Drømme om” always takes “om”.",
    "uk": "«Drømme om» завжди вживається з «om».",
    "pl": "„Drømme om” zawsze łączy się z „om”."
  },
  "Faste tider på døgnet tager 'om': om morgenen, om aftenen.": {
    "en": "Set times of day take “om”: om morgenen, om aftenen.",
    "uk": "Сталі вислови про час доби вживаються з «om»: om morgenen, om aftenen.",
    "pl": "Stałe pory dnia łączą się z „om”: om morgenen, om aftenen."
  },
  "Aftale/enighed om et emne: en aftale om prisen.": {
    "en": "Agreement on a subject: en aftale om prisen.",
    "uk": "Домовленість або згода щодо теми: en aftale om prisen.",
    "pl": "Umowa lub zgoda co do tematu: en aftale om prisen."
  },
  "Hos en arbejdsgiver (firma eller person): arbejde hos Netto.": {
    "en": "At an employer’s company or with a person: arbejde hos Netto.",
    "uk": "У роботодавця (компанії або людини): arbejde hos Netto.",
    "pl": "U pracodawcy (firmy lub osoby): arbejde hos Netto."
  },
  "Hjemme hos en person bruger man 'hos': være hos mormor.": {
    "en": "At someone’s home use “hos”: være hos mormor.",
    "uk": "Коли перебувають у когось удома, вживають «hos»: være hos mormor.",
    "pl": "W czyimś domu używa się „hos”: være hos mormor."
  },
  "At bo hjemme hos nogen: bo hos sin tante.": {
    "en": "Living in someone’s home: bo hos sin tante.",
    "uk": "Проживання в когось удома: bo hos sin tante.",
    "pl": "Mieszkanie w czyimś domu: bo hos sin tante."
  },
  "Aftale hos en fagperson: en tid hos lægen.": {
    "en": "An appointment with a professional: en tid hos lægen.",
    "uk": "Запис до фахівця: en tid hos lægen.",
    "pl": "Wizyta u specjalisty: en tid hos lægen."
  },
  "Handle hos en bestemt forhandler: købe hos bageren.": {
    "en": "Shopping at a particular retailer: købe hos bageren.",
    "uk": "Купувати в певного продавця: købe hos bageren.",
    "pl": "Zakupy u konkretnego sprzedawcy: købe hos bageren."
  },
  "Oprindelse eller udgangspunkt tager 'fra': komme fra Danmark.": {
    "en": "Origin or starting point takes “fra”: komme fra Danmark.",
    "uk": "Походження або вихідну точку позначають «fra»: komme fra Danmark.",
    "pl": "Pochodzenie lub punkt wyjścia łączy się z „fra”: komme fra Danmark."
  },
  "Afgangssted tager 'fra': toget kører fra perron 3.": {
    "en": "Point of departure takes “fra”: toget kører fra perron 3.",
    "uk": "Місце відправлення позначають «fra»: toget kører fra perron 3.",
    "pl": "Miejsce odjazdu łączy się z „fra”: toget kører fra perron 3."
  },
  "Afsenderen af noget tager 'fra': et brev fra banken.": {
    "en": "The sender of something takes “fra”: et brev fra banken.",
    "uk": "Відправника позначають «fra»: et brev fra banken.",
    "pl": "Nadawca czegoś łączy się z „fra”: et brev fra banken."
  },
  "Startpunkt i tid tager 'fra': åbent fra klokken ni.": {
    "en": "Starting point in time takes “fra”: åbent fra klokken ni.",
    "uk": "Початковий момент часу позначають «fra»: åbent fra klokken ni.",
    "pl": "Punkt początkowy w czasie łączy się z „fra”: åbent fra klokken ni."
  },
  "Bevægelse væk fra et sted: hjem fra arbejde.": {
    "en": "Movement away from a place: hjem fra arbejde.",
    "uk": "Рух від певного місця: hjem fra arbejde.",
    "pl": "Ruch oddalający się od miejsca: hjem fra arbejde."
  },
  "Tidspunkt, der følger efter noget: spise efter mødet.": {
    "en": "A time following something: spise efter mødet.",
    "uk": "Час після певної події: spise efter mødet.",
    "pl": "Moment następujący po czymś: spise efter mødet."
  },
  "'Lede efter' = søge, styrer altid 'efter'.": {
    "en": "“Lede efter” means to search for and always takes “efter”.",
    "uk": "«Lede efter» означає шукати й завжди вживається з «efter».",
    "pl": "„Lede efter” oznacza szukać i zawsze łączy się z „efter”."
  },
  "Rækkefølge i tid: komme efter frokost.": {
    "en": "Sequence in time: komme efter frokost.",
    "uk": "Послідовність у часі: komme efter frokost.",
    "pl": "Kolejność w czasie: komme efter frokost."
  },
  "'Længes efter' styrer altid 'efter'.": {
    "en": "“Længes efter” always takes “efter”.",
    "uk": "«Længes efter» завжди вживається з «efter».",
    "pl": "„Længes efter” zawsze łączy się z „efter”."
  },
  "'Rydde op efter' = efter en begivenhed eller nogen.": {
    "en": "“Rydde op efter”: clean up after an event or someone.",
    "uk": "«Rydde op efter» — прибирати після події або когось.",
    "pl": "„Rydde op efter” oznacza sprzątać po wydarzeniu lub po kimś."
  },
  "'Spørge efter' = bede om eller efterspørge noget.": {
    "en": "“Spørge efter” means asking for or inquiring about something.",
    "uk": "«Spørge efter» означає просити щось або розпитувати про щось.",
    "pl": "„Spørge efter” oznacza prosić o coś lub pytać o coś."
  },
  "'Uden' = fravær af noget, modsat 'med'.": {
    "en": "“Uden” indicates absence, the opposite of “med”.",
    "uk": "«Uden» позначає відсутність — це протилежність «med».",
    "pl": "„Uden” oznacza brak czegoś, przeciwieństwo „med”."
  },
  "Manglende ledsagelse eller udstyr: gå uden jakke.": {
    "en": "Lack of accompaniment or equipment: gå uden jakke.",
    "uk": "Відсутність супроводу або спорядження: gå uden jakke.",
    "pl": "Brak towarzystwa lub wyposażenia: gå uden jakke."
  },
  "'Klare sig uden' = undvære noget.": {
    "en": "“Klare sig uden” means managing without something.",
    "uk": "«Klare sig uden» означає обходитися без чогось.",
    "pl": "„Klare sig uden” oznacza radzić sobie bez czegoś."
  },
  "Fravær af noget eller nogen: rejse uden bagage.": {
    "en": "Absence of something or someone: rejse uden bagage.",
    "uk": "Відсутність когось або чогось: rejse uden bagage.",
    "pl": "Brak czegoś lub kogoś: rejse uden bagage."
  },
  "Uden noget som udfald: slutte uden resultat.": {
    "en": "Without something as an outcome: slutte uden resultat.",
    "uk": "Без певного результату: slutte uden resultat.",
    "pl": "Bez czegoś jako wyniku: slutte uden resultat."
  },
  "Placering nedenunder noget: under bordet.": {
    "en": "Position underneath something: under bordet.",
    "uk": "Розташування під чимось: under bordet.",
    "pl": "Położenie pod czymś: under bordet."
  },
  "Det tidsrum, noget foregår i: under mødet.": {
    "en": "The period during which something takes place: under mødet.",
    "uk": "Період, протягом якого щось відбувається: under mødet.",
    "pl": "Okres, w którym coś się dzieje: under mødet."
  },
  "Lavere end et niveau: under frysepunktet.": {
    "en": "Below a level: under frysepunktet.",
    "uk": "Нижче певного рівня: under frysepunktet.",
    "pl": "Poniżej pewnego poziomu: under frysepunktet."
  },
  "Fysisk placering nedenunder: lege under bordet.": {
    "en": "Physical location underneath: lege under bordet.",
    "uk": "Фізичне розташування під чимось: lege under bordet.",
    "pl": "Fizyczne położenie pod czymś: lege under bordet."
  },
  "Igangværende proces: under udvikling.": {
    "en": "An ongoing process: under udvikling.",
    "uk": "Процес, що триває: under udvikling.",
    "pl": "Proces w toku: under udvikling."
  },
  "Placering ovenover noget: over bordet.": {
    "en": "Position above something: over bordet.",
    "uk": "Розташування над чимось: over bordet.",
    "pl": "Położenie nad czymś: over bordet."
  },
  "Mens man deler en drik: snakke over en kop kaffe.": {
    "en": "While sharing a drink: snakke over en kop kaffe.",
    "uk": "Під час спільного вживання напою: snakke over en kop kaffe.",
    "pl": "Podczas wspólnego picia: snakke over en kop kaffe."
  },
  "Mere end et antal: over hundrede mennesker.": {
    "en": "More than a number: over hundrede mennesker.",
    "uk": "Більше за певну кількість: over hundrede mennesker.",
    "pl": "Więcej niż dana liczba: over hundrede mennesker."
  },
  "Hen over noget: broen går over floden.": {
    "en": "Across something: broen går over floden.",
    "uk": "Через щось: broen går over floden.",
    "pl": "Przez coś: broen går over floden."
  },
  "Hen over en flade: gå over gaden.": {
    "en": "Across a surface: gå over gaden.",
    "uk": "Через певну поверхню: gå over gaden.",
    "pl": "Przez powierzchnię: gå over gaden."
  },
  "Hen over noget i luften: flyve over byen.": {
    "en": "Over something in the air: flyve over byen.",
    "uk": "Над чимось у повітрі: flyve over byen.",
    "pl": "Nad czymś w powietrzu: flyve over byen."
  },
  "Tidsrum afgrænset af to punkter: mellem ni og elleve.": {
    "en": "A time interval bounded by two points: mellem ni og elleve.",
    "uk": "Проміжок часу між двома моментами: mellem ni og elleve.",
    "pl": "Przedział czasu ograniczony dwoma punktami: mellem ni og elleve."
  },
  "Forholdet mellem to eller flere parter tager 'mellem'.": {
    "en": "A relationship between two or more parties takes “mellem”.",
    "uk": "Відносини між двома чи більше сторонами позначають «mellem».",
    "pl": "Relacja między dwiema lub więcej stronami łączy się z „mellem”."
  },
  "Placering i midten af to ting: sidde mellem to personer.": {
    "en": "Position between two things: sidde mellem to personer.",
    "uk": "Розташування між двома об’єктами: sidde mellem to personer.",
    "pl": "Położenie pomiędzy dwiema rzeczami: sidde mellem to personer."
  },
  "'Vælge mellem' = vælge ud af to muligheder.": {
    "en": "“Vælge mellem” means choosing between two options.",
    "uk": "«Vælge mellem» означає обирати між двома варіантами.",
    "pl": "„Vælge mellem” oznacza wybierać spośród dwóch możliwości."
  },
  "Forhold mellem to parter: aftale mellem to firmaer.": {
    "en": "Relationship between two parties: aftale mellem to firmaer.",
    "uk": "Відносини між двома сторонами: aftale mellem to firmaer.",
    "pl": "Relacja między dwiema stronami: aftale mellem to firmaer."
  },
  "Tæt på noget tager »ved«: huset ligger ved stranden.": {
    "en": "Close to something takes “ved”: huset ligger ved stranden.",
    "uk": "Близькість до чогось позначають «ved»: huset ligger ved stranden.",
    "pl": "Bliskość czegoś łączy się z „ved”: huset ligger ved stranden."
  },
  "Mødested helt tæt på et konkret punkt: mødes ved indgangen.": {
    "en": "A meeting place right next to a specific point: mødes ved indgangen.",
    "uk": "Місце зустрічі біля конкретної точки: mødes ved indgangen.",
    "pl": "Miejsce spotkania tuż przy konkretnym punkcie: mødes ved indgangen."
  },
  "Tæt på et møbel eller redskab: sidde ved computeren.": {
    "en": "Close to a piece of furniture or equipment: sidde ved computeren.",
    "uk": "Поряд із меблями або обладнанням: sidde ved computeren.",
    "pl": "Blisko mebla lub urządzenia: sidde ved computeren."
  },
  "I umiddelbar nærhed: bo lige ved parken.": {
    "en": "In the immediate vicinity: bo lige ved parken.",
    "uk": "У безпосередній близькості: bo lige ved parken.",
    "pl": "W bezpośrednim sąsiedztwie: bo lige ved parken."
  },
  "Stå stille tæt ved noget: bilen holder ved fortovet.": {
    "en": "Standing still right next to something: bilen holder ved fortovet.",
    "uk": "Перебування нерухомо поряд із чимось: bilen holder ved fortovet.",
    "pl": "Stanie nieruchomo tuż obok czegoś: bilen holder ved fortovet."
  },
  "Inde i et afgrænset område: bilen holder i indkørslen.": {
    "en": "Inside a bounded area: bilen holder i indkørslen.",
    "uk": "Усередині обмеженої ділянки: bilen holder i indkørslen.",
    "pl": "Wewnątrz wydzielonego obszaru: bilen holder i indkørslen."
  },
  "Tilbud og rabat på en vare tager »på«.": {
    "en": "Offers and discounts on an item take “på”.",
    "uk": "Пропозицію та знижку на товар позначають «på».",
    "pl": "Oferta i rabat na towar łączą się z „på”."
  },
  "At nå frem til noget tager 'til'.": {
    "en": "Arriving at a destination takes “til”.",
    "uk": "Досягнення пункту призначення позначають «til».",
    "pl": "Dotarcie do celu łączy się z „til”."
  },
  "Modtageren af noget man sender får 'til'.": {
    "en": "The recipient of something being sent takes “til”.",
    "uk": "Одержувача того, що надсилають, позначають «til».",
    "pl": "Odbiorca czegoś wysyłanego łączy się z „til”."
  },
  "Man er enig »med« en person, men enig »i« en sag.": {
    "en": "Agree “med” a person, but “i” an issue.",
    "uk": "Погоджуються «med» людиною, але «i» щодо питання.",
    "pl": "Zgadza się „med” z osobą, ale „i” co do sprawy."
  },
  "'Tale med' nogen (samtale) tager 'med'.": {
    "en": "“Tale med” someone (have a conversation) takes “med”.",
    "uk": "«Tale med» (розмовляти з кимось) вживається з «med».",
    "pl": "„Tale med” kimś (rozmowa) łączy się z „med”."
  },
  "En andel af en gruppe tager 'af': mange af deltagerne.": {
    "en": "A proportion of a group takes “af”: mange af deltagerne.",
    "uk": "Частину групи позначають «af»: mange af deltagerne.",
    "pl": "Część grupy łączy się z „af”: mange af deltagerne."
  },
  "I passiv angives den, der udfører handlingen, med »af«: skrevet af forfatteren.": {
    "en": "In the passive, the person performing the action is marked with “af”: skrevet af forfatteren.",
    "uk": "У пасивному стані виконавця дії позначають «af»: skrevet af forfatteren.",
    "pl": "W stronie biernej wykonawcę czynności oznacza się przyimkiem „af”: skrevet af forfatteren."
  },
  "At snakke om et emne tager 'om'.": {
    "en": "Talking about a subject takes “om”.",
    "uk": "Розмову про певну тему позначають «om».",
    "pl": "Rozmowa o temacie łączy się z „om”."
  },
  "At være i lære hos en mester eller arbejdsgiver tager »hos«.": {
    "en": "Being an apprentice with a master or employer takes “hos”.",
    "uk": "Навчання ремесла в майстра або роботодавця позначають «hos».",
    "pl": "Bycie uczniem u mistrza lub pracodawcy łączy się z „hos”."
  },
  "Afgangsstedet tager 'fra': flyet afgår fra gate 5.": {
    "en": "Point of departure takes “fra”: flyet afgår fra gate 5.",
    "uk": "Місце відправлення позначають «fra»: flyet afgår fra gate 5.",
    "pl": "Miejsce odlotu łączy się z „fra”: flyet afgår fra gate 5."
  },
  "At høre fra en afsender tager 'fra'.": {
    "en": "Hearing from a sender takes “fra”.",
    "uk": "Отримання звістки від когось позначають «fra».",
    "pl": "Otrzymanie wiadomości od nadawcy łączy się z „fra”."
  },
  "Tidspunkt efter en aktivitet tager 'efter'.": {
    "en": "A time after an activity takes “efter”.",
    "uk": "Час після певної діяльності позначають «efter».",
    "pl": "Moment po jakiejś czynności łączy się z „efter”."
  },
  "Fravær af en egenskab tager 'uden': uden smag.": {
    "en": "Absence of a quality takes “uden”: uden smag.",
    "uk": "Відсутність певної ознаки позначають «uden»: uden smag.",
    "pl": "Brak cechy łączy się z „uden”: uden smag."
  },
  "At undvære noget: leve uden kaffe.": {
    "en": "Managing without something: leve uden kaffe.",
    "uk": "Обходитися без чогось: leve uden kaffe.",
    "pl": "Obywanie się bez czegoś: leve uden kaffe."
  },
  "Noget, der gælder i et tidsrum, tager »under«.": {
    "en": "Something that applies during a period takes “under”.",
    "uk": "Те, що діє протягом певного періоду, позначають «under».",
    "pl": "Coś, co obowiązuje w danym okresie, łączy się z „under”."
  },
  "Placering nedenunder noget tager 'under'.": {
    "en": "Position underneath something takes “under”.",
    "uk": "Розташування під чимось позначають «under».",
    "pl": "Położenie pod czymś łączy się z „under”."
  },
  "Varighed mere end et mål tager 'over': varede over en time.": {
    "en": "Duration greater than a measure takes “over”: varede over en time.",
    "uk": "Тривалість понад певну межу позначають «over»: varede over en time.",
    "pl": "Czas trwania dłuższy niż dana miara łączy się z „over”: varede over en time."
  },
  "Via et medie eller måltid: aftale noget over telefonen.": {
    "en": "Through a medium or over a meal: aftale noget over telefonen.",
    "uk": "Через засіб зв’язку або під час їжі: aftale noget over telefonen.",
    "pl": "Za pośrednictwem medium lub podczas posiłku: aftale noget over telefonen."
  },
  "At stå tæt ved et konkret punkt tager 'ved'.": {
    "en": "Standing near a specific point takes “ved”.",
    "uk": "Перебування біля конкретної точки позначають «ved».",
    "pl": "Stanie blisko konkretnego punktu łączy się z „ved”."
  },
  "At være optaget i noget tager 'i': sidde i møder, i trafikken.": {
    "en": "Being occupied in something takes “i”: sidde i møder, i trafikken.",
    "uk": "Перебування в певній діяльності або ситуації позначають «i»: sidde i møder, i trafikken.",
    "pl": "Bycie zajętym czymś łączy się z „i”: sidde i møder, i trafikken."
  },
  "Lande tager 'i': på ferie i Spanien.": {
    "en": "Countries take “i”: på ferie i Spanien.",
    "uk": "Назви країн вживаються з «i»: på ferie i Spanien.",
    "pl": "Kraje łączą się z „i”: på ferie i Spanien."
  },
  "Penge på en konto tager 'på': sætte penge på kontoen.": {
    "en": "Money in an account takes “på”: sætte penge på kontoen.",
    "uk": "Гроші на рахунку позначають «på»: sætte penge på kontoen.",
    "pl": "Pieniądze na koncie łączą się z „på”: sætte penge på kontoen."
  },
  "'Svar på' noget tager altid 'på'.": {
    "en": "“Svar på” something always takes “på”.",
    "uk": "«Svar på» щось завжди вживається з «på».",
    "pl": "„Svar på” coś zawsze łączy się z „på”."
  },
  "'Tillid til' nogen/noget tager 'til'.": {
    "en": "“Tillid til” someone or something takes “til”.",
    "uk": "«Tillid til» (довіра до когось чи чогось) вживається з «til».",
    "pl": "„Tillid til” kogoś lub czegoś łączy się z „til”."
  },
  "'Gift med' nogen tager altid 'med'.": {
    "en": "“Gift med” someone always takes “med”.",
    "uk": "«Gift med» кимось завжди вживається з «med».",
    "pl": "„Gift med” kimś zawsze łączy się z „med”."
  },
  "'Afhænge af' tager altid 'af'.": {
    "en": "“Afhænge af” always takes “af”.",
    "uk": "«Afhænge af» завжди вживається з «af».",
    "pl": "„Afhænge af” zawsze łączy się z „af”."
  },
  "Bevægelse mod et land tager 'til'.": {
    "en": "Movement towards a country takes “til”.",
    "uk": "Рух до країни позначають «til».",
    "pl": "Ruch w kierunku kraju łączy się z „til”."
  },
  "Arbejdsgiver som firma/person tager 'hos'.": {
    "en": "An employer (company or person) takes “hos”.",
    "uk": "Роботодавця (компанію чи людину) позначають «hos».",
    "pl": "Pracodawca (firma lub osoba) łączy się z „hos”."
  },
  "Byer tager 'i'.": {
    "en": "Cities take “i”.",
    "uk": "Назви міст вживаються з «i».",
    "pl": "Miasta łączą się z „i”."
  },
  "Faste tider på døgnet tager 'om'.": {
    "en": "Set times of day take “om”.",
    "uk": "Сталі вислови про час доби вживаються з «om».",
    "pl": "Stałe pory dnia łączą się z „om”."
  },
  "Oven på en flade tager 'på'.": {
    "en": "On top of a surface takes “på”.",
    "uk": "Розташування на поверхні позначають «på».",
    "pl": "Na powierzchni łączy się z „på”."
  },
  "'Tak for' bruger altid 'for'.": {
    "en": "“Tak for” always uses “for”.",
    "uk": "«Tak for» завжди вживається з «for».",
    "pl": "„Tak for” zawsze łączy się z „for”."
  },
  "'Bange for' styrer 'for'.": {
    "en": "“Bange for” takes “for”.",
    "uk": "«Bange for» вживається з «for».",
    "pl": "„Bange for” łączy się z „for”."
  },
  "Transportmiddel tager 'med'.": {
    "en": "A means of transport takes “med”.",
    "uk": "Транспортний засіб позначають «med».",
    "pl": "Środek transportu łączy się z „med”."
  },
  "Materiale tager 'af'.": {
    "en": "Material takes “af”.",
    "uk": "Матеріал позначають «af».",
    "pl": "Materiał łączy się z „af”."
  },
  "Emne tager 'om'.": {
    "en": "A topic takes “om”.",
    "uk": "Тему позначають «om».",
    "pl": "Temat łączy się z „om”."
  },
  "Tid før noget sker tager 'om'.": {
    "en": "Time before something happens takes “om”.",
    "uk": "Час, через який щось відбудеться, позначають «om».",
    "pl": "Czas, zanim coś się stanie, łączy się z „om”."
  },
  "Placering nedenunder tager 'under'.": {
    "en": "Location underneath takes “under”.",
    "uk": "Розташування під чимось позначають «under».",
    "pl": "Położenie pod czymś łączy się z „under”."
  },
  "Placering ovenover tager 'over'.": {
    "en": "Location above takes “over”.",
    "uk": "Розташування над чимось позначають «over».",
    "pl": "Położenie nad czymś łączy się z „over”."
  },
  "Oprindelse tager 'fra'.": {
    "en": "Origin takes “fra”.",
    "uk": "Походження позначають «fra».",
    "pl": "Pochodzenie łączy się z „fra”."
  },
  "Tid efter noget tager 'efter'.": {
    "en": "Time after something takes “efter”.",
    "uk": "Час після чогось позначають «efter».",
    "pl": "Czas po czymś łączy się z „efter”."
  },
  "Fravær af noget tager 'uden'.": {
    "en": "Absence takes “uden”.",
    "uk": "Відсутність чогось позначають «uden».",
    "pl": "Brak czegoś łączy się z „uden”."
  },
  "Tæt på noget tager 'ved'.": {
    "en": "Proximity to something takes “ved”.",
    "uk": "Близькість до чогось позначають «ved».",
    "pl": "Bliskość czegoś łączy się z „ved”."
  },
  "Valg mellem to ting tager 'mellem'.": {
    "en": "Choosing between two things takes “mellem”.",
    "uk": "Вибір між двома речами позначають «mellem».",
    "pl": "Wybór między dwiema rzeczami łączy się z „mellem”."
  },
  "Aftale/mål tager 'til'.": {
    "en": "An appointment or destination takes “til”.",
    "uk": "Зустріч або пункт призначення позначають «til».",
    "pl": "Umówione spotkanie lub cel łączy się z „til”."
  },
  "Hjemme hos en person tager 'hos'.": {
    "en": "At someone’s home takes “hos”.",
    "uk": "Перебування в когось удома позначають «hos».",
    "pl": "W czyimś domu łączy się z „hos”."
  },
  "I nogens tjeneste tager 'for'.": {
    "en": "In someone’s service takes “for”.",
    "uk": "Перебування на службі в когось позначають «for».",
    "pl": "Bycie w czyjejś służbie łączy się z „for”."
  },
  "Fast udtryk: gå i skole.": {
    "en": "Set expression: gå i skole.",
    "uk": "Сталий вислів: gå i skole.",
    "pl": "Stałe wyrażenie: gå i skole."
  },
  "Fast udtryk: på ferie.": {
    "en": "Set expression: på ferie.",
    "uk": "Сталий вислів: på ferie.",
    "pl": "Stałe wyrażenie: på ferie."
  },
  "'Glæde sig til' styrer 'til'.": {
    "en": "“Glæde sig til” takes “til”.",
    "uk": "«Glæde sig til» вживається з «til».",
    "pl": "„Glæde sig til” łączy się z „til”."
  },
  "'Hjælpe med' styrer 'med'.": {
    "en": "“Hjælpe med” takes “med”.",
    "uk": "«Hjælpe med» вживається з «med».",
    "pl": "„Hjælpe med” łączy się z „med”."
  },
  "'Træt af' styrer 'af'.": {
    "en": "“Træt af” takes “af”.",
    "uk": "«Træt af» вживається з «af».",
    "pl": "„Træt af” łączy się z „af”."
  },
  "Tidsrum mellem to punkter.": {
    "en": "A time interval between two points.",
    "uk": "Проміжок часу між двома моментами.",
    "pl": "Przedział czasu między dwoma punktami."
  },
  "Fast udtryk: på arbejde.": {
    "en": "Set expression: på arbejde.",
    "uk": "Сталий вислів: på arbejde.",
    "pl": "Stałe wyrażenie: på arbejde."
  },
  "Afsender tager 'fra'.": {
    "en": "A sender takes “fra”.",
    "uk": "Відправника позначають «fra».",
    "pl": "Nadawca łączy się z „fra”."
  },
  "Over et måltid tager 'over'.": {
    "en": "Over a meal takes “over”.",
    "uk": "Спілкування під час їжі позначають «over».",
    "pl": "Podczas posiłku łączy się z „over”."
  },
  "'Lede efter' styrer 'efter'.": {
    "en": "“Lede efter” takes “efter”.",
    "uk": "«Lede efter» вживається з «efter».",
    "pl": "„Lede efter” łączy się z „efter”."
  },
  "Fast udtryk: på landet.": {
    "en": "Set expression: på landet.",
    "uk": "Сталий вислів: på landet.",
    "pl": "Stałe wyrażenie: på landet."
  },
  "Betalingsmiddel tager 'med'.": {
    "en": "A means of payment takes “med”.",
    "uk": "Засіб оплати позначають «med».",
    "pl": "Środek płatności łączy się z „med”."
  },
  "'Tilfreds med' styrer 'med'.": {
    "en": "“Tilfreds med” takes “med”.",
    "uk": "«Tilfreds med» вживається з «med».",
    "pl": "„Tilfreds med” łączy się z „med”."
  },
  "'Drømme om' styrer 'om'.": {
    "en": "“Drømme om” takes “om”.",
    "uk": "«Drømme om» вживається з «om».",
    "pl": "„Drømme om” łączy się z „om”."
  },
  "Startpunkt i tid tager 'fra'.": {
    "en": "A starting point in time takes “fra”.",
    "uk": "Початковий момент часу позначають «fra».",
    "pl": "Punkt początkowy w czasie łączy się z „fra”."
  },
  "'Stå af' et køretøj tager 'af'.": {
    "en": "“Stå af” a vehicle takes “af”.",
    "uk": "Вихід із транспортного засобу «stå af» вживається з «af».",
    "pl": "„Stå af” (wysiadanie z pojazdu) łączy się z „af”."
  },
  "'Afhænge af' styrer 'af'.": {
    "en": "“Afhænge af” takes “af”.",
    "uk": "«Afhænge af» вживається з «af».",
    "pl": "„Afhænge af” łączy się z „af”."
  },
  "Mødested tæt på et punkt tager 'ved'.": {
    "en": "A meeting place close to a specific point takes “ved”.",
    "uk": "Місце зустрічі біля конкретної точки позначають «ved».",
    "pl": "Miejsce spotkania blisko konkretnego punktu łączy się z „ved”."
  },
  "Hen over noget tager 'over'.": {
    "en": "Movement across something takes “over”.",
    "uk": "Рух через щось позначають «over».",
    "pl": "Ruch w poprzek czegoś łączy się z „over”."
  }
};

const own=(o,k)=>o&&Object.prototype.hasOwnProperty.call(o,k)?o[k]:undefined;
const lang=()=>['en','uk','pl'].includes(root.Sjovt?.locale?.get?.())?root.Sjovt.locale.get():'da';
const norm=v=>String(v??'').replace(/&shy;|\u00ad/g,'');
const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function entry(da){const code=lang(),key=norm(da),row=own(messages,key),baseLang=key.startsWith('Read the guide in English:')?'en':'da';if(code==='da')return {text:String(da??'').replace(/&shy;/g,'\u00ad'),lang:baseLang};if(row&&row[code])return {text:row[code],lang:code};let m;
 if((m=key.match(/^Niveau (\d+) · (.+)$/)))return {text:(code==='en'?'Level ':code==='pl'?'Poziom ':'Рівень ')+m[1]+' · '+entry(m[2]).text,lang:code};
 if((m=key.match(/^Spørgsmål (\d+)$/)))return {text:(code==='en'?'Question ':code==='pl'?'Pytanie ':'Завдання ')+m[1],lang:code};
 if((m=key.match(/^★ (\d+) i træk!$/)))return {text:code==='en'?'★ '+m[1]+' in a row!':code==='pl'?'★ '+m[1]+' z rzędu!':'★ '+m[1]+' поспіль!',lang:code};
 if((m=key.match(/^Du svarede forkert sidst – prøv igen \((\d+) tilbage\):$/)))return {text:code==='en'?'You got this wrong last time — try again ('+m[1]+' left):':code==='pl'?'Ostatnio ta odpowiedź była błędna — spróbuj ponownie (pozostało '+m[1]+'):':'Минулого разу відповідь була неправильна — спробуйте ще раз (залишилося '+m[1]+'):',lang:code};
 if((m=key.match(/^([✓✗]) (.+)$/)))return {text:m[1]+' '+entry(m[2]).text,lang:code};
 if((m=key.match(/^(\p{L}+) vs (\p{L}+)$/u)))return {text:m[1]+(code==='en'?' vs ':code==='pl'?' czy ':' чи ')+m[2],lang:code};
 return {text:String(da??'').replace(/&shy;/g,'\u00ad'),lang:baseLang};}
function noteEntry(da){const c=lang(),v=own(notes,da);return c!=='da'&&v&&v[c]?{text:v[c],lang:c}:{text:da,lang:'da'};}
function ui(da){const e=entry(da);return '<span data-pp-loc="'+escape(da)+'" lang="'+e.lang+'">'+escape(e.text)+'</span>';}
function note(da){const e=noteEntry(da);return '<span data-pp-note="'+escape(da)+'" lang="'+e.lang+'">'+escape(e.text)+'</span>';}
function mark(node,da){if(!node)return;const e=entry(da);node.dataset.ppLoc=da;node.lang=e.lang;if(node.textContent!==e.text)node.textContent=e.text;}
function attr(name,da){return name+'="'+escape(entry(da).text)+'" data-pp-'+name+'="'+escape(da)+'"';}
function markAttr(n,name,da){if(n){n.setAttribute('data-pp-'+name,da);n.setAttribute(name,entry(da).text);}}
function paint(){for(const n of document.querySelectorAll('[data-pp-loc]'))if(!n.children.length)mark(n,n.dataset.ppLoc);for(const n of document.querySelectorAll('[data-pp-note]')){const e=noteEntry(n.dataset.ppNote);n.lang=e.lang;if(n.textContent!==e.text)n.textContent=e.text;}for(const name of ['aria-label','title','placeholder'])for(const n of document.querySelectorAll('[data-pp-'+name+']'))markAttr(n,name,n.getAttribute('data-pp-'+name));}
const ready=Object.keys(notes).length===152&&Object.keys(messages).length===129&&[...Object.values(notes),...Object.values(messages)].every(v=>v.en?.trim()&&v.uk?.trim());
const plReady=ready&&[...Object.values(notes),...Object.values(messages)].every(v=>v.pl?.trim());
root.PraepositionSupport=Object.freeze({ui,note,mark,attr,markAttr,text:da=>entry(da).text,paint,notes,messages,ready,plReady});root.addEventListener('sd:localechange',paint);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',paint);else paint();
})(window);
