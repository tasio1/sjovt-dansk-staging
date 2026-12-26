/* Locale support only; assessed Danish data, IDs and scores are untouched. */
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
  const exact = {
    'Tredive (30), ikke "tretyve".':['Tredive (30), not "tretyve".','Tredive (30), а не "tretyve".','Tredive (30), a nie "tretyve".'],
    'Fyrre (40) er et eget ord, ikke "firetyve".':['Fyrre (40) is a separate word, not "firetyve".','Fyrre (40) — окреме слово, не "firetyve".','Fyrre (40) to osobne słowo, a nie "firetyve".'],
    'Nul (0) staves med u i midten.':['Nul (0) has u in the middle.','У слові nul (0) посередині пишемо u.','Nul (0) pisze się z u w środku.'],
    'Ved navneord bruges en eller et: en bil, et hus.':['Use en or et with nouns: en bil, et hus.','З іменниками вживають en або et: en bil, et hus.','Przy rzeczownikach używa się en lub et: en bil, et hus.'],
    'To (2) staves t-o; tallet 12 er tolv, ikke "toten".':['To (2) is spelled t-o; 12 is tolv, not "toten".','To (2) пишемо t-o; 12 — tolv, а не "toten".','To (2) pisze się t-o; liczba 12 to tolv, a nie "toten".'],
    'Tre (3) hører sammen med tretten (13) og tredive (30).':['Tre (3) is related to tretten (13) and tredive (30).','Tre (3) споріднене з tretten (13) і tredive (30).','Tre (3) jest powiązane z tretten (13) i tredive (30).'],
    'Fire (4) bliver til fjor- i fjorten (14).':['Fire (4) becomes fjor- in fjorten (14).','Fire (4) змінюється на fjor- у fjorten (14).','Fire (4) zmienia się w fjor- w fjorten (14).'],
    'Fem (5) og femten (15) hænger sammen: fem + ten.':['Fem (5) and femten (15) are related: fem + ten.','Fem (5) і femten (15) пов’язані: fem + ten.','Fem (5) i femten (15) są powiązane: fem + ten.'],
    'Seks (6) staves med ks; 16 er seksten.':['Seks (6) is spelled with ks; 16 is seksten.','Seks (6) пишемо з ks; 16 — seksten.','Seks (6) pisze się przez ks; 16 to seksten.'],
    'Syv (7) staves med y og v; 17 er sytten.':['Syv (7) is spelled with y and v; 17 is sytten.','Syv (7) пишемо з y та v; 17 — sytten.','Syv (7) pisze się przez y i v; 17 to sytten.'],
    'Otte (8) har dobbelt t; 18 er atten.':['Otte (8) has a double t; 18 is atten.','Otte (8) має подвоєне t; 18 — atten.','Otte (8) ma podwójne t; 18 to atten.'],
    'Ni (9) er kort; 19 er nitten med dobbelt t.':['Ni (9) is short; 19 is nitten with a double t.','Ni (9) — коротке слово; 19 — nitten із подвоєним t.','Ni (9) jest krótkie; 19 to nitten z podwójnym t.'],
    'Ti (10): de næste tiere hedder tyve, tredive og fyrre.':['Ti (10): the next tens are tyve, tredive and fyrre.','Ti (10): наступні десятки — tyve, tredive та fyrre.','Ti (10): kolejne dziesiątki to tyve, tredive i fyrre.'],
    'Elleve og tolv er egne ord; de følger ikke mønstret med -ten.':['Elleve and tolv are separate words; they do not follow the -ten pattern.','Elleve і tolv — окремі слова; вони не утворюються за моделлю з -ten.','Elleve i tolv to osobne słowa; nie są tworzone według wzorca z -ten.'],
    'Tretten: tre + ten med dobbelt t.':['Tretten: tre + ten with a double t.','Tretten: tre + ten, із подвоєним t.','Tretten: tre + ten z podwójnym t.'],
    'Fjorten: fire ændrer sig til fjor- foran -ten.':['Fjorten: fire changes to fjor- before -ten.','Fjorten: fire змінюється на fjor- перед -ten.','Fjorten: fire zmienia się w fjor- przed -ten.'],
    'Femten: fem + ten.':['Femten: fem + ten.','Femten: fem + ten.','Femten: fem + ten.'],
    'Seksten: seks + ten.':['Seksten: seks + ten.','Seksten: seks + ten.','Seksten: seks + ten.'],
    'Sytten: syv bliver til sy- (ikke "syvten").':['Sytten: syv becomes sy- (not "syvten").','Sytten: syv змінюється на sy- (не "syvten").','Sytten: syv zmienia się w sy- (a nie "syvten").'],
    'Atten: otte bliver til at- (ikke "otteten").':['Atten: otte becomes at- (not "otteten").','Atten: otte змінюється на at- (не "otteten").','Atten: otte zmienia się w at- (a nie "otteten").'],
    'Nitten: ni + tten med dobbelt t.':['Nitten: ni + tten with a double t.','Nitten: ni + tten, із подвоєним t.','Nitten: ni + tten z podwójnym t.'],
    'Tyve (20) er grundtallet for 50–90: halvtreds, tres, halvfjerds, firs, halvfems.':['Tyve (20) is the base for 50–90: halvtreds, tres, halvfjerds, firs, halvfems.','Tyve (20) — основа чисел 50–90: halvtreds, tres, halvfjerds, firs, halvfems.','Tyve (20) jest podstawą liczb 50–90: halvtreds, tres, halvfjerds, firs, halvfems.'],
    'Hundrede (100) kan også siges "et hundrede".':['Hundrede (100) can also be said as "et hundrede".','Hundrede (100) також можна сказати "et hundrede".','Hundrede (100) można też powiedzieć "et hundrede".'],
    'Årstallet 2000 siges "totusind".':['The year 2000 is pronounced "totusind".','Рік 2000 називають "totusind".','Rok 2000 wymawia się "totusind".'],
    'Tredje (3.) er uregelmæssigt: ikke "treende".':['Tredje (3rd) is irregular: not "treende".','Tredje (3-й) має неправильну форму: не "treende".','Tredje (3.) jest nieregularne: nie "treende".'],
    'Fjerde (4.) er uregelmæssigt: ikke "fireende".':['Fjerde (4th) is irregular: not "fireende".','Fjerde (4-й) має неправильну форму: не "fireende".','Fjerde (4.) jest nieregularne: nie "fireende".'],
    'Femte (5.): fem + -te, ikke "femende".':['Femte (5th): fem + -te, not "femende".','Femte (5-й): fem + -te, не "femende".','Femte (5.): fem + -te, a nie "femende".'],
    'Sjette (6.) er uregelmæssigt: ikke "seksende".':['Sjette (6th) is irregular: not "seksende".','Sjette (6-й) має неправильну форму: не "seksende".','Sjette (6.) jest nieregularne: nie "seksende".'],
    'Ellevte og tolvte (11. og 12.) er uregelmæssige og ender på -te.':['Ellevte and tolvte (11th and 12th) are irregular and end in -te.','Ellevte та tolvte (11-й і 12-й) мають неправильні форми із закінченням -te.','Ellevte i tolvte (11. i 12.) są nieregularne i kończą się na -te.'],
    'Tyvende (20.): tyve + -ende.':['Tyvende (20th): tyve + -ende.','Tyvende (20-й): tyve + -ende.','Tyvende (20.): tyve + -ende.'],
    'Tredivte (30.) og enogtredivte (31.) ender på -te, ikke -ende.':['Tredivte (30th) and enogtredivte (31st) end in -te, not -ende.','Tredivte (30-й) і enogtredivte (31-й) мають закінчення -te, не -ende.','Tredivte (30.) i enogtredivte (31.) kończą się na -te, a nie na -ende.'],
    'Helligdage hedder første og anden: første juledag, anden juledag.':['Holiday days are named første and anden: første juledag, anden juledag.','Дні свят називають første та anden: første juledag, anden juledag.','Dni świąteczne nazywa się første i anden: første juledag, anden juledag.'],
    'Ved 1 hedder det "en krone" i ental; fra 2 og op hedder det "kroner".':['Use singular "en krone" for 1; from 2 upwards use "kroner".','Для 1 вживайте однину "en krone"; від 2 і більше — "kroner".','Przy 1 mówi się "en krone" w liczbie pojedynczej; od 2 wzwyż mówi się "kroner".'],
    'Ordenstallet 6. er uregelmæssigt: sjette, ikke "seksende".':['The ordinal 6th is irregular: sjette, not "seksende".','Порядковий числівник 6-й має неправильну форму: sjette, не "seksende".','Liczebnik porządkowy 6. jest nieregularny: sjette, a nie "seksende".'],
    'Ordenstallene 11. og 12. er uregelmæssige: ellevte, tolvte.':['The 11th and 12th ordinals are irregular: ellevte, tolvte.','Порядкові числівники 11-й і 12-й мають неправильні форми: ellevte, tolvte.','Liczebniki porządkowe 11. i 12. są nieregularne: ellevte, tolvte.']
  };
  const rules = [
    [/^Hel time: klokken \+ timetallet, så (.+) er (\d+:\d+)\.$/,'Full hour: klokken + the hour number, so $1 is $2.','Повна година: klokken + число години, тому $1 — це $2.','Pełna godzina: klokken + liczba godzin, więc $1 to $2.'],
    [/^(.+?) = (\d+:\d+): halv tæller frem mod den næste time \(([^)]+)\), ikke fra den forrige\.$/,'$1 = $2: halv refers to the coming hour ($3), not the previous one.','$1 = $2: halv стосується наступної години ($3), а не попередньої.','$1 = $2: halv odnosi się do nadchodzącej godziny ($3), a nie do poprzedniej.'],
    [/^(.+?) = (\d+:\d+): (fem|ti) minutter (før|efter) (.+?)\.$/,'$1 = $2: $3 minutes $4 $5.','$1 = $2: $3 хвилин $4 $5.','$1 = $2: $3 minut $4 $5.'],
    [/^(.+?) = (\d+:\d+): (fem|ti) minutter (før|efter) (.+?) \(også sagt "(.+?)"\)\.$/,'$1 = $2: $3 minutes $4 $5 (also said as "$6").','$1 = $2: $3 хвилин $4 $5 (також кажуть "$6").','$1 = $2: $3 minut $4 $5 (mówi się też "$6").'],
    [/^(.+?) = (\d+:\d+): et kvarter (før|efter) (.+)\.$/,'$1 = $2: a quarter of an hour $3 $4.','$1 = $2: чверть години $3 $4.','$1 = $2: kwadrans $3 $4.'],
    [/^Enerne siges først: (.+)\. Efter tallet står "kroner" i flertal\.$/,'Say the ones first: $1. After the number use the plural "kroner".','Спершу називайте одиниці: $1. Після числа вживайте множину "kroner".','Najpierw wymów jedności: $1. Po liczbie użyj liczby mnogiej "kroner".'],
    [/^Enerne siges først: (.+?)\.(.*)$/,'Say the ones first: $1.$2','Спершу називайте одиниці: $1.$2','Najpierw wymów jedności: $1.$2'],
    [/^I tal over hundrede står "og" foran de sidste to cifre: (.+)$/,'For numbers above one hundred, put "og" before the last two digits: $1','У числах понад сто "og" ставте перед останніми двома цифрами: $1','W liczbach powyżej stu "og" stawia się przed ostatnimi dwiema cyframi: $1'],
    [/^Tallet før "hundrede" siges først: (.+)$/,'Say the number before "hundrede" first: $1','Спершу називайте число перед "hundrede": $1','Najpierw wymów liczbę przed "hundrede": $1'],
    [/^Hundredtallet siges først, og "og" (?:står foran|kommer før) de sidste to cifre: (.+)$/,'Say the hundreds first, and put "og" before the last two digits: $1','Спершу називайте сотні, а перед останніми двома цифрами ставте "og": $1','Najpierw wymów setki, a przed ostatnimi dwiema cyframi postaw "og": $1'],
    [/^Årstal før 2000 siges i hundreder: (.+)$/,'Years before 2000 are said in hundreds: $1','Роки до 2000 називайте сотнями: $1','Lata przed 2000 wymawia się w setkach: $1'],
    [/^Årstal efter 2000 siges som "totusind og \.\.\." plus de to sidste cifre: (.+)$/,'Years after 2000 are said as "totusind og ..." plus the last two digits: $1','Роки після 2000 називайте "totusind og ..." та останні дві цифри: $1','Lata po 2000 wymawia się jako "totusind og ..." oraz dwie ostatnie cyfry: $1'],
    [/^Datoer og rækkefølge siges med ordenstal: (.+), ikke (.+)\.$/,'Dates and order use ordinal numbers: $1, not $2.','Для дат і порядку вживайте порядкові числівники: $1, не $2.','Daty i kolejność wyraża się liczebnikami porządkowymi: $1, a nie $2.'],
    [/^(.+ \(\d+\.\)): dannet med -ende\.$/,'$1: formed with -ende.','$1: утворено за допомогою -ende.','$1: utworzone za pomocą -ende.'],
    [/^(.+ \(\d+\.\)): 13.–19\. ender på -ende\.$/,'$1: 13th–19th end in -ende.','$1: числівники від 13-го до 19-го мають закінчення -ende.','$1: liczebniki od 13. do 19. kończą się na -ende.'],
    [/^Ordenstal i 20’erne: enerne først, (?:og )?så tyvende: (.+)$/,'Ordinal numbers in the twenties: say the ones first, then tyvende: $1','Порядкові числівники від 21-го до 29-го: спершу одиниці, потім tyvende: $1','Liczebniki porządkowe od 21. do 29.: najpierw jedności, potem tyvende: $1'],
    [/^Datoer siges med ordenstal: (.+), ikke med grundtallet\.$/,'Dates use ordinal numbers: $1, not cardinal numbers.','Для дат вживайте порядкові числівники: $1, а не кількісні.','Daty wyraża się liczebnikami porządkowymi: $1, a nie głównymi.'],
    [/^Datoer siges med ordenstal: (.+), ikke (.+)\.$/,'Dates use ordinal numbers: $1, not $2.','Для дат вживайте порядкові числівники: $1, не $2.','Daty wyraża się liczebnikami porządkowymi: $1, a nie $2.'],
    [/^Rækkefølge udtrykkes med ordenstal: (.+), ikke (.+)\.$/,'Order uses ordinal numbers: $1, not $2.','Порядок виражають порядковими числівниками: $1, не $2.','Kolejność wyraża się liczebnikami porządkowymi: $1, a nie $2.'],
    [/^Rækkefølge udtrykkes med ordenstal: (.+)$/,'Order uses ordinal numbers: $1','Порядок виражають порядковими числівниками: $1','Kolejność wyraża się liczebnikami porządkowymi: $1'],
    [/^(.+) er et fælleskønsord(.*), så 2\. hedder anden(.*)$/,'$1 is a common-gender noun$2, so the 2nd is anden$3','$1 — іменник загального роду$2, тому 2-й — anden$3','$1 to rzeczownik rodzaju wspólnego$2, więc 2. to anden$3'],
    [/^(.+) er et intetkønsord(.*), så 2\. hedder andet(.*)$/,'$1 is a neuter noun$2, so the 2nd is andet$3','$1 — іменник середнього роду$2, тому 2-й — andet$3','$1 to rzeczownik rodzaju nijakiego$2, więc 2. to andet$3'],
    [/^Efter et regentnavn skrives ordenstallet med stort: (.+)$/,'After a monarch’s name, capitalise the ordinal number: $1','Після імені монарха пишіть порядковий числівник з великої літери: $1','Po imieniu monarchy liczebnik porządkowy pisze się wielką literą: $1'],
    [/^Gentagelser tælles med ordenstal: (.+)$/,'Repetitions use ordinal numbers: $1','Повторення рахують порядковими числівниками: $1','Powtórzenia liczy się liczebnikami porządkowymi: $1'],
    [/^Etager tælles med ordenstal: (.+)$/,'Floors use ordinal numbers: $1','Поверхи позначають порядковими числівниками: $1','Piętra liczy się liczebnikami porządkowymi: $1'],
    [/^Ordenstal på 7.–10\. ender på -ende: (.+)$/,'The 7th–10th ordinals end in -ende: $1','Порядкові числівники від 7-го до 10-го мають закінчення -ende: $1','Liczebniki porządkowe od 7. do 10. kończą się na -ende: $1'],
    [/^Klassetrin siges med ordenstal: (.+)$/,'School year levels use ordinal numbers: $1','Номери шкільних класів називають порядковими числівниками: $1','Klasy szkolne wyraża się liczebnikami porządkowymi: $1'],
    [/^Århundreder siges med ordenstal: (.+)$/,'Centuries use ordinal numbers: $1','Століття називають порядковими числівниками: $1','Wieki wyraża się liczebnikami porządkowymi: $1'],
    [/^Efter et tal over 1 står "kroner" i flertal: (.+)$/,'After a number greater than 1 use plural "kroner": $1','Після числа, більшого за 1, вживайте множину "kroner": $1','Po liczbie większej niż 1 używa się liczby mnogiej "kroner": $1'],
    [/^Kroner og øre siges hver for sig, forbundet med "og": (.+)$/,'Say kroner and øre separately, connecting them with "og": $1','Називайте kroner та øre окремо, сполучаючи їх словом "og": $1','Kroner i øre wymawia się osobno, łącząc je słowem "og": $1'],
    [/^([A-ZÆØÅa-zæøå]+ = \d+ \([\d½ ×]+\)\.)$/,'$1','$1','$1']
  ];
  function idx(lang){return lang==='pl'?2:lang==='uk'?1:0;}
  function translateNote(source, lang){
    if(lang==='da')return source;
    const i=idx(lang);
    if(exact[source])return exact[source][i];
    let prefix='';
    source=source.replace(/^Kl\. (\d+) står som (\d+) på det analoge ur\. /,(_m,a,b)=>{
      prefix=lang==='uk'?'На аналоговому годиннику '+a+' год. відповідає позначці '+b+'. ':lang==='pl'?'Na zegarze analogowym godzina '+a+' jest pokazana jako '+b+'. ':'On the analogue clock, '+a+' is shown as '+b+'. ';return '';
    }).replace(/^Kl\. 00 er midnat og står som 12 på det analoge ur\. /,()=>{prefix=lang==='uk'?'00:00 — це північ, на аналоговому годиннику вона позначена числом 12. ':lang==='pl'?'00:00 to północ, na zegarze analogowym pokazana jako 12. ':'00 is midnight and appears as 12 on the analogue clock. ';return '';});
    for(const [re,en,uk,pl] of rules){
      const m=source.match(re); if(!m)continue;
      if(re.source.includes('minutter')||re.source.includes('et kvarter')){
        const translate=(x)=>{
          const map={fem:{en:'five',uk:'п’ять',pl:'pięć'},ti:{en:'ten',uk:'десять',pl:'dziesięć'},før:{en:'before',uk:'до',pl:'przed'},efter:{en:'after',uk:'після',pl:'po'}};
          return (map[x]&&map[x][lang])||'«'+x+'»';
        };
        if(re.source.includes('minutter')){m[3]=translate(m[3]);m[4]=translate(m[4]);m[5]='«'+(lang==='pl'?m[5].replace(/ \(også sagt "([^"]+)"\)$/,' (można też powiedzieć „$1”)'):m[5])+'»';}
        else {m[3]=translate(m[3]);m[4]='«'+m[4]+'»';}
      }
      const text=lang==='pl'?pl:(i?uk:en);
      return prefix+text.replace(/\$(\d+)/g,(_,n)=>m[+n]||'');
    }
    return null;
  }
  const notes={da:{},en:{},uk:{},pl:{}};
  for(const rows of Object.values(root.TALOGTID_DATA||{}))for(const item of rows){
    if(!item.note)continue;
    for(const locale of ['da','en','uk','pl'])notes[locale][item.id]=translateNote(item.note,locale);
  }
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
  function unbind(n,a){const v=bindings.get(n);if(v)delete v[a];}
  root.TalOgTidLocale={get,t,bind,note,noteText,paint,notes,pairs,unbind};
})(typeof window==='undefined'?globalThis:window);
