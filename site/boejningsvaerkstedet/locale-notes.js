/* Exact and source-pattern grammar translation, no modifications to generated Danish exercise data. */
(function(){
'use strict';
const exact={
  'Museum er et fremmedord: endelsen -um falder bort i bestemt form og flertal: museum → museet, museer.':['Museum is a loanword: the -um ending is dropped in the definite form and plural: museum → museet, museer.','«Museum» — запозичене слово: закінчення -um випадає у визначеній формі та множині: museum → museet, museer.'],
  'Efter som står erhverv uden artikel.':['After som, occupations take no article.','Після som назви професій вживають без артикля.'],
  'Hunden er nu kendt fra første sætning: bestemt form.':['Hunden is now known from the first sentence: definite form.','«Hunden» уже відоме з першого речення: визначена форма.'],
  'Filmen er kendt fra første sætning: bestemt form.':['Filmen is known from the first sentence: definite form.','«Filmen» уже відоме з першого речення: визначена форма.'],
  'Med foranstillet tillægsord: det + -e-form + grundform: det store hus.':['With a preceding adjective: det + -e form + base form: det store hus.','З прикметником перед іменником: det + форма з -e + основна форма: det store hus.'],
  'Med foranstillet tillægsord: den + -e-form + grundform: den store bil.':['With a preceding adjective: den + -e form + base form: den store bil.','З прикметником перед іменником: den + форма з -e + основна форма: den store bil.']
};
const rules=[
[/^(.+) er et '(en|et)'-ord$/,'$1 is an $2-word','«$1» — слово роду $2'],
[/^Bestemt ental dannes ved at føje en bestemt endelse til stammen$/,'The definite singular is formed by adding a definite ending to the stem','Визначену форму однини утворюють додаванням визначеного закінчення до основи'],
[/^Konsonanten fordobles før den bestemte endelse$/,'The consonant is doubled before the definite ending','Перед визначеним закінченням приголосний подвоюється'],
[/^Det svage e falder bort før den bestemte endelse$/,'The unstressed e is dropped before the definite ending','Ненаголошене e випадає перед визначеним закінченням'],
[/^Endelsen -um erstattes af den bestemte endelse -et$/,'The -um ending is replaced by the definite ending -et','Закінчення -um замінюється визначеним закінченням -et'],
[/^Bestemt ental af (.+)$/,'Definite singular of $1','Визначена форма однини «$1»'],
[/^Bestemt flertal dannes ved at føje -ne\/-ene til ubestemt flertal$/,'The definite plural is formed by adding -ne/-ene to the indefinite plural','Визначену форму множини утворюють додаванням -ne/-ene до невизначеної форми множини'],
[/^Konsonanten fordobles før -ene$/,'The consonant is doubled before -ene','Приголосний подвоюється перед -ene'],
[/^Det sidste -e i ubestemt flertal falder bort før -ne$/,'The final -e in the indefinite plural is dropped before -ne','Кінцеве -e невизначеної форми множини випадає перед -ne'],
[/^Bestemt flertal af (.+)$/,'Definite plural of $1','Визначена форма множини «$1»'],
[/^(.+) har uregelmæssigt flertal med vokalskifte$/,'$1 has an irregular plural with a vowel change','«$1» має неправильну форму множини зі зміною голосного'],
[/^(.+) danner flertal med vokalskifte og -er$/,'$1 forms the plural with a vowel change and -er','«$1» утворює множину зі зміною голосного та -er'],
[/^(.+) danner flertal med vokalskifte$/,'$1 forms the plural with a vowel change','«$1» утворює множину зі зміною голосного'],
[/^(.+) har uregelmæssigt flertal(?: som (.+))?$/,'$1 has an irregular plural$2','«$1» має неправильну форму множини$2'],
[/^(.+) mister sit (?:sidste )?e i flertal$/,'$1 loses its e in the plural','У «$1» літера e випадає у множині'],
[/^(.+) mister sit e foran (?:flertals)?endelsen$/,'$1 loses its e before the ending','У «$1» літера e випадає перед закінченням'],
[/^(.+) fordobler konsonanten foran endelsen$/,'$1 doubles the consonant before the ending','У «$1» приголосний подвоюється перед закінченням'],
[/^(.+) fordobler konsonanten i bestemt form$/,'$1 doubles the consonant in the definite form','У «$1» приголосний подвоюється у визначеній формі'],
[/^(.+) fordobler konsonanten og skifter vokal$/,'$1 doubles its consonant and changes its vowel','У «$1» приголосний подвоюється, а голосний змінюється'],
[/^(.+) danner flertal ved rent vokalskifte og fordobler s i bestemt flertal$/,'$1 forms the plural solely by changing the vowel and doubles s in the definite plural','«$1» утворює множину лише зі зміною голосного, а у визначеній множині s подвоюється'],
[/^(.+) har samme form i ubestemt ental og flertal$/,'$1 has the same form in the indefinite singular and plural','«$1» має однакові невизначені форми однини та множини'],
[/^(.+) har samme form i ental og flertal$/,'$1 has the same form in the singular and plural','«$1» має однакові форми однини та множини'],
[/^(.+) får -er i flertal selvom ordet ender på vokal$/,'$1 takes -er in the plural despite ending in a vowel','«$1» отримує -er у множині, попри те що закінчується на голосний'],
[/^(.+) danner flertal ligesom rod, med vokalskifte og -er$/,'$1 forms the plural like rod, with a vowel change and -er','«$1» утворює множину так само, як rod: зі зміною голосного та -er'],
[/^(.+) får -e i flertal,? (?:men |og )?bestemt flertal (?:er )?(.+)$/,'$1 takes -e in the plural, and its definite plural is $2','«$1» отримує -e у множині, а визначена множина — «$2»'],
[/^(.+) fordobler konsonanten i bestemt form og har (?:samme form i flertal|nulflertal)$/,'$1 doubles the consonant in the definite form and has no separate plural ending','У «$1» приголосний подвоюється у визначеній формі, а окремого закінчення множини немає'],
[/^(.+) får (?:kun )?-r i flertal, da ordet ender på -e$/,'$1 takes -r in the plural because the word ends in -e','«$1» отримує -r у множині, оскільки слово закінчується на -e'],
[/^(.+) får (-e|-er) i flertal$/,'$1 takes $2 in the plural','«$1» отримує $2 у множині'],
[/^(.+) følger -e-mønsteret i flertal$/,'$1 follows the -e pattern in the plural','«$1» утворює множину за моделлю з -e'],
[/^Fælleskøn ubestemt ental$/,'Common gender, indefinite singular','Загальний рід, невизначена однина'],
[/^Intetkøn ubestemt ental$/,'Neuter, indefinite singular','Середній рід, невизначена однина'],
[/^Bestemt ental med tillægsord$/,'Definite singular with an adjective','Визначена однина з прикметником'],
[/^Bestemt flertal med tillægsord$/,'Definite plural with an adjective','Визначена множина з прикметником'],
[/^(.+) er ubøjeligt og har samme form i alle køn, tal og bestemthed\.$/,'$1 is indeclinable and has the same form in all genders, numbers and degrees of definiteness.','«$1» — незмінний прикметник з однаковою формою для всіх родів, чисел і форм визначеності.'],
[/^Fælleskøn \(en-ord\) ubestemt ental$/,'Common gender (en-word), indefinite singular','Загальний рід (en), невизначена однина'],
[/^Intetkøn \(et-ord\) ubestemt ental$/,'Neuter (et-word), indefinite singular','Середній рід (et), невизначена однина'],
[/^(.+) ændrer sig ikke i intetkøn ubestemt ental$/,'$1 does not change in the neuter indefinite singular','«$1» не змінюється в невизначеній однині середнього роду'],
[/^Intetkøn ubestemt ental af (.+)$/,'Neuter indefinite singular of $1','Невизначена однина середнього роду «$1»'],
[/^(.+) er uændret i flertal$/,'$1 does not change in the plural','«$1» не змінюється у множині'],
[/^I flertal ender tillægsordet på -e$/,'In the plural, the adjective ends in -e','У множині прикметник має закінчення -e'],
[/^(.+) er uændret i bestemt form$/,'$1 does not change in the definite form','«$1» не змінюється у визначеній формі'],
[/^Bestemt form bruger også -e-formen$/,'The definite form also uses the -e form','У визначеній формі також вживають форму з -e'],
[/^(.+) gradbøjes uregelmæssigt$/,'$1 has irregular degrees of comparison','«$1» має неправильні ступені порівняння'],
[/^(.+) gradbøjes regelmæssigt$/,'$1 has regular degrees of comparison','«$1» має регулярні ступені порівняння'],
[/^(.+) gradbøjes med mere\/mest$/,'$1 forms degrees of comparison with mere/mest','«$1» утворює ступені порівняння за допомогою mere/mest'],
[/^(.+) gradbøjes med (-ere\/-est|-ere\/-st)$/,'$1 forms degrees of comparison with $2','«$1» утворює ступені порівняння за допомогою $2'],
[/^(?:Første gang noget nævnes, bruges|Ved første omtale bruges|Første omtale bruger) ubestemt form$/,'At first mention, use the indefinite form','При першій згадці вживайте невизначену форму'],
[/^Første omtale af et nyt (en|et)-ord$/,'First mention of a new $1-word','Перша згадка нового слова роду $1'],
[/^En ny, ukendt person nævnes med ubestemt form$/,'A new, unknown person is introduced with the indefinite form','Нову, невідому особу вводять у невизначеній формі'],
[/^Ved anden omtale er personen kendt$/,'On the second mention, the person is known','При другій згадці особа вже відома'],
[/^Anden omtale(?: bruger bestemt form)?$/,'On the second mention, use the definite form','При другій згадці вживайте визначену форму'],
[/^(.+) er (?:nu )?kendt fra første sætning$/,'$1 is known from the first sentence','«$1» уже відоме з першого речення'],
[/^Erhverv efter (.+) står uden artikel$/,'Occupations after $1 take no article','Назви професій після «$1» вживають без артикля'],
[/^Efter (.+) står erhverv uden artikel$/,'After $1, occupations take no article','Після «$1» назви професій вживають без артикля'],
[/^Erhverv uden nærmere beskrivelse står uden artikel$/,'An occupation without further description takes no article','Назву професії без додаткового опису вживають без артикля'],
[/^Ejestedord \+ navneord (?:i grundform|uden bestemt endelse)$/,'Possessive pronoun + noun in its base form (no definite ending)','Присвійний займенник + іменник в основній формі (без визначеного закінчення)'],
[/^Efter ejestedord bruges grundform uden bestemt endelse$/,'After a possessive pronoun, use the base form without the definite ending','Після присвійного займенника вживайте основну форму без визначеного закінчення'],
[/^Efter ejestedord bruges grundform i flertal$/,'After a possessive pronoun, use the base plural form','Після присвійного займенника вживайте основну форму множини'],
[/^Ejestedord styrer grundform$/,'The possessive pronoun requires the base form','Присвійний займенник потребує основної форми'],
[/^Et-ord med ejestedord i grundform$/,'Et-word in its base form with a possessive pronoun','Слово роду et в основній формі із присвійним займенником'],
[/^(.+) bruges påpegende om (?:et )?(en|et)-ord$/,'$1 is used demonstratively with $2-words','«$1» — вказівний займенник для слів роду $2'],
[/^(.+) bruges påpegende om flertal$/,'$1 is used demonstratively in the plural','«$1» — вказівний займенник у множині'],
[/^Med foranstillet tillægsord(?: bruges grundform(?: i flertal)?)?$/,'With a preceding adjective, use the noun’s base form','З прикметником перед іменником уживайте основну форму іменника'],
[/^Bestemt form med tillægsord$/,'Definite form with an adjective','Визначена форма з прикметником'],
[/^Foranstillet tillægsord giver grundform$/,'A preceding adjective requires the noun’s base form','Прикметник перед іменником потребує основної форми іменника'],
[/^Generelle udsagn om en hel gruppe bruger ubestemt flertal$/,'General statements about a whole group use the indefinite plural','Загальні твердження про всю групу потребують невизначеної множини'],
[/^Om en hvilken som helst \(ikke-bestemt\) (person|ting)$/,'Referring to any (non-specific) $1','Йдеться про будь-яку (неконкретну) $1'],
[/^(?:Generelt om|Om) (?:alle )?(.+?)(?: i almindelighed)?$/,'In general, referring to $1','Загалом про «$1»'],
[/^Almen sandhed om (.+)$/,'A general truth about $1','Загальна істина про «$1»'],
[/^Fast udtryk(?: om transport)?$/,'Fixed expression','Сталий вираз'],
[/^En bestemt, (?:kendt|identificeret) (person|ting)$/,'A specific, identified $1','Конкретна, визначена $1'],
[/^En endnu ukendt (.+)$/,'A still unknown $1','Ще невідоме: $1'],
[/^(.+) bruges om tælleligt flertal$/,'$1 is used for countable plural nouns','«$1» вживають із злічуваними іменниками у множині'],
[/^(.+) bruges om tælleligt$/,'$1 is used for countable nouns','«$1» вживають із злічуваними іменниками'],
[/^(.+) bruges om utælleligt$/,'$1 is used for uncountable nouns','«$1» вживають із незлічуваними іменниками'],
[/^(.+) er utælleligt( her)?$/,'$1 is uncountable$2','«$1» — незлічуваний іменник$2'],
[/^(.+) er tælleligt flertal$/,'$1 is a countable plural noun','«$1» — злічуваний іменник у множині'],
[/^(.+) er tælleligt$/,'$1 is countable','«$1» — злічуваний іменник'],
[/^(.+) er flertal og tælles$/,'$1 is plural and countable','«$1» — злічуваний іменник у множині'],
[/^(.+) bruges om utælleligt (fælleskøn|intetkøn)$/,'$1 is used for uncountable $2 nouns','«$1» вживають із незлічуваними іменниками $2 роду'],
[/^(.+) står alene om noget abstrakt(?:\/utælleligt)?$/,'$1 stands alone to refer to something abstract or uncountable','«$1» вживається самостійно для позначення чогось абстрактного або незлічуваного'],
[/^(.+) står alene om en samlet mængde$/,'$1 stands alone to refer to a total quantity','«$1» вживається самостійно для позначення загальної кількості'],
[/^(.+) bruges om (en|et)-ord$/,'$1 is used with $2-words','«$1» вживають зі словами роду $2'],
[/^(.+) er (en|et)-ord$/,'$1 is an $2-word','«$1» — слово роду $2'],
[/^(.+) bruges om præcis to$/,'$1 is used for exactly two','«$1» вживають, коли йдеться саме про двох'],
[/^(.+) bruges om et par \(to\)$/,'$1 is used for a pair (two)','«$1» вживають для пари (двох)'],
[/^(.+) bruges om fælleskøn og flertal$/,'$1 is used for common gender and the plural','«$1» вживають для загального роду та множини'],
[/^(.+) bruges om personer$/,'$1 refers to people','«$1» стосується людей'],
[/^(.+) bruges i spørgsmål om en (?:enkelt )?person$/,'$1 is used in questions about a single person','«$1» вживають у запитаннях про одну особу'],
[/^(.+) bruges om et (?:ubestemt )?tælleligt flertal$/,'$1 is used for an unspecified countable plural','«$1» вживають для невизначеної кількості злічуваних іменників у множині'],
[/^(.+) er (fælleskøn|intetkøn) og utælleligt$/,'$1 is a $2 uncountable noun','«$1» — незлічуваний іменник $2 роду'],
[/^Man har to (.+), så begge bruges$/,'There are two $1, so use begge','Ідеться про два «$1», тому вживайте begge'],
[/^Der (?:var|er|er tale om) to (.+)$/,'There are two $1','Ідеться про два «$1»'],
[/^Papiret har to sider$/,'The sheet has two sides','Аркуш має дві сторони'],
[/^(.+) er fælleskøn$/,'$1 has common gender','«$1» — іменник загального роду'],
[/^(.+) er flertal$/,'$1 is plural','«$1» — множина'],
[/^(.+) bruges om en ubestemt person$/,'$1 refers to an unspecified person','«$1» позначає невизначену особу'],
[/^I spørgsmål bruges nogen om penge$/,'In questions about money, use nogen','У запитаннях про гроші вживайте nogen'],
[/^(.+) bruges om noget abstrakt\/utælleligt$/,'$1 refers to something abstract or uncountable','«$1» стосується чогось абстрактного або незлічуваного'],
[/^Hverken bruges sammen med eller ved negation$/,'Hverken and eller are used together in negation','Hverken та eller вживають разом у запереченні'],
[/^Hverken \.\.\. eller udtrykker negation af begge$/,'Hverken ... eller expresses negation of both','Hverken ... eller заперечує обидва варіанти'],
[/^Hverken \.\.\. eller$/,'Hverken ... eller','Hverken ... eller']
];
const tailRules=[
[/foranstillet (den|det) \+ -e-form \+ grundform af navneordet \(ikke (.+)\)\./,'preceding $1 + -e form + base form of the noun (not $2).','$1 перед групою + форма з -e + основна форма іменника (не $2).'],
[/de \+ -e-form \+ ubestemt flertal \(ikke (.+)\)\./,'de + -e form + indefinite plural (not $1).','de + форма з -e + невизначена множина (не $1).'],
[/^(en|et) \+ (grundformen|intetkønsformen) \+ navneord\.$/,'$1 + $2 + noun.','$1 + $2 + іменник.'],
[/^tillægsordet står i grundform: (.+)$/,'the adjective takes its base form: $1','прикметник має основну форму: $1'],
[/^tillægsordet får -t: (.+)$/,'the adjective takes -t: $1','прикметник отримує -t: $1'],
[/^endelsen -um falder bort i bestemt form og flertal: (.+)$/,'the ending -um is dropped in the definite form and plural: $1','закінчення -um випадає у визначеній формі та множині: $1']
];
const trans={'fælleskøn':['common-gender','загального'],'intetkøn':['neuter','середнього'],' her':[' here',' тут'],person:['person','особу'],ting:['thing','річ'],plan:['plan','план'],bolig:['home','житло'],løsning:['solution','рішення'],grundformen:['base form','основна форма'],intetkønsformen:['neuter form','форма середнього роду']};
function pair(s){
 if(exact[s])return exact[s];
 // split descriptive prefix at the first colon; remaining forms/contexts are original Danish examples.
 let i=s.indexOf(': '), head=i===-1?s:s.slice(0,i), tail=i===-1?'':s.slice(i+2);
 for(let [re,en,uk] of rules){let m=head.match(re);if(!m)continue;
 let translates=[en,uk].map((x,i)=>x.replace(/\$(\d+)/g,(_,n)=>{
  let v=m[+n]||''; if(re.source.includes('uregelmæssigt flertal(?: som')&&+n===2)return v?(i?' як «'+v+'»':' like '+v):'';
  if(re.source.includes('En bestemt,')&&+n===1)return i?(v==='person'?'особа':'річ'):v;
  if(re.source.includes('En endnu ukendt')&&+n===1)return i?({plan:'план',bolig:'житло',løsning:'рішення',ting:'річ'}[v]||v):({plan:'plan',bolig:'home',løsning:'solution',ting:'thing'}[v]||v);
  if(re.source.includes('person|ting')||re.source.includes('En endnu ukendt')||re.source.includes('fælleskøn|intetkøn')||re.source.includes('utælleligt( her)'))return trans[v]?.[i]??v;
  return v;
 }));
 if(tail){let tt=[tail,tail];
 for(let [r,e,u] of tailRules){let a=tail.match(r);if(a){tt=[e,u].map((x,i)=>x.replace(/\$(\d+)/g,(_,n)=>trans[a[+n]]?.[i]??a[+n]));break}}
 tt=tt.map((x,i)=>x.replace(/\(ejeren er ikke sætningens grundled\)/g,i?'(власник не є підметом речення)':'(the owner is not the subject of the sentence)').replace(/\(ejerne er ikke sætningens grundled\)/g,i?'(власники не є підметом речення)':'(the owners are not the subject of the sentence)').replace(/ — uden artikel\./g,i?' — без артикля.':' — without an article.').replace(/ — uden bestemt endelse\./g,i?' — без визначеного закінчення.':' — without a definite ending.').replace(/ — med bestemt form\./g,i?' — із визначеною формою.':' — in the definite form.').replace(/^bestemt form /,i?'визначена форма ':'definite form ').replace(/^ubestemt flertal /,i?'невизначена множина ':'indefinite plural ').replace(/^ubestemt form /,i?'невизначена форма ':'indefinite form ').replace(/, ikke /g,i?', не ':', not '));
 translates=translates.map((x,i)=>x+': '+tt[i]);}
 return translates;
 }
 return null;
}
window.BoejningTranslateNote=pair;

})();
