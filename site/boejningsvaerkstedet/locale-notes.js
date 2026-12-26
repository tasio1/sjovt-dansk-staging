/* Exact and source-pattern grammar translation, no modifications to generated Danish exercise data. */
(function(){
'use strict';
const exact={
  'Museum er et fremmedord: endelsen -um falder bort i bestemt form og flertal: museum → museet, museer.':['Museum is a loanword: the -um ending is dropped in the definite form and plural: museum → museet, museer.','«Museum» — запозичене слово: закінчення -um випадає у визначеній формі та множині: museum → museet, museer.','Museum to zapożyczenie: końcówka -um znika w formie określonej i liczbie mnogiej: museum → museet, museer.'],
  'Efter som står erhverv uden artikel.':['After som, occupations take no article.','Після som назви професій вживають без артикля.','Po som nazwy zawodów występują bez rodzajnika.'],
  'Hunden er nu kendt fra første sætning: bestemt form.':['Hunden is now known from the first sentence: definite form.','«Hunden» уже відоме з першого речення: визначена форма.','„Hunden” jest już znane z pierwszego zdania: forma określona.'],
  'Filmen er kendt fra første sætning: bestemt form.':['Filmen is known from the first sentence: definite form.','«Filmen» уже відоме з першого речення: визначена форма.','„Filmen” jest już znane z pierwszego zdania: forma określona.'],
  'Med foranstillet tillægsord: det + -e-form + grundform: det store hus.':['With a preceding adjective: det + -e form + base form: det store hus.','З прикметником перед іменником: det + форма з -e + основна форма: det store hus.','Z przymiotnikiem przed rzeczownikiem: det + forma z -e + forma podstawowa: det store hus.'],
  'Med foranstillet tillægsord: den + -e-form + grundform: den store bil.':['With a preceding adjective: den + -e form + base form: den store bil.','З прикметником перед іменником: den + форма з -e + основна форма: den store bil.','Z przymiotnikiem przed rzeczownikiem: den + forma z -e + forma podstawowa: den store bil.']
};
const rules=[
[/^(.+) er et '(en|et)'-ord$/,'$1 is an $2-word','«$1» — слово роду $2','„$1” — słowo rodzaju $2'],
[/^Bestemt ental dannes ved at føje en bestemt endelse til stammen$/,'The definite singular is formed by adding a definite ending to the stem','Визначену форму однини утворюють додаванням визначеного закінчення до основи','Formę określoną liczby pojedynczej tworzy się przez dodanie końcówki określonej do rdzenia'],
[/^Konsonanten fordobles før den bestemte endelse$/,'The consonant is doubled before the definite ending','Перед визначеним закінченням приголосний подвоюється','Spółgłoska podwaja się przed końcówką określoną'],
[/^Det svage e falder bort før den bestemte endelse$/,'The unstressed e is dropped before the definite ending','Ненаголошене e випадає перед визначеним закінченням','Nieakcentowane e znika przed końcówką określoną'],
[/^Endelsen -um erstattes af den bestemte endelse -et$/,'The -um ending is replaced by the definite ending -et','Закінчення -um замінюється визначеним закінченням -et','Końcówkę -um zastępuje końcówka określona -et'],
[/^Bestemt ental af (.+)$/,'Definite singular of $1','Визначена форма однини «$1»','Forma określona liczby pojedynczej od „$1”'],
[/^Bestemt flertal dannes ved at føje -ne\/-ene til ubestemt flertal$/,'The definite plural is formed by adding -ne/-ene to the indefinite plural','Визначену форму множини утворюють додаванням -ne/-ene до невизначеної форми множини','Formę określoną liczby mnogiej tworzy się przez dodanie -ne/-ene do formy nieokreślonej liczby mnogiej'],
[/^Konsonanten fordobles før -ene$/,'The consonant is doubled before -ene','Приголосний подвоюється перед -ene','Spółgłoska podwaja się przed -ene'],
[/^Det sidste -e i ubestemt flertal falder bort før -ne$/,'The final -e in the indefinite plural is dropped before -ne','Кінцеве -e невизначеної форми множини випадає перед -ne','Końcowe -e formy nieokreślonej liczby mnogiej znika przed -ne'],
[/^Bestemt flertal af (.+)$/,'Definite plural of $1','Визначена форма множини «$1»','Forma określona liczby mnogiej od „$1”'],
[/^(.+) har uregelmæssigt flertal med vokalskifte$/,'$1 has an irregular plural with a vowel change','«$1» має неправильну форму множини зі зміною голосного','„$1” ma nieregularną liczbę mnogą ze zmianą samogłoski'],
[/^(.+) danner flertal med vokalskifte og -er$/,'$1 forms the plural with a vowel change and -er','«$1» утворює множину зі зміною голосного та -er','„$1” tworzy liczbę mnogą przez zmianę samogłoski i -er'],
[/^(.+) danner flertal med vokalskifte$/,'$1 forms the plural with a vowel change','«$1» утворює множину зі зміною голосного','„$1” tworzy liczbę mnogą przez zmianę samogłoski'],
[/^(.+) har uregelmæssigt flertal(?: som (.+))?$/,'$1 has an irregular plural$2','«$1» має неправильну форму множини$2','„$1” ma nieregularną liczbę mnogą$2'],
[/^(.+) mister sit (?:sidste )?e i flertal$/,'$1 loses its e in the plural','У «$1» літера e випадає у множині','W „$1” litera e znika w liczbie mnogiej'],
[/^(.+) mister sit e foran (?:flertals)?endelsen$/,'$1 loses its e before the ending','У «$1» літера e випадає перед закінченням','W „$1” litera e znika przed końcówką'],
[/^(.+) fordobler konsonanten foran endelsen$/,'$1 doubles the consonant before the ending','У «$1» приголосний подвоюється перед закінченням','W „$1” spółgłoska podwaja się przed końcówką'],
[/^(.+) fordobler konsonanten i bestemt form$/,'$1 doubles the consonant in the definite form','У «$1» приголосний подвоюється у визначеній формі','W „$1” spółgłoska podwaja się w formie określonej'],
[/^(.+) fordobler konsonanten og skifter vokal$/,'$1 doubles its consonant and changes its vowel','У «$1» приголосний подвоюється, а голосний змінюється','W „$1” spółgłoska podwaja się, a samogłoska się zmienia'],
[/^(.+) danner flertal ved rent vokalskifte og fordobler s i bestemt flertal$/,'$1 forms the plural solely by changing the vowel and doubles s in the definite plural','«$1» утворює множину лише зі зміною голосного, а у визначеній множині s подвоюється','„$1” tworzy liczbę mnogą wyłącznie przez zmianę samogłoski, a w formie określonej liczby mnogiej podwaja s'],
[/^(.+) har samme form i ubestemt ental og flertal$/,'$1 has the same form in the indefinite singular and plural','«$1» має однакові невизначені форми однини та множини','„$1” ma taką samą formę nieokreśloną w liczbie pojedynczej i mnogiej'],
[/^(.+) har samme form i ental og flertal$/,'$1 has the same form in the singular and plural','«$1» має однакові форми однини та множини','„$1” ma taką samą formę w liczbie pojedynczej i mnogiej'],
[/^(.+) får -er i flertal selvom ordet ender på vokal$/,'$1 takes -er in the plural despite ending in a vowel','«$1» отримує -er у множині, попри те що закінчується на голосний','„$1” otrzymuje -er w liczbie mnogiej, mimo że kończy się na samogłoskę'],
[/^(.+) danner flertal ligesom rod, med vokalskifte og -er$/,'$1 forms the plural like rod, with a vowel change and -er','«$1» утворює множину так само, як rod: зі зміною голосного та -er','„$1” tworzy liczbę mnogą tak jak rod: ze zmianą samogłoski i -er'],
[/^(.+) får -e i flertal,? (?:men |og )?bestemt flertal (?:er )?(.+)$/,'$1 takes -e in the plural, and its definite plural is $2','«$1» отримує -e у множині, а визначена множина — «$2»','„$1” otrzymuje -e w liczbie mnogiej, a jego forma określona liczby mnogiej to „$2”'],
[/^(.+) fordobler konsonanten i bestemt form og har (?:samme form i flertal|nulflertal)$/,'$1 doubles the consonant in the definite form and has no separate plural ending','У «$1» приголосний подвоюється у визначеній формі, а окремого закінчення множини немає','W „$1” spółgłoska podwaja się w formie określonej, a osobnej końcówki liczby mnogiej brak'],
[/^(.+) får (?:kun )?-r i flertal, da ordet ender på -e$/,'$1 takes -r in the plural because the word ends in -e','«$1» отримує -r у множині, оскільки слово закінчується на -e','„$1” otrzymuje -r w liczbie mnogiej, ponieważ słowo kończy się na -e'],
[/^(.+) får (-e|-er) i flertal$/,'$1 takes $2 in the plural','«$1» отримує $2 у множині','„$1” otrzymuje $2 w liczbie mnogiej'],
[/^(.+) følger -e-mønsteret i flertal$/,'$1 follows the -e pattern in the plural','«$1» утворює множину за моделлю з -e','„$1” tworzy liczbę mnogą według wzorca z -e'],
[/^Fælleskøn ubestemt ental$/,'Common gender, indefinite singular','Загальний рід, невизначена однина','Rodzaj wspólny, liczba pojedyncza nieokreślona'],
[/^Intetkøn ubestemt ental$/,'Neuter, indefinite singular','Середній рід, невизначена однина','Rodzaj nijaki, liczba pojedyncza nieokreślona'],
[/^Bestemt ental med tillægsord$/,'Definite singular with an adjective','Визначена однина з прикметником','Liczba pojedyncza określona z przymiotnikiem'],
[/^Bestemt flertal med tillægsord$/,'Definite plural with an adjective','Визначена множина з прикметником','Liczba mnoga określona z przymiotnikiem'],
[/^(.+) er ubøjeligt og har samme form i alle køn, tal og bestemthed\.$/,'$1 is indeclinable and has the same form in all genders, numbers and degrees of definiteness.','«$1» — незмінний прикметник з однаковою формою для всіх родів, чисел і форм визначеності.','„$1” to nieodmienny przymiotnik, który ma tę samą formę we wszystkich rodzajach, liczbach i formach określoności.'],
[/^Fælleskøn \(en-ord\) ubestemt ental$/,'Common gender (en-word), indefinite singular','Загальний рід (en), невизначена однина','Rodzaj wspólny (en), liczba pojedyncza nieokreślona'],
[/^Intetkøn \(et-ord\) ubestemt ental$/,'Neuter (et-word), indefinite singular','Середній рід (et), невизначена однина','Rodzaj nijaki (et), liczba pojedyncza nieokreślona'],
[/^(.+) ændrer sig ikke i intetkøn ubestemt ental$/,'$1 does not change in the neuter indefinite singular','«$1» не змінюється в невизначеній однині середнього роду','„$1” nie zmienia się w nieokreślonej liczbie pojedynczej rodzaju nijakiego'],
[/^Intetkøn ubestemt ental af (.+)$/,'Neuter indefinite singular of $1','Невизначена однина середнього роду «$1»','Nieokreślona liczba pojedyncza rodzaju nijakiego od „$1”'],
[/^(.+) er uændret i flertal$/,'$1 does not change in the plural','«$1» не змінюється у множині','„$1” nie zmienia się w liczbie mnogiej'],
[/^I flertal ender tillægsordet på -e$/,'In the plural, the adjective ends in -e','У множині прикметник має закінчення -e','W liczbie mnogiej przymiotnik ma końcówkę -e'],
[/^(.+) er uændret i bestemt form$/,'$1 does not change in the definite form','«$1» не змінюється у визначеній формі','„$1” nie zmienia się w formie określonej'],
[/^Bestemt form bruger også -e-formen$/,'The definite form also uses the -e form','У визначеній формі також вживають форму з -e','Forma określona także używa formy z -e'],
[/^(.+) gradbøjes uregelmæssigt$/,'$1 has irregular degrees of comparison','«$1» має неправильні ступені порівняння','„$1” ma nieregularne stopniowanie'],
[/^(.+) gradbøjes regelmæssigt$/,'$1 has regular degrees of comparison','«$1» має регулярні ступені порівняння','„$1” ma regularne stopniowanie'],
[/^(.+) gradbøjes med mere\/mest$/,'$1 forms degrees of comparison with mere/mest','«$1» утворює ступені порівняння за допомогою mere/mest','„$1” stopniuje się za pomocą mere/mest'],
[/^(.+) gradbøjes med (-ere\/-est|-ere\/-st)$/,'$1 forms degrees of comparison with $2','«$1» утворює ступені порівняння за допомогою $2','„$1” stopniuje się za pomocą $2'],
[/^(?:Første gang noget nævnes, bruges|Ved første omtale bruges|Første omtale bruger) ubestemt form$/,'At first mention, use the indefinite form','При першій згадці вживайте невизначену форму','Przy pierwszej wzmiance używa się formy nieokreślonej'],
[/^Første omtale af et nyt (en|et)-ord$/,'First mention of a new $1-word','Перша згадка нового слова роду $1','Pierwsza wzmianka o nowym słowie rodzaju $1'],
[/^En ny, ukendt person nævnes med ubestemt form$/,'A new, unknown person is introduced with the indefinite form','Нову, невідому особу вводять у невизначеній формі','Nową, nieznaną osobę wprowadza się formą nieokreśloną'],
[/^Ved anden omtale er personen kendt$/,'On the second mention, the person is known','При другій згадці особа вже відома','Przy drugiej wzmiance osoba jest już znana'],
[/^Anden omtale(?: bruger bestemt form)?$/,'On the second mention, use the definite form','При другій згадці вживайте визначену форму','Przy drugiej wzmiance używa się formy określonej'],
[/^(.+) er (?:nu )?kendt fra første sætning$/,'$1 is known from the first sentence','«$1» уже відоме з першого речення','„$1” jest już znane z pierwszego zdania'],
[/^Erhverv efter (.+) står uden artikel$/,'Occupations after $1 take no article','Назви професій після «$1» вживають без артикля','Nazwy zawodów po „$1” występują bez rodzajnika'],
[/^Efter (.+) står erhverv uden artikel$/,'After $1, occupations take no article','Після «$1» назви професій вживають без артикля','Po „$1” nazwy zawodów występują bez rodzajnika'],
[/^Erhverv uden nærmere beskrivelse står uden artikel$/,'An occupation without further description takes no article','Назву професії без додаткового опису вживають без артикля','Nazwa zawodu bez bliższego określenia występuje bez rodzajnika'],
[/^Ejestedord \+ navneord (?:i grundform|uden bestemt endelse)$/,'Possessive pronoun + noun in its base form (no definite ending)','Присвійний займенник + іменник в основній формі (без визначеного закінчення)','Zaimek dzierżawczy + rzeczownik w formie podstawowej (bez końcówki określonej)'],
[/^Efter ejestedord bruges grundform uden bestemt endelse$/,'After a possessive pronoun, use the base form without the definite ending','Після присвійного займенника вживайте основну форму без визначеного закінчення','Po zaimku dzierżawczym używa się formy podstawowej bez końcówki określonej'],
[/^Efter ejestedord bruges grundform i flertal$/,'After a possessive pronoun, use the base plural form','Після присвійного займенника вживайте основну форму множини','Po zaimku dzierżawczym używa się podstawowej formy liczby mnogiej'],
[/^Ejestedord styrer grundform$/,'The possessive pronoun requires the base form','Присвійний займенник потребує основної форми','Zaimek dzierżawczy wymaga formy podstawowej'],
[/^Et-ord med ejestedord i grundform$/,'Et-word in its base form with a possessive pronoun','Слово роду et в основній формі із присвійним займенником','Słowo rodzaju et w formie podstawowej z zaimkiem dzierżawczym'],
[/^(.+) bruges påpegende om (?:et )?(en|et)-ord$/,'$1 is used demonstratively with $2-words','«$1» — вказівний займенник для слів роду $2','„$1” to zaimek wskazujący dla słów rodzaju $2'],
[/^(.+) bruges påpegende om flertal$/,'$1 is used demonstratively in the plural','«$1» — вказівний займенник у множині','„$1” to zaimek wskazujący w liczbie mnogiej'],
[/^Med foranstillet tillægsord(?: bruges grundform(?: i flertal)?)?$/,'With a preceding adjective, use the noun’s base form','З прикметником перед іменником уживайте основну форму іменника','Z przymiotnikiem przed rzeczownikiem używa się formy podstawowej rzeczownika'],
[/^Bestemt form med tillægsord$/,'Definite form with an adjective','Визначена форма з прикметником','Forma określona z przymiotnikiem'],
[/^Foranstillet tillægsord giver grundform$/,'A preceding adjective requires the noun’s base form','Прикметник перед іменником потребує основної форми іменника','Przymiotnik przed rzeczownikiem wymaga formy podstawowej rzeczownika'],
[/^Generelle udsagn om en hel gruppe bruger ubestemt flertal$/,'General statements about a whole group use the indefinite plural','Загальні твердження про всю групу потребують невизначеної множини','Ogólne stwierdzenia o całej grupie wymagają formy nieokreślonej liczby mnogiej'],
[/^Om en hvilken som helst \(ikke-bestemt\) (person|ting)$/,'Referring to any (non-specific) $1','Йдеться про будь-яку (неконкретну) $1','Chodzi o dowolną (nieokreśloną) $1'],
[/^(?:Generelt om|Om) (?:alle )?(.+?)(?: i almindelighed)?$/,'In general, referring to $1','Загалом про «$1»','Ogólnie o „$1”'],
[/^Almen sandhed om (.+)$/,'A general truth about $1','Загальна істина про «$1»','Ogólna prawda o „$1”'],
[/^Fast udtryk(?: om transport)?$/,'Fixed expression','Сталий вираз','Stałe wyrażenie'],
[/^En bestemt, (?:kendt|identificeret) (person|ting)$/,'A specific, identified $1','Конкретна, визначена $1','Konkretna, zidentyfikowana $1'],
[/^En endnu ukendt (.+)$/,'A still unknown $1','Ще невідоме: $1','Jeszcze nieznane: $1'],
[/^(.+) bruges om tælleligt flertal$/,'$1 is used for countable plural nouns','«$1» вживають із злічуваними іменниками у множині','„$1” używa się z policzalnymi rzeczownikami w liczbie mnogiej'],
[/^(.+) bruges om tælleligt$/,'$1 is used for countable nouns','«$1» вживають із злічуваними іменниками','„$1” używa się z policzalnymi rzeczownikami'],
[/^(.+) bruges om utælleligt$/,'$1 is used for uncountable nouns','«$1» вживають із незлічуваними іменниками','„$1” używa się z niepoliczalnymi rzeczownikami'],
[/^(.+) er utælleligt( her)?$/,'$1 is uncountable$2','«$1» — незлічуваний іменник$2','„$1” — rzeczownik niepoliczalny$2'],
[/^(.+) er tælleligt flertal$/,'$1 is a countable plural noun','«$1» — злічуваний іменник у множині','„$1” — rzeczownik policzalny w liczbie mnogiej'],
[/^(.+) er tælleligt$/,'$1 is countable','«$1» — злічуваний іменник','„$1” — rzeczownik policzalny'],
[/^(.+) er flertal og tælles$/,'$1 is plural and countable','«$1» — злічуваний іменник у множині','„$1” — rzeczownik policzalny w liczbie mnogiej'],
[/^(.+) bruges om utælleligt (fælleskøn|intetkøn)$/,'$1 is used for uncountable $2 nouns','«$1» вживають із незлічуваними іменниками $2 роду','„$1” używa się z niepoliczalnymi rzeczownikami rodzaju $2'],
[/^(.+) står alene om noget abstrakt(?:\/utælleligt)?$/,'$1 stands alone to refer to something abstract or uncountable','«$1» вживається самостійно для позначення чогось абстрактного або незлічуваного','„$1” występuje samodzielnie, oznaczając coś abstrakcyjnego lub niepoliczalnego'],
[/^(.+) står alene om en samlet mængde$/,'$1 stands alone to refer to a total quantity','«$1» вживається самостійно для позначення загальної кількості','„$1” występuje samodzielnie, oznaczając całkowitą ilość'],
[/^(.+) bruges om (en|et)-ord$/,'$1 is used with $2-words','«$1» вживають зі словами роду $2','„$1” używa się ze słowami rodzaju $2'],
[/^(.+) er (en|et)-ord$/,'$1 is an $2-word','«$1» — слово роду $2','„$1” — słowo rodzaju $2'],
[/^(.+) bruges om præcis to$/,'$1 is used for exactly two','«$1» вживають, коли йдеться саме про двох','„$1” używa się, gdy chodzi dokładnie o dwoje'],
[/^(.+) bruges om et par \(to\)$/,'$1 is used for a pair (two)','«$1» вживають для пари (двох)','„$1” używa się dla pary (dwóch)'],
[/^(.+) bruges om fælleskøn og flertal$/,'$1 is used for common gender and the plural','«$1» вживають для загального роду та множини','„$1” używa się dla rodzaju wspólnego i liczby mnogiej'],
[/^(.+) bruges om personer$/,'$1 refers to people','«$1» стосується людей','„$1” odnosi się do ludzi'],
[/^(.+) bruges i spørgsmål om en (?:enkelt )?person$/,'$1 is used in questions about a single person','«$1» вживають у запитаннях про одну особу','„$1” używa się w pytaniach o jedną osobę'],
[/^(.+) bruges om et (?:ubestemt )?tælleligt flertal$/,'$1 is used for an unspecified countable plural','«$1» вживають для невизначеної кількості злічуваних іменників у множині','„$1” używa się dla nieokreślonej liczby rzeczowników policzalnych w liczbie mnogiej'],
[/^(.+) er (fælleskøn|intetkøn) og utælleligt$/,'$1 is a $2 uncountable noun','«$1» — незлічуваний іменник $2 роду','„$1” — niepoliczalny rzeczownik rodzaju $2'],
[/^Man har to (.+), så begge bruges$/,'There are two $1, so use begge','Ідеться про два «$1», тому вживайте begge','Jest mowa o dwóch „$1”, dlatego używa się begge'],
[/^Der (?:var|er|er tale om) to (.+)$/,'There are two $1','Ідеться про два «$1»','Jest mowa o dwóch „$1”'],
[/^Papiret har to sider$/,'The sheet has two sides','Аркуш має дві сторони','Kartka ma dwie strony'],
[/^(.+) er fælleskøn$/,'$1 has common gender','«$1» — іменник загального роду','„$1” — rzeczownik rodzaju wspólnego'],
[/^(.+) er flertal$/,'$1 is plural','«$1» — множина','„$1” — liczba mnoga'],
[/^(.+) bruges om en ubestemt person$/,'$1 refers to an unspecified person','«$1» позначає невизначену особу','„$1” oznacza nieokreśloną osobę'],
[/^I spørgsmål bruges nogen om penge$/,'In questions about money, use nogen','У запитаннях про гроші вживайте nogen','W pytaniach o pieniądze używa się nogen'],
[/^(.+) bruges om noget abstrakt\/utælleligt$/,'$1 refers to something abstract or uncountable','«$1» стосується чогось абстрактного або незлічуваного','„$1” odnosi się do czegoś abstrakcyjnego lub niepoliczalnego'],
[/^Hverken bruges sammen med eller ved negation$/,'Hverken and eller are used together in negation','Hverken та eller вживають разом у запереченні','Hverken i eller używa się razem w przeczeniu'],
[/^Hverken \.\.\. eller udtrykker negation af begge$/,'Hverken ... eller expresses negation of both','Hverken ... eller заперечує обидва варіанти','Hverken ... eller zaprzecza obu wariantom'],
[/^Hverken \.\.\. eller$/,'Hverken ... eller','Hverken ... eller','Hverken ... eller']
];
const tailRules=[
[/foranstillet (den|det) \+ -e-form \+ grundform af navneordet \(ikke (.+)\)\./,'preceding $1 + -e form + base form of the noun (not $2).','$1 перед групою + форма з -e + основна форма іменника (не $2).','$1 przed grupą + forma z -e + forma podstawowa rzeczownika (nie $2).'],
[/de \+ -e-form \+ ubestemt flertal \(ikke (.+)\)\./,'de + -e form + indefinite plural (not $1).','de + форма з -e + невизначена множина (не $1).','de + forma z -e + liczba mnoga nieokreślona (nie $1).'],
[/^(en|et) \+ (grundformen|intetkønsformen) \+ navneord\.$/,'$1 + $2 + noun.','$1 + $2 + іменник.','$1 + $2 + rzeczownik.'],
[/^tillægsordet står i grundform: (.+)$/,'the adjective takes its base form: $1','прикметник має основну форму: $1','przymiotnik ma formę podstawową: $1'],
[/^tillægsordet får -t: (.+)$/,'the adjective takes -t: $1','прикметник отримує -t: $1','przymiotnik otrzymuje -t: $1'],
[/^endelsen -um falder bort i bestemt form og flertal: (.+)$/,'the ending -um is dropped in the definite form and plural: $1','закінчення -um випадає у визначеній формі та множині: $1','końcówka -um znika w formie określonej i liczbie mnogiej: $1']
];
const trans={'fælleskøn':['common-gender','загального','wspólnego'],'intetkøn':['neuter','середнього','nijakiego'],' her':[' here',' тут',' tutaj'],person:['person','особу','osobę'],ting:['thing','річ','rzecz'],plan:['plan','план','plan'],bolig:['home','житло','dom'],løsning:['solution','рішення','rozwiązanie'],grundformen:['base form','основна форма','forma podstawowa'],intetkønsformen:['neuter form','форма середнього роду','forma rodzaju nijakiego']};
function pair(s){
 if(exact[s])return exact[s];
 // split descriptive prefix at the first colon; remaining forms/contexts are original Danish examples.
 let i=s.indexOf(': '), head=i===-1?s:s.slice(0,i), tail=i===-1?'':s.slice(i+2);
 for(let [re,en,uk,pl] of rules){let m=head.match(re);if(!m)continue;
 let translates=[en,uk,pl].map((x,i)=>x.replace(/\$(\d+)/g,(_,n)=>{
  let v=m[+n]||''; if(re.source.includes('uregelmæssigt flertal(?: som')&&+n===2)return v?[' like '+v,' як «'+v+'»',' jak „'+v+'”'][i]:'';
  if(re.source.includes('En bestemt,')&&+n===1)return [v, v==='person'?'особа':'річ', v==='person'?'osoba':'rzecz'][i];
  if(re.source.includes('En endnu ukendt')&&+n===1)return [{plan:'plan',bolig:'home',løsning:'solution',ting:'thing'}[v]||v,{plan:'план',bolig:'житло',løsning:'рішення',ting:'річ'}[v]||v,{plan:'plan',bolig:'dom',løsning:'rozwiązanie',ting:'rzecz'}[v]||v][i];
  if(re.source.includes('person|ting')||re.source.includes('En endnu ukendt')||re.source.includes('fælleskøn|intetkøn')||re.source.includes('utælleligt( her)'))return trans[v]?.[i]??v;
  return v;
 }));
 if(tail){let tt=[tail,tail,tail];
 for(let [r,e,u,p] of tailRules){let a=tail.match(r);if(a){tt=[e,u,p].map((x,i)=>x.replace(/\$(\d+)/g,(_,n)=>trans[a[+n]]?.[i]??a[+n]));break}}
 tt=tt.map((x,i)=>x.replace(/\(ejeren er ikke sætningens grundled\)/g,[ '(the owner is not the subject of the sentence)','(власник не є підметом речення)','(właściciel nie jest podmiotem zdania)'][i]).replace(/\(ejerne er ikke sætningens grundled\)/g,['(the owners are not the subject of the sentence)','(власники не є підметом речення)','(właściciele nie są podmiotem zdania)'][i]).replace(/ — uden artikel\./g,[' — without an article.',' — без артикля.',' — bez rodzajnika.'][i]).replace(/ — uden bestemt endelse\./g,[' — without a definite ending.',' — без визначеного закінчення.',' — bez końcówki określonej.'][i]).replace(/ — med bestemt form\./g,[' — in the definite form.',' — із визначеною формою.',' — w formie określonej.'][i]).replace(/^bestemt form /,['definite form ','визначена форма ','forma określona '][i]).replace(/^ubestemt flertal /,['indefinite plural ','невизначена множина ','liczba mnoga nieokreślona '][i]).replace(/^ubestemt form /,['indefinite form ','невизначена форма ','forma nieokreślona '][i]).replace(/, ikke /g,[', not ',', не ',', nie '][i]));
 translates=translates.map((x,i)=>x+': '+tt[i]);}
 return translates;
 }
 return null;
}
window.BoejningTranslateNote=pair;

})();
