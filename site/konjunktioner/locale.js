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
  const plUI={
  "title": "Conjunction Crush – spójniki",
  "sub": "Wybierz właściwy spójnik i poznaj zasadę!",
  "points": "Punkty",
  "streak": "Seria",
  "level": "Poziom",
  "next": "Dalej →",
  "footer": "300 zdań · działa całkowicie bez internetu",
  "startDesc": "Uzupełnij lukę w zdaniu właściwym <b>spójnikiem</b>. Poprawne odpowiedzi budują serię i dają punkty. Po każdej odpowiedzi przeczytaj zasadę.",
  "livesIntro": "Masz",
  "livesCount": "5 żyć",
  "ready": ". Gotowe?",
  "hoved": "Zdanie główne",
  "led": "Zdanie podrzędne",
  "hv": "Słowo pytające",
  "all": "Wszystkie poziomy",
  "play": "Graj!",
  "record": "Rekord:",
  "over": "Koniec gry!",
  "scorePrefix": "Twój wynik:",
  "scoreSuffix": "pkt",
  "correctCount": "Poprawne odpowiedzi:",
  "longest": "Najdłuższa seria:",
  "newRecord": "★ Nowy rekord!",
  "again": "Zagraj ponownie",
  "review": "Przećwicz błędne odpowiedzi",
  "done": "Powtórka zakończona!",
  "doneDesc": "Wszystkie błędne odpowiedzi przećwiczone. Świetna robota!",
  "listen": "Posłuchaj zdania",
  "gap": "luka",
  "correct": "✓ Poprawnie!",
  "incorrect": "✗ Poprawna odpowiedź: ",
  "master": "Mistrz słodyczy!",
  "great": "Świetna gra!",
  "lifeLabel": "Pozostałe życia: {n}",
  "reviewBadge": "Powtórka błędów (liczba zdań: {n})",
  "combo": "SERIA x{mult}! +{gain}",
  "icon": "Ikona",
  "aboutTitle": "Conjunction Crush: ćwicz duńskie spójniki",
  "about": "Conjunction Crush oferuje bezpłatne ćwiczenia z duńskich spójników na poziomie B1. Wybierz właściwe słowo łączące i zobacz, jaki ma wpływ na budowę zdania: og, men i for nie zmieniają szyku; fordi, hvis i selvom wprowadzają zdanie podrzędne; gdy derfor stoi na początku zdania, czasownik poprzedza podmiot. Wybierając właściwe słowo, trzeba znać zarówno jego znaczenie, jak i wymagany szyk.",
  "faq": "Najczęściej zadawane pytania",
  "q1": "Czym różnią się og i fordi?",
  "a1": "Og łączy dwa samodzielne zdania bez zmiany szyku, natomiast fordi wprowadza zdanie podrzędne, w którym ikke stoi przed czasownikiem.",
  "q2": "Dlaczego czasownik zmienia pozycję po derfor?",
  "a2": "Derfor to przysłówek zajmujący pierwszą pozycję. Bezpośrednio po nim stoi czasownik, a po czasowniku podmiot: Derfor bliver jeg hjemme.",
  "q3": "Dla jakiego poziomu jest Conjunction Crush?",
  "a3": "Gra jest odpowiednia dla osób na poziomie B1, które potrafią tworzyć proste zdania i chcą nauczyć się je łączyć.",
  "q4": "Gdzie przeczytam więcej o trzech rodzajach słów łączących?",
  "a4": "Artykuł na blogu omawia og, fordi i derfor obok siebie, z przykładami.",
  "further": "Ćwicz dalej",
  "links": "Słowa łączące – twórz spójne teksty →",
  "sentences": "Budowanie zdań – ćwicz zdania podrzędne →"
};
  const plMeanings={
  "og": "dodawanie / współrzędność",
  "men": "kontrast",
  "eller": "alternatywa",
  "for": "wyjaśnienie",
  "saa_k": "konsekwencja (= derfor)",
  "at": "wprowadza zdanie podrzędne dopełnieniowe",
  "om": "wprowadza pośrednie pytanie rozstrzygnięcia (tak/nie)",
  "fordi": "przyczyna / powód",
  "eftersom": "przyczyna / powód (podobnie jak fordi)",
  "selvom": "kontrast / przyzwolenie",
  "da": "czas: pojedyncze zdarzenie w przeszłości; może też wyrażać przyczynę (podobnie jak fordi)",
  "naar": "czas: zdarzenie powtarzalne, zwyczajowe lub przyszłe",
  "idet": "czas: w tym samym momencie; lub przyczyna",
  "mens": "czas: równoczesność; lub kontrast",
  "hvorimod": "kontrast",
  "foer": "czas: przed innym zdarzeniem",
  "inden": "czas: przed innym zdarzeniem",
  "indtil": "czas: okres kończący się w określonym momencie",
  "siden": "czas: okres od przeszłości do teraz",
  "dengang": "czas: zdarzenie sprzed dłuższego czasu",
  "saa_h": "cel: wyjaśnia, po co ktoś coś robi",
  "der": "zdanie względne: używane tylko w funkcji podmiotu",
  "som": "zdanie względne: podmiot lub dopełnienie; w funkcji dopełnienia użyj som, a nie der",
  "end": "porównanie po stopniu wyższym (bedre, større, mere …)",
  "ligesom": "tak samo jak",
  "hvis": "warunek",
  "hvem": "odnosi się do osoby",
  "hvor": "odnosi się do miejsca",
  "hvornaar": "odnosi się do czasu",
  "hvorfor": "odnosi się do przyczyny",
  "hvad": "odnosi się do przedmiotu lub rzeczy",
  "hvordan": "odnosi się do sposobu"
};
  for(const k of Object.keys(ui))ui[k].push(plUI[k]);
  for(const k of Object.keys(meanings))meanings[k].push(plMeanings[k]);
  const code=()=>{const l=window.Sjovt?.locale?.get();return l==="en"||l==="uk"||l==="pl"?l:"da";};
  const t=(key,vars={})=>{const row=ui[key];return (row?.[["da","en","uk","pl"].indexOf(code())]||key).replace(/\{(\w+)\}/g,(_,k)=>String(vars[k]??""));};
  function paint(root=document){
    root.querySelectorAll("[data-kk-copy]").forEach(n=>{n.textContent=t(n.dataset.kkCopy);n.lang=code();});
    root.querySelectorAll("[data-kk-html]").forEach(n=>{n.innerHTML=t(n.dataset.kkHtml);n.lang=code();});
    root.querySelectorAll("[data-kk-aria]").forEach(n=>n.setAttribute("aria-label",t(n.dataset.kkAria)));
  }
  function rule(key,word,category,daRule){
    const c=code(), row=meanings[key];if(c==="da"||!row)return daRule;
    const i=c==="en"?0:c==="uk"?1:2;
    const type=c==="pl"?{hoved:"spójnik współrzędny",led:"spójnik podrzędny",hv:"słowo pytające wprowadzające zdanie podrzędne"}[category]:c==="en"?{hoved:"coordinating conjunction",led:"subordinating conjunction",hv:"question word introducing a clause"}[category]:{hoved:"сурядний сполучник",led:"підрядний сполучник",hv:"питальне слово, що вводить підрядне речення"}[category];
    const order=c==="pl"?(category==="hoved"?"Szyk zdania głównego (V2): czasownik stoi na drugiej pozycji.":"Szyk zdania podrzędnego (SAV: podmiot–przysłówek–czasownik).") : category==="hoved"?(c==="en"?"Main-clause word order (V2): the verb comes second.":"Порядок слів головного речення (V2): дієслово на другій позиції."):(c==="en"?"Subordinate-clause word order (SAV: subject–adverb–verb).":"Порядок слів підрядного речення (SAV: підмет–прислівник–дієслово).");
    return '<b lang="da">'+word+'</b> — '+type+'. '+row[i]+'. '+order;
  }
  window.KonjunktionLocale={code,t,paint,rule,meanings,ui};
})();
