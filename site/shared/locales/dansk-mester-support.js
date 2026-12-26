/* Dansk Mester support-language presentation only. Original item/key data stays in the game. */
(function(root){
'use strict';
const messages={
  "Dansk Mester": {
    "en": "Danish Master",
    "uk": "Майстер данської"
  },
  "Hjem": {
    "en": "Home",
    "uk": "Головна"
  },
  "Statistik": {
    "en": "Statistics",
    "uk": "Статистика"
  },
  "Emblemer": {
    "en": "Badges",
    "uk": "Відзнаки"
  },
  "Dage i træk": {
    "en": "Day streak",
    "uk": "Днів поспіль"
  },
  "Verbalkombinationer": {
    "en": "Verb combinations",
    "uk": "Дієслівні сполучення"
  },
  "verber med præposition": {
    "en": "verbs with prepositions",
    "uk": "дієслова з прийменниками"
  },
  "Vendinger og faste udtryk": {
    "en": "Expressions and set phrases",
    "uk": "Вислови та сталі фрази"
  },
  "idiomer og faste hverdagsudtryk": {
    "en": "idioms and everyday expressions",
    "uk": "ідіоми й повсякденні вислови"
  },
  "Dagligdagen": {
    "en": "Everyday life",
    "uk": "Повсякденне життя"
  },
  "Kommunikation": {
    "en": "Communication",
    "uk": "Спілкування"
  },
  "Arbejde og erhverv": {
    "en": "Work and professions",
    "uk": "Робота й професії"
  },
  "Følelser og tanker": {
    "en": "Feelings and thoughts",
    "uk": "Почуття й думки"
  },
  "Socialt liv": {
    "en": "Social life",
    "uk": "Соціальне життя"
  },
  "Blandet repetition for øvede": {
    "en": "Mixed revision for advanced learners",
    "uk": "Змішане повторення для досвідчених"
  },
  "Hverdagsreaktioner": {
    "en": "Everyday reactions",
    "uk": "Повсякденні реакції"
  },
  "Enighed og uenighed": {
    "en": "Agreement and disagreement",
    "uk": "Згода й незгода"
  },
  "Arbejde og møder": {
    "en": "Work and meetings",
    "uk": "Робота й зустрічі"
  },
  "Almindelige idiomer": {
    "en": "Common idioms",
    "uk": "Поширені ідіоми"
  },
  "Typisk danske udtryk": {
    "en": "Typically Danish expressions",
    "uk": "Типові данські вислови"
  },
  "Problemløsning": {
    "en": "Problem solving",
    "uk": "Розв’язання проблем"
  },
  "Sociale situationer": {
    "en": "Social situations",
    "uk": "Соціальні ситуації"
  },
  "Stærke, modersmålsagtige vendinger": {
    "en": "Natural, expressive phrases",
    "uk": "Виразні природні вислови"
  },
  "Dansk på arbejdspladsen": {
    "en": "Danish at work",
    "uk": "Данська на роботі"
  },
  "Udtryk, du hører hele tiden": {
    "en": "Expressions you hear all the time",
    "uk": "Вислови, які чуєте постійно"
  },
  "udtryk": {
    "en": "expressions",
    "uk": "висловів"
  },
  "mestret": {
    "en": "mastered",
    "uk": "опановано"
  },
  "Fortsæt, hvor du slap": {
    "en": "Pick up where you left off",
    "uk": "Продовжити з місця зупинки"
  },
  "Fortsæt →": {
    "en": "Continue →",
    "uk": "Продовжити →"
  },
  "Hej! Er du klar til at lære dansk?": {
    "en": "Hi! Ready to learn Danish?",
    "uk": "Привіт! Готові вивчати данську?"
  },
  "Lær verber med præposition og hverdagsvendinger, som danskerne bruger dem. Vælg et forløb for at komme i gang.": {
    "en": "Learn verbs with prepositions and everyday expressions as Danes use them. Choose a learning path to get started.",
    "uk": "Вивчайте дієслова з прийменниками та повсякденні вислови, як їх уживають данці. Оберіть навчальний напрям, щоб почати."
  },
  "Hurtig øvelse": {
    "en": "Quick practice",
    "uk": "Швидка практика"
  },
  "Blandet repetition (alt)": {
    "en": "Mixed revision (all)",
    "uk": "Змішане повторення (усе)"
  },
  "Svage ord": {
    "en": "Weak words",
    "uk": "Складні слова"
  },
  "Øv dig lidt mere først, så finder vi dine svage ord.": {
    "en": "Practise a little more first, then we can identify your weak words.",
    "uk": "Спочатку трохи більше попрактикуйтеся, тоді ми визначимо складні для вас слова."
  },
  "Blandet repetition": {
    "en": "Mixed revision",
    "uk": "Змішане повторення"
  },
  "Få 80 % i den forrige kategori for at låse op": {
    "en": "Get 80% in the previous category to unlock this one",
    "uk": "Наберіть 80% у попередній категорії, щоб відкрити цю"
  },
  "KLARET": {
    "en": "COMPLETE",
    "uk": "ВИКОНАНО"
  },
  "LÅST": {
    "en": "LOCKED",
    "uk": "ЗАКРИТО"
  },
  "Alle niveauer": {
    "en": "All levels",
    "uk": "Усі рівні"
  },
  "← Tilbage": {
    "en": "← Back",
    "uk": "← Назад"
  },
  "CEFR-niveau:": {
    "en": "CEFR level:",
    "uk": "Рівень CEFR:"
  },
  "CEFR-niveau": {
    "en": "CEFR level",
    "uk": "Рівень CEFR"
  },
  "Start med kategori 1": {
    "en": "Start with category 1",
    "uk": "Почати з категорії 1"
  },
  "Flervalg": {
    "en": "Multiple choice",
    "uk": "Вибір відповіді"
  },
  "Vælg den rigtige betydning": {
    "en": "Choose the correct meaning",
    "uk": "Оберіть правильне значення"
  },
  "Vendekort": {
    "en": "Flashcards",
    "uk": "Картки"
  },
  "Vend kortet og tjek dig selv": {
    "en": "Turn over the card and check yourself",
    "uk": "Переверніть картку й перевірте себе"
  },
  "Find par": {
    "en": "Match pairs",
    "uk": "Знайдіть пари"
  },
  "Forbind dansk ↔ engelsk": {
    "en": "Match Danish ↔ English",
    "uk": "Поєднайте данську ↔ англійську"
  },
  "Tidsudfordring": {
    "en": "Timed challenge",
    "uk": "Завдання на час"
  },
  "Slå uret": {
    "en": "Beat the timer",
    "uk": "Встигніть до завершення часу"
  },
  "Hele forløbet blandet": {
    "en": "Mix the entire learning path",
    "uk": "Змішайте весь навчальний напрям"
  },
  "Intervalrepetition": {
    "en": "Spaced repetition",
    "uk": "Інтервальне повторення"
  },
  "Gentag det, der er på tide": {
    "en": "Review items that are due",
    "uk": "Повторіть те, що настав час повторити"
  },
  "Ret op på de svage punkter": {
    "en": "Work on weak points",
    "uk": "Опрацюйте складні місця"
  },
  "Ingen udtryk i denne kategori passer til niveauet – prøv »Alle niveauer«.": {
    "en": "No expressions in this category match the level. Try “All levels”.",
    "uk": "У цій категорії немає висловів для цього рівня. Спробуйте «Усі рівні»."
  },
  "Ingen udtryk passer til niveauet – prøv »Alle niveauer«.": {
    "en": "No expressions match the level. Try “All levels”.",
    "uk": "Немає висловів для цього рівня. Спробуйте «Усі рівні»."
  },
  "Der er ikke nok svage ord endnu – øv dig videre!": {
    "en": "There are not enough weak words yet. Keep practising!",
    "uk": "Ще недостатньо складних слів. Продовжуйте практикуватися!"
  },
  "✕ Afslut": {
    "en": "✕ Exit",
    "uk": "✕ Вийти"
  },
  "Dansk → engelsk": {
    "en": "Danish → English",
    "uk": "Данська → англійська"
  },
  "Engelsk → dansk": {
    "en": "English → Danish",
    "uk": "Англійська → данська"
  },
  "Tiden er gået!": {
    "en": "Time is up!",
    "uk": "Час вийшов!"
  },
  "Godt klaret!": {
    "en": "Well done!",
    "uk": "Молодці!"
  },
  "Flot arbejde!": {
    "en": "Great work!",
    "uk": "Чудова робота!"
  },
  "Fremragende!": {
    "en": "Excellent!",
    "uk": "Відмінно!"
  },
  "Du lærer hurtigt!": {
    "en": "You are learning quickly!",
    "uk": "Ви швидко навчаєтеся!"
  },
  "Perfekt!": {
    "en": "Perfect!",
    "uk": "Ідеально!"
  },
  "Sådan!": {
    "en": "That's it!",
    "uk": "Так тримати!"
  },
  "Prøv igen!": {
    "en": "Try again!",
    "uk": "Спробуйте ще раз!"
  },
  "Ikke helt — øv videre!": {
    "en": "Not quite. Keep practising!",
    "uk": "Не зовсім. Продовжуйте практикуватися!"
  },
  "Næsten!": {
    "en": "Almost!",
    "uk": "Майже!"
  },
  "tryk på kortet for at vende det": {
    "en": "tap the card to turn it over",
    "uk": "натисніть картку, щоб перевернути її"
  },
  "Dansk": {
    "en": "Danish",
    "uk": "Данська"
  },
  "Engelsk": {
    "en": "English",
    "uk": "Англійська"
  },
  "tryk for at se svaret": {
    "en": "tap to see the answer",
    "uk": "натисніть, щоб побачити відповідь"
  },
  "vidste du det?": {
    "en": "did you know it?",
    "uk": "ви знали відповідь?"
  },
  "Jeg øver stadig": {
    "en": "I’m still practising",
    "uk": "Я ще практикуюся"
  },
  "Det vidste jeg": {
    "en": "I knew it",
    "uk": "Я знав(-ла) відповідь"
  },
  "tryk på et dansk udtryk og derefter på den engelske betydning.": {
    "en": "tap a Danish expression and then its English meaning.",
    "uk": "натисніть данський вислів, а потім його англійське значення."
  },
  "Fremragende! Alle par er fundet!": {
    "en": "Excellent! All pairs found!",
    "uk": "Відмінно! Усі пари знайдено!"
  },
  "Rigtigt par:": {
    "en": "Correct pair:",
    "uk": "Правильна пара:"
  },
  "Alle par er fundet!": {
    "en": "All pairs found!",
    "uk": "Усі пари знайдено!"
  },
  "Godt forsøg!": {
    "en": "Good try!",
    "uk": "Гарна спроба!"
  },
  "Bliv ved — du lærer!": {
    "en": "Keep going — you’re learning!",
    "uk": "Не зупиняйтеся — ви навчаєтеся!"
  },
  "Rigtige": {
    "en": "Correct",
    "uk": "Правильно"
  },
  "Træfsikkerhed": {
    "en": "Accuracy",
    "uk": "Точність"
  },
  "Optjent XP": {
    "en": "XP earned",
    "uk": "Зароблено XP"
  },
  "↻ Spil igen": {
    "en": "↻ Play again",
    "uk": "↻ Грати ще раз"
  },
  "Din statistik": {
    "en": "Your statistics",
    "uk": "Ваша статистика"
  },
  "runder spillet": {
    "en": "rounds played",
    "uk": "зіграно раундів"
  },
  "Lært i alt": {
    "en": "Total learned",
    "uk": "Усього вивчено"
  },
  "Bedste serie": {
    "en": "Best streak",
    "uk": "Найкраща серія"
  },
  "XP i alt": {
    "en": "Total XP",
    "uk": "Усього XP"
  },
  "Kategorier klaret": {
    "en": "Categories completed",
    "uk": "Виконано категорій"
  },
  "Samlet beherskelse": {
    "en": "Overall mastery",
    "uk": "Загальне опанування"
  },
  "Daglig fremgang (svar pr. dag)": {
    "en": "Daily progress (answers per day)",
    "uk": "Щоденний прогрес (відповідей за день)"
  },
  "Dine svageste udtryk": {
    "en": "Your weakest expressions",
    "uk": "Найскладніші для вас вислови"
  },
  "Spil et par runder for at se, hvor du skal øve dig mere.": {
    "en": "Play a few rounds to see where you need more practice.",
    "uk": "Зіграйте кілька раундів, щоб побачити, що потрібно попрактикувати."
  },
  "Dine stærkeste udtryk": {
    "en": "Your strongest expressions",
    "uk": "Ваші найкраще опановані вислови"
  },
  "Ingen data endnu – kom i gang med at øve!": {
    "en": "No data yet — start practising!",
    "uk": "Ще немає даних — почніть практикуватися!"
  },
  "Data": {
    "en": "Data",
    "uk": "Дані"
  },
  "Nulstil alle fremskridt": {
    "en": "Reset all progress",
    "uk": "Скинути весь прогрес"
  },
  "Vil du nulstille alle fremskridt, al XP og alle dage i træk?": {
    "en": "Do you want to reset all progress, XP and streaks?",
    "uk": "Скинути весь прогрес, XP та серії днів?"
  },
  "Fremskridt nulstillet": {
    "en": "Progress reset",
    "uk": "Прогрес скинуто"
  },
  "Første skridt": {
    "en": "First step",
    "uk": "Перший крок"
  },
  "3 dage i træk": {
    "en": "3-day streak",
    "uk": "3 дні поспіль"
  },
  "7 dage i træk": {
    "en": "7-day streak",
    "uk": "7 днів поспіль"
  },
  "90 % rigtige": {
    "en": "90% correct",
    "uk": "90% правильних відповідей"
  },
  "Verbernybegynder": {
    "en": "Verb beginner",
    "uk": "Початківець у дієсловах"
  },
  "Vendingsnybegynder": {
    "en": "Expression beginner",
    "uk": "Початківець у висловах"
  },
  "Verbermester": {
    "en": "Verb master",
    "uk": "Майстер дієслів"
  },
  "Vendingsmester": {
    "en": "Expression master",
    "uk": "Майстер висловів"
  },
  "50 lært": {
    "en": "50 learned",
    "uk": "Вивчено 50"
  },
  "Perfekt runde": {
    "en": "Perfect round",
    "uk": "Ідеальний раунд"
  },
  "Lyt": {
    "en": "Listen",
    "uk": "Слухати"
  },
  "Vendekort: tryk på Enter for at vende kortet": {
    "en": "Flashcard: press Enter to turn it over",
    "uk": "Картка: натисніть Enter, щоб перевернути її"
  },
  "Øv videre": {
    "en": "Keep practising",
    "uk": "Продовжити вправи"
  },
  "Dansk Mester: lær danske hverdagsvendinger": {
    "en": "Danish Master: learn everyday Danish expressions",
    "uk": "Майстер данської: вивчайте повсякденні данські вислови"
  },
  "Dansk Mester er gratis øvelser i danske hverdagsvendinger for dig, der er ny til sproget på A1–A2-niveau. Du træner de faste udtryk, du bruger hver dag: hilsner, småsnak, og verber, der altid følges af en bestemt præposition, som at glæde sig til eller at være bange for. I stedet for at lære ordene enkeltvis øver du hele vendingen på én gang, så den sidder fast, når du skal bruge den i en rigtig samtale.": {
    "en": "Danish Master offers free exercises in everyday Danish for A1–A2 beginners. Practise greetings, small talk and verbs that go with a particular preposition, such as “at glæde sig til” or “at være bange for”. Instead of learning words individually, practise the entire expression so you can remember it in a real conversation.",
    "uk": "Майстер данської пропонує безкоштовні вправи з повсякденних данських висловів для початківців рівня A1–A2. Практикуйте привітання, невимушені розмови та дієслова з певним прийменником, наприклад «at glæde sig til» або «at være bange for». Замість окремих слів вивчайте цілі вислови, щоб запам’ятати їх для справжньої розмови."
  },
  "Ofte stillede spørgsmål": {
    "en": "Frequently asked questions",
    "uk": "Поширені запитання"
  },
  "Hvorfor er det vigtigt at lære hele vendinger og ikke bare enkeltord?": {
    "en": "Why is learning whole expressions rather than individual words important?",
    "uk": "Чому важливо вивчати цілі вислови, а не лише окремі слова?"
  },
  "Mange danske udtryk giver ikke mening ord for ord, og verber med fast præposition (som vente på eller tænke på) skal læres som én enhed for at blive brugt rigtigt.": {
    "en": "Many Danish expressions do not make sense word for word. Verbs with fixed prepositions (such as “vente på” or “tænke på”) should be learned as a unit to use them correctly.",
    "uk": "Багато данських висловів не мають сенсу при дослівному перекладі. Дієслова зі сталими прийменниками (наприклад «vente på» або «tænke på») слід вивчати як одне ціле, щоб уживати їх правильно."
  },
  "Hvilket niveau er Dansk Mester til?": {
    "en": "Which level is Danish Master for?",
    "uk": "Для якого рівня Майстер данської?"
  },
  "Spillet er lavet til begyndere på A1–A2-niveau, der vil kunne klare en almindelig samtale.": {
    "en": "The game is made for A1–A2 beginners who want to manage an ordinary conversation.",
    "uk": "Гра створена для початківців A1–A2, які хочуть підтримувати звичайну розмову."
  },
  "Kan jeg bruge spillet, hvis jeg lige er startet med at lære dansk?": {
    "en": "Can I play if I have just started learning Danish?",
    "uk": "Чи можна грати, якщо я щойно почав(-ла) вивчати данську?"
  },
  "Ja. Dansk Mester starter med de mest grundlæggende hilsner og vendinger, så det er et godt sted at begynde.": {
    "en": "Yes. Danish Master starts with the most basic greetings and expressions, so it is a good starting point.",
    "uk": "Так. Майстер данської починається з найпростіших привітань і висловів, тож це гарний початок."
  },
  "Hvad er forskellen på Dansk Mester og Idiomjægeren?": {
    "en": "What is the difference between Danish Master and Idiom Hunter?",
    "uk": "Чим відрізняються Майстер данської та Мисливець за ідіомами?"
  },
  "Dansk Mester træner hverdagssprog til begyndere, mens Idiomjægeren er for viderekomne og handler om idiomer og talemåder, der ikke skal forstås bogstaveligt.": {
    "en": "Danish Master practises everyday language for beginners, while Idiom Hunter is for advanced learners and covers expressions not meant literally.",
    "uk": "Майстер данської навчає повсякденної мови початківців, а Мисливець за ідіомами призначений для досвідчених учнів і охоплює ідіоми, які не слід розуміти дослівно."
  },
  "Præpositionsmester – øv i, på, til og af →": {
    "en": "Preposition Master – practise i, på, til and af →",
    "uk": "Майстер прийменників — практикуйте i, på, til та af →"
  },
  "Idiomjægeren – danske talemåder og idiomer →": {
    "en": "Idiom Hunter – Danish sayings and idioms →",
    "uk": "Мисливець за ідіомами — данські вислови та ідіоми →"
  }
};
const notes={
  "verbs|stå op": {
    "da": "Bruges om at komme ud af sengen om morgenen.",
    "en": "Used for getting out of bed in the morning.",
    "uk": "Вживається, коли людина вранці встає з ліжка."
  },
  "verbs|gå ud": {
    "da": "Bruges om at forlade hjemmet, fx for at være sammen med andre.",
    "en": "Used for leaving home, for example to spend time with others.",
    "uk": "Вживається, коли виходять з дому, наприклад, щоб провести час з іншими."
  },
  "verbs|komme ind": {
    "da": "Bruges både om at træde ind og om at bede nogen komme indenfor.",
    "en": "Used both when entering and when inviting someone inside.",
    "uk": "Вживається і коли заходять усередину, і коли запрошують когось увійти."
  },
  "verbs|komme tilbage": {
    "da": "At vende tilbage til et sted, man har været væk fra.",
    "en": "To return to a place you have been away from.",
    "uk": "Повернутися до місця, де вас певний час не було."
  },
  "verbs|tage af sted": {
    "da": "At drage af sted – ofte når man begynder på en tur.",
    "en": "To set off, often when beginning a journey.",
    "uk": "Вирушити, часто на початку подорожі."
  },
  "verbs|holde op": {
    "da": "Bruges til at få nogen til at stoppe med noget: »Hold op!«",
    "en": "Used to tell someone to stop doing something: “Hold op!”",
    "uk": "Вживається, щоб попросити когось припинити щось робити: «Hold op!»"
  },
  "verbs|blive ved": {
    "da": "At fortsætte med noget og ikke give op.",
    "en": "To keep doing something and not give up.",
    "uk": "Продовжувати щось робити й не здаватися."
  },
  "verbs|gå i gang": {
    "da": "Det almindelige udtryk for at begynde på en opgave eller et projekt.",
    "en": "The usual expression for starting a task or project.",
    "uk": "Звичайний вислів, коли починають завдання або проєкт."
  },
  "verbs|tale om": {
    "da": "Lidt mere formelt end »snakke om« – bruges, når man drøfter et emne alvorligt.",
    "en": "Slightly more formal than “snakke om”; used when discussing a topic seriously.",
    "uk": "Трохи формальніше, ніж «snakke om»; вживається під час серйозного обговорення теми."
  },
  "verbs|snakke om": {
    "da": "Hverdagsudgaven, når man taler løst om noget med venner.",
    "en": "The everyday version, used for casual conversations with friends.",
    "uk": "Повсякденний варіант для невимушеної розмови з друзями."
  },
  "verbs|spørge om": {
    "da": "Bruges, når man stiller et spørgsmål om et bestemt emne eller en bestemt ting.",
    "en": "Used when asking a question about a specific topic or thing.",
    "uk": "Вживається, коли ставлять запитання про певну тему чи річ."
  },
  "verbs|bede om": {
    "da": "Bruges, når man anmoder om noget, fx hjælp – ikke bare stiller et spørgsmål.",
    "en": "Used to request something, such as help, rather than simply asking a question.",
    "uk": "Вживається, коли просять про щось, наприклад, про допомогу, а не просто ставлять запитання."
  },
  "verbs|høre om": {
    "da": "Bruges, når man har fået nyheder eller oplysninger om noget.",
    "en": "Used when you have heard news or information about something.",
    "uk": "Вживається, коли ви почули новини або дізналися щось про певну справу."
  },
  "verbs|komme med": {
    "da": "Har to betydninger: at tage med nogen eller at byde ind med en idé eller et forslag.",
    "en": "Two meanings: go along with someone, or contribute an idea or suggestion.",
    "uk": "Має два значення: піти разом із кимось або запропонувати ідею чи рішення."
  },
  "verbs|tænke på": {
    "da": "At have nogen eller noget i tankerne.",
    "en": "To have someone or something on your mind.",
    "uk": "Думати про когось або щось, мати це на думці."
  },
  "verbs|tænke over": {
    "da": "Mere eftertænksomt end »tænke på« – at overveje noget grundigt.",
    "en": "More reflective than “tænke på”: to consider something carefully.",
    "uk": "Глибше розмірковування, ніж «tænke på»: ретельно обдумувати щось."
  },
  "verbs|arbejde med": {
    "da": "Bruges om at arbejde sammen med en person eller med et værktøj eller projekt.",
    "en": "Used for working with a person, a tool or a project.",
    "uk": "Вживається, коли працюють із людиною, інструментом або над проєктом."
  },
  "verbs|begynde på": {
    "da": "Bruges om at gå i gang med en bestemt opgave: »begynde på« en opgave, men »begynde med at« + infinitiv.",
    "en": "Use “begynde på” for starting a specific task, but “begynde med at” before an infinitive.",
    "uk": "Для початку конкретного завдання вживають «begynde på», а перед інфінітивом — «begynde med at»."
  },
  "verbs|fortsætte med": {
    "da": "Bruges om at føre noget videre, som allerede er i gang.",
    "en": "Used for continuing something that is already underway.",
    "uk": "Вживається, коли продовжують те, що вже розпочато."
  },
  "verbs|deltage i": {
    "da": "Lidt formelt verbum for at tage del i en begivenhed, et møde eller en aktivitet.",
    "en": "A slightly formal verb for taking part in an event, meeting or activity.",
    "uk": "Трохи формальне дієслово зі значенням брати участь у події, зустрічі чи діяльності."
  },
  "verbs|lykkes med": {
    "da": "Bruges upersonligt: »Det lykkedes mig at …« eller »Det lykkedes med projektet.«",
    "en": "Used impersonally: “Det lykkedes mig at …” or “Det lykkedes med projektet.”",
    "uk": "Вживається в безособових конструкціях: «Det lykkedes mig at …» або «Det lykkedes med projektet.»"
  },
  "verbs|hjælpe med": {
    "da": "Bruges om at hjælpe nogen med en opgave – med »med«, ikke »til«.",
    "en": "Help someone with a task: use “med”, not “til”.",
    "uk": "Допомогти комусь із завданням: вживайте «med», а не «til»."
  },
  "verbs|sørge for": {
    "da": "At sikre sig, at noget bliver gjort – meget almindeligt på arbejdspladsen.",
    "en": "To make sure something gets done; very common in the workplace.",
    "uk": "Подбати, щоб щось було зроблено; дуже поширений вислів на роботі."
  },
  "verbs|afhænge af": {
    "da": "Bruges om noget, der afhænger af noget andet, fx »Det afhænger af vejret«.",
    "en": "Used for something depending on something else, e.g. “Det afhænger af vejret”.",
    "uk": "Вживається, коли щось залежить від іншого, наприклад: «Det afhænger af vejret»."
  },
  "verbs|være interesseret i": {
    "da": "Bruges om interesse for et emne, en hobby eller et menneske.",
    "en": "Used for interest in a topic, hobby or person.",
    "uk": "Вживається для вираження інтересу до теми, заняття чи людини."
  },
  "verbs|være god til": {
    "da": "Bruges om evner og talenter – husk »til«, ikke »i« eller »med«.",
    "en": "Used for abilities and talents. Remember “til”, not “i” or “med”.",
    "uk": "Вживається щодо здібностей і талантів. Запам’ятайте «til», а не «i» чи «med»."
  },
  "verbs|være dårlig til": {
    "da": "Det modsatte af »være god til« – samme præposition »til«.",
    "en": "The opposite of “være god til”, with the same preposition “til”.",
    "uk": "Протилежність «være god til» із тим самим прийменником «til»."
  },
  "verbs|være bange for": {
    "da": "Bruges om frygt for noget bestemt, med præpositionen »for«.",
    "en": "Used for fear of something specific, with the preposition “for”.",
    "uk": "Вживається, коли бояться чогось конкретного, з прийменником «for»."
  },
  "verbs|være glad for": {
    "da": "Et meget almindeligt udtryk for at være glad for noget.",
    "en": "A very common expression for being pleased about something.",
    "uk": "Дуже поширений вислів, коли щось тішить людину."
  },
  "verbs|være træt af": {
    "da": "Bruges om at have fået nok af noget – ikke om at være fysisk træt. Husk »af«.",
    "en": "Means having had enough of something, not being physically tired. Remember “af”.",
    "uk": "Означає, що щось набридло, а не фізичну втому. Запам’ятайте «af»."
  },
  "verbs|tro på": {
    "da": "At have tillid til en idé, en person eller en mulighed.",
    "en": "To have faith in an idea, person or possibility.",
    "uk": "Вірити в ідею, людину чи можливість."
  },
  "verbs|drømme om": {
    "da": "Bruges både om rigtige drømme, når man sover, og om håb og forhåbninger.",
    "en": "Used both for dreams while sleeping and for hopes or aspirations.",
    "uk": "Вживається і щодо снів, і щодо мрій та сподівань."
  },
  "verbs|stole på": {
    "da": "At kunne regne med nogen eller have tillid til nogen eller noget.",
    "en": "To be able to rely on or trust someone or something.",
    "uk": "Могти покластися на когось чи щось або довіряти їм."
  },
  "verbs|være med": {
    "da": "Et enkelt og meget almindeligt udtryk for at deltage i noget.",
    "en": "A simple, very common expression for taking part in something.",
    "uk": "Простий і дуже поширений вислів для участі в чомусь."
  },
  "verbs|tage med": {
    "da": "Bruges, når man tager nogen eller noget med sig.",
    "en": "Used when taking someone or something along with you.",
    "uk": "Вживається, коли беруть когось або щось із собою."
  },
  "verbs|gå med": {
    "da": "Bruges om at følge med nogen, deltage i en aktivitet eller sige ja til en plan.",
    "en": "Used for going along with someone, joining an activity or agreeing to a plan.",
    "uk": "Вживається, коли йдуть із кимось, долучаються до діяльності або погоджуються на план."
  },
  "verbs|være enig i": {
    "da": "Man er »enig i« en sag, en holdning eller et udsagn, men »enig med« en person.",
    "en": "Use “enig i” for an issue, opinion or statement, but “enig med” for a person.",
    "uk": "Вживайте «enig i» щодо питання, думки чи твердження, а «enig med» — щодо людини."
  },
  "verbs|være uenig i": {
    "da": "Det modsatte af »være enig i« – man er »uenig i« en sag og »uenig med« en person.",
    "en": "The opposite of “være enig i”: “uenig i” an issue, “uenig med” a person.",
    "uk": "Протилежність «være enig i»: «uenig i» щодо питання, «uenig med» щодо людини."
  },
  "verbs|passe på": {
    "da": "Bruges både som advarsel (»Pas på!«) og om at tage sig af nogen eller noget.",
    "en": "Used both as a warning (“Pas på!”) and for looking after someone or something.",
    "uk": "Вживається і як попередження («Pas på!»), і для позначення турботи про когось чи щось."
  },
  "verbs|tage sig af": {
    "da": "En lidt mere formel måde at sige, at man tager ansvar for nogen eller noget.",
    "en": "A slightly more formal way to say that you take responsibility for someone or something.",
    "uk": "Трохи формальніший спосіб сказати, що ви берете відповідальність за когось чи щось."
  },
  "verbs|høre til": {
    "da": "Bruges om at tilhøre en gruppe eller kategori – mere abstrakt end at eje noget.",
    "en": "Used for belonging to a group or category; more abstract than owning something.",
    "uk": "Означає належність до групи чи категорії, а не володіння річчю."
  },
  "verbs|vente på": {
    "da": "Bruges om at vente på en person, en begivenhed eller en ting – husk »på«.",
    "en": "Used when waiting for a person, event or thing. Remember “på”.",
    "uk": "Вживається, коли чекають людину, подію чи річ. Запам’ятайте «på»."
  },
  "verbs|lede efter": {
    "da": "Bruges om aktivt at lede efter noget, man har mistet eller har brug for.",
    "en": "Used for actively looking for something you have lost or need.",
    "uk": "Вживається, коли активно шукають щось загублене або необхідне."
  },
  "verbs|søge efter": {
    "da": "Mere formelt end »lede efter« – bruges ofte om job eller oplysninger.",
    "en": "More formal than “lede efter”; often used for jobs or information.",
    "uk": "Формальніше, ніж «lede efter»; часто вживається щодо пошуку роботи або інформації."
  },
  "verbs|kigge på": {
    "da": "Den afslappede hverdagsudgave af »se på«.",
    "en": "The casual everyday version of “se på”.",
    "uk": "Невимушений повсякденний варіант «se på»."
  },
  "verbs|se på": {
    "da": "Ligner »kigge på«, men bruges også om at følge med i fx tv eller en situation.",
    "en": "Similar to “kigge på”, but also used for watching TV or observing a situation.",
    "uk": "Схоже на «kigge på», але вживається також щодо перегляду телебачення або спостереження за ситуацією."
  },
  "verbs|finde ud af": {
    "da": "Et meget almindeligt udtryk, hvor verbet »finde« og småordene »ud« og »af« hører sammen: at opdage eller regne noget ud.",
    "en": "A very common expression combining “finde”, “ud” and “af”: discover or work something out.",
    "uk": "Дуже поширений вислів із «finde», «ud» і «af»: дізнатися або розібратися в чомусь."
  },
  "verbs|gå efter": {
    "da": "Bruges om at jagte et mål eller vælge en bestemt mulighed, fx »gå efter drømmen«.",
    "en": "Used for pursuing a goal or choosing a specific option, e.g. “gå efter drømmen”.",
    "uk": "Вживається, коли прагнуть мети або обирають певний варіант, наприклад: «gå efter drømmen»."
  },
  "verbs|komme over": {
    "da": "Bruges overført om at komme sig over en modgang, en sygdom eller en svær følelse.",
    "en": "Used figuratively for recovering from a setback, illness or difficult feeling.",
    "uk": "У переносному значенні — оговтатися після невдачі, хвороби чи важкого переживання."
  },
  "verbs|slippe af med": {
    "da": "Et idiomatisk udtryk med tre dele: at blive fri for noget eller skille sig af med det.",
    "en": "A three-part idiomatic expression: to get free of or get rid of something.",
    "uk": "Ідіоматичний вислів із трьох частин: позбутися чогось або звільнитися від цього."
  },
  "phrases|Det kan godt være": {
    "da": "Et uforpligtende svar, der høfligt anerkender en mulighed uden helt at give sig.",
    "en": "A non-committal answer that politely acknowledges a possibility without fully agreeing.",
    "uk": "Необов’язкова відповідь, яка ввічливо визнає можливість, але не означає повної згоди."
  },
  "phrases|Det kommer an på": {
    "da": "Et af de mest almindelige forbehold – efterfølges af hvad, hvem eller om.",
    "en": "One of the most common qualifications; followed by what, who or whether.",
    "uk": "Один із найпоширеніших висловів-застережень; далі вживають «що», «хто» або «чи»."
  },
  "phrases|Det går nok": {
    "da": "En typisk dansk beroligelse: rolig optimisme med en undertone af »det skal nok gå«.",
    "en": "Typical Danish reassurance: calm optimism, with the sense that it will work out.",
    "uk": "Типове данське заспокоєння: стриманий оптимізм і думка, що все владнається."
  },
  "phrases|Det er lige meget": {
    "da": "Bruges hele tiden for »lad det være« eller »det gør ingen forskel«.",
    "en": "Used constantly to mean “leave it” or “it makes no difference”.",
    "uk": "Часто вживається у значенні «облиш» або «це не має значення»."
  },
  "phrases|Det er i orden": {
    "da": "Det faste udtryk for at acceptere noget eller give tilladelse.",
    "en": "A set expression for accepting something or giving permission.",
    "uk": "Сталі слова для прийняття чогось або надання дозволу."
  },
  "phrases|Det lyder godt": {
    "da": "En venlig bekræftelse, når man siger ja til en plan eller et forslag.",
    "en": "A friendly confirmation when agreeing to a plan or suggestion.",
    "uk": "Дружнє підтвердження, коли погоджуються на план чи пропозицію."
  },
  "phrases|Det giver mening": {
    "da": "Bruges, når man har forstået en forklaring.",
    "en": "Used when you have understood an explanation.",
    "uk": "Вживається, коли ви зрозуміли пояснення."
  },
  "phrases|Det er klart": {
    "da": "En sikker bekræftelse: »selvfølgelig« eller »naturligvis«.",
    "en": "A confident confirmation: “of course” or “naturally”.",
    "uk": "Упевнене підтвердження: «звісно» або «природно»."
  },
  "phrases|Det er fair nok": {
    "da": "Lånt fra engelsk, men helt almindeligt på dansk – bruges, når man accepterer noget uden at være begejstret.",
    "en": "Borrowed from English but common in Danish, used to accept something without enthusiasm.",
    "uk": "Запозичено з англійської, але звично данською; вживають, коли приймають щось без особливого захоплення."
  },
  "phrases|Helt sikkert": {
    "da": "Et stærkt, eftertrykkeligt ja, der bruges både formelt og afslappet.",
    "en": "A strong, emphatic yes, used both formally and casually.",
    "uk": "Сильне, наголошене «так», яке вживається і формально, і невимушено."
  },
  "phrases|Det er jeg enig i": {
    "da": "Man er »enig i« en sag (»Det er jeg enig i«), men »enig med« en person (»Jeg er enig med dig«).",
    "en": "Use “enig i” for an issue (“Det er jeg enig i”), but “enig med” for a person (“Jeg er enig med dig”).",
    "uk": "Вживайте «enig i» щодо питання («Det er jeg enig i»), а «enig med» — щодо людини («Jeg er enig med dig»)."
  },
  "phrases|Det er jeg ikke enig i": {
    "da": "Den direkte benægtelse af »enig i« – høflig og neutral, også på arbejdet.",
    "en": "The direct negative form of “enig i”; polite and neutral, including at work.",
    "uk": "Пряма заперечна форма «enig i»; ввічлива й нейтральна, зокрема на роботі."
  },
  "phrases|Du har ret": {
    "da": "Et af de mest grundlæggende udtryk for enighed – man »har ret«.",
    "en": "A basic expression of agreement: in Danish you “har ret”.",
    "uk": "Один із базових висловів згоди: данською кажуть «har ret»."
  },
  "phrases|Det tror jeg ikke": {
    "da": "En blød, personlig uenighed – »tror« udtrykker en formodning og lyder høfligt.",
    "en": "A gentle personal disagreement; “tror” expresses a belief or assumption and sounds polite.",
    "uk": "М’яка особиста незгода; «tror» виражає припущення й звучить ввічливо."
  },
  "phrases|Det kan du have ret i": {
    "da": "En diplomatisk indrømmelse – »kan« gør det til en mulighed frem for fuld enighed.",
    "en": "A diplomatic concession: “kan” makes it a possibility rather than full agreement.",
    "uk": "Дипломатична поступка: «kan» вказує на можливість, а не повну згоду."
  },
  "phrases|Det synes jeg også": {
    "da": "»Synes« bruges om meninger og personlige synspunkter.",
    "en": "“Synes” is used for opinions and personal views.",
    "uk": "«Synes» вживають щодо думок і особистих поглядів."
  },
  "phrases|Det synes jeg ikke": {
    "da": "Det negative modstykke til »synes jeg« – en høflig uenighed, der ikke lyder skarp.",
    "en": "The negative counterpart of “synes jeg”: polite disagreement without sounding harsh.",
    "uk": "Заперечний варіант «synes jeg»: ввічлива незгода, яка не звучить різко."
  },
  "phrases|Det er jeg med på": {
    "da": "Uformelt udtryk for, at man gerne vil deltage eller bakke op.",
    "en": "An informal expression for being willing to participate or support something.",
    "uk": "Неформальний вислів, коли готові долучитися чи підтримати щось."
  },
  "phrases|Det er en god idé": {
    "da": "En enkel og almindelig bekræftelse.",
    "en": "A simple and common expression of approval.",
    "uk": "Простий і поширений вислів схвалення."
  },
  "phrases|Det er ikke så enkelt": {
    "da": "Bruges til høfligt at sige, at et forslag forenkler tingene for meget.",
    "en": "Used to say politely that a suggestion oversimplifies things.",
    "uk": "Вживається, щоб ввічливо сказати, що пропозиція надто спрощує ситуацію."
  },
  "phrases|Lad os komme i gang": {
    "da": "Det idiomatiske udtryk for at begynde – høres i starten af næsten alle danske møder.",
    "en": "An idiomatic expression for starting, heard at the beginning of many Danish meetings.",
    "uk": "Ідіоматичний вислів для початку роботи, який часто чути на данських зустрічах."
  },
  "phrases|Vi tager den senere": {
    "da": "Bruges til at udskyde et punkt til senere i drøftelsen.",
    "en": "Used to postpone a point until later in the discussion.",
    "uk": "Вживається, коли відкладають питання до пізнішого етапу обговорення."
  },
  "phrases|Vi følger op på det": {
    "da": "»Følge op« bruges meget i det danske arbejdssprog.",
    "en": "“Følge op” is very common in Danish workplace language.",
    "uk": "«Følge op» дуже поширене в данському робочому мовленні."
  },
  "phrases|Vi holder kontakten": {
    "da": "En varm afslutning på mails og møder.",
    "en": "A warm closing for emails and meetings.",
    "uk": "Тепле завершення листування або зустрічі."
  },
  "phrases|Hvad tænker du": {
    "da": "En enkel opfordring til at sige sin mening – »tænker« betyder her »mener« eller »føler«.",
    "en": "A simple invitation to share an opinion: “tænker” here means “think/feel” in the sense of an opinion.",
    "uk": "Просте запрошення висловити думку: «tænker» тут означає «вважаєте» або «відчуваєте»."
  },
  "phrases|Det skal vi se på": {
    "da": "Et høfligt løfte om at undersøge sagen – »se på« betyder her »undersøge«.",
    "en": "A polite promise to look into the matter; “se på” means investigate here.",
    "uk": "Ввічлива обіцянка розглянути справу; «se på» тут означає дослідити або розглянути."
  },
  "phrases|Det er på plads": {
    "da": "Et meget almindeligt udtryk for, at noget er ordnet eller afklaret.",
    "en": "A common expression meaning that something is arranged or clarified.",
    "uk": "Дуже поширений вислів зі значенням, що щось владнано або з’ясовано."
  },
  "phrases|Vi er på rette spor": {
    "da": "Bruges, når tingene går i den rigtige retning.",
    "en": "Used when things are moving in the right direction.",
    "uk": "Вживається, коли справи рухаються в правильному напрямку."
  },
  "phrases|Det kræver lidt arbejde": {
    "da": "En diplomatisk måde at sige, at noget ikke er helt færdigt.",
    "en": "A diplomatic way to say that something is not quite finished.",
    "uk": "Дипломатичний спосіб сказати, що щось ще не завершено."
  },
  "phrases|Der er styr på det": {
    "da": "En beroligende vending, der viser, at alt er under kontrol.",
    "en": "A reassuring expression showing that everything is under control.",
    "uk": "Заспокійливий вислів, який показує, що все під контролем."
  },
  "phrases|At have travlt": {
    "da": "Det almindelige udtryk for at have meget at lave – ikke »at være optaget«.",
    "en": "The usual expression for having a lot to do, rather than “at være optaget”.",
    "uk": "Звичайний вислів, коли багато справ, а не «at være optaget»."
  },
  "phrases|At være på farten": {
    "da": "Bruges om en, der altid er i bevægelse og aktiv.",
    "en": "Used of someone who is constantly on the move and active.",
    "uk": "Вживається щодо людини, яка постійно в русі й активна."
  },
  "phrases|At slå to fluer med ét smæk": {
    "da": "Den danske version af idiomet – med fluer, ikke fugle.",
    "en": "The Danish version of the idiom: with flies, not birds.",
    "uk": "Данський варіант ідіоми: з мухами, а не птахами."
  },
  "phrases|At tage tyren ved hornene": {
    "da": "Bruges, når man dristigt går i kødet på et svært problem.",
    "en": "Used when boldly tackling a difficult problem.",
    "uk": "Вживається, коли сміливо беруться за складну проблему."
  },
  "phrases|At gå lige til sagen": {
    "da": "Afspejler den danske direkthed i kommunikationen.",
    "en": "Reflects the Danish directness in communication.",
    "uk": "Відображає характерну данську прямоту у спілкуванні."
  },
  "phrases|At have ben i næsen": {
    "da": "Et farverigt idiom om en, der har rygrad og viljestyrke.",
    "en": "A colourful idiom for someone with backbone and determination.",
    "uk": "Образна ідіома про людину із характером і силою волі."
  },
  "phrases|At have is i maven": {
    "da": "Beskriver en, der bevarer roen under pres.",
    "en": "Describes someone who stays calm under pressure.",
    "uk": "Описує людину, яка зберігає спокій під тиском."
  },
  "phrases|At være på tynd is": {
    "da": "Bruges om at være i en risikabel eller usikker situation.",
    "en": "Used for being in a risky or uncertain situation.",
    "uk": "Вживається, коли перебувають у ризикованій або невизначеній ситуації."
  },
  "phrases|At få kolde fødder": {
    "da": "At miste modet eller tøve, inden man forpligter sig.",
    "en": "To lose courage or hesitate before making a commitment.",
    "uk": "Втратити рішучість або вагатися перед тим, як взяти на себе зобов’язання."
  },
  "phrases|At gå over gevind": {
    "da": "Ordret »at gå over gevindet« (som en skrue) – bruges om at gå for vidt eller overdrive.",
    "en": "Literally going beyond the thread of a screw; used for going too far or exaggerating.",
    "uk": "Буквально — вийти за межі різьби гвинта; означає зайти надто далеко або перебільшити."
  },
  "phrases|Pyt": {
    "da": "Et typisk dansk udtryk, når man vil lade en lille irritation ligge – »pyt med det« er den fulde form.",
    "en": "Typical Danish expression when letting a small annoyance go; full form: “pyt med det”.",
    "uk": "Типовий данський вислів, коли вирішують не зважати на дрібну прикрість; повна форма — «pyt med det»."
  },
  "phrases|Nå": {
    "da": "Et alsidigt udråbsord for forståelse, lille overraskelse eller overgang i samtalen.",
    "en": "A versatile interjection for understanding, mild surprise or a transition in conversation.",
    "uk": "Багатозначний вигук для позначення розуміння, легкого здивування або переходу в розмові."
  },
  "phrases|Nå ja": {
    "da": "Bruges, når man pludselig kommer i tanke om noget eller erkender, at man havde glemt det.",
    "en": "Used when suddenly remembering something or realizing you had forgotten it.",
    "uk": "Вживається, коли раптом згадують щось або усвідомлюють, що забули."
  },
  "phrases|Nå okay": {
    "da": "En afslappet accept – blødere end blot »okay«, og viser, at man tager det til sig.",
    "en": "A casual acceptance, softer than simply “okay”, showing that you have taken it in.",
    "uk": "Невимушене прийняття, м’якше за просте «okay», яке показує, що ви зрозуміли сказане."
  },
  "phrases|Sådan er det": {
    "da": "En afdæmpet dansk måde at acceptere noget, man ikke kan ændre.",
    "en": "An understated Danish way to accept something you cannot change.",
    "uk": "Стриманий данський спосіб прийняти те, чого не можна змінити."
  },
  "phrases|Det må tiden vise": {
    "da": "Bruges, når udfaldet er uvist, og kun fremtiden kan give svaret.",
    "en": "Used when the result is uncertain and only the future can tell.",
    "uk": "Вживається, коли результат невідомий і лише майбутнє дасть відповідь."
  },
  "phrases|Det er ikke så ringe endda": {
    "da": "»Ringe« betyder »dårlig«, så udtrykket er en underdrivelse for »ret godt« – typisk dansk.",
    "en": "“Ringe” means poor; the expression understates something quite good, typically Danish.",
    "uk": "«Ringe» означає «поганий»; вислів применшує оцінку чогось досить доброго, що типово для данців."
  },
  "phrases|Det kunne være værre": {
    "da": "Typisk dansk afdæmpet optimisme – man tager en ufuldkommen situation uden at klage.",
    "en": "Typical Danish understated optimism: accepting an imperfect situation without complaining.",
    "uk": "Типовий стриманий данський оптимізм: приймати недосконалу ситуацію без скарг."
  },
  "phrases|Ingen ko på isen": {
    "da": "Bruges, når der ikke er grund til bekymring. Hele udtrykket er »Der er ingen ko på isen«.",
    "en": "Used when there is no reason to worry. The full expression is “Der er ingen ko på isen”.",
    "uk": "Вживається, коли немає причин хвилюватися. Повний вислів — «Der er ingen ko på isen»."
  },
  "phrases|Det går fremad": {
    "da": "Et optimistisk udtryk for, at tingene skrider frem.",
    "en": "An optimistic expression indicating that things are progressing.",
    "uk": "Оптимістичний вислів про те, що справи просуваються вперед."
  },
  "phrases|Finde ud af det": {
    "da": "»Finde ud af« er et af de mest almindelige udtryk for at regne noget ud.",
    "en": "“Finde ud af” is one of the most common expressions for working something out.",
    "uk": "«Finde ud af» — один із найпоширеніших висловів, коли потрібно щось з’ясувати."
  },
  "phrases|Tage hånd om noget": {
    "da": "Betyder, at man selv aktivt tager ansvar for noget.",
    "en": "Means actively taking responsibility for something yourself.",
    "uk": "Означає самому активно брати відповідальність за щось."
  },
  "phrases|Komme til bunds i noget": {
    "da": "Bruges om at undersøge et problem grundigt.",
    "en": "Used when investigating a problem thoroughly.",
    "uk": "Вживається, коли ґрунтовно досліджують проблему."
  },
  "phrases|Få styr på noget": {
    "da": "»Styr« betyder kontrol – et vigtigt udtryk på danske arbejdspladser om at få orden på noget.",
    "en": "“Styr” means control; an important Danish workplace expression for bringing something into order.",
    "uk": "«Styr» означає контроль; важливий робочий вислів данською, коли потрібно навести лад у справі."
  },
  "phrases|Løse problemet": {
    "da": "Et enkelt og direkte udtryk, der bruges både i hverdagen og på arbejdet.",
    "en": "A simple, direct expression used both in everyday life and at work.",
    "uk": "Простий і прямий вислів, уживаний і в повсякденні, і на роботі."
  },
  "phrases|Tage ansvar": {
    "da": "Et almindeligt udtryk i dansk arbejdskultur, hvor man sætter pris på ansvarlighed.",
    "en": "Common in Danish workplace culture, where responsibility is valued.",
    "uk": "Поширений у данській робочій культурі, де цінують відповідальність."
  },
  "phrases|Tage en beslutning": {
    "da": "På dansk »tager« man en beslutning – ikke »laver« eller »gør« den.",
    "en": "In Danish you “tager” a decision, not “laver” or “gør” it.",
    "uk": "Данською рішення «tager», а не «laver» чи «gør»."
  },
  "phrases|Holde hovedet koldt": {
    "da": "Bruges om at bevare overblikket og tænke klart under pres.",
    "en": "Used for keeping an overview and thinking clearly under pressure.",
    "uk": "Вживається, коли зберігають загальне бачення й ясно мислять під тиском."
  },
  "phrases|Komme videre": {
    "da": "Bruges om at komme videre efter et problem, en svær periode eller det nuværende trin.",
    "en": "Used for moving on after a problem, difficult period or the current step.",
    "uk": "Вживається, коли рухаються далі після проблеми, складного періоду або поточного етапу."
  },
  "phrases|Se mulighederne": {
    "da": "Opfordrer til at fokusere på løsninger frem for forhindringer.",
    "en": "Encourages focusing on solutions rather than obstacles.",
    "uk": "Закликає зосередитися на рішеннях, а не на перешкодах."
  },
  "phrases|Hvordan går det": {
    "da": "Den almindelige, afslappede hilsen – »hvordan har du det?« i hverdagen.",
    "en": "The usual relaxed greeting: asking how someone is in everyday life.",
    "uk": "Звичайне невимушене привітання: запитання, як у людини справи."
  },
  "phrases|Hvad så": {
    "da": "En meget uformel hilsen mellem venner – »hvad nyt?«",
    "en": "A very informal greeting between friends: “what’s new?”",
    "uk": "Дуже неформальне привітання між друзями: «що нового?»"
  },
  "phrases|Det var hyggeligt": {
    "da": "»Var« + »hyggeligt« (intetkøn af »hyggelig«) – siges efter en social sammenkomst for at vise, at man nød den.",
    "en": "“Var” + “hyggeligt” (neuter form of “hyggelig”); said after a social gathering to show you enjoyed it.",
    "uk": "«Var» + «hyggeligt» (форма середнього роду від «hyggelig»); кажуть після зустрічі, щоб показати, що було приємно."
  },
  "phrases|Vi ses": {
    "da": "Den almindelige, afslappede afsked – »vi ses senere«.",
    "en": "The usual relaxed farewell: see you later.",
    "uk": "Звичайне невимушене прощання: побачимося пізніше."
  },
  "phrases|Pas på dig selv": {
    "da": "En varm afsked til mennesker, man holder af.",
    "en": "A warm farewell to people you care about.",
    "uk": "Тепле прощання з людьми, які вам небайдужі."
  },
  "phrases|Hav en god dag": {
    "da": "En høflig og venlig afsked – »hav« er bydemåde af »have«.",
    "en": "A polite, friendly farewell; “hav” is the imperative of “have”.",
    "uk": "Ввічливе й дружнє прощання; «hav» — наказовий спосіб дієслова «have»."
  },
  "phrases|God arbejdslyst": {
    "da": "En typisk dansk afsked til en, der skal i gang med at arbejde.",
    "en": "A typical Danish farewell wishing someone well as they start work.",
    "uk": "Типове данське побажання людині, яка починає працювати."
  },
  "phrases|Velbekomme": {
    "da": "Siges efter maden som svar på »tak for mad« – ikke som almindeligt »selv tak«.",
    "en": "Said after a meal in reply to “tak for mad”, not as a general “you’re welcome”.",
    "uk": "Кажуть після їжі у відповідь на «tak for mad», а не як звичайне «будь ласка»."
  },
  "phrases|Det var så lidt": {
    "da": "Det beskedne danske svar på tak, der gør indsatsen mindre, end den var.",
    "en": "A modest Danish response to thanks that downplays the effort.",
    "uk": "Скромна данська відповідь на подяку, яка применшує значення докладених зусиль."
  },
  "phrases|Tak for sidst": {
    "da": "En venlig dansk skik: man takker for sidste gang, man mødtes.",
    "en": "A friendly Danish custom: thanking someone for the last time you met.",
    "uk": "Дружній данський звичай: подякувати за попередню зустріч."
  },
  "phrases|Det er ikke min kop te": {
    "da": "Lånt fra engelsk – bruges på samme måde om noget, man ikke er så vild med.",
    "en": "Borrowed from English, used in the same way for something you do not especially like.",
    "uk": "Запозичено з англійської; так само вживається щодо чогось, що вам не дуже подобається."
  },
  "phrases|Der er noget om snakken": {
    "da": "Bruges til at anerkende, at en påstand eller et rygte har noget på sig.",
    "en": "Used to acknowledge that a claim or rumour has some truth to it.",
    "uk": "Вживається, коли визнають, що в твердженні або чутці є частка правди."
  },
  "phrases|Det er lettere sagt end gjort": {
    "da": "Samme opbygning som på engelsk – let i teorien, men svært i praksis.",
    "en": "Same structure as English: easy in theory but difficult in practice.",
    "uk": "Та сама структура, що в англійській: легко в теорії, але складно на практиці."
  },
  "phrases|Man skal ikke male fanden på væggen": {
    "da": "Ordret »man skal ikke male fanden på væggen« – en advarsel mod at forestille sig det værste.",
    "en": "Literally “do not paint the devil on the wall”; a warning against imagining the worst.",
    "uk": "Буквально «не малюйте диявола на стіні» — застереження від уявлення найгіршого."
  },
  "phrases|Rom blev ikke bygget på én dag": {
    "da": "Det danske ordsprog bruges til at opmuntre til tålmodighed.",
    "en": "The Danish proverb is used to encourage patience.",
    "uk": "Данське прислів’я, яке закликає до терпіння."
  },
  "phrases|Øvelse gør mester": {
    "da": "Det klassiske ordsprog, der opmuntrer til at holde ved.",
    "en": "The classic proverb encouraging perseverance and practice.",
    "uk": "Класичне прислів’я, яке заохочує наполегливо практикуватися."
  },
  "phrases|Bedre sent end aldrig": {
    "da": "Ordsproget bruges, når nogen kommer for sent, men dog kommer.",
    "en": "Used when someone arrives late but at least does arrive.",
    "uk": "Вживається, коли хтось запізнюється, але все-таки приходить."
  },
  "phrases|Ingen regel uden undtagelse": {
    "da": "Et tankevækkende udtryk om, at alle regler har undtagelser.",
    "en": "A thought-provoking expression: all rules have exceptions.",
    "uk": "Вислів, що спонукає задуматися: у кожного правила є винятки."
  },
  "phrases|Tiden flyver": {
    "da": "Bruges, når tiden er gået overraskende hurtigt.",
    "en": "Used when time has passed surprisingly quickly.",
    "uk": "Вживається, коли час минув напрочуд швидко."
  },
  "phrases|Små skridt tæller også": {
    "da": "Et opmuntrende udtryk: selv små fremskridt tæller.",
    "en": "An encouraging expression: even small progress matters.",
    "uk": "Підбадьорливий вислів: навіть маленькі кроки мають значення."
  },
  "phrases|Jeg vender tilbage": {
    "da": "Det faste udtryk på arbejdet, når man lover at svare senere.",
    "en": "A set workplace expression promising to respond later.",
    "uk": "Сталі слова на роботі, коли обіцяють відповісти пізніше."
  },
  "phrases|Lad os tage et møde": {
    "da": "Man kan både »tage« og »holde« et møde – begge dele bruges.",
    "en": "Both “tage et møde” and “holde et møde” are used.",
    "uk": "Вживають і «tage et møde», і «holde et møde»."
  },
  "phrases|Vi er enige om retningen": {
    "da": "Bruges til at bekræfte, at man er enige om kursen, uden at gå i detaljer.",
    "en": "Used to confirm agreement on the overall direction without going into detail.",
    "uk": "Вживається, щоб підтвердити згоду щодо загального напрямку, не вдаючись у подробиці."
  },
  "phrases|Hvad er status": {
    "da": "Et direkte og effektivt spørgsmål på danske arbejdspladser om, hvor langt man er.",
    "en": "A direct, efficient workplace question about how far things have progressed.",
    "uk": "Пряме й ефективне робоче запитання про стан справ і досягнутий прогрес."
  },
  "phrases|Det er en prioritet": {
    "da": "Bruges, når noget skal tages hånd om hurtigt.",
    "en": "Used when something needs to be dealt with quickly.",
    "uk": "Вживається, коли з чимось потрібно оперативно розібратися."
  },
  "phrases|Vi er næsten i mål": {
    "da": "En motiverende vending, når man snart er færdig.",
    "en": "A motivating expression when the work is almost done.",
    "uk": "Мотивувальний вислів, коли робота майже завершена."
  },
  "phrases|Vi mangler lige det sidste": {
    "da": "»Mangler« betyder her, at der stadig er noget tilbage.",
    "en": "“Mangler” here means that something is still left to do.",
    "uk": "«Mangler» тут означає, що ще щось залишилося зробити."
  },
  "phrases|Det ser lovende ud": {
    "da": "»Lovende« kommer af »love« – bruges om tidlig optimisme omkring et projekt.",
    "en": "“Lovende” comes from “love”; used for early optimism about a project.",
    "uk": "«Lovende» походить від «love»; вживається для вираження початкового оптимізму щодо проєкту."
  },
  "phrases|Det er et godt spørgsmål": {
    "da": "Både en høflig anerkendelse og en måde at få tid til at tænke sig om.",
    "en": "Both a polite acknowledgement and a way to gain time to think.",
    "uk": "І ввічливе визнання запитання, і спосіб виграти час на роздуми."
  },
  "phrases|Lad os holde det simpelt": {
    "da": "Afspejler, at danske arbejdspladser foretrækker praktiske løsninger uden unødig pynt.",
    "en": "Reflects Danish workplaces’ preference for practical solutions without unnecessary embellishment.",
    "uk": "Відображає перевагу практичних рішень без зайвого ускладнення на данських робочих місцях."
  },
  "phrases|Det skal nok gå": {
    "da": "En beroligende vending: »det skal nok ordne sig«.",
    "en": "A reassuring expression: things will work out.",
    "uk": "Заспокійливий вислів: усе владнається."
  },
  "phrases|Det tror jeg": {
    "da": "En enkel bekræftelse – »tror« udtrykker personlig overbevisning, ikke sikker viden.",
    "en": "A simple affirmation; “tror” expresses personal belief, not certain knowledge.",
    "uk": "Просте підтвердження; «tror» виражає особисте переконання, а не достеменне знання."
  },
  "phrases|Det ved jeg ikke": {
    "da": "Et af de vigtigste udtryk – »ved« kommer af »vide«, ikke af »tænke«.",
    "en": "One of the most important expressions; “ved” comes from “vide”, not “tænke”.",
    "uk": "Один із найважливіших висловів; «ved» походить від «vide», а не від «tænke»."
  },
  "phrases|Det har du ret i": {
    "da": "Lidt mere eftertrykkeligt end »du har ret« – »i« peger tilbage på det, der blev sagt.",
    "en": "More emphatic than “du har ret”; “i” refers back to what was said.",
    "uk": "Наголошеніше за «du har ret»; «i» відсилає до сказаного раніше."
  },
  "phrases|Det kan jeg godt forstå": {
    "da": "Et medfølende svar, der viser forståelse – »godt« afdæmper og understreger på én gang.",
    "en": "An empathetic response showing understanding; “godt” softens and emphasizes at the same time.",
    "uk": "Співчутлива відповідь, що показує розуміння; «godt» водночас пом’якшує й підсилює вислів."
  },
  "phrases|Det er helt fint": {
    "da": "»Helt« betyder »fuldstændig« – bruges til at berolige nogen.",
    "en": "“Helt” means completely; used to reassure someone.",
    "uk": "«Helt» означає «повністю»; вживається, щоб заспокоїти когось."
  },
  "phrases|Det passer ikke": {
    "da": "Bruges til at rette en faktuel fejl – mindre konfronterende end »du tager fejl«.",
    "en": "Used to correct a factual error; less confrontational than “du tager fejl”.",
    "uk": "Вживається для виправлення фактичної помилки; менш конфронтаційно, ніж «du tager fejl»."
  },
  "phrases|Hvad mener du": {
    "da": "Bruges, når man vil have noget uddybet, fordi det er uklart.",
    "en": "Used to ask someone to clarify something because it is unclear.",
    "uk": "Вживається, коли просять когось уточнити незрозуміле."
  },
  "phrases|Det er ikke sikkert": {
    "da": "Nyttigt til at udtrykke usikkerhed – det tager forbehold for en påstand.",
    "en": "Useful for expressing uncertainty or qualifying a claim.",
    "uk": "Корисний вислів для вираження невпевненості або застереження щодо твердження."
  },
  "phrases|Nu giver det mening": {
    "da": "Bruges, når en forklaring endelig falder på plads.",
    "en": "Used when an explanation finally becomes clear.",
    "uk": "Вживається, коли пояснення нарешті стає зрозумілим."
  }
};

const own=(o,k)=>o&&Object.prototype.hasOwnProperty.call(o,k)?o[k]:undefined;
const lang=()=>['en','uk'].includes(root.Sjovt?.locale?.get?.())?root.Sjovt.locale.get():'da';
const norm=v=>String(v??'').replace(/&shy;|\u00ad/g,'');
const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function entry(da){const code=lang(),key=norm(da),row=own(messages,key);if(code==='da')return {text:String(da??'').replace(/&shy;/g,'\u00ad'),lang:'da'};if(row&&row[code])return {text:row[code],lang:code};let m;
 if((m=key.match(/^Dage i træk: (\d+)$/)))return {text:(code==='en'?'Day streak: ':'Днів поспіль: ')+m[1],lang:code};
 if((m=key.match(/^Samlet beherskelse: (\d+) % – nye kategorier låses op ved 80 %\.$/)))return {text:code==='en'?'Overall mastery: '+m[1]+'% — new categories unlock at 80%.':'Загальне опанування: '+m[1]+'% — нові категорії відкриваються за 80%.',lang:code};
 if((m=key.match(/^Viser kun niveau (\w+)$/)))return {text:(code==='en'?'Showing level ':'Показано рівень ')+m[1],lang:code};
 if((m=key.match(/^(\d+) udtryk • fremgang (\d+) % • vælg en spiltype$/)))return {text:code==='en'?m[1]+' expressions • progress '+m[2]+'% • choose a game mode':m[1]+' висловів • прогрес '+m[2]+'% • оберіть режим гри',lang:code};
 if((m=key.match(/^(.+) — blandet$/)))return {text:entry(m[1]).text+(code==='en'?' — mixed':' — змішане'),lang:code};
 if((m=key.match(/^Nyt emblem: (.+)$/)))return {text:(code==='en'?'New badge: ':'Нова відзнака: ')+entry(m[1]).text,lang:code};
 if((m=key.match(/^Flot husket i »(.+)«\.$/)))return {text:code==='en'?'Well remembered in “'+entry(m[1]).text+'”.':'Чудово запам’ятовано в «'+entry(m[1]).text+'».',lang:code};
 if((m=key.match(/^Låst op: (.+)$/)))return {text:(code==='en'?'Unlocked: ':'Відкрито: ')+entry(m[1]).text,lang:code};
 if((m=key.match(/^(\d+) svar$/)))return {text:m[1]+(code==='en'?' answers':' відповідей'),lang:code};
 if((m=key.match(/^(\d+\/\d+) emblemer optjent$/)))return {text:code==='en'?m[1]+' badges earned':'Зароблено відзнак: '+m[1],lang:code};
 return {text:String(da??'').replace(/&shy;/g,'\u00ad'),lang:'da'};}
function noteEntry(id,da){const code=lang(),v=own(notes,id);return v&&v[code]?{text:v[code],lang:code}:{text:da??v?.da??'',lang:'da'};}
function ui(da){const e=entry(da);return '<span data-dm-loc="'+escape(da)+'" lang="'+e.lang+'">'+escape(e.text)+'</span>';}
function note(path,item){const id=path+'|'+item.da,e=noteEntry(id,item.note);return '<span data-dm-note="'+escape(id)+'" lang="'+e.lang+'">'+escape(e.text)+'</span>';}
function mark(node,da){if(!node)return;const e=entry(da);node.dataset.dmLoc=da;node.lang=e.lang;if(node.textContent!==e.text)node.textContent=e.text;}
function node(da){const n=document.createElement('span');mark(n,da);return n;}
function attr(name,da){return name+'="'+escape(entry(da).text)+'" data-dm-'+name+'="'+escape(da)+'"';}
function markAttr(n,name,da){if(n){n.setAttribute('data-dm-'+name,da);n.setAttribute(name,entry(da).text);}}
const dayNames={da:["S","M","T","O","T","F","L"],en:["Su","Mo","Tu","We","Th","Fr","Sa"],uk:["Нд","Пн","Вт","Ср","Чт","Пт","Сб"]};function day(i){const c=lang();return '<span data-dm-day="'+i+'" lang="'+c+'">'+dayNames[c][i]+'</span>';}function paint(){for(const n of document.querySelectorAll('[data-dm-day]')){n.lang=lang();n.textContent=dayNames[lang()][Number(n.dataset.dmDay)];}for(const n of document.querySelectorAll('[data-dm-loc]'))if(!n.children.length)mark(n,n.dataset.dmLoc);for(const n of document.querySelectorAll('[data-dm-note]')){const e=noteEntry(n.dataset.dmNote,n.textContent);n.lang=e.lang;if(n.textContent!==e.text)n.textContent=e.text;}for(const name of ['aria-label','title','placeholder'])for(const n of document.querySelectorAll('[data-dm-'+name+']'))markAttr(n,name,n.getAttribute('data-dm-'+name));}
const ready=Object.keys(notes).length===150&&Object.keys(messages).length===131&&[...Object.values(notes),...Object.values(messages)].every(v=>v.en?.trim()&&v.uk?.trim());root.DanskMesterSupport=Object.freeze({ready,ui,note,mark,node,attr,markAttr,day,text:da=>entry(da).text,paint,notes,messages});
root.addEventListener('sd:localechange',paint);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',paint);else paint();
})(window);
