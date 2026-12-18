---
layout:      explainer
title:       "Domácnostem, které na výměnu topení nemají, by pomohla dočasná platba. Peníze by na ni byly"
slug:        "ets2-socialni-klimaticka-politika"
series-id:   "serie-dekarbonizace-domacnosti"
series-order: "II"
published:   2026-12-01
cover-source-author:      "Jirka Dl"
cover-source-text:        "Wikimedia Commons"
cover-source-license:     "CC BY-SA 3.0"
cover-source-license-url: "https://creativecommons.org/licenses/by-sa/3.0/"
cover-source-url:         "https://commons.wikimedia.org/wiki/File:Air_Pollution_from_local_heating.JPG"
authors:
  - id: "jakub-komarek"
  - id: "tom-protivinsky"
  - id: "jan-krcal"
    minor-role: "editace"
  - id: "marcel-otruba"
    minor-role: "vizualizace"
extra-scripts:
- https://d3js.org/d3.v7.min.js
- /assets-local/charts/fok-theme.js
- /assets-local/js/ets2-blog.js
- /assets-local/charts/d3-sankey.min.js
- /assets-local/js/chart-download.js
- /assets-local/js/ets2-grafy.js
perex: |
  Statisíce domácností dávají za energie neúměrně velkou část příjmu a na výměnu topení nemají. Dočasná měsíční platba by je ochránila, dokud se k nim nedostane výměna kotle nebo zateplení, které jim dají trvalou odolnost. Za roky 2028–2032 by stála asi 11 miliard korun. Zaplatit ji jde z výnosu evropské povolenky ETS2, který by za stejné období dosáhl zhruba 155 miliard. Jak platbu nastavit, jak ji doručit a v čem se liší od jiných návrhů?
---

{% include tldr.html title="Hlavní zjištění" content="
- **Domácnostem, které na výměnu topení nemají, by pomohla dočasná měsíční platba podle toho, čím topí:** 500 Kč pro rodinný dům s kotlem na tuhá paliva, 470 Kč na plyn, 360 Kč pro byt s plynovým kotlem a 290 Kč pro byt na teple z menší výtopny, z uhelné výtopny 570 Kč. Byla by to most do doby, než se k domácnostem dostane výměna zdroje nebo zateplení: od roku 2030 by klesala a po roce 2032 skončila. Platba by nepodléhala exekuci a nezapočítávala by se do příjmu pro jiné dávky.
- **Platba by motivaci k přechodu nesnížila.** Je to pevná částka, takže každá ušetřená tuna uhlí nebo kubík plynu by se domácnosti vyplatila stejně jako bez ní a cenový signál ETS2 by zůstal. Postupně by klesala, takže domácnost ví, že se vyplatí zdroj vyměnit. A nárok by se řídil tím, čím domácnost topila při zavedení ETS2 v roce 2028, takže po výměně kotle by platbu neztratila.
- **Za roky 2028–2032 by stála asi 11 miliard korun a dostalo by ji asi 1,1 milionu domácností s nízkými příjmy, zhruba 2,7 milionu lidí.** Je to zlomek výnosu z povolenek za stejné období (zhruba 155 miliard). Typické zranitelné domácnosti by platba v prvních letech pokryla víc než čtyři pětiny zdražení topení (83 %), za celé období asi 63 %. Domu na uhlí s plnou platbou by v prvním roce vyrovnala zhruba polovinu zdražení.
- **Celou platbu by dostal třeba jednotlivec s čistým příjmem do zhruba 30 tisíc korun měsíčně, pár do 50 tisíc a čtyřčlenná rodina do 80 tisíc.** S vyšším příjmem by plynule klesala a u domácností se středním příjmem by skončila.
- **Těžší než najít peníze je doručit je.** Stát neví, čím kdo topí, ani kdo s kým žije. Navrhujeme proto tři cesty: přidat platbu k dávkám na bydlení, vyplácet ji s důchodem a ostatním nabídnout jednoduchou žádost, se kterou pomohou obce.
- **Návrh Sociálního klimatického plánu s přímou pomocí zatím nepočítá**, přestože ji evropská pravidla dovolují. Upozorňuje na to například veřejný ochránce práv nebo Centrum pro dopravu a energetiku (CDE). Platbu jde zaplatit z výnosů z dražeb ETS2, v plánu i mimo něj; volba je na politicích.
- **Plošná i cílená pomoc mají své výhody, nejde ale mít obojí najednou.** Plošná kompenzace, jakou navrhují PAQ Research a CVF, je jednoduchá, dosáhne skoro na všechny a sleduje i jiné legitimní cíle, třeba nižší zdanění práce s nízkými příjmy. Za roky 2028–2032 by ale nové výdaje stály asi 38 miliard, cílená platba asi 11 miliard. Typické zranitelné domácnosti by za tu dobu pokryl jen 41 % zdražení topení, cílená platba 63 %. U domácností důchodců je to 49 % proti 73 %: plošný návrh jim první rok nedá nic.
" %}

{% include includes-local/ets2-blog/partner-idea.html %}

## Co by domácnostem pomohlo?

[Text o tom, kdo pomoc potřebuje](/explainery/ets2-zranitelne-domacnosti), ukázal, že statisíce domácností s nízkými příjmy dávají za energie neúměrně velkou část příjmu a na výměnu topení nemají. Každé zdražení je proto zasáhne naplno, a zhruba 190 tisícům domácností by bez pomoci přitížilo i ETS2.

ETS2 by domácnostem zdražilo vytápění hned od roku 2028, výměna kotle nebo zateplení ale trvá roky. **Pomohou jim proto dvě věci: dlouhodobě investice do výměny zdrojů a renovací, které odstraní příčinu, a krátkodobě most, který jim pomůže platit vyšší účty, než se k nim investice dostanou.** Investice mají i další přínos: skoro všechen plyn i ropu Česko dováží, kdežto izolace i tepelná čerpadla vyrábí řada českých firem, takže peníze za ně zůstanou doma. Na potřebu chránit zranitelné domácnosti při přechodu upozorňuje i Evropská komise,[^ek-chudoba] a [nařízení o Sociálním klimatickém fondu](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023R0955) proto státům na přechodné období dovoluje vyplácet dočasné přímé platby.

**Navrhujeme proto dočasnou měsíční platbu** domácnostem s nízkými příjmy podle toho, čím topí, od 290 do 570 Kč. Za roky 2028–2032 by stála asi 11 miliard korun, zlomek výnosu povolenek. Jak by vypadala, jak ji doručit a jak zaplatit, popisujeme [níže](#jaká-je-rozumná-cesta-pro-česko).

## Co zatím obsahuje český plán?

**Český návrh Sociálního klimatického plánu má jen investiční část, s přímými platbami nepočítá.** Plán je vylučuje[^skp-navrh] s odkazem na dávky,[^davky-pausal] přestože by mohly tvořit až 37,5 % nákladů plánu. Kritizuje to veřejný ochránce práv:[^ochrance] podle něj v plánu „chybí kompenzace pro toto kritické přechodné období“, tedy dobu od zavedení ETS2 do chvíle, než se projeví investice do renovací. Že přímá podpora chybí, považuje za jednu z největších slabin plánu i Centrum pro dopravu a energetiku.[^cde]

**V tomto textu se proto zabýváme hlavně druhou částí, přímými platbami:** proč jsou potřeba, jak by měly vypadat a jak je doručit. **Přesto investiční část plánu nepovažujeme za vyřešenou:** dává málo peněz na výměnu kotlů a necílí na domácnosti na uhlí (viz rámeček níže). Podrobně ji ale nehodnotíme, protože ani dobře nastavená investice se ke všem do roku 2028 nedostane.

{% capture ex_skp %}

První verze plánu, kterou připravilo [Ministerstvo životního prostředí](https://mzp.gov.cz/cz/agenda/prehled-dotaci/socialni-klimaticky-fond), dává peníze do renovací rodinných a bytových domů, stavby dostupných nájemních bytů, přestavby ubytoven, poradenství a veřejné dopravy. Z pohledu dopadů ETS2 má ale několik slabin:

- **Žádný most.** Přímou podporu plán vylučuje s odkazem na dávky. Domácnost na uhlí by ale od roku 2028 platila za vytápění kolem 960 Kč měsíčně navíc dřív, než se k ní renovace dostane.
- **Málo výměn kotlů.** Z 38 800 podpořených rodinných domů má jít jen asi 7 200 o výměnu zdroje vytápění. Zranitelných domácností v domech na uhlí je přitom 51–73 tisíc a na plyn 48–71 tisíc. A hlavně: fond poběží jen do roku 2032. Domy, které se do té doby nevymění, už z něj podporu nedostanou, a v roce 2032 skončí i přímá platba. Výměny proto musí proběhnout v těchto letech, jinak zůstanou nejchudší domácnosti s dražším uhlím a plynem bez pomoci.
- **Výměny necílí na palivo.** Renovace cílí na příjem a energetickou třídu domu, ne na to, čím se v něm topí. U investice to přitom jde: starý kotel na uhlí se při výměně fyzicky odstraní. Podporu tak může dostat i domácnost, které by zavedení ETS2 účty skoro nezvýšilo, třeba v domě, kde se topí dřevem.
- **Nájemní byty pomohou až za roky.** Nové nájemní byty do fondu patří: nabízejí bydlení tam, kde se renovace nevyplatí. Program na ně dává 560 milionů eur, převážně jako zvýhodněný úvěr, který se do programu vrací. Zranitelným domácnostem ale pomohou až po dostavbě, ne v prvních letech ETS2.
- **Doprava neřeší okamžitý dopad.** Investice do veřejné a poptávkové dopravy jsou podle [Centra pro dopravu a energetiku](https://www.cde-org.cz/media/object/2884/skf_analyza_04_2026.docx.pdf) dlouhodobé a zranitelní na jejich účinek mohou čekat roky. CDE se také ptá, zda nákup bezemisních autobusů opravdu míří na dopravní chudobu.
- **Chybí analýza dopadů.** Plán pracuje jen s průměrnou domácností. Kdo zaplatí nejvíc a kde žije, neřeší.

{% endcapture %}
{% include expander.html name="skp" label="Na okraj: Co obsahuje návrh českého Sociálního klimatického plánu?" content=ex_skp %}

## Proč nestačí jen investice?

**Cenový signál funguje, jen když na něj domácnost může reagovat.** ETS2 má lidi přimět k přechodu na čistší vytápění. Domácnost bez úspor a bez přístupu k úvěru ale kotel nevymění, ani když uhlí zdraží. Skoro polovina zranitelných domácností si podle šetření nemůže dovolit ani neočekávaný výdaj 15 600 Kč; na tepelné čerpadlo nebo zateplení za stovky tisíc korun si tak sama neušetří.[^silc] Pro ni je vyšší cena jen vyšší účet, dokud se k ní investice nedostanou.

**Výměna zdroje a renovace odstraní příčinu natrvalo, nejchudší ale potřebují víc než dotaci:** celou úhradu, žádné předfinancování a poradce, který je výměnou provede. Pomoci může i výhodná a předvídatelná sazba elektřiny pro tepelná čerpadla. Že se výměna zdroje a zateplení za dobu životnosti často vyplatí, ukazuje naše [Analýza opatření pro dekarbonizaci domácností](/studie/2026-analyza-opatreni-domacnosti). Nejchudším ale chybějí peníze na začátku.

{% capture ex_investice %}

<span id="vymena-zdarma"></span>**Výměna zdroje a renovace** odstraní příčinu natrvalo. Nejchudší ale nemají na spoluúčast ani na předfinancování a často nezvládnou papíry. Česká Nová zelená úsporám Light jim sice platí výměnu i předem, pomáhá ale hlavně těm, kdo si se žádostí poradí sami.[^nzu-light] Rakousko a Slovinsko proto nejchudším platí celou výměnu a domácnost na místě navštíví energetický poradce: v Rakousku z dotačního úřadu spolkové země, ve Slovinsku ze státní sítě ENSVET. Slovinsko navíc stanovuje maximální ceny zařízení.[^at-si] Taková podpora potřebuje cenové stropy a kontrolu, jinak přitáhne podvodníky, jak ukázalo Polsko.[^pl-podvody] Část domácností navíc nechce zdroj, který jim může někdo vypnout. Pro ně je reálnou cestou přechod z uhlí na dřevo nebo pelety, v domech bez rozvodů i výměna kamen. Podpora by s tím měla počítat, ne jen s tepelnými čerpadly, a hradit i rozvody a radiátory.

Přechod podporuje i cena elektřiny. Česko už má zvláštní sazbu elektřiny pro tepelná čerpadla s nízkým tarifem 22 hodin denně. V nízkém tarifu stojí distribuce zlomek běžné ceny a megawatthodina elektřiny vychází zhruba o třetinu levněji než v běžné sazbě ([ceník ČEZ 2026](https://www.cez.cz/webpublic/file/edee/ceniky/moo_ele_cez_online_na_1_rok_01012026_01012026.pdf)). Taková sazba přechod urychluje ([Regulatory Assistance Project, 2025](https://www.raponline.org/wp-content/uploads/2025/10/RAP-press-release-making-electricity-cheaper.pdf)) a je důležité ji zachovat. Nejde jen o výši sazby, ale i o její předvídatelnost. Když v roce 2022 vyletěly ceny energií, musela vláda zastropovat cenu elektřiny pro všechny domácnosti ([vláda, 2022](https://uv.gov.cz/assets/media-centrum/aktualne/PREZENTACE_STROP_FINAL.pdf)). Kdo zvažuje přechod na tepelné čerpadlo, potřebuje vědět, že ho podobná krize nezaskočí víc než souseda s plynovým kotlem.

{% endcapture %}
{% include expander.html name="investice" label="Na okraj: Jak pomoci s výměnou zdroje a co dělají Rakousko a Slovinsko" content=ex_investice %}

I dobře nastavené investice ale potřebují roky, než se dostanou ke všem. Do té doby je potřeba most.

## Proč právě přímé platby?

Na přechodné období má stát v zásadě pět možností:

1. **Nedělat nic.** Náklad by nesly domácnosti, které se mu nemohou vyhnout, a rostl by tlak na odklad nebo oslabení ETS2. Důchody se sice valorizují o inflaci, takže část zdražení se důchodcům vrátí sama. ETS2 by ale podle odhadu České národní banky zvedlo ceny jen asi o 1 %,[^cnb-infl], kdežto zranitelným domácnostem s důchodcem by zdražení vytápění vzalo 1,8 % příjmu. Valorizace by jim tak vrátila jen asi polovinu, a to s ročním zpožděním.[^silc]
2. **Plošné kompenzace.** Návrh PAQ Research a CVF zvyšuje slevu na poplatníka a paušál k dávkám na bydlení a důchodcům počítá s automatickou valorizací důchodů o inflaci, kterou by ETS2 vyvolalo. Je jednoduchý, využívá existující systémy a sleduje i jiné cíle, například nižší zdanění práce s nízkými příjmy. Od roku 2029 by dosáhl skoro na všechny zranitelné domácnosti, ale dal by jim v průměru jen asi 300 Kč měsíčně, protože sleva i valorizace jdou všem stejně, bez ohledu na to, čím topí. Domácnostem na uhlí by dal asi 300 Kč při zdražení kolem 960 Kč. Důchodcům by tak pomohl až od roku 2029, kdy přijde valorizace; v roce 2028 by důchodci bez práce dostali něco, jen pokud pobírají dávku na bydlení. Naše platba by jim pomohla už od roku 2028. Nové výdaje by za roky 2028–2032 stály asi 38 miliard, cílená platba asi 11 miliard ([srovnání níže](#jak-si-stojí-návrh-paq-research-a-cvf)).
3. **Reálná alternativa: vyšší sleva na dani a příplatek k důchodu, ale jen pro chudší domácnosti, které topí uhlím nebo plynem.** Pracující by dostali vyšší slevu přes zaměstnavatele, důchodci příplatek od ČSSZ. Výhodou je, že stát by použil cesty, které už má. Pracujícím s nízkým výdělkem by ale sleva pomohla, jen kdyby se to, co nevyčerpají, doplácelo jako daňový bonus, protože skoro žádnou daň neplatí.[^paq-sleva] Doklad o topení by stejně musel přinést každý a asi 11 % zranitelných domácností, kde nikdo nepracuje ani nepobírá důchod, by stejně musely žádat.[^silc] Peníze by tak došly ke stejným lidem jako naše platba, jen přes výplatu a důchod místo zvláštní dávky. Pokud by to pro stát bylo jednodušší, je to plnohodnotná varianta.
4. **Zásahy do cen.** Stropy nebo nižší DPH na paliva se zavádějí nejsnáz, ale cenový signál oslabují nejvíc. Maďarsko zavedlo plošný cenový strop:[^hu-rekk] stát domácnostem garantoval nízkou regulovanou cenu plynu a elektřiny a rozdíl proti tržní ceně doplácel. Bylo to drahé a domácnosti topící dřevem nebo uhlím z toho neměly nic.
5. **Cílená přímá platba podle paliva.** Pomůže hned, signál neoslabí a stojí zlomek výnosu z povolenek. Vyplatit by ji šlo i cestou z bodu 3.

**Platba signál neoslabuje.** Pevná částka nezávisí na tom, kolik domácnost spálí. Každá ušetřená tuna uhlí nebo kubík plynu se jí proto vyplatí stejně jako bez platby. Peníze jí jen pomohou zaplatit účty, dokud nevymění zdroj. Proto navrhujeme platbu pevnou podle paliva a typu bydlení, ne slevu na palivu.

**Dočasná a postupně klesající.** Platba by šla dva roky v plné výši, pak by každý rok klesla o čtvrtinu a po roce 2032 by skončila. Domácnostem s důchodcem by se od roku 2029 snížila o valorizaci důchodu: ETS2 by podle odhadu České národní banky zvýšilo ceny asi o 1 % a o tolik by vzrostly i důchody, v průměru asi o 320 Kč měsíčně na domácnost. Domácnost dopředu ví, že ochrana končí a že se vyplatí využít podporu na výměnu zdroje. O nároku by rozhodovalo, čím domácnost topila při zavedení ETS2 v roce 2028, takže přechod na čistší zdroj by platbu neukončil a výměnu by netrestal. Domácnost, která kotel vymění dřív, si platbu ponechá a navíc ušetří na účtech.

**Pro stát malá částka, pro chudé domácnosti velký rozdíl.** Asi 4,7 mld. Kč v prvním roce, pak méně, za celé období 2028–2032 asi 11 mld. Kč, je zlomek výnosu z povolenek a v porovnání s cenovými šoky posledních let je to málo. Pro rodinu v domě na uhlí s příjmem kolem 30 tisíc měsíčně ale jde asi o 3 % příjmu.

Domácnosti přitom platí povolenky už dnes, v ceně elektřiny a tepla z velkých tepláren v ETS1, a kompenzaci za ně nedostávají. Na rozdíl od ETS1 ale pravidla ETS2 s přímými platbami ze Sociálního klimatického fondu výslovně počítají.

**Kdo by platbu dostal?** Hlavně důchodci a pracující s nízkými příjmy v domech na uhlí a plyn: víc než polovina zranitelných domácností s nárokem má důchodce, skoro třetina jen pracující, domácností bez práce i důchodu je asi desetina.[^silc] Platba by jim jen vracela část toho, o co by je připravilo ETS2.

## Jak peníze doručit?

**Nejlépe fungují platby, o které není nutné žádat.** Británie posílá slevu automaticky příjemcům příjmově testovaných dávek,[^uk-whd] Francie podle daňových dat.[^fr-cheque] Česko má podobný kanál v superdávce,[^superdavka] která už počítá s energetickým paušálem i se zvláštní částkou na tuhá paliva a vláda je může zvýšit nařízením.[^narizeni-pausal] Dávky ale čerpá málokdo z těch, kdo na ně mají nárok: příspěvek na bydlení jen čtvrtina oprávněných domácností a i z domácností ohrožených chudobou jen zhruba polovina pobírá aspoň jednu z dávek, které nahradila superdávka.[^necerpani]

Aby platba došla ke správným domácnostem, musí stát u každé znát tři věci: příjem domácnosti, zda ji ETS2 zasáhne, a kam poslat peníze. Dnes nezná spolehlivě ani jednu.

{% capture ex_data %}

| Co je potřeba | Co stát má | Proč to nestačí |
|---|---|---|
| Příjem domácnosti | Příjmy jednotlivců u finanční správy, ČSSZ a Úřadu práce | Neví, kdo s kým žije. Chybí lidé bez zdanitelných příjmů a bez dávek. |
| Kde domácnost bydlí | Trvalý pobyt v registru obyvatel, typ domu v RÚIAN | Trvalý pobyt je k adrese domu, ne bytu, protože registr bytů stát nemá. Podle sčítání 2021 navíc asi 8 % lidí bydlí v jiné obci, než kde mají trvalý pobyt. ([ČSÚ, 2025](https://csu.gov.cz/docs/107508/3141b8b4-14de-61f7-20a8-17e7bd78cce7/17101025.pdf?version=1.0), 7,6 % osob) Katastr zná vlastníka, ne obyvatele. |
| Čím domácnost topí | Údaj o vytápění v RÚIAN, doklady o kontrole kotlů | Údaj v RÚIAN bývá neúplný nebo zastaralý. |
| Kam poslat peníze | Účty příjemců důchodů a dávek | Centrální evidence bankovních účtů neexistuje. |
{: .table .tabulka-vlevo}

**Proč je propojování dat tak těžké:**

- **Stát nemá pojem domácnosti.** Registr obyvatel eviduje jednotlivce a jejich adresu, ale ne, kdo s kým hospodaří. Superdávka to řeší tak, že společně posuzované osoby uvede žadatel v žádosti; bez žádosti to stát nezjistí. Adresa je místo domu, byty v domě registr nerozlišuje. ([zákon o základních registrech](https://www.zakonyprolidi.cz/cs/2009-111))
- **Každý úřad zná člověka pod jiným identifikátorem.** Základní registry používají pro každou agendu jiný identifikátor (AIFO), propojit údaje dvou úřadů jde jen přes převodník identifikátorů a jen tam, kde to výslovně dovoluje zákon. Sdílení přes propojený datový fond spravuje [Digitální a informační agentura](https://dia.gov.cz).
- **Daňová data chrání mlčenlivost.** Finanční správa může údaje z daňových přiznání předat jinému úřadu jen tam, kde to zákon výslovně umožňuje. ([daňový řád](https://www.zakonyprolidi.cz/cs/2009-280), § 52 a násl.) Podobně jsou chráněná data ČSSZ a Úřadu práce.
- **Úřady nevědí, čím kdo topí.** Takový údaj v žádném použitelném státním registru není.

**Co to znamená pro platbu:** nic z toho ji neznemožňuje, jen to musí řešit zákon, který ji zavede. Aby ČSSZ mohla přidat platbu k důchodu a Úřad práce ověřit příjem bez dokladů od žadatele, musí zákon výslovně dovolit, aby si úřady potřebné údaje předaly. Jinak by je musela nosit sama domácnost a o platbu by jich požádalo méně. Údaj o vytápění ale žádný úřad nemá, ten domácnost doloží vždy.

{% endcapture %}
{% include expander.html name="data-statu" label="Na okraj: Co stát o domácnostech ví a proč je těžké data propojit" content=ex_data %}

Když údaj chybí, musí si domácnost zažádat sama. Jednoduchou podporu ale lidé čerpají: jednorázový příspěvek 5 000 Kč na dítě z roku 2022 dostalo přes 80 % oprávněných dětí.[^prispevek-5000] Pomohly k tomu čtyři věci. Hranice příjmu 1 milion Kč ročně vyřadila jen bohaté, takže většina rodin na první pohled věděla, že nárok má. Rodinám s přídavkem na dítě přišel automaticky z dat, která stát už měl. Ostatní vyplnili krátkou žádost online nebo s občankou na úřadě a příjem jen čestně prohlásili, stát ho mohl ověřit dodatečně. A o příspěvku všichni věděli.

U platby za vytápění to tak snadné nebude: údaj o tom, čím kdo topí, stát nemá, takže ho automaticky poslat nejde a doklad o palivu musí domácnost přinést sama. Ostatní by ale mohlo fungovat stejně: příjem čestným prohlášením, jeden doklad o palivu jednou na celé období a srozumitelná hranice nároku. Protože platba s příjmem postupně klesá, měl by stát nabídnout jednoduchou kalkulačku, ve které si domácnost podle příjmu a paliva hned spočítá, kolik dostane. Ze zranitelných domácností podle našeho výpočtu pobírá dávky na bydlení jen 18 %, v rodinných domech na uhlí jen 7 %.[^silc]

## Jak to dělají jinde?

{% capture ex_zahranici %}

| Země | Nástroj | Plošná, nebo cílená? | Jak se pozná nárok | Musí se žádat? | Výsledek |
|---|---|---|---|---|---|
| **Rakousko** | Klimabonus 2022–2024, 145–290 eur ročně (asi 3 500–7 000 Kč) | **plošná**, všem obyvatelům, výše podle regionu | Hlavní bydliště z registru obyvatel, účet od finanční správy | Ne | Přes 90 % převodem, ostatní poukázka poštou. Stál přes 4,1 mld. eur (asi 100 mld. Kč), víc než vynesla uhlíková daň. Zrušen kvůli rozpočtu. |
| **Francie** | chèque énergie, 48–277 eur ročně (asi 1 200–6 700 Kč) | **cílená podle příjmu**, asi pětina domácností | Příjem z daňových údajů, adresa z daně z bydlení | Do roku 2023 ne | Čerpání 84 %. Po zrušení daně z bydlení stát přišel o adresy, musí se žádat a čerpání kleslo na odhadem 3–12 %. |
| **Španělsko** | bono social térmico, od 50 eur (asi 1 200 Kč) podle klimatické zóny | **cílená**, příjemci sociálního tarifu | Automaticky příjemci sociálního tarifu elektřiny | Ne | Funguje automaticky, ale jen pro ty, kdo si dřív požádali o sociální tarif. |
| **Irsko** | Fuel Allowance, 38 eur (asi 920 Kč) týdně po 28 týdnů | **cílená**, test příjmu | Senioři s testem příjmu, příjemci vybraných dávek | Jednou | Vyplácí se s dávkami, každý rok bez nové žádosti. |
| **Polsko** | dodatek węglowy 2022, jednorázově 3 000 zł (asi 16 500 Kč), bez příjmového testu; jiná paliva měla vlastní příspěvek (pelety 3 000, topný olej 2 000, dřevo 1 000, LPG 500 zł) | **cílená podle paliva**, bez testu příjmu | Uhlí zapsané v registru zdrojů tepla | Ano, na obci | Registr si domácnosti vyplňovaly samy, platila proto jen přiznání do 11. 8. 2022. Obce kotle namátkově kontrolovaly. |
| **Německo** | Klimageld, zatím nevyplácený | **plošná** (plán) | Daňové číslo a účet | Ne (plán) | Systém pro přímé platby se staví od roku 2021 a stále není hotový. Účet je evidovaný jen u 16 z 86 mil. daňových čísel. |
{: .table .tabulka-vlevo}

Plošné platby narazily na peníze nebo na chybějící systém: rakouská byla zrušena kvůli rozpočtu, německá se po letech stále nevyplácí. Cílené fungují tam, kde stát údaj o nároku už má (Francie do roku 2023, Španělsko, Irsko).

Zdroje: [Klimabonusgesetz](https://gesetzefinden.at/bundesrecht/bundesgesetze/klibg), [ORF](https://orf.at/stories/3366925/), [ORF](https://orf.at/stories/3293206/), [vienna.at](https://www.vienna.at/klimabonus-faellt-weg-pendler-erhalten-neuen-steuer-ausgleich/9323774), [Hellowatt](https://www.hellowatt.fr/blog/fin-versement-automatique-cheque-energie/), [Consumo Responde](https://www.consumoresponde.es/artículos/el_bono_social_termico), [gov.ie](https://www.gov.ie/fuelallowance), [Infor](https://www.infor.pl/prawo/nowosci-prawne/5578929,Koniec-ze-zmiana-deklaracji-w-CEEB-aby-dostac-dodatek-weglowy.html), [gov.pl](https://www.gov.pl/attachment/6e7dd744-9419-4a2f-bcc7-6b06ae6dd7c1), [Murator: příspěvek na jiná paliva](https://muratordom.pl/prawo/formalnosci-budowlane/ustawa-o-wsparciu-dla-odbiorcow-ciepla-przyjeta-przez-rzad-kto-dostanie-doplate-do-ogrzewania-aa-qavY-pQGp-vDXU.html), [Murator](https://muratordom.pl/prawo/formalnosci-budowlane/zlozyles-wniosek-o-3000-zl-dodatku-weglowego-urzednicy-przyjda-i-sprawdza-czy-na-pewno-palisz-weglem-aa-fKHc-nTQT-1dHk.html), [Bundestag](https://www.bundestag.de/presse/hib/kurzmeldungen-1183566).

**Rakousko po Klimabonusu** přímou náhradu pro domácnosti nezavedlo. Ztrojnásobí daňový odpočet pro dojíždějící, z něhož by nejbohatší pětina dostala asi 250 mil. eur a nejchudší asi 20 mil. ([vienna.at](https://www.vienna.at/vcoe-kritik-an-verdreifachung-von-pendlereuro/9458621)). Plošná daňová úleva tak skončí hlavně u domácností s vyššími příjmy.

{% endcapture %}
{% include expander.html name="zahranici" label="Na okraj: Přímé platby v šesti zemích" content=ex_zahranici %}

**Poučení:**

1. **Automatická výplata všem funguje, ale je drahá.** Rakousko ji zrušilo kvůli rozpočtu.
2. **Automatické cílení funguje, když stát spojí příjem s bydlištěm.** Francie měla vysoké čerpání, dokud tuto vazbu neztratila.
3. **Navázání na existující dávku je levné, ale převezme její nízké čerpání.**
4. **Nárok podle paliva na žádost vede k obcházení.** Rozhodný den musí být známý od začátku a data o palivu musí být taková, která domácnost nemůže sama změnit. Česká kontrola kotle tuto podmínku splňuje aspoň zčásti: dělá ji technik na skutečném kotli, ne domácnost sama ve formuláři jako v polském registru. Uhlí od dřeva ale neodliší ([víc níže](#jaká-je-rozumná-cesta-pro-česko)).

## Jaká je rozumná cesta pro Česko?

Žádný nástroj sám nestačí. Přímá platba pomůže hned, ale dům na uhlí zůstane domem na uhlí. Výměna zdroje pomůže natrvalo, ale trvá roky.

**Proč platba nemíří přímo na zranitelné domácnosti?** Zranitelnost, jak ji měříme v [textu o tom, kdo pomoc potřebuje](/explainery/ets2-zranitelne-domacnosti) (domácnost ve spodních třech desetinách podle příjmu, které by ETS2 zdražilo topení aspoň o 1 % příjmu), stát ověřit neumí: nezná spotřebu domácností, a tedy ani to, o kolik by jim ETS2 topení zdražilo. Taková podmínka by navíc trestala úspory, protože kdo by ušetřil, ztratil by nárok. Pravidlo proto stojí na tom, co ověřit jde: na příjmu a hlavním zdroji vytápění. **Oprávněných domácností je tak víc než zranitelných:** platbu by dostalo asi 1,1 milionu domácností s nízkými příjmy, které topí uhlím, dřevem, plynem nebo teplem z menší výtopny. Mezi nimi je asi 170 tisíc zranitelných, skoro devět desetin všech zranitelných domácností. Zbytek peněz dostanou domácnosti, kterým ETS2 topení také zdraží, jen mají vyšší příjem nebo je zdražení stojí méně než 1 % příjmu, a domy na dřevo, kterým ho nezdraží.[^silc] Zranitelným domácnostem by tak šla asi pětina peněz. To je cena za pravidlo, které stát dokáže ověřit a které přitom dosáhne skoro na všechny, kdo pomoc potřebují.

**Kdo platbu nedostane:** domácnosti, které hlavně topí elektřinou (přímotopy, elektrokotel), tepelným čerpadlem a byty na teple z velké teplárny v ETS1. ETS2 by jim hlavní zdroj vytápění nezdražilo. Domy s kotlem na dřevo nebo pelety platbu dostanou, protože kotel neprozradí, co se v něm pálí (víc níže).

**Nárok by měly jen domácnosti s nízkými a nižšími středními příjmy a platba by s rostoucím příjmem plynule klesala, bez ostré hranice.** Plnou by dostaly nejchudší tři desetiny domácností podle příjmu přepočteného na velikost domácnosti, pak by klesala až k nule u domácností s prostředním příjmem.[^taper] Nikdo by tak nepřišel o celou platbu kvůli pár korunám příjmu navíc. Jednotlivec s čistým příjmem do zhruba 30 tis. Kč měsíčně by dostal celou platbu, od 35 tis. Kč nic. U páru jsou hranice 50 a 59 tis. Kč, u čtyřčlenné rodiny s dětmi do 13 let 80 a 94 tis. Kč (vše v příjmech roku 2028).[^silc]

**Výše platby** by se lišila podle paliva a typu bydlení:

| | plyn | tuhá paliva | teplo ze zdroje v ETS2 |
|---|---|---|---|
| rodinný dům | 470 Kč | 500 Kč | – |
| byt | 360 Kč | – | 290 Kč, z uhelné výtopny 570 Kč |
{: .table .tabulka-vlevo}

Částky jsou měsíční. U plynu a tepla odpovídají průměrnému zdražení hlavního zdroje vytápění zranitelných domácností v dané skupině, u tuhých paliv je to jednotná částka (víc níže). Benzín a naftu platba nevyrovnává. Kdyby o platbu požádali všichni oprávnění, stála by v plné výši 4,7 mld. Kč ročně, dostalo by ji 88 % zranitelných domácností a typické zranitelné domácnosti by pokryla 83 % zdražení vytápění, za celé období 2028–2032 asi 63 %.[^typ] **Ne všichni oprávnění ale o platbu požádají.** Nárok by šlo doložit nejsnáz příjemcům dávek na bydlení, o jejichž bydlení a topení úřad práce už často ví. Hůř důchodcům, kteří by doklad o topení nesli na Českou správu sociálního zabezpečení, a nejhůř ostatním, kteří by o platbu žádali na úřadu práce zvlášť. Kdyby požádali všichni příjemci dávek na bydlení, 85 % důchodců a 60 % ostatních oprávněných, stála by platba v roce 2028 asi 3,6 mld. Kč místo 4,7 mld. a dostalo by ji 70 % zranitelných domácností místo 88 %.[^cerpani] I to je spíš optimistický předpoklad. Na tom, jak snadno půjde nárok doložit, proto záleží skoro stejně jako na výši platby. **Platba by se řídila jen hlavním zdrojem vytápění**, protože ten jde doložit. Zbylých 12 % zranitelných (asi 24 tisíc) by proto nedostalo nic. Většina z nich topí hlavně elektřinou nebo teplem z velké teplárny a ETS2 by jim zdražilo jen plyn nebo uhlí, které používají vedle hlavního zdroje, například na vaření, ohřev vody nebo přitápění. Asi 8–12 tisíc topí zakázaným kotlem (víc níže).[^silc]

**Proč by dům na dřevo dostal stejně jako dům na uhlí?** Úřad nepozná, co kdo v kotli pálí. Kontrola kotle i revize komína zapisují zařízení, ne palivo, a kotel na tuhá paliva spálí uhlí i dřevo. Typ kotle nepomůže: uhlí pálí i část domácností s automatickým nebo zplyňovacím kotlem a třetina všech domácností s kotlem pálí obojí.[^kotle] Platba se proto řídí kotlem, ne palivem: každý dům s nízkým příjmem a legálním kotlem na tuhá paliva dostane 500 Kč měsíčně. **Peníze přitom nejdou mimo cíl.** Dřevem topí spíš chudší domácnosti: třetina z nich patří k 30 % nejchudších, u domů na plyn je to čtvrtina a u domů s tepelným čerpadlem pětina.[^silc]

**Neplatí tím stát za uhlí? Ne.** Částka je nižší než zdražení uhlí: průměrné zdražení u zranitelných domů na uhlí je asi 940 Kč měsíčně a plná platba by ho v prvním roce vyrovnala zhruba z poloviny (51 %). Započtou-li se i domy se sníženou platbou nebo zakázaným kotlem, je to 41 %. Zbytek je motivace k přechodu. Kdo přejde na dřevo nebo jiný zdroj, platbu si nechá a ušetří. Platba mu jen dává čas přechod zvládnout, což je důležité hlavně pro starší lidi, pro které je sekat a skladovat dřevo těžké. Částku 500 Kč jsme zvolili mezi průměrným zdražením všech domů s kotlem s plným nárokem (270 Kč, většina topí hlavně dřevem) a zranitelných domů s kotlem (900 Kč). Čestné prohlášení o palivu by nepomohlo, protože co kdo pálí, se zpětně ověřit nedá.

**Platbu by nedostal dům se zakázaným kotlem. Stát by u něj měl přednostně zajistit výměnu.** Od září 2024 je zakázaný provoz kotlů 1. a 2. emisní třídy a kotlů bez doložené třídy. Při kontrole takový kotel neprojde, a platbu by proto nedostal ani dům, který jím topí. Těsně před zákazem jich podle Ministerstva životního prostředí topilo asi 150 tisíc, novější odhady z roku 2026 uvádějí 100–150 tisíc, a obce je kontrolují hlavně na udání.[^zakaz-kotlu] Platit za provoz zakázaného kotle by nedávalo smysl. Podmínka navíc dává domácnostem další důvod zákaz dodržet. Zasáhla by ale i chudé domy na uhlí, které na výměnu nemají. Ty by proto místo platby měly dostat přednostně výměnu zdroje zdarma s poradcem ([víc výše](#vymena-zdarma)). Hrubým odhadem má zakázaný kotel asi pětina domů na uhlí a čtvrtina domů na dřevo. Platbu by tak nedostalo asi 35–115 tisíc domácností, které by na ni jinak měly nárok, z toho asi 5–16 tisíc zranitelných. Náklad platby to snižuje z 5,2 na 4,6–5,0 mld. Kč ročně.[^zakaz-odhad]

**Domácnost s plynem by nemohla vykázat uhlí.** Má-li dům kotel na tuhá paliva i plyn, mohl by doložit kontrolu kotle a získat vyšší částku pro uhlí. Úřad by proto doklad porovnal s registrem odběrných míst plynu u operátora trhu (OTE): kdo odebírá plyn víc než na vaření, dostane částku pro plyn.

Platbu by stát doplnil do Sociálního klimatického plánu a navýšení zaplatil z výnosů z dražeb povolenek ETS2 ([víc níže](#financovani)).

**Proč platbu nedostanou byty na teple z velkých tepláren?** Velké teplárny jsou v systému povolenek od roku 2005,[^eu-ets] ETS2 by jejich teplo nezdražilo. Jejich zákazníci sice povolenky v ceně tepla platí už dnes, teplárny ale část povolenek pro teplo domácnostem dostávají zdarma.[^teplo-povolenky] Nařízení o fondu navíc přímou podporu příjmu omezuje na přímý dopad ETS2,[^skf] takže by ji celou musel platit stát. Domácnostem na teple z velkých tepláren lépe pomohou dávky na bydlení a renovace bytových domů, se kterými plán počítá. Odchod samotných tepláren od uhlí navíc podporují desítky miliard z Modernizačního fondu ([program HEAT](https://sfzp.gov.cz/dotace-a-pujcky/modernizacni-fond/)), což jejich zákazníky ochrání před dalším zdražováním povolenek ETS1.

**Byty na teple z menších výtopen** si zdroj samy vyměnit nemohou, o něm rozhoduje provozovatel výtopny. Platba by pro ně byla mostem přes cenový šok při zavedení ETS2, ne k výměně vlastního kotle. Pevná částka přitom zachovává důvod šetřit teplem. Zdroj tepla by potvrdil jeho dodavatel. **Částka by se řídila tím, čím výtopna topí.** Uhelná výtopna vypouští na každý gigajoule tepla asi dvakrát víc CO₂ než plynová, a ETS2 by její teplo zdražilo zhruba dvakrát víc. Byty na teple z výtopny, která topí aspoň z poloviny uhlím, by proto dostaly 570 Kč, ostatní 290 Kč. Palivo každé výtopny hlásí její provozovatel Energetickému regulačnímu úřadu, takže domácnost nemusí nic dokládat. Jde o 53 míst dodávky se 4 % tepla z malých zdrojů. Výtopny, které topí hlavně biomasou, by ETS2 zdražilo asi o 20 Kč měsíčně, platbu proto nedostanou.[^eru-pasma] Dlouhodobě je chrání dávky na bydlení, které počítají se skutečnými náklady na bydlení, a zateplení domu.

**Navrhujeme tři kanály podle toho, co už stát o domácnosti ví:**

**1. Příjemci dávek na bydlení: vyšší energetický paušál**

- Příjem i bydlení mají ověřené a superdávka už počítá s energetickým paušálem i se zvláštní částkou na tuhá paliva. Platbu by stačilo přidat k paušálu, vláda ho může zvýšit nařízením.[^narizeni-pausal]
- **Dosah je ale malý:** dávky na bydlení pobírá jen 18 % zranitelných domácností.

**2. Domácnosti s důchodcem: jednou doložit palivo, pak automaticky s důchodem**

- Dvě třetiny zranitelných domácností v rodinných domech mají v domácnosti důchodce. Právě pro starší lidi je opakovaná žádost největší bariéra.
- ČSSZ by vyplácela dočasný příplatek k důchodu, oddělený od valorizace. Jen tak by byl dočasný a šel by platit ze Sociálního klimatického fondu.
- Výše příplatku by závisela na příjmu celé domácnosti a s rostoucím příjmem by plynule klesala, jak je popsáno výše. To vyžaduje spojit důchod s příjmy ostatních osob na stejné adrese, tedy výjimku z ochrany dat popsané výše.
- **ČSSZ neví, čím kdo topí.** Typ domu by šel zjistit z registru adres, palivo ne. Důchodce by proto jednou doložil palivo stejným dokladem jako ostatní žadatelé a dál by platba chodila s důchodem sama. Bez dokladu by stát musel platit všem stejně: domácnost na tuhá paliva by dostala méně, než by ji ETS2 stálo, a domácnost s tepelným čerpadlem peníze, které nepotřebuje.

**3. Ostatní domácnosti: jednoduchá žádost s velkou kampaní**

- **Příjem by si ověřil úřad sám** z dat finanční správy, ČSSZ a Úřadu práce se souhlasem žadatele. Většina domácností by tak nic nedokládala. Od dubna 2026 navíc zaměstnavatelé hlásí státu každý měsíc všechny příjmy zaměstnanců včetně dohod ([jednotné měsíční hlášení](https://mpsv.gov.cz/firmam-odlehci-administrativa-a-stat-ziska-lepsi-data-jednotne-mesicni-hlaseni-startuje-1-dubna-2026)). Úřad tak bude mít aktuální údaje o příjmech zaměstnanců. Doložit by je musely jen domácnosti s jinými příjmy, například živnostníci.
- **Když propojení dat nebude včas hotové, lze začít čestným prohlášením.** Tak fungoval jednorázový příspěvek 5 000 Kč na dítě z roku 2022 (viz výše). Zavádění superdávky ukazuje, že propojení dat úřadů může trvat. Ověření z dat státu by proto mohlo prohlášení nahradit až později.
- **Domácnost by doložila jen palivo:** vyúčtování plynu (je na něm odběrné místo a spotřeba, takže data od distributorů nejsou potřeba), doklad o kontrole kotle na tuhá paliva (u kamen, kde se kontrola kotle nedělá, zpráva kominíka o kontrole komína, která podle vyhlášky uvádí druh paliva i připojený spotřebič[^kominik]), nebo potvrzení od SVJ, družstva či dodavatele tepla. Doklad by stačil jednou na celé období 2028–2032, změnu zdroje by domácnost jen nahlásila.
- **Kampaň a pomoc obcí:** pro lidi, kteří online žádost sami nezvládnou, by pomohli sociální pracovníci obcí, kontaktní místa a energetické poradny.
- **Riziko:** i s kampaní si část oprávněných nezažádá. Ve Francii po přechodu na žádost kleslo čerpání z 84 % na odhadem 3–12 %.[^hellowatt]

**Nestačila by superdávka a důchody?** Nestačila. Čerpání superdávky jde zvýšit, třeba kampaní nebo automatickým prodloužením bez nového dokládání, a mělo by se o to usilovat.[^necerpani] Ani při plném čerpání by ale nepomohla všem. Zranitelných domácností, kde nikdo nepobírá starobní ani invalidní důchod, je 95 tisíc. Na superdávku dosáhne jen domácnost, které po zaplacení bydlení zbude méně než životní minimum. To splňuje 32 % z nich, tedy 31 tisíc. Ostatní mají nízký příjem, ale přesto nad hranicí superdávky. Typicky jde o pracující rodiny v rodinném domě, kterým by ETS2 zdražilo topení. Bez třetího kanálu by nedostaly nic.[^superdavka-narok]


Platba by byla dočasná a klesala by podle předem známého plánu: v letech 2028 a 2029 plná, pak by každý rok klesla o čtvrtinu (75, 50 a 25 %) a po roce 2032 by skončila. Domácnost by tak věděla, kolik a jak dlouho dostane, a měla by čas vyměnit zdroj, na což jí plán dává investice. Přechod na čistší zdroj by platbu neukončil. **Platba by se nesměla započítávat do příjmu pro jiné dávky**, hlavně pro dávku státní sociální pomoci (superdávku). Jinak by ji stát domácnosti druhou rukou zase vzal. **Platba by také neměla být postižitelná exekucí**, podobně jako dávky sociální pomoci, jinak by u zadlužených domácností místo na topení skončila u věřitelů. Výše by se odvíjela od skutečné ceny povolenky: kdyby byla vyšší než 61 eur za tunu, platba by se úměrně zvýšila. Od roku 2029 by se domácnostem s důchodcem platba snížila o valorizaci důchodu, kterou by vyvolala vyšší inflace kvůli ETS2 (v průměru asi 320 Kč měsíčně); dohromady by tak dostaly zhruba stejně jako ostatní. Za roky 2028–2032 by platba stála asi 11 mld. Kč, kdyby o ni požádali všichni oprávnění.

<script type="application/json" id="graf-prubeh-data">{{ site.data.ets2.prubeh_platby | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-prubeh"
    title="Platba by po dvou letech každý rok klesla o čtvrtinu"
    caption="Náklad cílené platby, mld. Kč ročně; pod rokem výše platby proti plné, základní scénář"
    alt="Náklad cílené platby v letech 2028–2032: 4,7, 2,9, 1,9, 1,1 a 0,5 mld. Kč"
    source='výpočet IDEA při CERGE-EI z <a href="https://csu.gov.cz/zivotni-podminky">ČSÚ EU-SILC 2025</a>; náklad počítá s tím, že o platbu požádají všichni oprávnění; od roku 2029 je u domácností s důchodcem snížená o valorizaci důchodu vyvolanou ETS2.'
%}

Vedle platby:

- **Dlouhodobě výměna zdroje a zateplení**, nejvíc v rodinných domech na uhlí, s plnou úhradou pro nejchudší, bez předfinancování, s poradcem a kontrolou cen i práce. Hranici zranitelnosti z naší analýzy by šlo použít i jako kritérium pro tyto dotace, například pro nárok na plnou úhradu výměny. Podporu renovací lze posílit i v SO ORP, které [naše mapa](/explainery/ets2-zranitelne-domacnosti#mapa-chudoby) ukazuje jako nejohroženější.
- **Platby by postupně ubývaly, investice přibývaly.**

Výměnu zdroje ani zateplení přitom v bytě nájemník sám nezařídí, rozhoduje majitel domu nebo společenství vlastníků. Pro nájemníky proto zůstává platba hlavní pomocí déle. Nájemníků je mezi energeticky chudými velká část a dotační programy na ně zatím skoro nedosáhnou; jak motivovat majitele nájemních domů k renovaci, je otázka nad rámec tohoto textu.

Vedle peněz může být stejně velkou překážkou kapacita. Polsko ani Irsko nenarazily na nedostatek dotací, ale na nedostatek firem, poradců a kontroly;[^demagog] irské domácnosti čekají na plně hrazenou renovaci kolem dvou let.[^ie-cekani] Síť poradců, cenové stropy a ověřování nároku by proto bylo potřeba připravit předem. Obce, které své lidi znají nejlíp, přitom už dnes nemají dost lidí ani na stávající agendu. Poradce by proto měl platit plán ze Sociálního klimatického fondu, ne rozpočet obcí.

## Kde na to vzít?
{: #financovani}

**Peníze by byly.** Čeští dodavatelé paliv by za roky 2028–2032 museli nakoupit povolenky ETS2 zhruba za 160 miliard korun bez DPH a promítli by je do cen paliv: domácnosti asi 29 miliard za vytápění, osobní auta asi 72 miliard, nákladní doprava 48 miliard a obchody, kanceláře a úřady 11 miliard za vytápění budov. EU by vydražila jen tolik povolenek, kolik dovoluje strop, a ten každý rok klesá. Kdyby emise v EU klesaly pomaleji než strop, povolenky by zdražily a lidé i firmy by spalovali méně. Počítáme proto s tím, že by Česko mělo na emisích EU stejný podíl jako dnes. Rozdělení mezi domácnosti, dopravu a služby odhadujeme podle emisí v roce 2024.[^emise-2024] Analýza PwC pro Ministerstvo životního prostředí[^pwc] počítá s nižší cenou povolenky a odhaduje výnos 154–205 miliard za roky 2027–2032, podobný řád vychází i z evropského odhadu Transport & Environment (2025).[^te]

**Veřejné rozpočty by navíc vybraly DPH.** Z vyšších cen paliv by domácnosti za roky 2028–2032 zaplatily asi 12,5 miliardy korun DPH, zhruba 2,5 miliardy ročně.[^dph] To je víc, než by za stejné období stála celá naše přímá platba (8–11 miliard podle toho, kolik oprávněných by o ni požádalo), a nejde o peníze z fondu, takže se na ně nevztahují jeho pravidla.

Výnos by šel dvěma cestami:

- **Sociální klimatický fond.** Platil by se z dražeb v celé EU. Česko z něj může za roky 2026–2032 dostat až 1,56 miliardy eur,[^skf] při kurzu 24,2 Kč za euro, který Česká národní banka čeká pro rok 2028,[^cnb] asi 38 miliard korun. Nejméně čtvrtinu plánu musí stát doplatit ze svého rozpočtu, celkem tak jde zhruba o 50 miliard. Nařízení sice pro odklad ETS2 kvůli vysokým cenám energií počítá s menším fondem, ETS2 se ale odložilo jiným nařízením[^odklad] a fond podle Evropské komise zůstává stejný.[^eprs] Přímé platby smějí tvořit nejvýš 37,5 % celkových nákladů plánu[^skf] a měly by být dočasné a postupně klesat,[^oeil] zbytek musí jít na investice. Čeští odběratelé paliv by přitom platili podle podílu Česka na emisích ETS2 v EU (asi 2,55 % v roce 2024), Česko by z dražeb dostalo 2,48 % a z fondu 2,40 %. Jiným státům by tak připadlo asi 6 miliard, kolem 3,5 % plateb; téměř všechny peníze by zůstaly v Česku.
- **Ostatní výnosy z dražeb** by šly rovnou do státního rozpočtu, za roky 2028–2032 asi 119 miliard korun. Česko by dostalo podíl z povolenek vydražených v celé EU podle svých emisí v letech 2016–2018. Stát je musí použít na klimatická a sociální opatření, přednostně na zmírnění sociálních dopadů ETS2.[^smernice-ets] Jde například o renovace budov, čistší vytápění a modernizaci tepláren, veřejnou dopravu a bezemisní vozidla nebo přímou podporu domácností s nízkými a středními příjmy. Přímou podporu z nich směrnice o ETS dovoluje bez pevného limitu,[^smernice-ets] pokud míří na domácnosti s nízkými příjmy.

<script type="application/json" id="graf-tok-data">{{ site.data.ets2.tok_penez | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-tok"
    title="Po Sociálním klimatickém plánu a přímých platbách by státu zůstalo 103–106 mld. Kč"
    caption="Celkem za roky 2028–2032: kdo by zaplatil povolenky a DPH z nich, kam by peníze šly a na co podle našeho návrhu. U Sociálního klimatického fondu celá alokace, šedě je DPH."
    alt="Tok peněz z povolenek ETS2: kdo platí, kam jde výnos a na co by šel"
    source='platby za povolenky (uzel Povolenky ETS2, bez DPH) = povolenky ETS2 vydražené v EU × podíl Česka na emisích ETS2 v EU v roce 2024 (2,55 %; předpokládáme, že by se emise v EU cenou povolenek srovnaly se stropem a podíl Česka se nezměnil) × 61 € za tunu × kurz, rozdělené podle emisí v sektorech ETS2 v roce 2024 (<a href="https://ec.europa.eu/eurostat/databrowser/view/env_air_gge/default/table">inventura emisí, Eurostat</a>), bez menších průmyslových provozů; DPH = 21 % z plateb domácností za povolenky ve vytápění a v pohonných hmotách (u osobních aut jen podíl domácností, asi 43 %; zbytek platí firmy, které si DPH odečtou. Podíl = zdražení pohonných hmot domácností podle Statistiky rodinných účtů 2025 bez DPH / platby za povolenky z emisí osobních aut a motocyklů, obojí v roce 2028; spíš dolní odhad, protože domácnosti v šetření výdaje za pohonné hmoty spíš podhlašují), bez účelové vazby; dělí se mezi stát (63,84 %), obce (25,93 %) a kraje (10,23 %) podle zákona o rozpočtovém určení daní ve znění od roku 2026 (<a href="https://financnisprava.gov.cz/assets/cs/prilohy/d-kraje-a-obce/Schema_rozpoctoveho_urceni_dani_2026.pdf">schéma RUD 2026, Finanční správa</a>); šedá část státního rozpočtu = státní podíl DPH; bubliny = co by ve státním rozpočtu zůstalo po plánu a přímých platbách, horní jen z povolenek, dolní i se státním podílem DPH; rozpětí podle čerpání přímých plateb; na zbytek výnosu by se vztahoval čl. 30d odst. 6 směrnice o ETS, který nevyžaduje, aby šlo o výdaje navíc; výnos rozpočtu je účelově vázaný na klimatická a sociální opatření (směrnice o ETS, čl. 30d odst. 6); fond pro Česko (asi 38 mld. Kč) pokrývá roky 2026–2032 a Česko by z něj dostávalo 2,40 % ze všech zdrojů (nařízení o Sociálním klimatickém fondu, příloha II): za rok 2026 z výnosu 50 milionů povolenek ETS1 (směrnice o ETS, čl. 10a odst. 8b, a nařízení 2026/667, čl. 2; strop 4 mld. €), za rok 2027 ze stropu 10,9 mld. € (čl. 30d odst. 4), který by se zaplatil z dřívějšího prodeje povolenek ETS2: dražby by začaly už v roce 2027, prodával by se v nich ale objem prvního roku 2028 v rámci stropu, a v letech 2027–2028 by se pro fond vydražilo 450 milionů povolenek (<a href="https://eur-lex.europa.eu/eli/reg_del/2026/787/oj/ces">nařízení v přenesené pravomoci (EU) 2026/787</a>, čl. 8 odst. 5 a čl. 13 odst. 5); povolenky pro fond se ze stropu odečítají dřív, než se zbytek rozdělí státům (směrnice o ETS, čl. 30d odst. 3–5), proto graf vede tok za rok 2027 z povolenek ETS2, a za roky 2028–2032 z dražeb ETS2 (stropy 10,5, 10,3, 10,1, 9,8 a 9,4 mld. €); z dražeb 2028–2032 by čeští odběratelé platili podle podílu Česka na emisích ETS2 v EU (2,55 %), Česko by dostalo 2,40 % fondu a 2,48 % ostatního výnosu (podle emisí v letech 2016–2018), rozdíl asi 6 mld. Kč by připadl ostatním státům; výnos rozpočtu = český podíl z dražeb v rámci stropu ETS2 (strop 2027 podle rozhodnutí Komise 2024/2951, od 2028 pokles o 5,38 % výchozí hodnoty ročně), mínus fond včetně tranše za rok 2027 (<a href="http://data.europa.eu/eli/dir/2023/959/oj">směrnice o ETS</a>, čl. 30c a 30d). Návrh plánu MŽP podle <a href="https://mzp.gov.cz/system/files/2025-10/Kulaty%CC%81%20stu%CC%8Al%20dopady%20ETS2%20PWC-2.pdf">PwC pro MŽP (2025)</a>; fond a limit přímých plateb podle <a href="https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023R0955">nařízení o Sociálním klimatickém fondu</a>, čl. 8 a příloha II; kurz 24,2 Kč/€ (<a href="https://www.cnb.cz/cs/menova-politika/prognoza/">ČNB</a>); přímé platby výpočet Fakt o klimatu: dva roky plná výše, pak pokles o čtvrtinu ročně, od roku 2029 u domácností s důchodcem snížená o valorizaci důchodu vyvolanou ETS2; rozpětí 8–11 mld. Kč podle čerpání: horní mez, kdyby o ni požádali všichni oprávnění, dolní, kdyby požádali všichni s dávkou na bydlení, 85 % důchodců a 60 % ostatních.'
%}

**Proč by část peněz odešla jiným státům.** Výnos z dražeb se mezi státy dělí podle emisí v letech 2016–2018, kdy Česko vypouštělo 2,48 % emisí ETS2 v EU. V letech 2020–2024 to bylo stabilně kolem 2,55 %, platili by tedy čeští odběratelé o něco víc, než by stát dostal. Za stabilním podílem jsou ale dva opačné trendy. Emise ze silniční dopravy v Česku za roky 2014–2024 vzrostly o čtvrtinu a jejich podíl na emisích EU stoupl z 2,2 na 2,7 %; inventura počítá emise podle paliva prodaného v Česku, takže do nich patří i zahraniční kamiony a auta, které tu kvůli nižším cenám tankují.[^tranzit] Emise z vytápění domácností naopak po výměně kotlů a během energetické krize klesly o 40 % a jejich podíl klesl z 2,8 na 2,3 %. Kdyby doprava dál rostla a vytápění už neklesalo, podíl Česka by se zvýšil a jiným státům by odtékalo víc. Menší část, asi miliarda, by odtekla přes Sociální klimatický fond. Ten dělí peníze podle chudoby na venkově, nedoplatků za energie a příjmů v paritě kupní síly. Česko má nejnižší chudobu v EU, jeho domácnosti platí účty za energie spolehlivě a příjmy má blízko průměru, a tak z fondu dostane 2,40 %, o něco méně, než kolik do něj čeští odběratelé zaplatí. Klíč se dojednal v letech 2022–2023 a výhodnější podíl pro Česko v něm není; víc dostanou hlavně Polsko, Rumunsko, Maďarsko a Bulharsko.[^skf-klic]
{: .callout}

**Jak by se přímá platba zaplatila: dvě cesty, volba je politická.** Platba nemusí jít na úkor renovací ani dopravy. Peníze by se našly v obou případech: z výnosů z dražeb ETS2 by i po zaplacení plánu zbývalo kolem 100 miliard. Evropská část fondu je pro Česko pevná částka, takže platba by státní rozpočet stála stejně, ať by byla v plánu, nebo mimo něj. Evropských peněz by tím nepřibylo. Obě cesty se liší pravidly:

| | V Sociálním klimatickém plánu | Mimo plán, přímo z výnosů ETS2 |
|---|---|---|
| **Kdo zaplatí** | stát z výnosů ETS2 (plán by se rozšířil, investice by zůstaly, jak je navrhlo Ministerstvo životního prostředí) | stát z výnosů ETS2 |
| **Limit pro přímé platby** | nejvýš 37,5 % nákladů plánu, platba by tvořila zhruba pětinu | bez limitu |
| **Komu a na co** | jen dočasně a jen na přímý dopad ETS2 | podle rozhodnutí státu, výnos je ale vázaný na klimatická a sociální opatření |
| **Jak dlouho** | nejdéle do roku 2032 | i po roce 2032, kdyby to bylo potřeba |
| **Kdo dohlíží** | Evropská komise, peníze uvolňuje podle splnění cílů zapsaných v plánu | Parlament při schvalování rozpočtu |
| **Hlavní výhoda** | pevné ukotvení, platbu je těžší potichu zrušit | pružnost, změnit ji jde rychleji |
{: .table .tabulka-vlevo}

V obou případech by platbu vyplácel stát přes ČSSZ a Úřad práce, kanály popsané výše. Pokud by měla být v plánu, musí ji plán obsahovat jako dočasnou přímou podporu příjmu. Dnešní návrh plánu ji nemá.

{% capture ex_skf %}

Fond vznikl spolu s ETS2, aby zdražení paliv nedopadlo nejvíc na ty, kdo se mu nemohou vyhnout. Členské státy z něj mají v letech 2026–2032 dostávat peníze na podporu zranitelných domácností a malých firem: na zateplení, výměnu zdrojů, čistší dopravu i dočasné přímé platby. Protože se start ETS2 posunul na rok 2028, chybí fondu na začátku příjmy z dražeb. EU je chce [překlenout dřívějším prodejem povolenek ETS2](https://carbonmarketwatch.org/wp-content/uploads/2026/01/20260105_CMW-feedback-on-ETS2-early-auctioning.pdf). Každý stát k tomu přidává nejméně čtvrtinu z vlastních zdrojů a musí předložit plán, jak peníze použije. Víc o fondu i o využití výnosů z ETS2 v našem [vysvětlení emisních povolenek ETS2](https://faktaoklimatu.cz/explainery/emisni-povolenky-ets-2#soci%C3%A1ln%C3%AD-klimatick%C3%BD-fond-a-dal%C5%A1%C3%AD-vyu%C5%BEit%C3%AD-v%C3%BDnos%C5%AF).

{% endcapture %}
{% include expander.html name="skf" label="Kontext: Co je Sociální klimatický fond?" content=ex_skf %}

Ze samotného fondu by peníze na pomoc zranitelným domácnostem stačily jen zčásti. Pro představu, kolik by stály jednotlivé kroky ročně:

- cílená platba podle paliva a typu bydlení (návrh výše): asi 4,7 miliardy;
- výměna zdrojů ve všech 63 tisících zranitelných domech na uhlí do roku 2032: 3,8–5,0 miliardy, za celé období 2028–2032 tedy zhruba 19–25 miliard;
- síť poradců, kteří domácnostem pomohou s výměnou: asi čtvrt miliardy.

Rozhoduje tedy, komu peníze půjdou. Pokud by se část výnosů vracela cíleně, mohla by pokrýt většinu zdražení nejzranitelnějších domácností a zbytek by mohl jít na výměnu zdrojů, které jim účty sníží natrvalo.

Všechny tyto odhady předpokládají, že ETS2 začne platit v roce 2028. Pokud by se jeho zavedení odložilo nebo změnilo, posunul by se i výnos a načasování peněz z fondu.

## Jak si stojí návrh PAQ Research a CVF?

[PAQ Research a Centrum pro veřejné finance (2026)](https://www.paqresearch.cz/content/files/2026/03/PAQ-CVF_ETS2.pdf) navrhují kompenzovat ETS2 třemi opatřeními:

- **zvýšení slevy na poplatníka** o 1 200 Kč ročně pro všechny pracující, s náklady 5,9 mld. Kč ročně,
- **automatická valorizace důchodů** o inflaci vyvolanou ETS2, kterou započítávají jako součást kompenzace (podle nich 5,5 mld. Kč ročně); nejde o nový výdaj a přišla by až od roku 2029,[^paq-naklady]
- **zvýšení energetického paušálu o 20 %** pro příjemce dávek na bydlení.

Výhodou návrhu je jednoduchost: využívá existující systémy, nevyžaduje nová data a nikoho nevynechá jen proto, že stát neví, čím topí. Sleduje přitom víc cílů než jen kompenzaci ETS2. Vyšší sleva na poplatníka snižuje zdanění práce s nízkými příjmy, což je legitimní cíl sám o sobě.

**Plošná i cílená kompenzace mají své výhody a mezi nimi je potřeba volit.** Plošná je jednoduchá, dosáhne skoro na všechny a nespoléhá na data o palivu. Cílená dá za stejné peníze víc těm, koho ETS2 zasáhne nejvíc, potřebuje ale doklad o palivu a část oprávněných si o ni nezažádá. Pokud je cílem právě ochránit domácnosti, které nemohou přejít na čistší topení, vychází podle našeho výpočtu lépe cílená platba. Plošný návrh má z tohoto pohledu slabiny, které shrnujeme pod srovnáním.

<script type="application/json" id="graf-kompenzace-data">{{ site.data.ets2.kompenzace | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-kompenzace"
    title="Cílená platba by za menší peníze pomohla víc zranitelným domácnostem"
    caption="Pravidla přímé platby v základním scénáři: kolik by stála a kolik procent zdražení topení by pokryla typické zranitelné domácnosti, v letech plné výše"
    alt="Pravidla přímé platby: náklad proti tomu, kolik procent zdražení topení by pokryla typické zranitelné domácnosti"
    source='výpočet IDEA při CERGE-EI z <a href="https://ec.europa.eu/eurostat/web/microdata/european-union-statistics-on-income-and-living-conditions">EU-SILC 2025</a>; návrh PAQ a CVF podle <a href="https://www.paqresearch.cz/content/files/2026/03/PAQ-CVF_ETS2.pdf">PAQ Research a CVF (2026)</a>.'
%}

| | Návrh PAQ a CVF | Náš návrh |
|---|---|---|
| Kdo dostane peníze | každý pracující a důchodce | domácnosti s nízkými příjmy, které topí uhlím, plynem nebo teplem z menší výtopny |
| Kolik měsíčně | 100 Kč na pracujícího; důchodcům od roku 2029 automatická valorizace | 290–570 Kč na domácnost podle paliva |
| Nové výdaje | 7,5 mld. Kč každý rok, za roky 2028–2032 asi 38 mld. Kč (valorizace přijde i bez návrhu) | 3,6–4,7 mld. Kč v roce 2028, pak klesá; za roky 2028–2032 asi 8–11 mld. Kč |
| Zranitelná domácnost dostane v průměru (2028) | asi 150 Kč, na uhlí 130 Kč (od roku 2029 s valorizací asi 300 a 300 Kč) | asi 300–380 Kč, na uhlí 320–410 Kč |
| Peníze dostane zranitelných domácností (2028) | 50 %, od roku 2029 s valorizací 97 % | 70–88 % |
{: .table .tabulka-vlevo}

U našeho návrhu platí vyšší čísla, když o platbu požádají všichni oprávnění, nižší při spíš optimistickém čerpání: všichni příjemci dávek na bydlení, 85 % důchodců a 60 % ostatních.[^cerpani] U návrhu PAQ a CVF se žádat nemusí: sleva na dani a valorizace přijdou automaticky a příplatek k paušálu dostanou ti, kdo už dávku na bydlení pobírají.

<script type="application/json" id="graf-castky-data">{{ site.data.ets2.castky | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-castky"
    title="Plošný návrh dá zranitelným málo, nejméně těm na uhlí"
    caption="Průměr na zranitelnou domácnost, Kč měsíčně v roce 2028, základní scénář"
    alt="Zdražení vytápění zranitelných domácností a průměrná částka, kterou by dostaly z návrhu PAQ a CVF a z našeho návrhu"
    source='výpočet IDEA při CERGE-EI z <a href="https://csu.gov.cz/zivotni-podminky">ČSÚ EU-SILC 2025</a>; návrh PAQ a CVF podle <a href="https://www.paqresearch.cz/content/files/2026/03/PAQ-CVF_ETS2.pdf">PAQ Research a CVF (2026)</a>. Průměr zahrnuje i domácnosti, které by nedostaly nic.'
%}

Kdyby šlo uhlí od dřeva odlišit a domy na dřevo platbu nedostaly, stál by náš návrh 3,8 mld. Kč ročně, za roky 2028–2032 asi 9 mld. Kč.

Srovnání má jednu výhradu: návrh PAQ a CVF kompenzuje i benzín a naftu, my hodnotíme jen vytápění. Slevu na poplatníka v našem modelu dostane každý, kdo měl příjem ze zaměstnání nebo podnikání.

Zdroj: [EU-SILC 2025](https://ec.europa.eu/eurostat/web/microdata/european-union-statistics-on-income-and-living-conditions), výpočet IDEA při CERGE-EI. Valorizace je rozpočítaná na všechny důchodce se stejným úhrnem jako v návrhu.

1. **Peníze se rozprostřou na všechny.** Sleva na dani jde všem pracujícím, valorizace všem důchodcům. Zranitelné domácnosti by tak od roku 2029 dostaly v průměru jen asi 300 Kč měsíčně.
2. **Domácnostem na uhlí by pomohl nejméně.** Domácnostem v rodinných domech na uhlí by ETS2 zdražilo vytápění kolem 960 Kč měsíčně, návrh by jim dal v roce 2028 asi 130 Kč a od roku 2029 asi 300 Kč měsíčně. Sleva na dani i valorizace jsou stejné bez ohledu na to, čím domácnost topí.
3. **Cílená část dosáhne jen na menšinu.** Energetický paušál dostanou jen příjemci dávek na bydlení, tedy 18 % zranitelných.
4. **Sleva a valorizace dohromady dosáhnou skoro na všechny, ale dají málo.** Samotná sleva na poplatníka by minula 63 % zranitelných domácností, protože v nich nikdo nepracuje; většinou jde o důchodce. Spolu s valorizací důchodů a vyšším paušálem k dávkám na bydlení dostane od roku 2029 aspoň něco 97 % zranitelných, v průměru ale jen asi 300 Kč měsíčně, zatímco zdražení vytápění je kolem 590 Kč. V roce 2028, než přijde valorizace, by něco dostala jen polovina z nich. Částka nezávisí na tom, čím domácnost topí, takže nejvíc chybí v domech na uhlí.[^silc]

{% capture ex_statni %}

| Kdo | Co by mohl prozkoumat |
|---|---|
| **MPSV a ČSSZ** | Zda jde vyplácet dočasný příplatek k důchodu odděleně od valorizace a jak spojit důchod s příjmy ostatních osob v domácnosti |
| **MPSV a Úřad práce** | Jak by vypadala jednoduchá online žádost, u které úřad ověří příjem sám a žadatel doloží jen palivo; jakou kapacitu by kontrola dokladů vyžadovala |
| **Digitální a informační agentura** | Jak přes propojený datový fond a převodník identifikátorů zpřístupnit Úřadu práce a ČSSZ příjmová data potřebná pro tento účel, a jaký zákonný titul je k tomu potřeba |
| **MF a Generální finanční ředitelství** | Za jakých podmínek by šlo se souhlasem žadatele předat údaje z daňových přiznání pro ověření příjmu |
| **ČSÚ** | Jak moc se trvalý pobyt v registru obyvatel liší od skutečného bydlení (porovnání se sčítáním 2021), zvlášť pro rodinné domy a byty |
| **MŽP** | Zda zavést centrální evidenci kontrol kotlů na tuhá paliva s typem paliva; jak zapsat platbu do Sociálního klimatického plánu jako přímou podporu příjmu |
| **ERÚ** | Které cenové lokality tepla používají zdroj na plyn nebo uhlí mimo ETS1, aby šlo ověřit potvrzení od dodavatelů tepla |
| **Obce s rozšířenou působností a kraje** | Jak by sociální pracovníci a kontaktní místa pomáhali se žádostmi; zda by kraje mohly využít seznamy z kotlíkových dotací, aby domácnosti, které už vyměnily kotel, o platbu nepřišly |
{: .table .tabulka-vlevo}

{% endcapture %}
{% include expander.html name="statni-sprava" label="Na okraj: Co může státní správa prozkoumat" content=ex_statni %}


## Poznámky a zdroje

[^skp-navrh]: Ministerstvo životního prostředí, [první verze Sociálního klimatického plánu](https://mzp.gov.cz/system/files/2026-01/OFDE-prvni_verze_SKP_pro_MPR-20251218.docx) (18. 12. 2025).
[^zakaz-kotlu]: Zákon č. 201/2012 Sb., o ochraně ovzduší; pokuta až 50 tisíc Kč, i opakovaně. Počet podle [MŽP (květen 2024)](https://mzp.gov.cz/sites/mzp.cz/files/tiskove-zpravy/TK_20.05.2024_Kotle.pdf), ke kontrolám [sdělení MŽP (listopad 2025)](https://mzp.gov.cz/system/files/2025-11/OOO-Sdeleni_kontrola_kotlu-20251107.pdf).

[^zakaz-odhad]: V roce 2022 topilo 316 tisíc kotlů 1. a 2. třídy, z toho 196 tisíc prohořívacích a 120 tisíc odhořívacích ([Lyčka, TZB-info 2023](https://vytapeni.tzb-info.cz/vytapime-pevnymi-palivy/25102-kolik-malych-kotlu-na-pevna-paliva-vytapi-nase-domacnosti)), k zákazu v září 2024 asi 150 tisíc (MŽP), novější odhady z roku 2026 uvádějí 100–150 tisíc. Horní hranice rozpětí odpovídá 150 tisícům, dolní 100 tisícům; v hlavním výpočtu počítáme se 150 tisíci. Předpokládáme, že obou typů ubylo stejně, a na uhlí a biomasu je dělíme podle paliva u daného typu kotle: asi 58 tisíc zakázaných kotlů na uhlí (18 % ze všech) a 92 tisíc na biomasu (26 % ze všech). Předpokládáme také, že zakázané kotle mají chudší domácnosti stejně často jako ostatní. Odpovídá tomu i stáří kotlů: ruční kotel na tuhá paliva pořízený před rokem 2014 (od té doby se smějí prodávat jen kotle 3. třídy a vyšší) má 52 % domácností s kotlem ve spodních třech desetinách podle příjmu a 48 % ostatních. Novější odhady počtu zakázaných kotlů: asi 100 tisíc ([oEnergetice, květen 2026](https://oenergetice.cz/energetika-v-cr/cesi-dal-pouzivaji-100000-starych-kotlu-v-lete-podle-vyrobcu-vymeny-zrychli)) a 140–150 tisíc jako hlavní zdroj vytápění ([oEnergetice, duben 2026](https://oenergetice.cz/teplarenstvi/k-vymene-stale-zbyva-az-150-tisic-kotlu-firmy-cekaji-napor-po-lete)), oba podle výrobců a asociací. Náš odhad z počtu kotlů v roce 2022 (Lyčka) a prodejů kotlů v letech 2023–2025 ([MPO, Kotle na tuhá paliva 2025](https://mpo.gov.cz/assets/cz/energetika/statistika/tuha-paliva/2026/4/Kotle-na-tuha-paliva_publikace_2025.pdf)): na konci roku 2025 asi 150–250 tisíc kotlů 1. a 2. třídy, v roce 2028 asi 60–200 tisíc.

[^eru-pasma]: [ERÚ, Výsledné ceny tepelné energie 2024](https://eru.gov.cz/vysledne-ceny-tepelne-energie-v-cr-2024), podíl paliv a výkon cenových lokalit; zdroje do 20 MW. Emise na GJ dodaného tepla: plynové a smíšené výtopny asi 72 kg CO₂, uhelné asi 135 kg, výtopny hlavně na biomase asi 5 kg. Částka pásma je průměrné zdražení tepla zranitelných domácností přepočtené poměrem emisí; výpočet Fakt o klimatu.

[^kotle]: Z asi 620 tisíc domácností s kotlem na tuhá paliva pálí 33 % uhlí i biomasu, 19 % jen uhlí a 44 % jen biomasu. Uhlí pálí i 80 % domácností s automatickým kotlem a 31 % se zplyňovacím. Odhad počtu kotlů podle typu: [Lyčka, TZB-info 2023](https://vytapeni.tzb-info.cz/vytapime-pevnymi-palivy/25102-kolik-malych-kotlu-na-pevna-paliva-vytapi-nase-domacnosti). Statistika MPO sleduje jen prodeje kotlů podle typu, ne kotle v provozu ani palivo, které v nich domácnosti pálí ([MPO, Kotle na tuhá paliva 2025](https://mpo.gov.cz/assets/cz/energetika/statistika/tuha-paliva/2026/4/Kotle-na-tuha-paliva_publikace_2025.pdf)).

[^nzu-light]: Nárok mají příjemci superdávky nebo domácnosti do 3. decilu příjmu v domech energetické třídy E–G; zateplení nejvýš 250 tisíc Kč, zdroj tepla 150 tisíc Kč. Podpora je pevná částka podle druhu opatření, dražší řešení si domácnost doplatí, a před žádostí potřebuje renovační pas od odborníka. V letech 2023–2024 program vyplatil 8,3 mld. Kč asi 72 tisícům domácností. ([výzva NZÚ Light 2026](https://novazelenausporam.cz/files/documents/storage/2026/05/29/1780047505_ModFond-výzva_housenerg_1-2026_NZÚLight.pdf), [závazné pokyny](https://novazelenausporam.cz/files/documents/storage/2026/06/25/1782380299_NZU26_Light_RD_1.aktualizace_2026-06-24.pdf), [MŽP](https://mzp.gov.cz/sites/default/files/tiskove-zpravy/NZU_Light_2024.pdf))

[^at-si]: [Sauber Heizen für Alle](https://www.umweltfoerderung.at/fileadmin/user_upload/umweltfoerderung/private/sauber_heizen_fuer_alle/SHFA2026_Infoblatt.pdf) (Rakousko), [ZERO 500](https://zero500.ekosklad.si/uploads/5b300c08-5c34-4700-a3cf-018ce424ed34/Javni-poziv-ZERO-500.pdf) (Slovinsko).

[^pl-podvody]: [Demagog.org.pl](https://demagog.org.pl/analizy_i_raporty/spor-o-program-czyste-powietrze-jest-lepiej-czy-gorzej/) o programu Czyste Powietrze.

[^kominik]: [Vyhláška č. 34/2016 Sb.](https://www.zakonyprolidi.cz/cs/2016-34), o čištění, kontrole a revizi spalinové cesty, příloha 3 (vzor zprávy: „druh paliva a druh, typ, provedení a výkon připojeného spotřebiče paliv“). U spotřebičů na pevná paliva se kontrola provádí jednou ročně (příloha 2). Jako u kontroly kotle ale nemusí odlišit uhlí od dřeva.
[^paq-naklady]: PAQ a CVF (2026, tab. 3.1) uvádějí náklad celkem 13,0 mld. Kč ročně: sleva na poplatníka 5,93 mld., energetický paušál pro všechna paliva 1,51 mld. a valorizace důchodů 5,54 mld. Jejich nové výdaje (sleva a paušál, 7,4 mld. ročně) se s naším výpočtem (7,5 mld.) shodují. Valorizaci do nákladu nepočítáme, protože by proběhla i bez návrhu; započítáváme ji jen do toho, kolik zdražení se domácnostem pokryje. Náš odhad valorizace (asi 8,3 mld. ročně od roku 2029) je vyšší, protože počítáme s cenou povolenky 61 € místo 55 € a se všemi důchody, kterých se valorizace týká (starobní, invalidní i pozůstalostní, včetně pracujících důchodců), kdežto PAQ a CVF jen se starobními důchody.
[^paq-sleva]: PAQ Research, [Oprava nespravedlnosti ve zdanění práce může nízkopříjmovým domácnostem ušetřit 1 400 Kč ročně](https://www.paqresearch.cz/post/oprava-nespravedlnosti-ve-zdaneni-prace-muze-nizkoprijmovym-domacnostem-usetrit-1-400-kc-rocne/).
[^cnb-infl]: Česká národní banka, [Dopady zavedení systému emisních povolenek EU ETS 2](https://www.cnb.cz/cs/menova-politika/zpravy-o-menove-politice/boxy-a-clanky/Dopady-zavedeni-systemu-emisnich-povolenek-EU-ETS-2), Zpráva o měnové politice, léto 2025: 0,9 procentního bodu při ceně povolenky 57 € za tunu; přepočteno na 61 € asi 1 %.
[^ochrance]: Veřejný ochránce práv, [připomínky k první verzi Sociálního klimatického plánu](https://www.ochrance.cz/uploads-import/ESO/57597-2025_soci%C3%A1ln%C3%AD_klimatick%C3%BD_pl%C3%A1n.pdf).
[^cde]: Centrum pro dopravu a energetiku, [Sociální klimatický plán. Co obsahuje a co v něm chybí?](https://www.cde-org.cz/media/object/2884/skf_analyza_04_2026.docx.pdf) (duben 2026).
[^uk-whd]: [GOV.UK, Expanding the Warm Home Discount scheme 2025 to 2026](https://gov.uk/government/consultations/expanding-the-warm-home-discount-scheme-2025-to-2026/expanding-the-warm-home-discount-scheme-2025-to-2026-consultation-document-accessible-webpage).
[^fr-cheque]: [Effy, chèque énergie](https://www.effy.fr/magazine/actualite/cheque-energie-avril-2026) (2026).
[^superdavka]: [Zákon č. 151/2025 Sb., o dávce státní sociální pomoci](https://www.epravo.cz/_dataPublic/sbirky/2025/Sb_2025_151_PZZ.pdf): energetický paušál (§ 32), částka za tuhá paliva 1 500–3 500 Kč měsíčně podle velikosti domácnosti s příjmem do 1,43násobku životního minima (§ 26 odst. 4), její zvýšení nařízením vlády (§ 27).
[^narizeni-pausal]: [Sbírka zákonů 2025, č. 151](https://www.epravo.cz/_dataPublic/sbirky/2025/Sb_2025_151_PZZ.pdf).
[^superdavka-narok]: Přibližný odhad z mikrodat SILC 2025: čistý příjem domácnosti bez dávek na bydlení a přídavku na dítě minus náklady na bydlení, porovnaný s životním minimem domácnosti. Test majetku nejde z dat ověřit a zákon započítává příjem z práce jen zčásti a náklady na bydlení jen do normativu.
[^necerpani]: PAQ Research, [Dávky čerpá jen polovina ohrožených domácností](https://www.paqresearch.cz/post/davky-necerpani/) (9. 4. 2026), z panelu Život k nezaplacení (podzim 2025, 1 930 domácností). Příspěvek na bydlení čerpá 25 % oprávněných domácností, přídavek na dítě 32 %, aspoň jednu ze čtyř dávek nahrazených superdávkou asi 30 % domácností s nárokem na superdávku a zhruba polovina domácností ohrožených chudobou. Jde o odpovědi domácností, ne o úřední data.
[^demagog]: [Demagog.org.pl, spor o program Czyste Powietrze](https://demagog.org.pl/analizy_i_raporty/spor-o-program-czyste-powietrze-jest-lepiej-czy-gorzej/).
[^hu-rekk]: [REKK, policy brief 2026/02](https://rekk.hu/downloads/academic_publications/rekk_policybrief_hu_2026_02.pdf).
[^taper]: Plná platba do horní hranice 3. decilu ekvivalizovaného příjmu domácnosti, pak lineární pokles k nule na hranici 5. decilu (mediánu).
[^silc]: Výpočet IDEA při CERGE-EI z [EU-SILC 2025](https://ec.europa.eu/eurostat/web/microdata/european-union-statistics-on-income-and-living-conditions).
[^teplo-povolenky]: Do roku 2012 dostávaly teplárny povolenky téměř celé zdarma. Od roku 2013 dostávají zdarma povolenky jen na část tepla pro domácnosti, v roce 2013 na 80 % a od roku 2020 na 30 % podle evropského srovnávacího standardu ([směrnice 2003/87/ES, čl. 10a](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:02003L0087-20240301)), zbytek kupují. Do regulované ceny tepla smějí promítnout jen skutečně nakoupené povolenky ([ERÚ](https://eru.gov.cz/sites/default/files/obsah/prilohy/teplo/04_nakup-emisnich-povolenek.pdf)). Podle Teplárenského sdružení tvoří povolenky asi čtvrtinu ceny tepla z uhelných tepláren a asi desetinu z plynových ([prezentace TS ČR](https://www.smocr.cz/Shared/Clanky/17109/hajek-tscr-transformace-tepl.pdf)).
[^prispevek-5000]: Nárok mělo asi 1,6 milionu dětí ([MPSV](https://mpsv.gov.cz/zacal-se-vyplacet-jednorazovy-prispevek-na-dite-pozadat-bude-mozne-od-poloviny-srpna)), stát vyplatil 6,7 mld. Kč ([ČSÚ](https://www.czso.cz/documents/10180/191486277/19002923k3.pdf)), tedy asi 1,34 milionu příspěvků.
[^davky-pausal]: Dávka státní sociální pomoci počítá s náklady na energie hlavně jako s paušálem. Skutečné náklady zohlední jen domácnostem s příjmem do 1,43násobku životního minima, a to nejvýš do 1,2násobku paušálu ([MPSV](https://mpsv.gov.cz/web/cz/informace-o-pomoci-s-naklady-na-bydleni-energie-a-zivobyti)). Zdražení paliv se do dávky proto promítne jen částečně.
[^eu-ets]: [Evropská komise, systém EU pro obchodování s emisemi](https://climate.ec.europa.eu/eu-action/carbon-markets/about-eu-ets_en).
[^hellowatt]: [Hellowatt](https://www.hellowatt.fr/blog/fin-versement-automatique-cheque-energie/).
[^ie-cekani]: [Houses of the Oireachtas, parlamentní otázka](https://www.oireachtas.ie/en/debates/question/2025-04-29/306) (29. 4. 2025).
[^tranzit]: Česká inventura emisí počítá silniční dopravu modelem COPERT z registru vozidel a stanic technické kontroly a spotřebu paliv pak srovná s celostátní statistikou prodeje paliv od Českého statistického úřadu ([národní inventární zpráva ČHMÚ 2023](https://www.chmi.cz/documents/d/chmi.cz/cze_nir-2023-2021_unfccc_allinone_isbn-pdf), kap. 3.2.16.3). Zpráva uvádí, že nižší ceny nafty a benzinu v roce 2017 zvýšily spotřebu, a Česká asociace petrolejářského průmyslu a obchodu přičítá růst spotřeby nafty mimo jiné tranzitní kamionové dopravě, které se v Česku vyplatí tankovat ([ČTK](https://www.ceskenoviny.cz/zpravy/spotreba-pohonnych-hmot-loni-v-cesku-mezirocne-vzrostla-o-dve-procenta/2803250)). ETS2 by se platilo ze stejného paliva, takže část povolenek za dopravu by v ceně nafty zaplatili zahraniční dopravci. Podíl tranzitu na spotřebě nevyčíslujeme.
[^emise-2024]: Eurostat, [inventura emisí skleníkových plynů env_air_gge](https://ec.europa.eu/eurostat/databrowser/view/env_air_gge/default/table).
[^pwc]: PwC pro Ministerstvo životního prostředí, [kulatý stůl k dopadům ETS2](https://mzp.gov.cz/system/files/2025-10/Kulaty%CC%81%20stu%CC%8Al%20dopady%20ETS2%20PWC-2.pdf) (2025).
[^te]: Transport & Environment, [ETS2 implementation report](https://uploads.transportenvironment.org/production/files/ETS2_implementation_report.pdf) (2025).
[^dph]: DPH 21 % z plateb za povolenky, které by domácnosti zaplatily v cenách paliv na vytápění a pohonných hmot (graf níže). U pohonných hmot jen část připadající na domácnosti, asi 43 % plateb za osobní auta podle Statistiky rodinných účtů 2025. Firmy a OSVČ plátci DPH si daň odečtou, proto počítáme jen domácnosti. Úřady, školy, nemocnice a neplátci DPH si ji ale neodečtou, odhad je tedy spíš spodní.
[^cerpani]: Podíly žadatelů v jednotlivých skupinách jsou náš předpoklad, ne výsledek šetření. Za roky 2028–2032 by platba při tomto čerpání stála asi 8 mld. Kč místo 11 mld. Z oprávněných domácností pobírá dávku na bydlení asi 7 %, domácnosti s důchodcem bez dávky tvoří 53 % a ostatní 40 %. Valorizaci důchodů dostanou všichni důchodci bez ohledu na žádost. Ostatní čísla v textu (náklad 4,7 mld. Kč, 88 % zranitelných, pokrytí zdražení) počítají s tím, že požádají všichni oprávnění.
[^skf-klic]: Klíč fondu: [nařízení (EU) 2023/955](https://eur-lex.europa.eu/eli/reg/2023/955/oj), příloha I (data za rok 2019) a příloha II (podíly států). Česko: míra ohrožení chudobou 9,6 % proti 16,3 % v EU, nedoplatky za energie 2,4 % domácností proti 7,0 % v EU (Eurostat, ilc_li02 a ilc_mdes07, 2025); HDP na obyvatele v paritě kupní síly 95 % průměru EU v roce 2019 (Eurostat, prc_ppp_ind). Odtok přes fond: podíl Česka na referenčních emisích ETS2 (2,48 %) minus podíl na fondu (2,40 %) z části fondu placené z dražeb ETS2, výpočet Fakta o klimatu.
[^skf]: [Nařízení (EU) 2023/955 o zřízení Sociálního klimatického fondu](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023R0955).
[^cnb]: ČNB, [prognóza](https://www.cnb.cz/cs/menova-politika/prognoza/).
[^ek-chudoba]: [Doporučení Komise (EU) 2023/2407 o energetické chudobě](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023H2407) (2023).
[^odklad]: [Nařízení (EU) 2026/667](https://eur-lex.europa.eu/eli/reg/2026/667/oj/ces).
[^eprs]: [EPRS, briefing 772878](https://eprs.europarl.europa.eu/EPRS_BRI(2025)772878) (2025). Zákonné maximum fondu zůstává 65 mld. €, protože odklad nařízením (EU) 2026/667 nepřebírá snížení podle čl. 30d odst. 4 směrnice 2003/87/ES. Z ročních stropů dražeb ETS2 na roky 2028–2032 a dvou výnosů z povolenek ETS1 ale vychází zhruba 58 mld. €. Pokud Komise rozdíl nedofinancuje, česká alokace by mohla být až o desetinu nižší.
[^oeil]: [Legislativní observatoř Evropského parlamentu](https://oeil.europarl.europa.eu/oeil/en/document-summary?id=1741138).
[^smernice-ets]: [Směrnice (EU) 2023/959](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023L0959).
[^typ]: Typická domácnost je medián: polovina zranitelných domácností by dostala víc, polovina méně. Počítají se i ty, které by nedostaly nic. Výpočet IDEA při CERGE-EI z EU-SILC 2025, průměr let 2028–2032.
