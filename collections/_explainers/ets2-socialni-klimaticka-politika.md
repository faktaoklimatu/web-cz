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
  Statisíce domácností dávají za energie neúměrně velkou část příjmu a na výměnu topení nemají. Dočasná měsíční platba je ochrání, dokud se k nim nedostane výměna kotle nebo zateplení, které jim dají trvalou odolnost. Za roky 2028–2032 by stála asi 16 miliard korun. Zaplatit ji jde z výnosu evropské povolenky ETS2, který by za stejné období dosáhl zhruba 155 miliard. Jak platbu nastavit, jak ji doručit a v čem se liší od jiných návrhů?
---

{% include tldr.html title="Hlavní zjištění" content="
- **Domácnostem, které na výměnu topení nemají, by pomohla dočasná měsíční platba podle toho, čím topí:** 870 Kč pro rodinný dům na uhlí, 490 Kč na plyn, 340 Kč pro byt s plynovým kotlem a 300 Kč pro byt na teple z menší výtopny. Platba by byla dočasná, most do doby, než se k domácnostem dostane výměna zdroje nebo zateplení: od roku 2030 by klesala a po roce 2032 skončila. Platba by nepodléhala exekuci a nezapočítávala by se do příjmu pro jiné dávky.
- **Platba motivaci k přechodu nesnižuje.** Je to pevná částka, takže každá ušetřená tuna uhlí nebo kubík plynu se domácnosti vyplatí stejně jako bez ní a cenový signál ETS2 zůstává. Postupně klesá, takže domácnost ví, že se vyplatí zdroj vyměnit. A nárok se řídí tím, čím domácnost topila při zavedení ETS2 v roce 2028, takže po výměně kotle platbu neztratí.
- **Platba dává dočasnou ochranu hned, odolnost dá výměna kotle a hlavně zateplení.** ETS2 by zdražilo topení od roku 2028, výměna zdroje ale trvá roky. Platba domácnostem pomůže překlenout dobu, než se k nim investice dostanou.
- **Za roky 2028–2032 by stála asi 16 miliard korun a dostalo by ji asi 1,1 milionu domácností s nízkými příjmy, zhruba 2,7 milionu lidí.** Je to zlomek výnosu z povolenek za stejné období (zhruba 155 miliard). Zranitelným domácnostem by platba pokryla v průměru 85 % zdražení topení. Ze 240 tisíc zranitelných domácností, kterým by ETS2 bez pomoci vzalo aspoň 1 % příjmu, by po platbě nad touto hranicí zůstalo v prvním roce jen 48 tisíc.
- **Těžší než najít peníze je doručit je.** Stát neví, čím kdo topí, ani kdo s kým žije. Navrhujeme proto tři cesty: přidat platbu k dávkám na bydlení, k důchodu a pro ostatní jednoduchou žádost, se kterou pomohou obce.
- **Návrh Sociálního klimatického plánu s přímou pomocí zatím nepočítá**, přestože ji evropská pravidla dovolují. Upozorňuje na to například veřejný ochránce práv nebo Centrum pro dopravu a energetiku. Platbu jde zaplatit z výnosů z dražeb ETS2, v plánu i mimo něj; volba je na politicích.
- **Plošná i cílená pomoc mají své výhody, nejde ale mít obojí najednou.** Plošná kompenzace, jakou navrhují PAQ Research a CVF, je jednoduchá, dosáhne skoro na všechny a sleduje i jiné legitimní cíle, třeba nižší zdanění práce s nízkými příjmy. Za roky 2028–2032 by ale stála asi 66 miliard, zhruba čtyřikrát víc než cílená platba, a nad hranicí zranitelnosti (zdražení aspoň 1 % příjmu) by po ní zůstalo 106 tisíc zranitelných domácností, po cílené platbě v prvním roce 48 tisíc. V průměru by jim pokryla 46 % zdražení topení, cílená platba 85 %. Plošnou kompenzaci navíc nejde platit ze Sociálního klimatického fondu.
" %}

{% include includes-local/ets2-blog/partner-idea.html dil="druhý" %}

## Co by domácnostem pomohlo?

[První díl](/explainery/ets2-zranitelne-domacnosti) ukázal, že statisíce domácností s nízkými příjmy dávají za energie neúměrně velkou část příjmu a na výměnu topení nemají. Každé zdražení je proto zasáhne naplno, a zhruba 240 tisícům domácností by bez pomoci přitížilo i ETS2.

ETS2 by domácnostem zdražilo vytápění hned od roku 2028, výměna kotle nebo zateplení ale trvá roky. **Pomohou jim proto dvě věci: dnes je ochrání platba, odolnost natrvalo dá nové topení a zateplení.** **Dlouhodobě investice** do výměny zdrojů a renovací, které odstraní příčinu, a **krátkodobě most**, který jim pomůže platit vyšší účty, než se k nim investice dostanou. Na potřebu chránit zranitelné domácnosti při přechodu upozorňuje i Evropská komise,[^ek-chudoba] a [nařízení o Sociálním klimatickém fondu](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023R0955) proto státům na přechodné období dovoluje vyplácet dočasné přímé platby.

**Navrhujeme proto dočasnou měsíční platbu** domácnostem s nízkými příjmy podle toho, čím topí, od 300 do 870 Kč. Za roky 2028–2032 by stála asi 16 miliard korun, zlomek z výnosu povolenek. Jak by vypadala, jak ji doručit a jak zaplatit, popisujeme [níže](#jaká-je-rozumná-cesta-pro-česko).

## Co zatím obsahuje český plán?

**Český návrh Sociálního klimatického plánu má jen první část, s přímými platbami nepočítá.** Plán je vylučuje[^skp-navrh] s odkazem na dávky,[^davky-pausal] přestože by mohly tvořit až 37,5 % nákladů plánu. Kritizuje to veřejný ochránce práv:[^ochrance] podle něj v plánu „chybí kompenzace pro toto kritické přechodné období“, tedy dobu od zavedení ETS2 do chvíle, než se projeví investice do renovací. Absenci přímé podpory jako jednu z nejproblematičtějších částí plánu označuje i Centrum pro dopravu a energetiku.[^cde]

**V tomto textu se proto zabýváme hlavně druhou částí, přímými platbami:** proč jsou potřeba, jak by měly vypadat a jak je doručit. **Přesto investiční část plánu nepovažujeme za vyřešenou:** dává málo peněz na výměnu kotlů a necílí na domácnosti na uhlí (viz rámeček níže). Podrobně ji ale nehodnotíme, protože bez mostu na přechodné období nepomůže ani dobře nastavená investice.

{% capture ex_skp %}

První verze plánu, kterou připravilo [Ministerstvo životního prostředí](https://mzp.gov.cz/cz/agenda/prehled-dotaci/socialni-klimaticky-fond), dává peníze do renovací rodinných a bytových domů, stavby dostupných nájemních bytů, přestavby ubytoven, poradenství a veřejné dopravy. Z pohledu dopadů ETS2 má ale několik slabin:

- **Žádný most.** Přímou podporu plán vylučuje s odkazem na dávky. Domácnost na uhlí by ale od roku 2028 platila za vytápění kolem 900 Kč měsíčně navíc dřív, než se k ní renovace dostane.
- **Málo výměn kotlů.** Z 38 800 podpořených rodinných domů má jít jen asi 7 200 o výměnu zdroje vytápění. Zranitelných domácností v domech na uhlí je přitom 55–77 tisíc a na plyn 71–98 tisíc. A hlavně: fond poběží jen do roku 2032. Domy, které se do té doby nevymění, už z něj podporu nedostanou, a v roce 2032 skončí i přímá platba. Výměny proto musí proběhnout v těchto letech, jinak zůstanou nejchudší domácnosti s dražším uhlím a plynem bez pomoci.
- **Výměny necílí na palivo.** Renovace cílí na příjem a energetickou třídu domu, ne na to, čím se v něm topí. U investice to přitom jde: starý kotel na uhlí se při výměně fyzicky odstraní. Podporu tak může dostat i domácnost, které by zavedení ETS2 účty skoro nezvýšilo, třeba v domě, kde se topí dřevem.
- **Nájemní byty pomohou až za roky.** Nové nájemní byty do fondu patří: nabízejí bydlení tam, kde se renovace nevyplatí. Program na ně dává 560 milionů eur, převážně jako zvýhodněný úvěr, který se do programu vrací. Zranitelným domácnostem ale pomohou až po dostavbě, ne v prvních letech ETS2.
- **Doprava neřeší okamžitý dopad.** Investice do veřejné a poptávkové dopravy jsou podle [Centra pro dopravu a energetiku](https://www.cde-org.cz/media/object/2884/skf_analyza_04_2026.docx.pdf) dlouhodobé a zranitelní na jejich účinek můžou čekat roky. CDE se také ptá, zda nákup bezemisních autobusů opravdu míří na dopravní chudobu.
- **Chybí analýza dopadů.** Plán pracuje jen s průměrnou domácností. Kdo zaplatí nejvíc a kde žije, neřeší.

{% endcapture %}
{% include expander.html name="skp" label="Na okraj: Co obsahuje návrh českého Sociálního klimatického plánu?" content=ex_skp %}

## Proč nestačí jen investice?

**Cenový signál funguje, jen když na něj domácnost může reagovat.** ETS2 má lidi přimět k přechodu na čistší vytápění. Domácnost bez úspor a bez přístupu k úvěru ale kotel nevymění, ani když uhlí zdraží. Skoro polovina zranitelných domácností si podle šetření nemůže dovolit ani neočekávaný výdaj 15 600 Kč; na tepelné čerpadlo nebo zateplení za stovky tisíc korun si tak sama neušetří.[^silc] Pro ni je vyšší cena jen vyšší účet, dokud se k ní investice nedostanou.

**Výměna zdroje a renovace odstraní příčinu natrvalo, nejchudší ale potřebují víc než dotaci:** celou úhradu, platbu rovnou firmě a poradce, který je výměnou provede. Pomoci může i výhodná a předvídatelná sazba elektřiny pro tepelná čerpadla. Že se výměna zdroje a zateplení za dobu životnosti často vyplatí, ukazuje naše [Analýza opatření pro dekarbonizaci domácností](/studie/2026-analyza-opatreni-domacnosti). Nejchudším ale chybějí peníze na začátku.

{% capture ex_investice %}

<span id="vymena-zdarma"></span>**Výměna zdroje a renovace** odstraní příčinu natrvalo. Nejchudší ale nemají na spoluúčast ani na předfinancování a často nezvládnou papíry. Česká Nová zelená úsporám Light jim sice platí výměnu i předem, pomáhá ale hlavně těm, kdo si se žádostí poradí sami.[^nzu-light] Rakousko a Slovinsko proto nejchudším platí celou výměnu, peníze posílají rovnou firmě a domácnost provází poradce.[^at-si] Taková podpora ale potřebuje cenové stropy a kontrolu, jinak přitáhne podvodníky, jak ukázalo Polsko.[^pl-podvody] Část domácností navíc nechce zdroj, který jim může někdo vypnout. Pro ně je reálnou cestou přechod z uhlí na dřevo nebo pelety, v domech bez rozvodů i výměna kamen. Podpora by s tím měla počítat, ne jen s tepelnými čerpadly, a hradit i rozvody a radiátory.

Přechod podporuje i cena elektřiny. Česko už má zvláštní sazbu elektřiny pro tepelná čerpadla s nízkým tarifem 22 hodin denně. V nízkém tarifu stojí distribuce zlomek běžné ceny a megawatthodina elektřiny vychází zhruba o třetinu levněji než v běžné sazbě. ([ceník ČEZ 2026](https://www.cez.cz/webpublic/file/edee/ceniky/moo_ele_cez_online_na_1_rok_01012026_01012026.pdf)) Taková sazba přechod urychluje ([Regulatory Assistance Project, 2025](https://www.raponline.org/wp-content/uploads/2025/10/RAP-press-release-making-electricity-cheaper.pdf)) a je důležité ji zachovat. Nejde jen o výši sazby, ale i o její předvídatelnost. Když v roce 2022 vyletěly ceny energií, musela vláda zastropovat cenu elektřiny pro všechny domácnosti. ([vláda, 2022](https://uv.gov.cz/assets/media-centrum/aktualne/PREZENTACE_STROP_FINAL.pdf)) Kdo zvažuje přechod na tepelné čerpadlo, potřebuje vědět, že ho podobná krize nezaskočí víc než souseda s plynovým kotlem.

{% endcapture %}
{% include expander.html name="investice" label="Na okraj: Jak pomoci s výměnou zdroje a co dělají Rakousko a Slovinsko" content=ex_investice %}

I dobře nastavené investice ale potřebují roky, než se dostanou ke všem. Do té doby je potřeba most.

## Proč právě přímé platby?

Na přechodné období má stát v zásadě pět možností:

1. **Nedělat nic.** Náklad by nesly domácnosti, které se mu nemohou vyhnout, a rostl by tlak na odklad nebo oslabení ETS2. Důchody se sice valorizují o inflaci, takže část zdražení se důchodcům vrátí sama. ETS2 by ale zvedlo ceny jen asi o půl procenta, kdežto zranitelným domácnostem s důchodcem by zdražení vytápění vzalo 1,9 % příjmu. Valorizace by jim tak vrátila jen o něco víc než čtvrtinu, a to s ročním zpožděním.[^silc]
2. **Plošné kompenzace.** Návrh PAQ Research a CVF zvyšuje slevu na poplatníka a mimořádně valorizuje důchody. Je jednoduchý, využívá existující systémy a sleduje i jiné cíle, například nižší zdanění práce s nízkými příjmy. Dohromady by dosáhl skoro na všechny zranitelné domácnosti, ale dal by jim v průměru jen asi 260 Kč měsíčně, protože sleva i valorizace jdou všem stejně, bez ohledu na to, čím topí. Domácnostem na uhlí by pokryl jen čtvrtinu zdražení. Přitom by za roky 2028–2032 stál asi 66 miliard, zhruba čtyřikrát víc než cílená platba ([srovnání níže](#jak-si-stojí-návrh-paq-research-a-cvf)).
3. **Sleva na dani a příplatek k důchodu cílené jen podle příjmu.** Slevu na poplatníka a důchod by šlo zvýšit jen domácnostem s nízkými příjmy, bez ohledu na palivo. Se stejným rozpočtem jako naše platba v plné výši (5,7 miliardy ročně) by dosáhly na podobný podíl zranitelných, peníze by se ale rozdělily mezi 2,2 milionu domácností s nízkými příjmy, ať topí čímkoli. Zranitelným domácnostem by pokryly asi dvě pětiny zdražení vytápění, domům na uhlí necelou třetinu, a zátěž aspoň 1 % příjmu by zůstala 105 tisícům z nich (u cílené platby 48 tisícům). Víc než polovina peněz by přitom šla domácnostem, kterým by ETS2 topení nezdražilo, například na teple z velkých tepláren nebo na elektřinu. Kdyby se sleva a příplatek omezily i podle paliva, staly by se z nich jen jiné cesty, jak vyplatit naši platbu; tak je ostatně navrhujeme níže ([sleva pro pracující](#zkratka-pracujici)). Aby zátěž snížily stejně jako cílená platba, musely by stát skoro dvaapůlkrát tolik. Minuly by navíc 12 % zranitelných domácností, kde nikdo nepracuje ani nepobírá důchod, a sleva na dani nepomůže tomu, kdo skoro žádnou daň neplatí.[^silc]
4. **Zásahy do cen.** Stropy nebo nižší DPH na paliva se zavádějí nejsnáz, ale cenový signál oslabují nejvíc. Maďarsko zavedlo plošný cenový strop:[^hu-rekk] stát domácnostem garantoval nízkou regulovanou cenu plynu a elektřiny a rozdíl proti tržní ceně doplácel. Bylo to drahé a domácnosti topící dřevem nebo uhlím z toho neměly nic.
5. **Cílená přímá platba podle paliva.** Pomůže hned, signál neoslabí a stojí zlomek výnosu z povolenek.

**Platba signál neoslabuje.** Pevná částka nezávisí na tom, kolik domácnost spálí. Každá ušetřená tuna uhlí nebo kubík plynu se jí proto vyplatí stejně jako bez platby. Peníze jí jen pomohou zaplatit účty, dokud nevymění zdroj. Proto navrhujeme platbu pevnou podle paliva a typu bydlení, ne slevu na palivu.

**Dočasná a postupně klesající.** Platba by šla dva roky v plné výši, pak by každý rok klesla o čtvrtinu a po roce 2032 by skončila. Domácnostem s důchodcem by se od roku 2029 snížila o valorizaci důchodu: ETS2 by zvýšilo ceny asi o půl procenta a o tolik by vzrostly i důchody, v průměru asi o 165 Kč měsíčně na domácnost. Domácnost dopředu ví, že ochrana končí a že se vyplatí využít podporu na výměnu zdroje. Nárok by se řídil palivem k rozhodnému dni při zavedení ETS2 v roce 2028, takže přechod na čistší zdroj by platbu neukončil a výměnu by netrestal. Domácnost, která kotel vymění dřív, si platbu ponechá a navíc ušetří na účtech.

**Malá částka, velký rozdíl pro málo lidí.** Asi 5,7 mld. Kč v prvním roce, pak méně, za celé období 2028–2032 asi 16 mld. Kč, je zlomek výnosu z povolenek a v porovnání s cenovými šoky posledních let je to málo. Pro rodinu v domě na uhlí s příjmem kolem 30 tisíc měsíčně ale jde asi o 3 % příjmu. Zkušenost z Francie, kde zdražení paliv bez viditelné kompenzace vyvolalo protesty žlutých vest, ukazuje, že bez ochrany nejslabších může celá politika narazit.

Domácnosti přitom platí povolenky už dnes, v ceně elektřiny a tepla z velkých tepláren v ETS1, a kompenzaci za ně nedostávají. Na rozdíl od ETS1 ale pravidla ETS2 přímé platby výslovně počítají jako součást Sociálního klimatického fondu.

**Kdo by platbu dostal?** Hlavně důchodci a pracující s nízkými příjmy v domech na uhlí a plyn: víc než polovina zranitelných domácností s nárokem má důchodce, skoro třetina jen pracující, domácností bez práce i důchodu je asi desetina.[^silc] Platba jim jen vrací část toho, o co je připraví poplatek, který zavádí sám stát.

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

**Co to znamená pro platbu:** nic z toho ji neznemožňuje, jen to musí řešit zákon, který ji zavede. Aby ČSSZ mohla přidat platbu k důchodu a úřad práce ověřit příjem bez dokladů od žadatele, musí zákon výslovně dovolit, aby si úřady potřebné údaje předaly. Jinak by je musela nosit sama domácnost a o platbu by jich požádalo méně. Údaj o vytápění ale žádný úřad nemá, ten domácnost doloží vždy.

{% endcapture %}
{% include expander.html name="data-statu" label="Na okraj: Co stát o domácnostech ví a proč je těžké data propojit" content=ex_data %}

Když údaj chybí, musí si domácnost zažádat sama. U dávek, o které se žádá, je to vidět: příspěvek na bydlení čerpá jen čtvrtina oprávněných domácností.[^necerpani] Jednoduchou podporu ale lidé čerpají: jednorázový příspěvek 5 000 Kč na dítě z roku 2022 dostalo přes 80 % oprávněných dětí.[^prispevek-5000] Pomohly k tomu čtyři věci. Hranice příjmu 1 milion Kč ročně vyřadila jen bohaté, takže většina rodin na první pohled věděla, že nárok má. Rodinám s přídavkem na dítě přišel automaticky z dat, která stát už měl. Ostatní vyplnili krátkou žádost online nebo s občankou na úřadě a příjem jen čestně prohlásili, stát ho mohl ověřit dodatečně. A o příspěvku všichni věděli. U platby za vytápění to tak snadné nebude: údaj o tom, čím kdo topí, stát nemá, takže ho automaticky poslat nejde a doklad o palivu musí domácnost přinést sama. Ostatní by ale mohlo fungovat stejně: příjem čestným prohlášením, jeden doklad o palivu jednou na celé období a srozumitelná hranice nároku. Protože platba s příjmem postupně klesá, měl by stát nabídnout jednoduchou kalkulačku, ve které si domácnost podle příjmu a paliva hned spočítá, kolik dostane. Ze zranitelných domácností podle našeho výpočtu pobírá dávky na bydlení jen 17 %, v rodinných domech na uhlí jen 4 %.[^silc]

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

**Rakousko po Klimabonusu** přímou náhradu pro domácnosti nezavedlo. Ztrojnásobí daňový odpočet pro dojíždějící, z něhož by nejbohatší pětina dostala asi 250 mil. eur a nejchudší asi 20 mil. ([vienna.at](https://www.vienna.at/vcoe-kritik-an-verdreifachung-von-pendlereuro/9458621)). Plošná daňová úleva tak skončí hlavně u domácností s vyššími příjmy. Aby sleva na dani mířila na chudé, musela by mít hranici příjmu, vázat se na palivo a být vratná jako daňový bonus ([viz náš návrh](#zkratka-pracujici)).

{% endcapture %}
{% include expander.html name="zahranici" label="Na okraj: Přímé platby v šesti zemích" content=ex_zahranici %}

**Poučení:**

1. **Automatická výplata všem funguje, ale je drahá.** Rakousko ji zrušilo kvůli rozpočtu.
2. **Automatické cílení funguje, když stát spojí příjem s bydlištěm.** Francie měla vysoké čerpání, dokud tuto vazbu neztratila.
3. **Navázání na existující dávku je levné, ale převezme její nízké čerpání.**
4. **Nárok podle paliva na žádost vede k obcházení.** Rozhodný den musí být známý od začátku a data o palivu musí být taková, která domácnost nemůže sama změnit. Česká revize kotle tuto podmínku splňuje, protože ji dělá technik na skutečném kotli, ne domácnost sama ve formuláři jako v polském registru.

## Jaká je rozumná cesta pro Česko?

Žádný nástroj sám nestačí. Přímá platba pomůže hned, ale dům na uhlí zůstane domem na uhlí. Výměna zdroje pomůže natrvalo, ale trvá roky.

**Proč platba nemíří přímo na zranitelné domácnosti?** Zranitelnost, jak ji měříme v [prvním dílu](/explainery/ets2-zranitelne-domacnosti) (domácnost ve spodních třech desetinách podle příjmu, které by ETS2 vzalo aspoň 1 % příjmu), stát ověřit neumí: nezná spotřebu domácností, a tedy ani to, o kolik by jim ETS2 topení zdražilo. Taková podmínka by navíc trestala úspory, protože kdo by ušetřil, ztratil by nárok. Pravidlo proto stojí na tom, co ověřit jde: na příjmu a hlavním zdroji vytápění. **Oprávněných domácností je tak víc než zranitelných:** platbu by dostalo asi 1,1 milionu domácností s nízkými příjmy, které topí uhlím, plynem nebo teplem z menší výtopny, a protože uhlí od dřeva u ručních kotlů odlišit nejde, i část domů na dřevo. Mezi nimi je 210 tisíc zranitelných, 87 % ze všech. Zbytek peněz dostanou domácnosti, kterým ETS2 topení také zdraží, jen mají vyšší příjem nebo je zdražení stojí méně než 1 % příjmu, a domy na dřevo, kterým ho nezdraží.[^silc]

<script type="application/json" id="graf-opravneni-data">{{ site.data.ets2.opravneni | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-opravneni"
    title="Platbu by dostalo asi 1,1 milionu domácností, včetně většiny zranitelných"
    caption="Jeden čtvereček = 10 tisíc domácností, červeně zranitelné domácnosti (základní scénář)"
    alt="Počet domácností s nárokem na přímou platbu a počet zranitelných domácností mezi nimi a mimo ně"
    source='výpočet Fakt o klimatu z <a href="https://csu.gov.cz/zivotni-podminky">ČSÚ EU-SILC 2024</a>'
%}

**Kdo platbu nedostane:** domácnosti, které hlavně topí elektřinou (přímotopy, elektrokotel), tepelným čerpadlem, dřevem nebo peletami a byty na teple z velké teplárny v ETS1. ETS2 by jim hlavní zdroj vytápění nezdražilo.

**Nárok by měly jen nízko- a nižší středopříjmové domácnosti a platba by s rostoucím příjmem plynule klesala, bez ostré hranice.** Plnou by dostaly domácnosti do horní hranice 3. decilu ekvivalizovaného příjmu, pak by klesala k nule na hranici 5. decilu (mediánu). Nikdo by tak nepřišel o celou platbu kvůli pár korunám příjmu navíc. Jednotlivec s čistým příjmem do zhruba 27 tis. Kč měsíčně by dostal celou platbu, od 32 tis. Kč nic. U páru jsou hranice 45 a 54 tis. Kč, u čtyřčlenné rodiny s dětmi do 13 let 72 a 85 tis. Kč (vše v příjmech roku 2028).[^silc]

**Výše platby** by se lišila podle paliva a typu bydlení:

| | plyn | tuhá paliva | teplo ze zdroje v ETS2 |
|---|---|---|---|
| rodinný dům | 490 Kč | 870 Kč | – |
| byt | 340 Kč | – | 300 Kč |
{: .table .tabulka-vlevo}

Částky jsou měsíční a odpovídají průměrnému zdražení hlavního zdroje vytápění zranitelných domácností v dané skupině, benzín a naftu platba nevyrovnává. Kdyby o platbu požádali všichni oprávnění, stála by v plné výši 5,7 mld. Kč ročně, dostalo by ji 87 % zranitelných domácností a v průměru by jim pokryla 85 % zdražení vytápění. Skutečný náklad bude nižší, protože část oprávněných, kterým platba nepřijde automaticky s důchodem, o ni nepožádá; o stejnou část bude ale nižší i pomoc. Zdražení by i po platbě vzalo aspoň 1 % příjmu (hranice zranitelnosti) 48 tisícům z 240 tisíc zranitelných domácností. **Platba by se řídila jen hlavním zdrojem vytápění**, protože ten jde doložit. Zbylých 13 % zranitelných (asi 32 tisíc) by proto nedostalo nic: topí hlavně elektřinou, dřevem nebo teplem z velké teplárny a ETS2 by jim zdražilo jen plyn nebo uhlí, které používají vedle hlavního zdroje, například na vaření, ohřev vody nebo přitápění.[^silc]

**Slabé místo je doklad o palivu.** Kontrola kotle na tuhá paliva sama neodliší uhlí od dřeva. Vyřadit jde jen domy s kotlem, který uhlí spálit neumí: automatickým kotlem na pelety nebo speciálním zplyňovacím kotlem na dřevo. Takové kotle má podle odhadu z šetření ČSÚ ENERGO 2021 jen desetina až něco přes třetinu domů topících biomasou, zbytek má ruční kotel na uhlí i dřevo.[^kotle] Ruční kotel je výrobcem určen pro obě paliva a revize i kontrola spalinové cesty zapisují zařízení, ne to, co v něm domácnost skutečně pálí. U takového domu proto nejde doložit, že uhlím netopí. Platbu by tak dostala i většina domů na dřevo, kterým by ETS2 topení nezdražilo. Počítáme proto s tím, že ji dostanou domy s ručním kotlem, tedy asi 64 % domů na dřevo. Platba tím zdraží z 4,4 na 5,7 mld. Kč ročně; kdyby šlo vyřadit jen automatické kotle, stála by 6,3 mld.[^silc] Čestné prohlášení o palivu tomu nezabrání, protože co kdo pálí, se zpětně ověřit nedá; ověřit jde jen typ kotle.

**Platba by vyžadovala kotel, který se smí provozovat.** Od září 2024 je zakázaný provoz kotlů 1. a 2. emisní třídy a kotlů bez doložené třídy. Platnou revizi takový kotel nedostane, a platbu by proto nedostal ani dům, který jím topí. Těsně před zákazem jich podle Ministerstva životního prostředí topilo asi 150 tisíc a obce je kontrolují hlavně na udání.[^zakaz-kotlu] Podmínka by snížila náklad platby a dala domácnostem další důvod zákaz dodržet. Zasáhla by ale i chudé domy na uhlí, které na výměnu nemají. Ty by proto místo platby měly dostat přednostně výměnu zdroje zdarma s poradcem ([víc výše](#vymena-zdarma)). Hrubým odhadem má zakázaný kotel asi pětina domů na uhlí a dvě pětiny domů na dřevo s ručním kotlem. Kdyby jich do roku 2028 neubylo, platbu by nedostalo asi 90 tisíc oprávněných domácností, z toho asi 12 tisíc zranitelných domů na uhlí, a náklad by klesl z 5,7 na 5,0 mld. Kč ročně, za roky 2028–2032 ze 16 na 14 mld.[^zakaz-odhad] Naše hlavní čísla s podmínkou nepočítají.

Platbu by stát doplnil do Sociálního klimatického plánu a navýšení zaplatil z výnosů z dražeb povolenek ETS2 ([víc níže](#financovani)).

**Proč platbu nedostanou byty na teple z velkých tepláren.** Velké teplárny jsou v systému povolenek od roku 2005,[^eu-ets] ETS2 by jejich teplo nezdražilo. Jejich zákazníci sice povolenky v ceně tepla platí už dnes, teplárny ale část povolenek pro teplo domácnostem dostávají zdarma.[^teplo-povolenky] Nařízení o fondu navíc přímou podporu příjmu omezuje na přímý dopad ETS2,[^skf] takže by ji celou musel platit stát. Domácnostem na teple z velkých tepláren lépe pomohou dávky na bydlení a renovace bytových domů, se kterými plán počítá. Odchod samotných tepláren od uhlí navíc podporují desítky miliard z Modernizačního fondu ([program HEAT](https://sfzp.gov.cz/dotace-a-pujcky/modernizacni-fond/)), což jejich zákazníky ochrání před dalším zdražováním povolenek ETS1. U bytů na teple z menších výtopen by zdroj tepla potvrdil jeho dodavatel.

**Byty na teple z menších výtopen** si zdroj samy vyměnit nemohou, o něm rozhoduje provozovatel výtopny. Platba je pro ně mostem přes cenový šok při zavedení ETS2, ne k výměně vlastního kotle. Pevná částka přitom zachovává důvod šetřit teplem. Dlouhodobě je chrání dávky na bydlení, které počítají se skutečnými náklady na bydlení, a zateplení domu.

**Navrhujeme tři kanály podle toho, co už stát o domácnosti ví:**

**1. Příjemci dávek na bydlení: vyšší energetický paušál**

- Příjem i bydlení mají ověřené a superdávka už počítá s energetickým paušálem i se zvláštní částkou na tuhá paliva. Platbu by stačilo přidat k paušálu, vláda ho může zvýšit nařízením.[^narizeni-pausal]
- **Dosah je ale malý:** dávky na bydlení pobírá jen 17 % zranitelných domácností.

**2. Domácnosti s důchodcem: jednou doložit palivo, pak automaticky s důchodem**

- Dvě třetiny zranitelných domácností v rodinných domech mají v domácnosti důchodce. Právě pro starší lidi je opakovaná žádost největší bariéra.
- ČSSZ by vyplácela dočasný příplatek k důchodu, oddělený od valorizace. Jen tak by byl dočasný a šel by platit ze Sociálního klimatického fondu.
- Výše příplatku by závisela na příjmu celé domácnosti a s rostoucím příjmem by plynule klesala, jak je popsáno výše. To vyžaduje spojit důchod s příjmy ostatních osob na stejné adrese, tedy výjimku z ochrany dat popsané výše.
- **ČSSZ neví, čím kdo topí.** Typ domu by šel zjistit z registru adres, palivo ne. Důchodce by proto jednou doložil palivo stejným dokladem jako ostatní žadatelé a dál by platba chodila s důchodem sama. Bez dokladu by stát musel platit všem stejně: domácnost na tuhá paliva by dostala méně, než by ji ETS2 stálo, a domácnost s tepelným čerpadlem peníze, které nepotřebuje.

**3. Ostatní domácnosti: jednoduchá žádost s velkou kampaní**

- **Příjem by si ověřil úřad sám** z dat finanční správy, ČSSZ a Úřadu práce se souhlasem žadatele. Většina domácností by tak nic nedokládala. Od dubna 2026 navíc zaměstnavatelé hlásí státu každý měsíc všechny příjmy zaměstnanců včetně dohod ([jednotné měsíční hlášení](https://mpsv.gov.cz/firmam-odlehci-administrativa-a-stat-ziska-lepsi-data-jednotne-mesicni-hlaseni-startuje-1-dubna-2026)). Úřad tak bude mít aktuální údaje o příjmech zaměstnanců. Doložit by je musely jen domácnosti s jinými příjmy, například živnostníci.
- **Když propojení dat nebude včas hotové, lze začít čestným prohlášením.** Tak fungoval jednorázový příspěvek 5 000 Kč na dítě z roku 2022: žádost se podávala online, žadatel jen prohlásil, že příjem domácnosti nepřesáhl limit, a úřad to kontroloval až dodatečně. Dostalo ho přes 80 % oprávněných.[^prispevek-5000] Zavádění superdávky ukazuje, že propojení dat úřadů může trvat. Ověření z dat státu by proto mohlo prohlášení nahradit až později.
- **Domácnost by doložila jen palivo:** vyúčtování plynu (je na něm odběrné místo a spotřeba, takže data od distributorů nejsou potřeba), doklad o kontrole kotle na tuhá paliva (u kamen, kde se kontrola kotle nedělá, zpráva kominíka o kontrole komína, která podle vyhlášky uvádí druh paliva i připojený spotřebič[^kominik]), nebo potvrzení od SVJ, družstva či dodavatele tepla. Doklad by stačil jednou na celé období 2028–2032, změnu zdroje by domácnost jen nahlásila.
- **Kampaň a pomoc obcí:** pro lidi, kteří online žádost sami nezvládnou, by pomohli sociální pracovníci obcí, kontaktní místa a energetické poradny.
- **Riziko:** i s kampaní si část oprávněných nezažádá. Ve Francii po přechodu na žádost kleslo čerpání z 84 % na odhadem 3–12 %.[^hellowatt]
- <span id="zkratka-pracujici"></span>**Možná zkratka pro pracující: sleva na dani podle vytápění.** Skoro třetina zranitelných domácností s nárokem má jen pracující, bez důchodce. Ty by mohly platbu dostávat přes zaměstnavatele jako slevu na dani, podobně jako dnes slevu na dítě. Doklad o palivu by ale stejně musely předložit a sleva by musela být vratná jako daňový bonus, jinak by lidé s nízkým výdělkem nedostali celou částku. Nařízení o Sociálním klimatickém fondu formu přímé podpory příjmu nepředepisuje, požaduje jen, aby byla dočasná, s časem klesala, mířila na zranitelné domácnosti a vyrovnávala jen přímý dopad ETS2 (čl. 8 odst. 2). Cílená vratná sleva by tak z fondu placená být mohla, potvrdit by to ale musela Evropská komise při schvalování plánu. Domácnostem, kde nikdo nepracuje ani nepobírá důchod, asi 11 % zranitelných s nárokem, by zůstala žádost.[^silc] Jde hlavně o domácnosti nezaměstnaných, ke kterým pomoc míří nejhůř a které mají nejmenší rezervu.


Platba by byla dočasná a klesala by podle předem známého plánu: v letech 2028 a 2029 plná (domácnostem s důchodcem od roku 2029 snížená o valorizaci), pak by každý rok klesla o čtvrtinu (75, 50 a 25 %) a po roce 2032 by skončila. Domácnost by tak věděla, kolik a jak dlouho dostane, a má čas vyměnit zdroj, na což jí plán dává investice. Přechod na čistší zdroj by platbu neukončil. **Platba by se nesměla započítávat do příjmu pro jiné dávky**, hlavně pro dávku státní sociální pomoci (superdávku). Jinak by ji stát domácnosti druhou rukou zase vzal. **Platba by také neměla být postižitelná exekucí**, podobně jako dávky sociální pomoci, jinak by u zadlužených domácností místo na topení skončila u věřitelů. Výše by se odvíjela od skutečné ceny povolenky: kdyby byla vyšší než 61 eur za tunu, platba by se úměrně zvýšila. Od roku 2029 by se domácnostem s důchodcem platba snížila o valorizaci důchodu, kterou by vyvolala vyšší inflace kvůli ETS2 (v průměru asi 165 Kč měsíčně); dohromady by tak dostaly zhruba stejně jako ostatní. Za roky 2028–2032 by platba stála asi 17 mld. Kč, kdyby o ni požádali všichni oprávnění.

<script type="application/json" id="graf-prubeh-data">{{ site.data.ets2.prubeh_platby | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-prubeh"
    title="Platba by po dvou letech každý rok klesla o čtvrtinu"
    caption="Náklad cílené platby, mld. Kč ročně; pod rokem výše platby proti plné, základní scénář"
    alt="Náklad cílené platby v letech 2028–2032: 5,7, 4,6, 3,2, 1,9 a 0,7 mld. Kč"
    source='výpočet Fakt o klimatu z <a href="https://csu.gov.cz/zivotni-podminky">ČSÚ EU-SILC 2024</a>; náklad počítá s tím, že o platbu požádají všichni oprávnění; od roku 2029 je u domácností s důchodcem snížená o valorizaci důchodu vyvolanou ETS2.'
%}

Vedle platby:

- **Dlouhodobě výměna zdroje a zateplení**, nejvíc v rodinných domech na uhlí, s plnou úhradou pro nejchudší, platbou rovnou firmě, průvodcem z obce a kontrolou cen i práce. Hranici zranitelnosti z naší analýzy by šlo použít i jako kritérium pro tyto dotace, například pro nárok na plnou úhradu výměny. Podporu renovací lze posílit i v SO ORP, které [mapa v prvním dílu](/explainery/ets2-zranitelne-domacnosti#mapa-chudoby) ukazuje jako nejohroženější.
- **Platby by postupně ubývaly, investice přibývaly.**

Výměnu zdroje ani zateplení přitom v bytě nájemník sám nezařídí, rozhoduje majitel domu nebo společenství vlastníků. Pro nájemníky proto zůstává platba hlavní pomocí déle. Nájemníků je mezi energeticky chudými velká část a dotační programy na ně zatím skoro nedosáhnou; jak motivovat majitele nájemních domů k renovaci, je otázka nad rámec tohoto textu.

Vedle peněz může být stejně velkou překážkou kapacita. Polsko ani Irsko nenarazily na nedostatek dotací, ale na nedostatek firem, poradců a kontroly;[^demagog] irské domácnosti čekají na plně hrazenou renovaci kolem dvou let.[^ie-cekani] Síť průvodců, cenové stropy a ověřování nároku by proto bylo potřeba připravit předem. Obce, které své lidi znají nejlíp, přitom už dnes nemají dost lidí ani na stávající agendu. Průvodce by proto měl platit plán ze Sociálního klimatického fondu, ne rozpočet obcí.

## Kde na to vzít?
{: #financovani}

**Peníze by byly.** Čeští dodavatelé paliv by za roky 2028–2032 museli nakoupit povolenky ETS2 zhruba za 155 miliard korun bez DPH a promítli by je do cen paliv: domácnosti asi 28 miliard za vytápění, osobní auta asi 70 miliard, nákladní doprava 47 miliard a obchody, kanceláře a úřady 11 miliard za vytápění budov. Tolik povolenek totiž na Česko připadne: EU jich vydraží jen tolik, kolik dovoluje strop, a ten každý rok klesá. Kdyby emise klesaly pomaleji než strop, povolenky by zdražily a lidé i firmy by spalovali méně. Rozdělení mezi domácnosti, dopravu a služby odhadujeme podle emisí v roce 2024.[^emise-2024] Analýza PwC pro Ministerstvo životního prostředí[^pwc] počítá s nižší cenou povolenky a odhaduje výnos 154–205 miliard za roky 2027–2032, podobný řád vychází i z evropského odhadu Transport & Environment (2025).[^te]

Výnos by šel dvěma cestami:

- **Sociální klimatický fond.** Platí se z dražeb v celé EU. Česko z něj může za roky 2026–2032 dostat až 1,56 miliardy eur,[^skf] při kurzu 24,2 Kč za euro, který Česká národní banka čeká pro rok 2028,[^cnb] asi 38 miliard korun. Nejméně čtvrtinu plánu musí stát doplatit ze svého rozpočtu, celkem tak jde zhruba o 50 miliard. Nařízení sice pro odklad ETS2 kvůli vysokým cenám energií počítá s menším fondem, ETS2 se ale odložilo jiným nařízením[^odklad] a fond podle Evropské komise zůstává stejný.[^eprs] Přímé platby smějí tvořit nejvýš 37,5 % celkových nákladů plánu[^skf] a měly by být dočasné a postupně klesat,[^oeil] zbytek musí jít na investice. Do fondu by přitom čeští odběratelé paliv přispěli zhruba stejně, kolik z něj Česko dostane: podíl Česka na emisích ETS2 v EU je asi 2,5 %, podíl na fondu 2,4 %.
- **Ostatní výnosy z dražeb** by šly rovnou do státního rozpočtu, za roky 2028–2032 asi 125 miliard korun. Česko by dostalo podíl z povolenek vydražených v celé EU podle svých emisí v letech 2016–2018. Stát je musí použít na klimatická a sociální opatření, přednostně na zmírnění sociálních dopadů ETS2.[^smernice-ets] Přímou podporu z nich směrnice o ETS dovoluje bez pevného limitu,[^smernice-ets] pokud míří na domácnosti s nízkými příjmy.

<script type="application/json" id="graf-tok-data">{{ site.data.ets2.tok_penez | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-tok"
    title="Kam by šly peníze z povolenek ETS2"
    caption="Česko, mld. Kč: kdo by povolenky v cenách paliv zaplatil a kam by šel výnos (souhrn za roky 2028–2032), Sociální klimatický fond za roky 2026–2032 a na co by se peníze použily podle našeho návrhu"
    alt="Tok peněz z povolenek ETS2: kdo platí, kam jde výnos a na co by šel"
    source='platby = český podíl na vydražených povolenkách ETS2 × 61 € za tunu × kurz, bez DPH, rozdělené podle emisí v sektorech ETS2 v roce 2024 (<a href="https://ec.europa.eu/eurostat/databrowser/view/env_air_gge/default/table">inventura emisí, Eurostat</a>), bez menších průmyslových provozů; výnos rozpočtu je účelově vázaný na klimatická a sociální opatření (směrnice o ETS, čl. 30d odst. 6); fond pro Česko (asi 38 mld. Kč) pokrývá roky 2026–2032 a Česko z něj dostává 2,40 % ze všech zdrojů (nařízení o Sociálním klimatickém fondu, příloha II): za rok 2026 z výnosu 50 milionů povolenek ETS1 (směrnice o ETS, čl. 10a odst. 8b, a nařízení 2026/667, čl. 2; strop 4 mld. €), za rok 2027 ze stropu 10,9 mld. € (čl. 30d odst. 4), který pokryje dřívější prodej povolenek ETS2: dražby pro fond začnou už v roce 2027, v letech 2027–2028 se pro něj vydraží 450 milionů povolenek (<a href="https://eur-lex.europa.eu/eli/reg_del/2026/787/oj/ces">nařízení v přenesené pravomoci (EU) 2026/787</a>, čl. 1 bod 2), a za roky 2028–2032 z dražeb ETS2 (stropy 10,5, 10,3, 10,1, 9,8 a 9,4 mld. €); z dražeb 2028–2032 čeští odběratelé přispějí podle podílu Česka na emisích ETS2 v EU (2,5 %), dostane Česko 2,40 %, rozdíl asi 1 mld. Kč připadne fondům ostatních států; výnos rozpočtu = český podíl z dražeb v rámci stropu ETS2 (strop 2027 podle rozhodnutí Komise 2024/2951, od 2028 pokles o 5,38 % výchozí hodnoty ročně), mínus fond (<a href="http://data.europa.eu/eli/dir/2023/959/oj">směrnice o ETS</a>, čl. 30c a 30d). Návrh plánu MŽP podle <a href="https://mzp.gov.cz/system/files/2025-10/Kulaty%CC%81%20stu%CC%8Al%20dopady%20ETS2%20PWC-2.pdf">PwC pro MŽP (2025)</a>; fond a limit přímých plateb podle <a href="https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023R0955">nařízení o Sociálním klimatickém fondu</a>, čl. 8 a příloha II; kurz 24,2 Kč/€ (<a href="https://www.cnb.cz/cs/menova-politika/prognoza/">ČNB</a>); přímé platby výpočet Fakt o klimatu: dva roky plná výše, pak pokles o čtvrtinu ročně, od roku 2029 u domácností s důchodcem snížená o valorizaci důchodu vyvolanou ETS2, kdyby o ni požádali všichni oprávnění.'
%}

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

- cílená platba podle paliva a typu bydlení (návrh výše): asi 5,7 miliardy;
- výměna zdrojů ve všech 66 tisících zranitelných domech na uhlí do roku 2032: 4,0–5,3 miliardy, za celé období 2028–2032 tedy zhruba 20–26 miliard;
- síť průvodců, kteří domácnostem pomohou s výměnou: asi čtvrt miliardy.

<script type="application/json" id="graf-financovani-data">{{ site.data.ets2.financovani | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-financovani"
    title="Sociální klimatický plán by měl asi 7 miliard ročně, cílená pomoc by stála 10–11"
    caption="Základní scénář, mld. Kč ročně"
    alt="Peníze ze Sociálního klimatického fondu a náklad pomoci zranitelným domácnostem, mld. Kč ročně"
    source='výpočet Fakt o klimatu z <a href="https://ec.europa.eu/eurostat/web/microdata/european-union-statistics-on-income-and-living-conditions">EU-SILC 2024</a>; <a href="https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023R0955">nařízení (EU) 2023/955</a>.'
%}

Záleží tedy na nastavení. Pokud by se část výnosů vracela cíleně, mohla by pokrýt většinu zdražení nejzranitelnějších domácností a zbytek by mohl jít na výměnu zdrojů, které jim účty sníží natrvalo.

Všechny tyto odhady předpokládají, že ETS2 začne platit v roce 2028. Pokud by se jeho zavedení odložilo nebo změnilo, posunul by se i výnos a načasování peněz z fondu.

## Jak si stojí návrh PAQ Research a CVF?

[PAQ Research a Centrum pro veřejné finance (2026)](https://www.paqresearch.cz/content/files/2026/03/PAQ-CVF_ETS2.pdf) navrhují kompenzovat ETS2 třemi opatřeními:

- **zvýšení slevy na poplatníka** o 1 200 Kč ročně pro všechny pracující, s náklady 5,9 mld. Kč ročně,
- **mimořádná valorizace důchodů** za 5,5 mld. Kč ročně,
- **zvýšení energetického paušálu o 20 %** pro příjemce dávek na bydlení.

Výhodou návrhu je jednoduchost: využívá existující systémy, nevyžaduje nová data a nikoho nevynechá jen proto, že stát neví, čím topí. Sleduje přitom víc cílů než jen kompenzaci ETS2. Vyšší sleva na poplatníka snižuje zdanění práce s nízkými příjmy, což je legitimní cíl sám o sobě.

**Plošná i cílená kompenzace mají své výhody a mezi nimi je potřeba volit.** Plošná je jednoduchá, dosáhne skoro na všechny a nespoléhá na data o palivu. Cílená dá za stejné peníze víc těm, koho ETS2 zasáhne nejvíc, potřebuje ale doklad o palivu a část oprávněných si o ni nezažádá. Cílená platba má navíc tu výhodu, že ji lze platit ze Sociálního klimatického fondu, zatímco plošnou slevu a valorizaci všech důchodů fond hradit nesmí. Pokud je cílem právě ochránit domácnosti, které nemohou přejít na čistší topení, vychází podle našeho výpočtu lépe cílená platba. Plošný návrh má z tohoto pohledu slabiny, které shrnujeme pod srovnáním.

<script type="application/json" id="graf-kompenzace-data">{{ site.data.ets2.kompenzace | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-kompenzace"
    title="Cílená platba by za menší peníze pomohla víc zranitelným domácnostem"
    caption="Pravidla přímé platby v základním scénáři: kolik by stála ročně a kolika zranitelným domácnostem by vyrovnala zdražení vytápění (po platbě jim ETS2 nebere ani 1 % příjmu), v letech plné výše"
    alt="Pravidla přímé platby: roční náklad proti počtu zranitelných domácností, kterým platba vyrovná zdražení"
    source='výpočet Fakt o klimatu z <a href="https://ec.europa.eu/eurostat/web/microdata/european-union-statistics-on-income-and-living-conditions">EU-SILC 2024</a>; návrh PAQ a CVF podle <a href="https://www.paqresearch.cz/content/files/2026/03/PAQ-CVF_ETS2.pdf">PAQ Research a CVF (2026)</a>.'
%}

| | Návrh PAQ a CVF | Náš návrh |
|---|---|---|
| Kdo dostane peníze | každý pracující a důchodce | domácnosti s nízkými příjmy, které topí uhlím, plynem nebo teplem z menší výtopny |
| Kolik měsíčně | 100 Kč na pracujícího, asi 170 Kč na důchodce | 300–870 Kč na domácnost podle paliva |
| Náklad | 13 mld. Kč každý rok, za roky 2028–2032 asi 65 mld. Kč | 5,7 mld. Kč v roce 2028, pak klesá; za roky 2028–2032 asi 16 mld. Kč |
| Zranitelná domácnost dostane v průměru (2028) | asi 260 Kč, na uhlí 240 Kč | asi 490 Kč, na uhlí 870 Kč |
{: .table .tabulka-vlevo}

<script type="application/json" id="graf-castky-data">{{ site.data.ets2.castky | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-castky"
    title="Plošný návrh dá zranitelným málo, nejméně těm na uhlí"
    caption="Průměr na zranitelnou domácnost, Kč měsíčně v roce 2028, základní scénář"
    alt="Zdražení vytápění zranitelných domácností a průměrná částka, kterou by dostaly z návrhu PAQ a CVF a z našeho návrhu"
    source='výpočet Fakt o klimatu z <a href="https://csu.gov.cz/zivotni-podminky">ČSÚ EU-SILC 2024</a>; návrh PAQ a CVF podle <a href="https://www.paqresearch.cz/content/files/2026/03/PAQ-CVF_ETS2.pdf">PAQ Research a CVF (2026)</a>. Průměr zahrnuje i domácnosti, které by nedostaly nic. Cílená sleva a příplatek k důchodu: stejný rozpočet jako náš návrh (5,7 mld. Kč), stejné snižování podle příjmu, bez ohledu na palivo.'
%}

Kdyby šlo uhlí od dřeva odlišit u všech kotlů, stál by náš návrh 4,4 mld. Kč ročně, za roky 2028–2032 asi 12 mld. Kč.

Srovnání má jednu výhradu: návrh PAQ a CVF kompenzuje i benzín a naftu, my hodnotíme jen vytápění. Slevu na poplatníka v našem modelu dostane každý, kdo měl příjem ze zaměstnání nebo podnikání.

Zdroj: [EU-SILC 2024](https://ec.europa.eu/eurostat/web/microdata/european-union-statistics-on-income-and-living-conditions), výpočet Fakt o klimatu. Valorizace je rozpočítaná na všechny důchodce se stejným úhrnem jako v návrhu.

1. **Peníze se rozprostřou na všechny.** Sleva na dani jde všem pracujícím, valorizace všem důchodcům. Zranitelné domácnosti by tak z 13 miliard ročně dostaly v průměru jen asi 260 Kč měsíčně.
2. **Domácnostem na uhlí by pomohl nejméně.** Domácnostem v rodinných domech na uhlí by ETS2 zdražilo vytápění kolem 900 Kč měsíčně, návrh by jim pokryl jen asi 27 % zdražení vytápění. Sleva na dani i valorizace jsou stejné bez ohledu na to, čím domácnost topí.
3. **Většinu by nešlo platit ze Sociálního klimatického fondu.** Fond smí platit jen dočasnou podporu zranitelným domácnostem.[^skf-cl4] Plošná sleva ani valorizace všech důchodů tuto podmínku nesplňují. Valorizace navíc zůstává v důchodu trvale, takže není dočasná. Autoři sami uvádějí, že zbývajících asi 11,5 mld. Kč ročně „by musel financovat státní rozpočet“.[^paq-s30]
4. **Cílená část dosáhne jen na menšinu.** Energetický paušál dostanou jen příjemci dávek na bydlení, tedy 17 % zranitelných.
5. **Sleva a valorizace dohromady dosáhnou skoro na všechny, ale dají málo.** Samotná sleva na poplatníka by minula 63 % zranitelných domácností, protože v nich nikdo nepracuje; většinou jde o důchodce. Spolu s valorizací důchodů a vyšším paušálem k dávkám na bydlení dostane něco 96 % zranitelných, v průměru ale jen asi 260 Kč měsíčně, zatímco zdražení vytápění je kolem 580 Kč. Částka nezávisí na tom, čím domácnost topí, takže nejvíc chybí v domech na uhlí.[^silc]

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

[^zakaz-odhad]: V roce 2022 topilo 316 tisíc kotlů 1. a 2. třídy, z toho 196 tisíc prohořívacích a 120 tisíc odhořívacích ([Lyčka, TZB-info 2023](https://vytapeni.tzb-info.cz/vytapime-pevnymi-palivy/25102-kolik-malych-kotlu-na-pevna-paliva-vytapi-nase-domacnosti)), k zákazu v září 2024 asi 150 tisíc (MŽP). Předpokládáme, že obou typů ubylo stejně, a na uhlí a biomasu je dělíme podle paliva u daného typu kotle: asi 58 tisíc zakázaných kotlů na uhlí (18 % ze všech) a 92 tisíc na biomasu (41 % z ručních). Předpokládáme také, že zakázané kotle mají chudší domácnosti stejně často jako ostatní; pravděpodobně je mají častěji, a skutečný dopad na zranitelné bude proto vyšší.

[^kotle]: Z odhadovaných 354 tisíc kotlů na biomasu v roce 2022 je 34 tisíc automatických (hlavně na pelety) a 95 tisíc zplyňovacích, zbylých 225 tisíc jsou ruční prohořívací a odhořívací kotle, které spálí i uhlí ([Lyčka, TZB-info 2023](https://vytapeni.tzb-info.cz/vytapime-pevnymi-palivy/25102-kolik-malych-kotlu-na-pevna-paliva-vytapi-nase-domacnosti), z dat [ČSÚ ENERGO 2021](https://csu.gov.cz/vykazy/vyberove-setreni-o-energeticke-spotrebe-v-domacnostech-energo-2021)). Náš výpočet předpokládá, že lze vyřadit automatické i zplyňovací kotle (36 % domů na dřevo, náklad 5,7 mld. Kč ročně), horní mez jen automatické (10 %, 6,3 mld. Kč). Domy vytápěné jen kamny v odhadu nejsou.

[^nzu-light]: Nárok mají příjemci superdávky nebo domácnosti do 3. decilu příjmu v domech energetické třídy E–G; zateplení nejvýš 250 tisíc Kč, zdroj tepla 150 tisíc Kč. Podpora je pevná částka podle druhu opatření, dražší řešení si domácnost doplatí, a před žádostí potřebuje renovační pas od odborníka. V letech 2023–2024 program vyplatil 8,3 mld. Kč asi 72 tisícům domácností. ([výzva NZÚ Light 2026](https://novazelenausporam.cz/files/documents/storage/2026/05/29/1780047505_ModFond-výzva_housenerg_1-2026_NZÚLight.pdf), [závazné pokyny](https://novazelenausporam.cz/files/documents/storage/2026/06/25/1782380299_NZU26_Light_RD_1.aktualizace_2026-06-24.pdf), [MŽP](https://mzp.gov.cz/sites/default/files/tiskove-zpravy/NZU_Light_2024.pdf))

[^at-si]: [Sauber Heizen für Alle](https://www.umweltfoerderung.at/fileadmin/user_upload/umweltfoerderung/private/sauber_heizen_fuer_alle/SHFA2026_Infoblatt.pdf) (Rakousko), [ZERO 500](https://zero500.ekosklad.si/uploads/5b300c08-5c34-4700-a3cf-018ce424ed34/Javni-poziv-ZERO-500.pdf) (Slovinsko).

[^pl-podvody]: [Demagog.org.pl](https://demagog.org.pl/analizy_i_raporty/spor-o-program-czyste-powietrze-jest-lepiej-czy-gorzej/) o programu Czyste Powietrze.

[^kominik]: [Vyhláška č. 34/2016 Sb.](https://www.zakonyprolidi.cz/cs/2016-34), o čištění, kontrole a revizi spalinové cesty, příloha 3 (vzor zprávy: „druh paliva a druh, typ, provedení a výkon připojeného spotřebiče paliv“). U spotřebičů na pevná paliva se kontrola provádí jednou ročně (příloha 2). Jako u kontroly kotle ale nemusí odlišit uhlí od dřeva.
[^ochrance]: Veřejný ochránce práv, [připomínky k první verzi Sociálního klimatického plánu](https://www.ochrance.cz/uploads-import/ESO/57597-2025_soci%C3%A1ln%C3%AD_klimatick%C3%BD_pl%C3%A1n.pdf).
[^cde]: Centrum pro dopravu a energetiku, [Sociální klimatický plán. Co obsahuje a co v něm chybí?](https://www.cde-org.cz/media/object/2884/skf_analyza_04_2026.docx.pdf) (duben 2026).
[^uk-whd]: [GOV.UK, Expanding the Warm Home Discount scheme 2025 to 2026](https://gov.uk/government/consultations/expanding-the-warm-home-discount-scheme-2025-to-2026/expanding-the-warm-home-discount-scheme-2025-to-2026-consultation-document-accessible-webpage).
[^fr-cheque]: [Effy, chèque énergie](https://www.effy.fr/magazine/actualite/cheque-energie-avril-2026) (2026).
[^superdavka]: [Zákon č. 151/2025 Sb., o dávce státní sociální pomoci](https://www.epravo.cz/_dataPublic/sbirky/2025/Sb_2025_151_PZZ.pdf): energetický paušál (§ 32), částka za tuhá paliva 1 500–3 500 Kč měsíčně podle velikosti domácnosti s příjmem do 1,43násobku životního minima (§ 26 odst. 4), její zvýšení nařízením vlády (§ 27).
[^narizeni-pausal]: [Sbírka zákonů 2025, č. 151](https://www.epravo.cz/_dataPublic/sbirky/2025/Sb_2025_151_PZZ.pdf).
[^necerpani]: PAQ Research, [Dávky čerpá jen polovina ohrožených domácností](https://www.paqresearch.cz/post/davky-necerpani/) (9. 4. 2026), z panelu Život k nezaplacení (podzim 2025, 1 930 domácností). Příspěvek na bydlení čerpá 25 % oprávněných domácností, přídavek na dítě 32 %, aspoň jednu ze čtyř dávek nahrazených superdávkou asi 30 % domácností s nárokem na superdávku a zhruba polovina domácností ohrožených chudobou. Jde o odpovědi domácností, ne o úřední data.
[^demagog]: [Demagog.org.pl, spor o program Czyste Powietrze](https://demagog.org.pl/analizy_i_raporty/spor-o-program-czyste-powietrze-jest-lepiej-czy-gorzej/).
[^hu-rekk]: [REKK, policy brief 2026/02](https://rekk.hu/downloads/academic_publications/rekk_policybrief_hu_2026_02.pdf).
[^silc]: Výpočet Fakt o klimatu z [EU-SILC 2024](https://ec.europa.eu/eurostat/web/microdata/european-union-statistics-on-income-and-living-conditions).
[^teplo-povolenky]: Do roku 2012 dostávaly teplárny povolenky téměř celé zdarma. Od roku 2013 dostávají zdarma povolenky jen na část tepla pro domácnosti, v roce 2013 na 80 % a od roku 2020 na 30 % podle evropského srovnávacího standardu ([směrnice 2003/87/ES, čl. 10a](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:02003L0087-20240301)), zbytek kupují. Do regulované ceny tepla smějí promítnout jen skutečně nakoupené povolenky ([ERÚ](https://eru.gov.cz/sites/default/files/obsah/prilohy/teplo/04_nakup-emisnich-povolenek.pdf)). Podle Teplárenského sdružení tvoří povolenky asi čtvrtinu ceny tepla z uhelných tepláren a asi desetinu z plynových ([prezentace TS ČR](https://www.smocr.cz/Shared/Clanky/17109/hajek-tscr-transformace-tepl.pdf)).
[^prispevek-5000]: Nárok mělo asi 1,6 milionu dětí ([MPSV](https://mpsv.gov.cz/zacal-se-vyplacet-jednorazovy-prispevek-na-dite-pozadat-bude-mozne-od-poloviny-srpna)), stát vyplatil 6,7 mld. Kč ([ČSÚ](https://www.czso.cz/documents/10180/191486277/19002923k3.pdf)), tedy asi 1,34 milionu příspěvků.
[^davky-pausal]: Dávka státní sociální pomoci počítá s náklady na energie hlavně jako s paušálem. Skutečné náklady zohlední jen domácnostem s příjmem do 1,43násobku životního minima, a to nejvýš do 1,2násobku paušálu ([MPSV](https://mpsv.gov.cz/web/cz/informace-o-pomoci-s-naklady-na-bydleni-energie-a-zivobyti)). Zdražení paliv se do dávky proto promítne jen částečně.
[^eu-ets]: [Evropská komise, systém EU pro obchodování s emisemi](https://climate.ec.europa.eu/eu-action/carbon-markets/about-eu-ets_en).
[^hellowatt]: [Hellowatt](https://www.hellowatt.fr/blog/fin-versement-automatique-cheque-energie/).
[^ie-cekani]: [Houses of the Oireachtas, parlamentní otázka](https://www.oireachtas.ie/en/debates/question/2025-04-29/306) (29. 4. 2025).
[^emise-2024]: Eurostat, [inventura emisí skleníkových plynů env_air_gge](https://ec.europa.eu/eurostat/databrowser/view/env_air_gge/default/table).
[^pwc]: PwC pro Ministerstvo životního prostředí, [kulatý stůl k dopadům ETS2](https://mzp.gov.cz/system/files/2025-10/Kulaty%CC%81%20stu%CC%8Al%20dopady%20ETS2%20PWC-2.pdf) (2025).
[^te]: Transport & Environment, [ETS2 implementation report](https://uploads.transportenvironment.org/production/files/ETS2_implementation_report.pdf) (2025).
[^skf]: [Nařízení (EU) 2023/955 o zřízení Sociálního klimatického fondu](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023R0955).
[^cnb]: ČNB, [prognóza](https://www.cnb.cz/cs/menova-politika/prognoza/).
[^ek-chudoba]: [Doporučení Komise (EU) 2023/2407 o energetické chudobě](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023H2407) (2023).
[^odklad]: [Nařízení (EU) 2026/667](https://eur-lex.europa.eu/eli/reg/2026/667/oj/ces).
[^eprs]: [EPRS, briefing 772878](https://eprs.europarl.europa.eu/EPRS_BRI(2025)772878) (2025). Zákonné maximum fondu zůstává 65 mld. €, protože odklad nařízením (EU) 2026/667 nepřebírá snížení podle čl. 30d odst. 4 směrnice 2003/87/ES. Z ročních stropů dražeb ETS2 na roky 2028–2032 a dvou výnosů z povolenek ETS1 ale vychází zhruba 58 mld. €. Pokud Komise rozdíl nedofinancuje, česká alokace by mohla být až o desetinu nižší.
[^oeil]: [Legislativní observatoř Evropského parlamentu](https://oeil.europarl.europa.eu/oeil/en/document-summary?id=1741138).
[^smernice-ets]: [Směrnice (EU) 2023/959](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023L0959).
[^skf-cl4]: [Nařízení (EU) 2023/955](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023R0955), čl. 4 odst. 3 a čl. 8 odst. 2.
[^paq-s30]: [PAQ Research a Centrum pro veřejné finance](https://www.paqresearch.cz/content/files/2026/03/PAQ-CVF_ETS2.pdf) (2026), s. 30.
