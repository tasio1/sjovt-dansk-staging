// Explanatory copy only. All assessed sentences, conjunctions and distractors
// are retained in the original Danish corpus.
(() => {
  const ui={
    title:["Konjunktion Crush","Conjunction Crush","Сполучники: головоломка"],
    sub:["Vælg den rigtige konjunktion og lær reglen!","Choose the right conjunction and learn the rule!","Обери правильний сполучник і вивчи правило!"],
    points:["Point","Points","Бали"], streak:["Serie","Streak","Серія"], level:["Niveau","Level","Рівень"],
    next:["Næste →","Next →","Далі →"], footer:["300 sætninger · virker helt uden internet","300 sentences · works entirely offline","300 речень · працює без інтернету"],
    startDesc:["Udfyld hullet i sætningen med den rigtige <b>konjunktion</b>. Svar rigtigt for at opbygge en serie og få point — og læs reglen efter hvert svar.","Fill the gap in the sentence with the correct <b>conjunction</b>. Build a streak and earn points with correct answers. Read the rule after each answer.","Заповни пропуск у реченні правильним <b>сполучником</b>. Відповідай правильно, щоб набирати бали й продовжувати серію. Читай правило після кожної відповіді."],
    livesIntro:["Du har","You have","У тебе"], livesCount:["5 liv","5 lives","5 життів"], ready:[". Klar?",". Ready?",". Готові?"],
    hoved:["Hovedsætning","Main clause","Головне речення"], led:["Bisætning","Subordinate clause","Підрядне речення"], hv:["Hv-ord","Question word","Питальне слово"],
    all:["Alle niveauer","All levels","Усі рівні"], play:["Spil!","Play!","Грати!"],
    record:["Rekord:","Record:","Рекорд:"], over:["Slut!","Game over!","Гру завершено!"],
    scorePrefix:["Du fik","You scored","Твій результат:"], scoreSuffix:["point","points","балів"],
    correctCount:["Rigtige svar:","Correct answers:","Правильні відповіді:"], longest:["Længste serie:","Longest streak:","Найдовша серія:"],
    newRecord:["★ Ny rekord!","★ New record!","★ Новий рекорд!"], again:["Spil igen","Play again","Грати ще раз"], review:["Gennemgå fejl","Review mistakes","Робота над помилками"],
    done:["Gennemgang færdig!","Review complete!","Повторення завершено!"], doneDesc:["Du har gennemgået alle dine fejl. Godt gået!","You reviewed all your mistakes. Well done!","Ти опрацював усі помилки. Чудова робота!"],
    listen:["Lyt til sætningen","Listen to the sentence","Прослухати речення"], gap:["mellemrum","gap","пропуск"],
    correct:["✓ Rigtigt!","✓ Correct!","✓ Правильно!"], incorrect:["✗ Det rigtige er: ","✗ Correct answer: ","✗ Правильна відповідь: "],
    master:["Sukkermester!","Candy master!","Майстер солодощів!"], great:["Flot spillet!","Well played!","Чудова гра!"],
    lifeLabel:["{n} liv tilbage","{n} lives left","Залишилося життів: {n}"], reviewBadge:["Gennemgang af fejl ({n} sætninger)","Mistake review ({n} sentences)","Робота над помилками ({n} речень)"],
    combo:["SERIE x{mult}! +{gain}","STREAK x{mult}! +{gain}","СЕРІЯ x{mult}! +{gain}"], icon:["Ikon","Icon","Піктограма"],
    aboutTitle:["Konjunktion Crush: øv danske konjunktioner","Conjunction Crush: practise Danish conjunctions","Сполучники: головоломка — тренуй данські сполучники"],
    about:["Konjunktion Crush er gratis øvelser i danske konjunktioner for dig på B1-niveau. Du vælger det rigtige bindeord i sætningen og lærer samtidig, hvad ordet gør ved sætningens opbygning: og, men og for ændrer intet, fordi, hvis og selvom starter en ledsætning, og derfor flytter verbet foran subjektet. At vælge det rigtige ord handler altså ikke kun om betydning, men også om at kende ordstillingen, det kræver.","Conjunction Crush offers free Danish conjunction practice at B1 level. Choose the correct linking word and learn how it affects sentence structure: og, men and for do not change word order; fordi, hvis and selvom introduce a subordinate clause; therefore, with derfor at the start, the verb precedes the subject. Choosing the right word requires both meaning and word order.","Безплатні вправи на данські сполучники для рівня B1. Вибирай потрібне сполучне слово й дізнавайся, як воно впливає на будову речення: og, men і for не змінюють порядку слів; fordi, hvis і selvom починають підрядне речення; після derfor на початку речення дієслово стоїть перед підметом. Важливо знати і значення слова, і порядок слів."],
    faq:["Ofte stillede spørgsmål","Frequently asked questions","Поширені запитання"],
    q1:["Hvad er forskellen på og og fordi?","What is the difference between og and fordi?","У чому різниця між og і fordi?"],
    a1:["Og binder to selvstændige sætninger sammen uden at ændre ordstillingen, mens fordi starter en ledsætning, hvor ikke flytter foran verbet.","Og links two independent clauses without changing word order, whereas fordi introduces a subordinate clause, where ikke comes before the verb.","Og поєднує два самостійні речення без зміни порядку слів, а fordi починає підрядне речення, в якому ikke стоїть перед дієсловом."],
    q2:["Hvorfor flytter verbet, når man bruger derfor?","Why does the verb move when we use derfor?","Чому дієслово змінює позицію після derfor?"],
    a2:["Derfor er et biord, der optager sætningens første plads, og så skal verbet stå lige efter, og subjektet rykker bagved: Derfor bliver jeg hjemme.","Derfor is an adverb that occupies the first position; the verb must immediately follow it and the subject comes after the verb: Derfor bliver jeg hjemme.","Derfor — прислівник, який займає першу позицію. Одразу після нього стоїть дієслово, а після дієслова — підмет: Derfor bliver jeg hjemme."],
    q3:["Hvilket niveau er Konjunktion Crush til?","What level is Conjunction Crush for?","Для якого рівня ця гра?"],
    a3:["Spillet passer til B1-niveau, når du kan bygge enkle sætninger og vil lære at binde dem sammen.","The game is suitable for B1 learners who can form simple sentences and want to learn to connect them.","Гра підходить для рівня B1, коли ти вже вмієш будувати прості речення й хочеш навчитися їх поєднувати."],
    q4:["Hvor kan jeg læse mere om de tre typer bindeord?","Where can I read more about the three types of linking words?","Де дізнатися більше про три типи сполучних слів?"],
    a4:["Der er et blogindlæg, der forklarer og, fordi og derfor side om side med eksempler.","A blog article explains og, fordi and derfor side by side, with examples.","У блозі є стаття, де на прикладах порівнюються og, fordi та derfor."],
    further:["Øv videre","Keep practising","Продовжуй практику"],
    links:["Forbindeord – få teksten til at hænge sammen →","Linking Words – make a text flow →","Слова-зв’язки — зроби текст зв'язним →"],
    sentences:["Sætningsmaskinen – øv ledsætninger →","Sentence Builder – practise subordinate clauses →","Конструктор речень — тренуй підрядні речення →"]
  };
  // Each key is the stable original RULES identifier, including the two
  // distinct grammatical uses of så. V2 and SAV remain Danish terms.
  const meanings={
    og:["addition / coordination","додавання / сурядний зв’язок"],men:["contrast","протиставлення"],eller:["alternative","альтернатива"],for:["explanation","пояснення"],saa_k:["consequence (= derfor)","наслідок (= derfor)"],
    at:["introduces an object clause","вводить підрядне з’ясувальне речення"],om:["introduces an indirect yes/no question","вводить непряме загальне запитання (так/ні)"],
    fordi:["reason / cause","причина"],eftersom:["reason / cause (like fordi)","причина (як fordi)"],selvom:["contrast / concession","протиставлення / допуст"],da:["time: a single event in the past; can also express a reason (like fordi)","час: одноразова подія в минулому; також може позначати причину (як fordi)"],naar:["time: a repeated, habitual or future event","час: повторювана, звична або майбутня подія"],idet:["time: at the same moment; or reason","час: у той самий момент; або причина"],mens:["time: simultaneously, or contrast","час: одночасність; або протиставлення"],hvorimod:["contrast","протиставлення"],foer:["time: before another event","час: перед іншою подією"],inden:["time: before another event","час: до іншої події"],indtil:["time: a period that ends at a particular point","час: період, який закінчується в певний момент"],siden:["time: a period from the past up to now","час: період від минулого до теперішнього"],dengang:["time: an event long ago","час: подія, що сталася давно"],saa_h:["purpose: explains why someone does something","мета: пояснює, навіщо щось роблять"],der:["relative clause: used only as its subject","відносне підрядне речення: вживається лише як підмет"],som:["relative clause: subject or object; as an object, use som rather than der","відносне підрядне речення: підмет або додаток; як додаток вживай som, а не der"],end:["comparison after a comparative (bedre, større, mere …)","порівняння після вищого ступеня (bedre, større, mere …)"],ligesom:["in the same way as","так само як"],hvis:["condition","умова"],hvem:["refers to a person","позначає особу"],hvor:["refers to a place","позначає місце"],hvornaar:["refers to a time","позначає час"],hvorfor:["refers to a reason","позначає причину"],hvad:["refers to an object or thing","позначає предмет або річ"],hvordan:["refers to a manner","позначає спосіб"]
  };
  const code=()=>{const l=window.Sjovt?.locale?.get();return l==="en"||l==="uk"?l:"da";};
  const t=(key,vars={})=>{const row=ui[key];return (row?.[["da","en","uk"].indexOf(code())]||key).replace(/\{(\w+)\}/g,(_,k)=>String(vars[k]??""));};
  function paint(root=document){
    root.querySelectorAll("[data-kk-copy]").forEach(n=>{n.textContent=t(n.dataset.kkCopy);n.lang=code();});
    root.querySelectorAll("[data-kk-html]").forEach(n=>{n.innerHTML=t(n.dataset.kkHtml);n.lang=code();});
    root.querySelectorAll("[data-kk-aria]").forEach(n=>n.setAttribute("aria-label",t(n.dataset.kkAria)));
  }
  function rule(key,word,category,daRule){
    const c=code(), row=meanings[key];if(c==="da"||!row)return daRule;
    const i=c==="en"?0:1;
    const type=c==="en"?{hoved:"coordinating conjunction",led:"subordinating conjunction",hv:"question word introducing a clause"}[category]:{hoved:"сурядний сполучник",led:"підрядний сполучник",hv:"питальне слово, що вводить підрядне речення"}[category];
    const order=category==="hoved"?(c==="en"?"Main-clause word order (V2): the verb comes second.":"Порядок слів головного речення (V2): дієслово на другій позиції."):(c==="en"?"Subordinate-clause word order (SAV: subject–adverb–verb).":"Порядок слів підрядного речення (SAV: підмет–прислівник–дієслово).");
    return '<b lang="da">'+word+'</b> — '+type+'. '+row[i]+'. '+order;
  }
  window.KonjunktionLocale={code,t,paint,rule,meanings,ui};
})();
