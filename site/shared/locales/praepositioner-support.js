/* Preposition Master support-language presentation only. Original item and rule data remains in the game. */
(function(root){
'use strict';
const messages={
  "Præpositionsmester": {
    "en": "Preposition Master",
    "uk": "Майстер прийменників"
  },
  "Bliv god til de danske småord!": {
    "en": "Get better at Danish little words!",
    "uk": "Опануйте маленькі слова данської мови!"
  },
  "Vælg en øvelse": {
    "en": "Choose an exercise",
    "uk": "Оберіть вправу"
  },
  "CEFR-niveau:": {
    "en": "CEFR level:",
    "uk": "Рівень CEFR:"
  },
  "Alle niveauer": {
    "en": "All levels",
    "uk": "Усі рівні"
  },
  "A1 – Begynder": {
    "en": "A1 – Beginner",
    "uk": "A1 — початковий"
  },
  "A2 – Grundlæggende": {
    "en": "A2 – Elementary",
    "uk": "A2 — базовий"
  },
  "B1 – Selvstændig": {
    "en": "B1 – Independent",
    "uk": "B1 — самостійний"
  },
  "B2 – Avanceret": {
    "en": "B2 – Advanced",
    "uk": "B2 — просунутий"
  },
  "Din fremgang": {
    "en": "Your progress",
    "uk": "Ваш прогрес"
  },
  "Nybegynder": {
    "en": "Beginner",
    "uk": "Початківець"
  },
  "Lærling": {
    "en": "Apprentice",
    "uk": "Учень"
  },
  "Øvet": {
    "en": "Practised",
    "uk": "Досвідчений"
  },
  "Rutineret": {
    "en": "Experienced",
    "uk": "Вправний"
  },
  "Ekspert": {
    "en": "Expert",
    "uk": "Експерт"
  },
  "Mester": {
    "en": "Master",
    "uk": "Майстер"
  },
  "Stormester": {
    "en": "Grandmaster",
    "uk": "Гросмейстер"
  },
  "Præpositionslegende": {
    "en": "Preposition legend",
    "uk": "Легенда прийменників"
  },
  "Udfyld hullet": {
    "en": "Fill the gap",
    "uk": "Заповніть пропуск"
  },
  "Skriv den rigtige præposition": {
    "en": "Write the correct preposition",
    "uk": "Напишіть правильний прийменник"
  },
  "Flervalg": {
    "en": "Multiple choice",
    "uk": "Вибір відповіді"
  },
  "Vælg mellem fire": {
    "en": "Choose from four",
    "uk": "Оберіть один із чотирьох"
  },
  "Træk og slip": {
    "en": "Drag and drop",
    "uk": "Перетягніть і відпустіть"
  },
  "Træk & slip": {
    "en": "Drag and drop",
    "uk": "Перетягніть і відпустіть"
  },
  "Træk præpositionen ind": {
    "en": "Drag the preposition into place",
    "uk": "Перетягніть прийменник на місце"
  },
  "Find fejlen": {
    "en": "Find the mistake",
    "uk": "Знайдіть помилку"
  },
  "Hvilket ord er forkert?": {
    "en": "Which word is wrong?",
    "uk": "Яке слово неправильне?"
  },
  "Ret sætningen": {
    "en": "Correct the sentence",
    "uk": "Виправте речення"
  },
  "Skriv den korrekt": {
    "en": "Write it correctly",
    "uk": "Напишіть правильно"
  },
  "Oversættelse": {
    "en": "Translation",
    "uk": "Переклад"
  },
  "Engelsk → dansk": {
    "en": "English → Danish",
    "uk": "Англійська → данська"
  },
  "Forvekslingspar": {
    "en": "Confusable pairs",
    "uk": "Пари, які легко сплутати"
  },
  "i vs på, af vs fra ...": {
    "en": "i vs på, af vs fra ...",
    "uk": "i чи på, af чи fra ..."
  },
  "Lynrunde": {
    "en": "Speed round",
    "uk": "Швидкісний раунд"
  },
  "60 sekunder!": {
    "en": "60 seconds!",
    "uk": "60 секунд!"
  },
  "Gentag fejl": {
    "en": "Review mistakes",
    "uk": "Повторіть помилки"
  },
  "Træn dine fejl": {
    "en": "Practise your mistakes",
    "uk": "Опрацюйте помилки"
  },
  "Statistik": {
    "en": "Statistics",
    "uk": "Статистика"
  },
  "Se din fremgang": {
    "en": "See your progress",
    "uk": "Перегляньте прогрес"
  },
  "Nøjagtighed": {
    "en": "Accuracy",
    "uk": "Точність"
  },
  "Nuværende serie": {
    "en": "Current streak",
    "uk": "Поточна серія"
  },
  "Bedste serie": {
    "en": "Best streak",
    "uk": "Найкраща серія"
  },
  "Spørgsmål i alt": {
    "en": "Total questions",
    "uk": "Усього завдань"
  },
  "← Tilbage": {
    "en": "← Back",
    "uk": "← Назад"
  },
  "Rigtigt svar:": {
    "en": "Correct answer:",
    "uk": "Правильна відповідь:"
  },
  "TIP": {
    "en": "HINT",
    "uk": "ПІДКАЗКА"
  },
  "Fejlen:": {
    "en": "Mistake:",
    "uk": "Помилка:"
  },
  "Korrekt:": {
    "en": "Correct:",
    "uk": "Правильно:"
  },
  "Skriv den præposition, der mangler:": {
    "en": "Write the missing preposition:",
    "uk": "Напишіть пропущений прийменник:"
  },
  "fx i, på, til ...": {
    "en": "e.g. i, på, til ...",
    "uk": "наприклад i, på, til ..."
  },
  "Tjek svar": {
    "en": "Check answer",
    "uk": "Перевірити відповідь"
  },
  "Spring over": {
    "en": "Skip",
    "uk": "Пропустити"
  },
  "Næste →": {
    "en": "Next →",
    "uk": "Далі →"
  },
  "Vælg den rigtige præposition:": {
    "en": "Choose the correct preposition:",
    "uk": "Оберіть правильний прийменник:"
  },
  "slip her": {
    "en": "drop here",
    "uk": "перетягніть сюди"
  },
  "Træk den rigtige præposition ind i sætningen:": {
    "en": "Drag the correct preposition into the sentence:",
    "uk": "Перетягніть правильний прийменник у речення:"
  },
  "På mobil: tryk på en brik for at placere den.": {
    "en": "On mobile: tap a tile to place it.",
    "uk": "На телефоні: натисніть плитку, щоб вставити її."
  },
  "Én præposition er forkert. Tryk på det forkerte ord:": {
    "en": "One preposition is wrong. Tap the incorrect word:",
    "uk": "Один прийменник неправильний. Натисніть неправильне слово:"
  },
  "Denne sætning har en forkert præposition. Skriv den korrekt:": {
    "en": "This sentence contains an incorrect preposition. Write it correctly:",
    "uk": "У цьому реченні неправильний прийменник. Напишіть речення правильно:"
  },
  "Skriv hele den rettede sætning ...": {
    "en": "Write the whole corrected sentence ...",
    "uk": "Напишіть усе виправлене речення ..."
  },
  "Tip: du kan også bare skrive den rigtige præposition.": {
    "en": "Hint: you can also write just the correct preposition.",
    "uk": "Підказка: можна написати лише правильний прийменник."
  },
  "Vis svar": {
    "en": "Show answer",
    "uk": "Показати відповідь"
  },
  "Oversæt til dansk:": {
    "en": "Translate into Danish:",
    "uk": "Перекладіть данською:"
  },
  "Skriv på dansk ...": {
    "en": "Write in Danish ...",
    "uk": "Напишіть данською ..."
  },
  "Vælg et par, du vil træne:": {
    "en": "Choose a pair to practise:",
    "uk": "Оберіть пару для практики:"
  },
  "Hvilken passer her?": {
    "en": "Which one fits here?",
    "uk": "Який прийменник підходить?"
  },
  "Point": {
    "en": "Points",
    "uk": "Бали"
  },
  "Point:": {
    "en": "Points:",
    "uk": "Бали:"
  },
  "Tiden er gået!": {
    "en": "Time is up!",
    "uk": "Час вийшов!"
  },
  "Rekord": {
    "en": "Record",
    "uk": "Рекорд"
  },
  "Rigtige": {
    "en": "Correct",
    "uk": "Правильно"
  },
  "Spil igen": {
    "en": "Play again",
    "uk": "Грати ще раз"
  },
  "Menu": {
    "en": "Menu",
    "uk": "Меню"
  },
  "Ingen fejl at gentage!": {
    "en": "No mistakes to review!",
    "uk": "Немає помилок для повторення!"
  },
  "Når du laver fejl, samles de her, så du kan øve dem igen.": {
    "en": "When you make mistakes, they are collected here so you can practise them again.",
    "uk": "Коли ви робите помилки, вони збираються тут, щоб ви могли ще раз їх опрацювати."
  },
  "Tilbage til menu": {
    "en": "Back to menu",
    "uk": "Назад до меню"
  },
  "Færdig ✓": {
    "en": "Done ✓",
    "uk": "Готово ✓"
  },
  "Der er ikke data nok endnu": {
    "en": "Not enough data yet",
    "uk": "Ще недостатньо даних"
  },
  "XP i alt": {
    "en": "Total XP",
    "uk": "Усього XP"
  },
  "Lynrunde-rekord": {
    "en": "Speed round record",
    "uk": "Рекорд швидкісного раунду"
  },
  "Svageste præpositioner": {
    "en": "Weakest prepositions",
    "uk": "Найскладніші прийменники"
  },
  "Stærkeste præpositioner": {
    "en": "Strongest prepositions",
    "uk": "Найкраще опановані прийменники"
  },
  "Alle præpositioner": {
    "en": "All prepositions",
    "uk": "Усі прийменники"
  },
  "Nulstil alle fremskridt": {
    "en": "Reset all progress",
    "uk": "Скинути весь прогрес"
  },
  "Er du sikker? Al din fremgang slettes.": {
    "en": "Are you sure? All your progress will be deleted.",
    "uk": "Ви впевнені? Увесь ваш прогрес буде видалено."
  },
  "Godt klaret!": {
    "en": "Well done!",
    "uk": "Молодці!"
  },
  "Flot arbejde!": {
    "en": "Great work!",
    "uk": "Чудова робота!"
  },
  "Super!": {
    "en": "Super!",
    "uk": "Супер!"
  },
  "Perfekt!": {
    "en": "Perfect!",
    "uk": "Ідеально!"
  },
  "Sådan!": {
    "en": "That's it!",
    "uk": "Так тримати!"
  },
  "Du er en mester!": {
    "en": "You are a master!",
    "uk": "Ви справжній майстер!"
  },
  "Prøv igen!": {
    "en": "Try again!",
    "uk": "Спробуйте ще раз!"
  },
  "Næsten!": {
    "en": "Almost!",
    "uk": "Майже!"
  },
  "Ikke helt!": {
    "en": "Not quite!",
    "uk": "Не зовсім!"
  },
  "Det lærer du!": {
    "en": "You’ll learn it!",
    "uk": "Ви це опануєте!"
  },
  "Lyt til sætningen": {
    "en": "Listen to the sentence",
    "uk": "Прослухайте речення"
  },
  "Bolig": {
    "en": "Housing",
    "uk": "Житло"
  },
  "Arbejde": {
    "en": "Work",
    "uk": "Робота"
  },
  "Møder": {
    "en": "Meetings",
    "uk": "Зустрічі"
  },
  "Familie": {
    "en": "Family",
    "uk": "Сім’я"
  },
  "Indkøb": {
    "en": "Shopping",
    "uk": "Покупки"
  },
  "Rejse": {
    "en": "Travel",
    "uk": "Подорожі"
  },
  "Hjem": {
    "en": "Home",
    "uk": "Домівка"
  },
  "Mad": {
    "en": "Food",
    "uk": "Їжа"
  },
  "Transport": {
    "en": "Transport",
    "uk": "Транспорт"
  },
  "Høflighed": {
    "en": "Politeness",
    "uk": "Ввічливість"
  },
  "Følelser": {
    "en": "Feelings",
    "uk": "Почуття"
  },
  "Samfund": {
    "en": "Society",
    "uk": "Суспільство"
  },
  "Sundhed": {
    "en": "Health",
    "uk": "Здоров’я"
  },
  "Fritid": {
    "en": "Leisure",
    "uk": "Дозвілля"
  },
  "Samtale": {
    "en": "Conversation",
    "uk": "Розмова"
  },
  "Tid": {
    "en": "Time",
    "uk": "Час"
  },
  "Kultur": {
    "en": "Culture",
    "uk": "Культура"
  },
  "Hverdag": {
    "en": "Everyday life",
    "uk": "Повсякденне життя"
  },
  "Præpositionsmester: øv danske præpositioner": {
    "en": "Preposition Master: practise Danish prepositions",
    "uk": "Майстер прийменників: практикуйте данські прийменники"
  },
  "Præpositionsmester er gratis øvelser i de danske præpositioner for dig på A2–B1-niveau. I quiz og spil træner du de små ord, der driller de fleste, der lærer dansk: i eller på for steder og tid, til for retning, og de faste udtryk, hvor verbet altid følges af samme præposition, som at vente på eller at tænke på. Du ser ordet i en rigtig sætning, så du lærer mønstret, ikke bare reglen.": {
    "en": "Preposition Master offers free Danish preposition exercises for A2–B1 learners. Quizzes and games practise the little words that challenge many learners: i or på for places and time, til for direction, and set expressions where a verb always takes the same preposition, such as “at vente på” or “at tænke på”. You see the word in a real sentence so you learn the pattern, not just the rule.",
    "uk": "Майстер прийменників пропонує безкоштовні вправи з данських прийменників для рівня A2–B1. У вікторинах та іграх ви практикуєте слова, які часто викликають труднощі: i або på для місця й часу, til для напрямку та сталі вислови, у яких дієслово завжди вживається з тим самим прийменником, наприклад «at vente på» або «at tænke på». Ви бачите слово у справжньому реченні й вивчаєте мовний зразок, а не лише правило."
  },
  "Ofte stillede spørgsmål": {
    "en": "Frequently asked questions",
    "uk": "Поширені запитання"
  },
  "Hvornår bruger man i, og hvornår på?": {
    "en": "When do you use i and when på?",
    "uk": "Коли вживають i, а коли på?"
  },
  "I bruges typisk om noget lukket eller et land og en by (i Danmark, i køkkenet), mens på bruges om overflader, de fleste øer og mange arbejdspladser (på bordet, på Fyn, på biblioteket).": {
    "en": "I is typically used for enclosed spaces, countries and cities (i Danmark, i køkkenet), whereas på is used for surfaces, most islands and many workplaces (på bordet, på Fyn, på biblioteket).",
    "uk": "I зазвичай вживають для замкнених просторів, країн і міст (i Danmark, i køkkenet), а på — для поверхонь, більшості островів та багатьох робочих місць (på bordet, på Fyn, på biblioteket)."
  },
  "Hvorfor har nogle verber en fast præposition?": {
    "en": "Why do some verbs have a fixed preposition?",
    "uk": "Чому деякі дієслова мають сталий прийменник?"
  },
  "Mange danske verber hører sammen med én bestemt præposition, som vente på eller glæde sig til, og den skal læres sammen med verbet som én enhed.": {
    "en": "Many Danish verbs go with one particular preposition, such as “vente på” or “glæde sig til”. Learn the preposition and verb together as a unit.",
    "uk": "Багато данських дієслів поєднуються з конкретним прийменником, наприклад «vente på» або «glæde sig til». Прийменник слід вивчати разом із дієсловом як одне ціле."
  },
  "Hvilket niveau er Præpositionsmester til?": {
    "en": "Which level is Preposition Master for?",
    "uk": "Для якого рівня Майстер прийменників?"
  },
  "Spillet passer til A2–B1-niveau, når du kender de grundlæggende sætninger og vil have styr på de små ord.": {
    "en": "The game suits A2–B1 learners who know basic sentences and want to master the little words.",
    "uk": "Гра підходить для рівня A2–B1, коли ви знаєте базові речення й хочете опанувати ці маленькі слова."
  },
  "Er der en engelsk forklaring af præpositionerne?": {
    "en": "Is there an English explanation of the prepositions?",
    "uk": "Чи є англійське пояснення прийменників?"
  },
  "Ja, der er en engelsk guide til i, på, til og af, som du kan læse før eller efter, du spiller.": {
    "en": "Yes, there is an English guide to i, på, til and af that you can read before or after playing.",
    "uk": "Так, є англомовний посібник з i, på, til та af, який можна прочитати до або після гри."
  },
  "Read the guide in English: Danish prepositions →": {
    "en": "Read the guide in English: Danish prepositions →",
    "uk": "Прочитайте англійський посібник: данські прийменники →"
  },
  "Øv videre": {
    "en": "Keep practising",
    "uk": "Продовжити вправи"
  },
  "Dansk Mester – danske fraser og verber med præposition →": {
    "en": "Danish Master – Danish phrases and verbs with prepositions →",
    "uk": "Майстер данської — данські вислови й дієслова з прийменниками →"
  },
  "Forbindeord – få teksten til at hænge sammen →": {
    "en": "Linking words – make your text coherent →",
    "uk": "Слова-зв’язки — зробіть текст зв’язним →"
  }
};
const notes={
  "Byer, lande og boliger tager 'i': man bor i en by eller i et hus.": {
    "en": "Cities, countries and homes take “i”: man bor i en by eller i et hus.",
    "uk": "Міста, країни та житло вживаються з «i»: man bor i en by eller i et hus."
  },
  "Inde i lukkede rum bruger man 'i': i kantinen, i biografen.": {
    "en": "Use “i” inside enclosed spaces: i kantinen, i biografen.",
    "uk": "У замкнених приміщеннях вживають «i»: i kantinen, i biografen."
  },
  "Måneder og årstider tager 'i': i januar, i sommer.": {
    "en": "Months and seasons take “i”: i januar, i sommer.",
    "uk": "Назви місяців і пір року вживаються з «i»: i januar, i sommer."
  },
  "Faste udtryk med aktivitet: gå i skole, i kirke, i byen.": {
    "en": "Set expressions for activities: gå i skole, i kirke, i byen.",
    "uk": "Сталі вислови, пов’язані з діяльністю: gå i skole, i kirke, i byen."
  },
  "Inde i en beholder eller butik: i kurven, i køleskabet.": {
    "en": "Inside a container or shop: i kurven, i køleskabet.",
    "uk": "Усередині ємності або магазину: i kurven, i køleskabet."
  },
  "Inde i et køretøj eller rum: i bilen, i toget.": {
    "en": "Inside a vehicle or space: i bilen, i toget.",
    "uk": "Усередині транспортного засобу або простору: i bilen, i toget."
  },
  "Mange arbejdspladser og institutioner tager 'på': på kontoret, på hospitalet.": {
    "en": "Many workplaces and institutions take “på”: på kontoret, på hospitalet.",
    "uk": "Багато назв робочих місць і установ вживаються з «på»: på kontoret, på hospitalet."
  },
  "Oven på en flade bruger man 'på': på bordet, på gulvet.": {
    "en": "Use “på” on top of a surface: på bordet, på gulvet.",
    "uk": "На поверхні вживають «på»: på bordet, på gulvet."
  },
  "Åbne steder og pladser tager ofte 'på': på stationen, på torvet.": {
    "en": "Open places and squares often take “på”: på stationen, på torvet.",
    "uk": "Відкриті місця й площі часто вживаються з «på»: på stationen, på torvet."
  },
  "Faste tilstandsudtryk: på arbejde, på ferie, på kursus.": {
    "en": "Set expressions for a state or situation: på arbejde, på ferie, på kursus.",
    "uk": "Сталі вислови на позначення стану чи ситуації: på arbejde, på ferie, på kursus."
  },
  "På en overflade eller skærm: på listen, på tavlen.": {
    "en": "On a surface or screen: på listen, på tavlen.",
    "uk": "На поверхні або екрані: på listen, på tavlen."
  },
  "Særlige boligudtryk tager 'på': på landet, på femte sal, på hotel.": {
    "en": "Special expressions for where one lives or stays take “på”: på landet, på femte sal, på hotel.",
    "uk": "Окремі сталі вислови про місце проживання чи перебування вживаються з «på»: på landet, på femte sal, på hotel."
  },
  "Bevægelse mod et mål eller en begivenhed tager 'til': til mødet, til lægen.": {
    "en": "Movement towards a destination or event takes “til”: til mødet, til lægen.",
    "uk": "Рух до пункту призначення або події вимагає «til»: til mødet, til lægen."
  },
  "'Glæde sig til' styrer altid 'til' + det man ser frem til.": {
    "en": "“Glæde sig til” always takes “til” before the thing you look forward to.",
    "uk": "«Glæde sig til» завжди вживається з «til» перед тим, чого ви з нетерпінням чекаєте."
  },
  "Modtageren af noget får 'til': give noget til nogen.": {
    "en": "The recipient of something takes “til”: give noget til nogen.",
    "uk": "Одержувача чогось позначають прийменником «til»: give noget til nogen."
  },
  "Måltider som formål tager 'til': hvad skal vi have til frokost.": {
    "en": "Meals as a purpose take “til”: hvad skal vi have til frokost.",
    "uk": "Призначення щодо прийому їжі позначають «til»: hvad skal vi have til frokost."
  },
  "Modtageren af et brev eller en besked får »til«.": {
    "en": "The recipient of a letter or message takes “til”.",
    "uk": "Одержувача листа або повідомлення позначають «til»."
  },
  "Målet for en fast tur tager »til«: cykle til arbejde.": {
    "en": "A regular trip’s destination takes “til”: cykle til arbejde.",
    "uk": "Пункт призначення звичної поїздки позначають «til»: cykle til arbejde."
  },
  "Man siger altid »tak for« noget.": {
    "en": "Always say “tak for” something.",
    "uk": "Завжди кажуть «tak for» щось."
  },
  "»Bange for« efterfølges af det, man frygter.": {
    "en": "“Bange for” is followed by the thing one fears.",
    "uk": "Після «bange for» називають те, чого бояться."
  },
  "Når man kæmper på en sags side, bruger man »for«: kæmpe for en god sag.": {
    "en": "When fighting for a cause, use “for”: kæmpe for en god sag.",
    "uk": "Коли борються за певну справу, вживають «for»: kæmpe for en god sag."
  },
  "Til gavn for nogen eller noget: godt for helbredet.": {
    "en": "For the benefit of someone or something: godt for helbredet.",
    "uk": "На користь когось або чогось: godt for helbredet."
  },
  "»For« kan betyde »mere end passende«: for meget, for hårdt, for længe.": {
    "en": "“For” can mean “more than appropriate”: for meget, for hårdt, for længe.",
    "uk": "«For» може означати «надмірно»: for meget, for hårdt, for længe."
  },
  "'Interessere sig for' styrer altid 'for'.": {
    "en": "“Interessere sig for” always takes “for”.",
    "uk": "«Interessere sig for» завжди вживається з «for»."
  },
  "'Ansvarlig for' styrer altid 'for'.": {
    "en": "“Ansvarlig for” always takes “for”.",
    "uk": "«Ansvarlig for» завжди вживається з «for»."
  },
  "Transportmidlet står med »med«: tage med bussen, med toget.": {
    "en": "Means of transport takes “med”: tage med bussen, med toget.",
    "uk": "Транспортний засіб позначають «med»: tage med bussen, med toget."
  },
  "'Sammen med' angiver selskab: bo sammen med nogen.": {
    "en": "“Sammen med” indicates company: bo sammen med nogen.",
    "uk": "«Sammen med» позначає спільне перебування: bo sammen med nogen."
  },
  "'Hjælpe med' styrer 'med' + det man hjælper med.": {
    "en": "“Hjælpe med” takes “med” before the thing one helps with.",
    "uk": "«Hjælpe med» вживається з «med» перед завданням, із яким допомагають."
  },
  "Ledsagelse eller tilbehør: kaffe med mælk, kaffe med en ven.": {
    "en": "Accompaniment or addition: kaffe med mælk, kaffe med en ven.",
    "uk": "Супровід або додаток: kaffe med mælk, kaffe med en ven."
  },
  "Betalingsmåden tager »med«: betale med kort.": {
    "en": "Payment method takes “med”: betale med kort.",
    "uk": "Спосіб оплати позначають «med»: betale med kort."
  },
  "'Tilfreds med' styrer altid 'med'.": {
    "en": "“Tilfreds med” always takes “med”.",
    "uk": "«Tilfreds med» завжди вживається з «med»."
  },
  "Materiale noget er lavet af: lavet af træ.": {
    "en": "Material something is made of: lavet af træ.",
    "uk": "Матеріал, із якого щось виготовлено: lavet af træ."
  },
  "'Træt af' = led ved noget, styrer 'af'.": {
    "en": "“Træt af” means fed up with something and takes “af”.",
    "uk": "«Træt af» означає, що щось набридло, і вживається з «af»."
  },
  "Mængde af en helhed: halvdelen af klassen.": {
    "en": "A quantity or part of a whole: halvdelen af klassen.",
    "uk": "Кількість або частина цілого: halvdelen af klassen."
  },
  "Stå af et køretøj: stå af bussen (modsat 'stige på').": {
    "en": "Getting off a vehicle: stå af bussen (the opposite of “stige på”).",
    "uk": "Вихід із транспортного засобу: stå af bussen (протилежність «stige på»)."
  },
  "'Afhænge af' styrer altid 'af'.": {
    "en": "“Afhænge af” always takes “af”.",
    "uk": "«Afhænge af» завжди вживається з «af»."
  },
  "'Holde af' = være glad for, styrer 'af'.": {
    "en": "“Holde af” means to be fond of and takes “af”.",
    "uk": "«Holde af» означає любити або відчувати прихильність і вживається з «af»."
  },
  "Emne man taler om: tale om politik.": {
    "en": "The subject being discussed: tale om politik.",
    "uk": "Тема розмови: tale om politik."
  },
  "Tid, der går, før noget sker, tager »om«: om en time.": {
    "en": "Time before something happens takes “om”: om en time.",
    "uk": "Час, через який щось станеться, позначають «om»: om en time."
  },
  "'Handle om' = have som emne, styrer 'om'.": {
    "en": "“Handle om” means to be about and takes “om”.",
    "uk": "«Handle om» означає стосуватися певної теми й вживається з «om»."
  },
  "'Drømme om' styrer altid 'om'.": {
    "en": "“Drømme om” always takes “om”.",
    "uk": "«Drømme om» завжди вживається з «om»."
  },
  "Faste tider på døgnet tager 'om': om morgenen, om aftenen.": {
    "en": "Set times of day take “om”: om morgenen, om aftenen.",
    "uk": "Сталі вислови про час доби вживаються з «om»: om morgenen, om aftenen."
  },
  "Aftale/enighed om et emne: en aftale om prisen.": {
    "en": "Agreement on a subject: en aftale om prisen.",
    "uk": "Домовленість або згода щодо теми: en aftale om prisen."
  },
  "Hos en arbejdsgiver (firma eller person): arbejde hos Netto.": {
    "en": "At an employer’s company or with a person: arbejde hos Netto.",
    "uk": "У роботодавця (компанії або людини): arbejde hos Netto."
  },
  "Hjemme hos en person bruger man 'hos': være hos mormor.": {
    "en": "At someone’s home use “hos”: være hos mormor.",
    "uk": "Коли перебувають у когось удома, вживають «hos»: være hos mormor."
  },
  "At bo hjemme hos nogen: bo hos sin tante.": {
    "en": "Living in someone’s home: bo hos sin tante.",
    "uk": "Проживання в когось удома: bo hos sin tante."
  },
  "Aftale hos en fagperson: en tid hos lægen.": {
    "en": "An appointment with a professional: en tid hos lægen.",
    "uk": "Запис до фахівця: en tid hos lægen."
  },
  "Handle hos en bestemt forhandler: købe hos bageren.": {
    "en": "Shopping at a particular retailer: købe hos bageren.",
    "uk": "Купувати в певного продавця: købe hos bageren."
  },
  "Oprindelse eller udgangspunkt tager 'fra': komme fra Danmark.": {
    "en": "Origin or starting point takes “fra”: komme fra Danmark.",
    "uk": "Походження або вихідну точку позначають «fra»: komme fra Danmark."
  },
  "Afgangssted tager 'fra': toget kører fra perron 3.": {
    "en": "Point of departure takes “fra”: toget kører fra perron 3.",
    "uk": "Місце відправлення позначають «fra»: toget kører fra perron 3."
  },
  "Afsenderen af noget tager 'fra': et brev fra banken.": {
    "en": "The sender of something takes “fra”: et brev fra banken.",
    "uk": "Відправника позначають «fra»: et brev fra banken."
  },
  "Startpunkt i tid tager 'fra': åbent fra klokken ni.": {
    "en": "Starting point in time takes “fra”: åbent fra klokken ni.",
    "uk": "Початковий момент часу позначають «fra»: åbent fra klokken ni."
  },
  "Bevægelse væk fra et sted: hjem fra arbejde.": {
    "en": "Movement away from a place: hjem fra arbejde.",
    "uk": "Рух від певного місця: hjem fra arbejde."
  },
  "Tidspunkt, der følger efter noget: spise efter mødet.": {
    "en": "A time following something: spise efter mødet.",
    "uk": "Час після певної події: spise efter mødet."
  },
  "'Lede efter' = søge, styrer altid 'efter'.": {
    "en": "“Lede efter” means to search for and always takes “efter”.",
    "uk": "«Lede efter» означає шукати й завжди вживається з «efter»."
  },
  "Rækkefølge i tid: komme efter frokost.": {
    "en": "Sequence in time: komme efter frokost.",
    "uk": "Послідовність у часі: komme efter frokost."
  },
  "'Længes efter' styrer altid 'efter'.": {
    "en": "“Længes efter” always takes “efter”.",
    "uk": "«Længes efter» завжди вживається з «efter»."
  },
  "'Rydde op efter' = efter en begivenhed eller nogen.": {
    "en": "“Rydde op efter”: clean up after an event or someone.",
    "uk": "«Rydde op efter» — прибирати після події або когось."
  },
  "'Spørge efter' = bede om eller efterspørge noget.": {
    "en": "“Spørge efter” means asking for or inquiring about something.",
    "uk": "«Spørge efter» означає просити щось або розпитувати про щось."
  },
  "'Uden' = fravær af noget, modsat 'med'.": {
    "en": "“Uden” indicates absence, the opposite of “med”.",
    "uk": "«Uden» позначає відсутність — це протилежність «med»."
  },
  "Manglende ledsagelse eller udstyr: gå uden jakke.": {
    "en": "Lack of accompaniment or equipment: gå uden jakke.",
    "uk": "Відсутність супроводу або спорядження: gå uden jakke."
  },
  "'Klare sig uden' = undvære noget.": {
    "en": "“Klare sig uden” means managing without something.",
    "uk": "«Klare sig uden» означає обходитися без чогось."
  },
  "Fravær af noget eller nogen: rejse uden bagage.": {
    "en": "Absence of something or someone: rejse uden bagage.",
    "uk": "Відсутність когось або чогось: rejse uden bagage."
  },
  "Uden noget som udfald: slutte uden resultat.": {
    "en": "Without something as an outcome: slutte uden resultat.",
    "uk": "Без певного результату: slutte uden resultat."
  },
  "Placering nedenunder noget: under bordet.": {
    "en": "Position underneath something: under bordet.",
    "uk": "Розташування під чимось: under bordet."
  },
  "Det tidsrum, noget foregår i: under mødet.": {
    "en": "The period during which something takes place: under mødet.",
    "uk": "Період, протягом якого щось відбувається: under mødet."
  },
  "Lavere end et niveau: under frysepunktet.": {
    "en": "Below a level: under frysepunktet.",
    "uk": "Нижче певного рівня: under frysepunktet."
  },
  "Fysisk placering nedenunder: lege under bordet.": {
    "en": "Physical location underneath: lege under bordet.",
    "uk": "Фізичне розташування під чимось: lege under bordet."
  },
  "Igangværende proces: under udvikling.": {
    "en": "An ongoing process: under udvikling.",
    "uk": "Процес, що триває: under udvikling."
  },
  "Placering ovenover noget: over bordet.": {
    "en": "Position above something: over bordet.",
    "uk": "Розташування над чимось: over bordet."
  },
  "Mens man deler en drik: snakke over en kop kaffe.": {
    "en": "While sharing a drink: snakke over en kop kaffe.",
    "uk": "Під час спільного вживання напою: snakke over en kop kaffe."
  },
  "Mere end et antal: over hundrede mennesker.": {
    "en": "More than a number: over hundrede mennesker.",
    "uk": "Більше за певну кількість: over hundrede mennesker."
  },
  "Hen over noget: broen går over floden.": {
    "en": "Across something: broen går over floden.",
    "uk": "Через щось: broen går over floden."
  },
  "Hen over en flade: gå over gaden.": {
    "en": "Across a surface: gå over gaden.",
    "uk": "Через певну поверхню: gå over gaden."
  },
  "Hen over noget i luften: flyve over byen.": {
    "en": "Over something in the air: flyve over byen.",
    "uk": "Над чимось у повітрі: flyve over byen."
  },
  "Tidsrum afgrænset af to punkter: mellem ni og elleve.": {
    "en": "A time interval bounded by two points: mellem ni og elleve.",
    "uk": "Проміжок часу між двома моментами: mellem ni og elleve."
  },
  "Forholdet mellem to eller flere parter tager 'mellem'.": {
    "en": "A relationship between two or more parties takes “mellem”.",
    "uk": "Відносини між двома чи більше сторонами позначають «mellem»."
  },
  "Placering i midten af to ting: sidde mellem to personer.": {
    "en": "Position between two things: sidde mellem to personer.",
    "uk": "Розташування між двома об’єктами: sidde mellem to personer."
  },
  "'Vælge mellem' = vælge ud af to muligheder.": {
    "en": "“Vælge mellem” means choosing between two options.",
    "uk": "«Vælge mellem» означає обирати між двома варіантами."
  },
  "Forhold mellem to parter: aftale mellem to firmaer.": {
    "en": "Relationship between two parties: aftale mellem to firmaer.",
    "uk": "Відносини між двома сторонами: aftale mellem to firmaer."
  },
  "Tæt på noget tager »ved«: huset ligger ved stranden.": {
    "en": "Close to something takes “ved”: huset ligger ved stranden.",
    "uk": "Близькість до чогось позначають «ved»: huset ligger ved stranden."
  },
  "Mødested helt tæt på et konkret punkt: mødes ved indgangen.": {
    "en": "A meeting place right next to a specific point: mødes ved indgangen.",
    "uk": "Місце зустрічі біля конкретної точки: mødes ved indgangen."
  },
  "Tæt på et møbel eller redskab: sidde ved computeren.": {
    "en": "Close to a piece of furniture or equipment: sidde ved computeren.",
    "uk": "Поряд із меблями або обладнанням: sidde ved computeren."
  },
  "I umiddelbar nærhed: bo lige ved parken.": {
    "en": "In the immediate vicinity: bo lige ved parken.",
    "uk": "У безпосередній близькості: bo lige ved parken."
  },
  "Stå stille tæt ved noget: bilen holder ved fortovet.": {
    "en": "Standing still right next to something: bilen holder ved fortovet.",
    "uk": "Перебування нерухомо поряд із чимось: bilen holder ved fortovet."
  },
  "Inde i et afgrænset område: bilen holder i indkørslen.": {
    "en": "Inside a bounded area: bilen holder i indkørslen.",
    "uk": "Усередині обмеженої ділянки: bilen holder i indkørslen."
  },
  "Tilbud og rabat på en vare tager »på«.": {
    "en": "Offers and discounts on an item take “på”.",
    "uk": "Пропозицію та знижку на товар позначають «på»."
  },
  "At nå frem til noget tager 'til'.": {
    "en": "Arriving at a destination takes “til”.",
    "uk": "Досягнення пункту призначення позначають «til»."
  },
  "Modtageren af noget man sender får 'til'.": {
    "en": "The recipient of something being sent takes “til”.",
    "uk": "Одержувача того, що надсилають, позначають «til»."
  },
  "Man er enig »med« en person, men enig »i« en sag.": {
    "en": "Agree “med” a person, but “i” an issue.",
    "uk": "Погоджуються «med» людиною, але «i» щодо питання."
  },
  "'Tale med' nogen (samtale) tager 'med'.": {
    "en": "“Tale med” someone (have a conversation) takes “med”.",
    "uk": "«Tale med» (розмовляти з кимось) вживається з «med»."
  },
  "En andel af en gruppe tager 'af': mange af deltagerne.": {
    "en": "A proportion of a group takes “af”: mange af deltagerne.",
    "uk": "Частину групи позначають «af»: mange af deltagerne."
  },
  "I passiv angives den, der udfører handlingen, med »af«: skrevet af forfatteren.": {
    "en": "In the passive, the person performing the action is marked with “af”: skrevet af forfatteren.",
    "uk": "У пасивному стані виконавця дії позначають «af»: skrevet af forfatteren."
  },
  "At snakke om et emne tager 'om'.": {
    "en": "Talking about a subject takes “om”.",
    "uk": "Розмову про певну тему позначають «om»."
  },
  "At være i lære hos en mester eller arbejdsgiver tager »hos«.": {
    "en": "Being an apprentice with a master or employer takes “hos”.",
    "uk": "Навчання ремесла в майстра або роботодавця позначають «hos»."
  },
  "Afgangsstedet tager 'fra': flyet afgår fra gate 5.": {
    "en": "Point of departure takes “fra”: flyet afgår fra gate 5.",
    "uk": "Місце відправлення позначають «fra»: flyet afgår fra gate 5."
  },
  "At høre fra en afsender tager 'fra'.": {
    "en": "Hearing from a sender takes “fra”.",
    "uk": "Отримання звістки від когось позначають «fra»."
  },
  "Tidspunkt efter en aktivitet tager 'efter'.": {
    "en": "A time after an activity takes “efter”.",
    "uk": "Час після певної діяльності позначають «efter»."
  },
  "Fravær af en egenskab tager 'uden': uden smag.": {
    "en": "Absence of a quality takes “uden”: uden smag.",
    "uk": "Відсутність певної ознаки позначають «uden»: uden smag."
  },
  "At undvære noget: leve uden kaffe.": {
    "en": "Managing without something: leve uden kaffe.",
    "uk": "Обходитися без чогось: leve uden kaffe."
  },
  "Noget, der gælder i et tidsrum, tager »under«.": {
    "en": "Something that applies during a period takes “under”.",
    "uk": "Те, що діє протягом певного періоду, позначають «under»."
  },
  "Placering nedenunder noget tager 'under'.": {
    "en": "Position underneath something takes “under”.",
    "uk": "Розташування під чимось позначають «under»."
  },
  "Varighed mere end et mål tager 'over': varede over en time.": {
    "en": "Duration greater than a measure takes “over”: varede over en time.",
    "uk": "Тривалість понад певну межу позначають «over»: varede over en time."
  },
  "Via et medie eller måltid: aftale noget over telefonen.": {
    "en": "Through a medium or over a meal: aftale noget over telefonen.",
    "uk": "Через засіб зв’язку або під час їжі: aftale noget over telefonen."
  },
  "At stå tæt ved et konkret punkt tager 'ved'.": {
    "en": "Standing near a specific point takes “ved”.",
    "uk": "Перебування біля конкретної точки позначають «ved»."
  },
  "At være optaget i noget tager 'i': sidde i møder, i trafikken.": {
    "en": "Being occupied in something takes “i”: sidde i møder, i trafikken.",
    "uk": "Перебування в певній діяльності або ситуації позначають «i»: sidde i møder, i trafikken."
  },
  "Lande tager 'i': på ferie i Spanien.": {
    "en": "Countries take “i”: på ferie i Spanien.",
    "uk": "Назви країн вживаються з «i»: på ferie i Spanien."
  },
  "Penge på en konto tager 'på': sætte penge på kontoen.": {
    "en": "Money in an account takes “på”: sætte penge på kontoen.",
    "uk": "Гроші на рахунку позначають «på»: sætte penge på kontoen."
  },
  "'Svar på' noget tager altid 'på'.": {
    "en": "“Svar på” something always takes “på”.",
    "uk": "«Svar på» щось завжди вживається з «på»."
  },
  "'Tillid til' nogen/noget tager 'til'.": {
    "en": "“Tillid til” someone or something takes “til”.",
    "uk": "«Tillid til» (довіра до когось чи чогось) вживається з «til»."
  },
  "'Gift med' nogen tager altid 'med'.": {
    "en": "“Gift med” someone always takes “med”.",
    "uk": "«Gift med» кимось завжди вживається з «med»."
  },
  "'Afhænge af' tager altid 'af'.": {
    "en": "“Afhænge af” always takes “af”.",
    "uk": "«Afhænge af» завжди вживається з «af»."
  },
  "Bevægelse mod et land tager 'til'.": {
    "en": "Movement towards a country takes “til”.",
    "uk": "Рух до країни позначають «til»."
  },
  "Arbejdsgiver som firma/person tager 'hos'.": {
    "en": "An employer (company or person) takes “hos”.",
    "uk": "Роботодавця (компанію чи людину) позначають «hos»."
  },
  "Byer tager 'i'.": {
    "en": "Cities take “i”.",
    "uk": "Назви міст вживаються з «i»."
  },
  "Faste tider på døgnet tager 'om'.": {
    "en": "Set times of day take “om”.",
    "uk": "Сталі вислови про час доби вживаються з «om»."
  },
  "Oven på en flade tager 'på'.": {
    "en": "On top of a surface takes “på”.",
    "uk": "Розташування на поверхні позначають «på»."
  },
  "'Tak for' bruger altid 'for'.": {
    "en": "“Tak for” always uses “for”.",
    "uk": "«Tak for» завжди вживається з «for»."
  },
  "'Bange for' styrer 'for'.": {
    "en": "“Bange for” takes “for”.",
    "uk": "«Bange for» вживається з «for»."
  },
  "Transportmiddel tager 'med'.": {
    "en": "A means of transport takes “med”.",
    "uk": "Транспортний засіб позначають «med»."
  },
  "Materiale tager 'af'.": {
    "en": "Material takes “af”.",
    "uk": "Матеріал позначають «af»."
  },
  "Emne tager 'om'.": {
    "en": "A topic takes “om”.",
    "uk": "Тему позначають «om»."
  },
  "Tid før noget sker tager 'om'.": {
    "en": "Time before something happens takes “om”.",
    "uk": "Час, через який щось відбудеться, позначають «om»."
  },
  "Placering nedenunder tager 'under'.": {
    "en": "Location underneath takes “under”.",
    "uk": "Розташування під чимось позначають «under»."
  },
  "Placering ovenover tager 'over'.": {
    "en": "Location above takes “over”.",
    "uk": "Розташування над чимось позначають «over»."
  },
  "Oprindelse tager 'fra'.": {
    "en": "Origin takes “fra”.",
    "uk": "Походження позначають «fra»."
  },
  "Tid efter noget tager 'efter'.": {
    "en": "Time after something takes “efter”.",
    "uk": "Час після чогось позначають «efter»."
  },
  "Fravær af noget tager 'uden'.": {
    "en": "Absence takes “uden”.",
    "uk": "Відсутність чогось позначають «uden»."
  },
  "Tæt på noget tager 'ved'.": {
    "en": "Proximity to something takes “ved”.",
    "uk": "Близькість до чогось позначають «ved»."
  },
  "Valg mellem to ting tager 'mellem'.": {
    "en": "Choosing between two things takes “mellem”.",
    "uk": "Вибір між двома речами позначають «mellem»."
  },
  "Aftale/mål tager 'til'.": {
    "en": "An appointment or destination takes “til”.",
    "uk": "Зустріч або пункт призначення позначають «til»."
  },
  "Hjemme hos en person tager 'hos'.": {
    "en": "At someone’s home takes “hos”.",
    "uk": "Перебування в когось удома позначають «hos»."
  },
  "I nogens tjeneste tager 'for'.": {
    "en": "In someone’s service takes “for”.",
    "uk": "Перебування на службі в когось позначають «for»."
  },
  "Fast udtryk: gå i skole.": {
    "en": "Set expression: gå i skole.",
    "uk": "Сталий вислів: gå i skole."
  },
  "Fast udtryk: på ferie.": {
    "en": "Set expression: på ferie.",
    "uk": "Сталий вислів: på ferie."
  },
  "'Glæde sig til' styrer 'til'.": {
    "en": "“Glæde sig til” takes “til”.",
    "uk": "«Glæde sig til» вживається з «til»."
  },
  "'Hjælpe med' styrer 'med'.": {
    "en": "“Hjælpe med” takes “med”.",
    "uk": "«Hjælpe med» вживається з «med»."
  },
  "'Træt af' styrer 'af'.": {
    "en": "“Træt af” takes “af”.",
    "uk": "«Træt af» вживається з «af»."
  },
  "Tidsrum mellem to punkter.": {
    "en": "A time interval between two points.",
    "uk": "Проміжок часу між двома моментами."
  },
  "Fast udtryk: på arbejde.": {
    "en": "Set expression: på arbejde.",
    "uk": "Сталий вислів: på arbejde."
  },
  "Afsender tager 'fra'.": {
    "en": "A sender takes “fra”.",
    "uk": "Відправника позначають «fra»."
  },
  "Over et måltid tager 'over'.": {
    "en": "Over a meal takes “over”.",
    "uk": "Спілкування під час їжі позначають «over»."
  },
  "'Lede efter' styrer 'efter'.": {
    "en": "“Lede efter” takes “efter”.",
    "uk": "«Lede efter» вживається з «efter»."
  },
  "Fast udtryk: på landet.": {
    "en": "Set expression: på landet.",
    "uk": "Сталий вислів: på landet."
  },
  "Betalingsmiddel tager 'med'.": {
    "en": "A means of payment takes “med”.",
    "uk": "Засіб оплати позначають «med»."
  },
  "'Tilfreds med' styrer 'med'.": {
    "en": "“Tilfreds med” takes “med”.",
    "uk": "«Tilfreds med» вживається з «med»."
  },
  "'Drømme om' styrer 'om'.": {
    "en": "“Drømme om” takes “om”.",
    "uk": "«Drømme om» вживається з «om»."
  },
  "Startpunkt i tid tager 'fra'.": {
    "en": "A starting point in time takes “fra”.",
    "uk": "Початковий момент часу позначають «fra»."
  },
  "'Stå af' et køretøj tager 'af'.": {
    "en": "“Stå af” a vehicle takes “af”.",
    "uk": "Вихід із транспортного засобу «stå af» вживається з «af»."
  },
  "'Afhænge af' styrer 'af'.": {
    "en": "“Afhænge af” takes “af”.",
    "uk": "«Afhænge af» вживається з «af»."
  },
  "Mødested tæt på et punkt tager 'ved'.": {
    "en": "A meeting place close to a specific point takes “ved”.",
    "uk": "Місце зустрічі біля конкретної точки позначають «ved»."
  },
  "Hen over noget tager 'over'.": {
    "en": "Movement across something takes “over”.",
    "uk": "Рух через щось позначають «over»."
  }
};

const own=(o,k)=>o&&Object.prototype.hasOwnProperty.call(o,k)?o[k]:undefined;
const lang=()=>['en','uk'].includes(root.Sjovt?.locale?.get?.())?root.Sjovt.locale.get():'da';
const norm=v=>String(v??'').replace(/&shy;|\u00ad/g,'');
const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function entry(da){const code=lang(),key=norm(da),row=own(messages,key),baseLang=key.startsWith('Read the guide in English:')?'en':'da';if(code==='da')return {text:String(da??'').replace(/&shy;/g,'\u00ad'),lang:baseLang};if(row&&row[code])return {text:row[code],lang:code};let m;
 if((m=key.match(/^Niveau (\d+) · (.+)$/)))return {text:(code==='en'?'Level ':'Рівень ')+m[1]+' · '+entry(m[2]).text,lang:code};
 if((m=key.match(/^Spørgsmål (\d+)$/)))return {text:(code==='en'?'Question ':'Завдання ')+m[1],lang:code};
 if((m=key.match(/^★ (\d+) i træk!$/)))return {text:code==='en'?'★ '+m[1]+' in a row!':'★ '+m[1]+' поспіль!',lang:code};
 if((m=key.match(/^Du svarede forkert sidst – prøv igen \((\d+) tilbage\):$/)))return {text:code==='en'?'You got this wrong last time — try again ('+m[1]+' left):':'Минулого разу відповідь була неправильна — спробуйте ще раз (залишилося '+m[1]+'):',lang:code};
 if((m=key.match(/^([✓✗]) (.+)$/)))return {text:m[1]+' '+entry(m[2]).text,lang:code};
 if((m=key.match(/^(\p{L}+) vs (\p{L}+)$/u)))return {text:m[1]+(code==='en'?' vs ':' чи ')+m[2],lang:code};
 return {text:String(da??'').replace(/&shy;/g,'\u00ad'),lang:baseLang};}
function noteEntry(da){const c=lang(),v=own(notes,da);return c!=='da'&&v&&v[c]?{text:v[c],lang:c}:{text:da,lang:'da'};}
function ui(da){const e=entry(da);return '<span data-pp-loc="'+escape(da)+'" lang="'+e.lang+'">'+escape(e.text)+'</span>';}
function note(da){const e=noteEntry(da);return '<span data-pp-note="'+escape(da)+'" lang="'+e.lang+'">'+escape(e.text)+'</span>';}
function mark(node,da){if(!node)return;const e=entry(da);node.dataset.ppLoc=da;node.lang=e.lang;if(node.textContent!==e.text)node.textContent=e.text;}
function attr(name,da){return name+'="'+escape(entry(da).text)+'" data-pp-'+name+'="'+escape(da)+'"';}
function markAttr(n,name,da){if(n){n.setAttribute('data-pp-'+name,da);n.setAttribute(name,entry(da).text);}}
function paint(){for(const n of document.querySelectorAll('[data-pp-loc]'))if(!n.children.length)mark(n,n.dataset.ppLoc);for(const n of document.querySelectorAll('[data-pp-note]')){const e=noteEntry(n.dataset.ppNote);n.lang=e.lang;if(n.textContent!==e.text)n.textContent=e.text;}for(const name of ['aria-label','title','placeholder'])for(const n of document.querySelectorAll('[data-pp-'+name+']'))markAttr(n,name,n.getAttribute('data-pp-'+name));}
const ready=Object.keys(notes).length===152&&Object.keys(messages).length===129&&[...Object.values(notes),...Object.values(messages)].every(v=>v.en?.trim()&&v.uk?.trim());
root.PraepositionSupport=Object.freeze({ui,note,mark,attr,markAttr,text:da=>entry(da).text,paint,notes,messages,ready});root.addEventListener('sd:localechange',paint);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',paint);else paint();
})(window);
