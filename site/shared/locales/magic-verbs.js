(() => {
  const ui={
    "Magiske Verber":["Magic Verbs","Чарівні дієслова"],
    "Trylleskolen for danske verber":["The magic school for Danish verbs","Школа магії данських дієслів"],
    "Din mestring":["Your mastery","Твій прогрес"],"Statistik":["Statistics","Статистика"],"Gennemse fejl":["Review mistakes","Робота над помилками"],"Nulstil":["Reset","Скинути"],
    "← TILBAGE":["← BACK","← НАЗАД"],"Begynd →":["Start →","Почати →"],"✕ Forlad spil":["✕ Leave game","✕ Вийти з гри"],
    "Serie":["Streak","Серія"],"Tid":["Time","Час"],"Næste →":["Next →","Далі →"],"Se resultat →":["See results →","Переглянути результат →"],
    "Runde fuldført!":["Round complete!","Раунд завершено!"],"Rigtige":["Correct","Правильні"],"Træfsikkerhed":["Accuracy","Точність"],"Bedste serie":["Best streak","Найкраща серія"],
    "Spil igen →":["Play again →","Грати ще раз →"],"Hovedmenu":["Main menu","Головне меню"],"Din Tryllebog":["Your spellbook","Твоя книга заклинань"],
    "Samlet træfsikkerhed":["Overall accuracy","Загальна точність"],"Spørgsmål i alt":["Total questions","Усього запитань"],"Gennemførte spil":["Completed games","Завершені ігри"],
    "Mestring pr. niveau":["Mastery by level","Прогрес за рівнями"],"Svageste verber":["Weakest verbs","Найскладніші дієслова"],"Stærkeste verber":["Strongest verbs","Найкраще засвоєні дієслова"],
    "Ingen data endnu – spil lidt først.":["No data yet – play a little first.","Даних ще немає — спочатку пограй."],"Ingen data endnu.":["No data yet.","Даних ще немає."],
    "Ingen svage verber endnu – godt gået!":["No weak verbs yet – well done!","Поки немає складних дієслів — чудова робота!"],
    "Magiske Verber · Dine fremskridt gemmes på din egen enhed":["Magic Verbs · Your progress is saved on your own device","Чарівні дієслова · Твій прогрес зберігається на твоєму пристрої"],
    "Verbumarenaen":["Verb Arena","Арена дієслів"],"Tidsmaskinen":["Time Machine","Машина часу"],"Førnutidsbyggeren":["Present Perfect Builder","Конструктор перфекта"],"Laboratoriet for uregelmæssige verber":["Irregular Verb Lab","Лабораторія неправильних дієслів"],"Sætningsværkstedet":["Sentence Workshop","Майстерня речень"],"Verbumdetektiven":["Verb Detective","Детектив дієслів"],"Hurtigduellen":["Speed Duel","Швидкісний двобій"],"Blandet repetition":["Mixed Review","Змішане повторення"],
    "Vælg den rigtige verbumform i sætningen.":["Choose the correct verb form in the sentence.","Обери правильну форму дієслова в реченні."],"Sætningen skifter tid — vælg den rigtige form.":["The sentence changes tense — choose the correct form.","Час речення змінюється — обери правильну форму."],"Byg førnutid med har/er + tillægsform.":["Build the present perfect with har/er + past participle.","Утвори перфект за допомогою har/er + дієприкметника минулого часу."],"Træn de vigtige uregelmæssige verber.":["Practise common irregular verbs.","Тренуй поширені неправильні дієслова."],"Find og ret den forkerte verbumform.":["Find and fix the incorrect verb form.","Знайди й виправ неправильну форму дієслова."],"Læs sætningen og find tiden.":["Read the sentence and identify the tense.","Прочитай речення й визнач час."],"Så mange spørgsmål som muligt på 60 sekunder.":["Answer as many questions as possible in 60 seconds.","Дай якомога більше відповідей за 60 секунд."],"Tilfældige spørgsmål fra alle spil og tider.":["Random questions from all games and tenses.","Випадкові запитання з усіх ігор і часів."],
    "Nem":["Easy","Легкий"],"Mellem":["Medium","Середній"],"Svær":["Hard","Складний"],
    "Lyt":["Listen","Прослухати"],"mellemrum":["gap","пропуск"],"Nutid:":["Present:","Теперішній час:"],"Forkert:":["Incorrect:","Неправильно:"],
    "Vælg den rigtige form af verbet.":["Choose the correct form of the verb.","Обери правильну форму дієслова."],
    "Tidsmaskinen flytter sætningen til fortiden. Vælg den rigtige form.":["The time machine moves the sentence into the past. Choose the correct form.","Машина часу переносить речення в минуле. Обери правильну форму."],
    "Find fejlen! Verbet står i den forkerte tid. Vælg den rigtige form.":["Find the error! The verb is in the wrong tense. Choose the correct form.","Знайди помилку! Дієслово в неправильному часі. Обери правильну форму."],
    "Læs sætningen. Hvilken tid er verbet i?":["Read the sentence. What tense is the verb in?","Прочитай речення. У якому часі вжито дієслово?"],
    "Udfyld kæden. Hvad er DATID?":["Complete the sequence. What is the PAST TENSE?","Доповни послідовність. Яка форма МИНУЛОГО ЧАСУ?"],
    "Udfyld kæden. Hvad er TILLÆGSFORMEN (førnutid)?":["Complete the sequence. What is the PAST PARTICIPLE (present perfect)?","Доповни послідовність. Який ДІЄПРИКМЕТНИК МИНУЛОГО ЧАСУ (для перфекта)?"],
    "Godt klaret!":["Well done!","Чудово!"],"Flot arbejde!":["Great work!","Гарна робота!"],"Du bliver bedre!":["You're improving!","Ти вдосконалюєшся!"],"Prøv igen!":["Try again!","Спробуй ще раз!"],"Næsten!":["Almost!","Майже!"],
    "Gennemgangen er færdig!":["Review complete!","Повторення завершено!"],"Tiden er gået!":["Time is up!","Час вийшов!"],"Runden er færdig!":["Round complete!","Раунд завершено!"],
    "Perfekt runde":["Perfect round","Ідеальний раунд"],"Troldmandsniveau":["Wizard level","Рівень чарівника"],
    "Ingen spørgsmål – prøv et andet niveau":["No questions — try a different level","Немає запитань — спробуй інший рівень"],"Ingen fejl at gennemse – flot!":["No mistakes to review — well done!","Немає помилок для повторення — чудово!"],
    "Fremskridt nulstillet":["Progress reset","Прогрес скинуто"],"Vil du nulstille alle fremskridt? Det kan ikke fortrydes.":["Reset all progress? This cannot be undone.","Скинути весь прогрес? Цю дію неможливо скасувати."],
    "Magiske Verber: øv bøjning af danske verber":["Magic Verbs: practise Danish verb conjugation","Чарівні дієслова: тренуй дієвідмінювання данських дієслів"],
    "Magiske Verber er gratis øvelser i verbernes bøjning for dig på A2–B1-niveau. I korte quizzer vælger du den rigtige form af verbet i infinitiv, nutid, datid og førnutid, så du lærer at bruge formerne rigtigt i en sætning, ikke bare udenad. Spillet blander regelmæssige verber, der følger et fast mønster, med de uregelmæssige, hvor formen ændrer sig helt.":["Free verb conjugation exercises for A2–B1 learners. In short quizzes, choose the correct infinitive, present, past or present perfect form. Learn to use each form correctly in context, not just memorise it. Practise both regular verbs that follow a pattern and irregular verbs whose forms change.","Безплатні вправи з дієвідмінювання для рівня A2–B1. У коротких тестах обирай правильну форму інфінітива, теперішнього, минулого часу або перфекта. Вчися правильно вживати форми в контексті, а не лише запам’ятовувати. Тренуй як правильні дієслова зі сталими моделями, так і неправильні, у яких форма змінюється."],
    "Ofte stillede spørgsmål":["Frequently asked questions","Поширені запитання"],
    "Hvad er forskellen på datid og førnutid på dansk?":["What is the difference between the Danish past and present perfect?","У чому різниця між минулим часом і перфектом у данській мові?"],
    "Datid bruges om noget, der er afsluttet på et bestemt tidspunkt (Jeg så filmen i går), mens førnutid bruges, når det stadig har betydning nu (Jeg har set filmen).":["The past tense describes something completed at a specific time (Jeg så filmen i går); the present perfect is used when it is still relevant now (Jeg har set filmen).","Минулий час описує дію, завершену в певний момент (Jeg så filmen i går), а перфект — дію, результат якої досі має значення (Jeg har set filmen)."],
    "Hvordan ved jeg, om et verbum er regelmæssigt?":["How do I know if a verb is regular?","Як дізнатися, чи дієслово правильне?"],
    "Regelmæssige verber følger et fast mønster i datid, enten -ede eller -te, mens uregelmæssige verber ændrer form, som gå, der bliver til gik.":["Regular verbs follow a pattern in the past tense, either -ede or -te. Irregular verbs change form, for example gå becomes gik.","Правильні дієслова в минулому часі мають сталу модель із закінченням -ede або -te. Неправильні змінюють форму, наприклад gå → gik."],
    "Hvilket niveau er Magiske Verber til?":["What level is Magic Verbs for?","Для якого рівня ця гра?"],
    "Spillet passer til A2–B1-niveau, når du kender de grundlæggende verber og vil træne de rigtige former.":["The game is suitable for A2–B1 learners who know basic verbs and want to practise their correct forms.","Гра підходить для рівня A2–B1, коли ти знаєш основні дієслова й хочеш тренувати їх правильні форми."],
    "Kan jeg øve fremtid i spillet?":["Can I practise the future tense in the game?","Чи можна тренувати майбутній час у цій грі?"],
    "Spillet fokuserer på nutid, datid og førnutid; fremtid og modalverber trænes i Tidsmaskinen.":["The game focuses on present, past and present perfect. Practise future and modal verbs in Time Machine.","Гра зосереджена на теперішньому, минулому часі й перфекті. Майбутній час і модальні дієслова тренуй у «Машині часу»."],
    "Øv videre":["Keep practising","Продовжуй практику"],"Verb-glosekort – lær verbernes former →":["Verb Flashcards – learn verb forms →","Картки дієслів — вивчай форми дієслів →"],"Tidsmaskinen – øv datid, førnutid og fremtid →":["Time Machine – practise past, present perfect and future →","Машина часу — тренуй минулий час, перфект і майбутній час →"]
  };
  const patterns=[
    [/^Byg førnutid med "([^"]+)"\. Vælg den rigtige form\.$/,'Build the present perfect with "$1". Choose the correct form.','Утвори перфект за допомогою "$1". Обери правильну форму.'],
    [/^Byg førnutid\. Hvilken form står efter "([^"]+)"\?$/,'Build the present perfect. Which form follows "$1"?','Утвори перфект. Яка форма стоїть після "$1"?'],
    [/^Datid af "([^"]+)" er "([^"]+)"\. Tidsudtrykket peger på fortiden\.$/,'The past tense of "$1" is "$2". The time expression indicates the past.','Форма минулого часу дієслова "$1" — "$2". Вираз часу вказує на минуле.'],
    [/^Datid af "([^"]+)" er "([^"]+)"\.$/,'The past tense of "$1" is "$2".','Форма минулого часу дієслова "$1" — "$2".'],
    [/^Nutid af "([^"]+)" er "([^"]+)"\.$/,'The present tense of "$1" is "$2".','Форма теперішнього часу дієслова "$1" — "$2".'],
    [/^Når tiden flyttes til fortiden, bliver "([^"]+)" til datid "([^"]+)"\.$/,'When the time shifts to the past, "$1" becomes past-tense "$2".','Коли дія переноситься в минуле, "$1" змінюється на форму минулого часу "$2".'],
    [/^Førnutid = (\S+) \+ tillægsform: "([^"]+)"\.$/,'Present perfect = $1 + past participle: "$2".','Перфект = $1 + дієприкметник минулого часу: "$2".'],
    [/^Førnutid bruger (\S+) \+ kort tillægsform: "([^"]+)"\. \((.+)\)$/,'The present perfect uses $1 + the past participle: "$2". ($3)','Перфект утворюється за допомогою $1 + дієприкметника минулого часу: "$2". ($3)'],
    [/^Sætningen handler om fortiden, så "([^"]+)" skal være datid "([^"]+)"\. Rigtigt: (.+)$/,'The sentence is about the past, so "$1" must be past-tense "$2". Correct sentence: $3','Речення описує минуле, тому замість "$1" потрібно вжити "$2". Правильне речення: $3'],
    [/^Verbet "([^"]+)" er i nutid\.$/,'The verb "$1" is in the present tense.','Дієслово "$1" у теперішньому часі.'],
    [/^Verbet "([^"]+)" er i datid\.$/,'The verb "$1" is in the past tense.','Дієслово "$1" у минулому часі.'],
    [/^Verbet "([^"]+)" er i førnutid\.$/,'The verb "$1" is in the present perfect.','Дієслово "$1" у перфекті.'],
    [/^Bøjning: (.+)\. Et uregelmæssigt verbum\.$/,'Conjugation: $1. An irregular verb.','Дієвідмінювання: $1. Неправильне дієслово.'],
    [/^Bøjning: (.+)\. Bruges som "([^"]+)"\.$/,'Conjugation: $1. Used as "$2".','Дієвідмінювання: $1. Вживається як "$2".'],
    [/^(\d+) spørgsmål · (\d+) verber · nutid, datid & førnutid$/,'$1 questions · $2 verbs · present, past & present perfect','$1 запитань · $2 дієслів · теперішній, минулий час і перфект'],
    [/^Serie på (\d+)$/,'Streak of $1','Серія: $1'],[/^(\d+) på 60 sek$/,'$1 in 60 seconds','$1 за 60 с'],[/^★ (\d+) i træk!$/,'★ $1 in a row!','★ $1 поспіль!']
  ];
  const code=()=>{const l=window.Sjovt?.locale?.get();return l==="en"||l==="uk"?l:"da";};
  function supported(s){return Object.prototype.hasOwnProperty.call(ui,s)||patterns.some(p=>p[0].test(s));}
  function t(s){const c=code();if(c==="da")return s;const index=c==="en"?0:1;if(ui[s])return ui[s][index];for(const [re,en,uk] of patterns)if(re.test(s))return s.replace(re,index===0?en:uk);return s;}
  function mark(n,s){if(!n)return;n.dataset.mvCopy=s;n.textContent=t(s);n.lang=code();}
  function paint(root=document){root.querySelectorAll('[data-mv-copy]').forEach(n=>mark(n,n.dataset.mvCopy));root.querySelectorAll('[data-mv-aria]').forEach(n=>n.setAttribute('aria-label',t(n.dataset.mvAria)));}
  window.MagicVerbsLocale={code,t,supported,mark,paint};
})();
