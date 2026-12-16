---
layout:      explainer
title:       "Statisíce domácností jsou v pasti drahého topení. Dostat je z ní umíme"
slug:        "ets2-domacnosti-shrnuti"
series-id:   "serie-dekarbonizace-domacnosti"
published:   2026-12-01
cover-source-author:      "alpha innotec"
cover-source-text:        "Unsplash"
cover-source-license:     "Unsplash License"
cover-source-license-url: "https://unsplash.com/license"
cover-source-url:         "https://unsplash.com/photos/outdoor-heat-pump-unit-next-to-a-brick-building-4VCm8l6wLQY"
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
  Asi 380 tisíc lidí s nízkými příjmy, často důchodců, topí plynem nebo uhlím. Cena dováženého plynu kolísá, hnědé uhlí brzy dojde a na zateplení či nový kotel často nemají. Skoro polovina nemá rezervu ani na nečekaný výdaj 16 800 Kč. Zpoplatnění emisí z topení a dopravy (ETS2) by jim od roku 2028 topení dál zdražilo. Česku by ale za pět let přineslo zhruba 155 miliard, které by mohly jít přednostně na zateplení a výměnu kotlů u zranitelných domácností. Chybí dočasná měsíční platba, která by skokové zdražení překlenula, než pomoc dorazí. Bez ní by statisíce domácností volily mezi teplem a jinými nezbytnými výdaji.
---

{% include tldr.html title="Hlavní zjištění" content="
- **Konec uhlí a drahý plyn ohrožují především chudé domácnosti, které žijí v rodinných domech ve špatném stavu.** Asi 120 tisíc domácností s nízkými příjmy topí v rodinném domě uhlím nebo plynem a ETS2 by jim citelně zdražilo topení. Ve víc než polovině všech zranitelných domácností žije důchodce a skoro polovina z nich nemá rezervu ani na nečekaný výdaj 16 800 Kč. Rodinný dům na plyn spotřebuje asi o 70 % víc plynu než byt s plynovým kotlem.
- **Zranitelným domácnostem trvale pomůže hlavně zateplení.** I zateplení půdy nebo nová okna sníží spotřebu, takže příští zdražení paliv domácnost tolik nezasáhne. Kde dosluhuje starý kotel, pomůže jeho výměna za úspornější zdroj.
- **Zateplení a nové topení drží peníze doma.** Za plyn a ropu platíme každý rok do zahraničí, investice do domu se zaplatí jednou a izolace i tepelná čerpadla vyrábí řada českých firem.
- **Státní pomoc se zateplením a novým topením patří těm, kdo na ně nemají.** Čím menší příjem, tím menší schopnost investovat. Kdo na to má, zvládne přechod sám. Chudší domácnosti zůstanou bez státní pomoci u uhlí a plynu, a když paliva zdraží, budou muset volit mezi teplem doma a jinými nezbytnými výdaji. Peníze na to by byly: povolenky ETS2 by Česku do roku 2032 přinesly zhruba **155 miliard korun**, které by se musely vrátit hlavně do úspor energie a pomoci domácnostem.
- **Zateplit a vyměnit kotle v tolika domech ale nejde za jeden rok, proto by na přechod pomohla dočasná platba pro zranitelné.** Zmírnila by zdražení, které by s ETS2 přišlo hned od roku 2028. Měsíčně 310–610 Kč podle toho, čím domácnost topí. Celou by dostal třeba jednotlivec s čistým příjmem do zhruba 30 tisíc korun měsíčně. Od roku 2030 by postupně klesala a po roce 2032 skončila. Zranitelné domácnosti by tak měly čas požádat o pomoc s renovací nebo najít vlastní řešení.
- **Peníze z povolenek je potřeba použít cíleně, jinak se rozmělní.** Platí to pro investice do zateplení a topení i pro dočasnou platbu. Když dostanou všichni stejně, dostane každý málo a nejohroženějším domácnostem to nestačí. Cílená platba by za roky 2028–2032 stála asi 11 miliard korun a typické zranitelné domácnosti by pokryla asi 63 % zdražení topení.
" %}

{% include includes-local/ets2-blog/partner-idea.html %}

## Koho ohrožuje konec uhlí a drahý plyn?

**Asi 190 tisícům domácností by ETS2 citelně zdražilo topení a na změnu nemají.** Jsou to domácnosti s nejnižšími příjmy,[^prijem] které topí uhlím, plynem nebo teplem z menší výtopny (velké teplárny už povolenky platí)[^vytopny] a kterým by ETS2 vzalo aspoň 1 % příjmu. Ve víc než polovině z celých 190 tisíc žije důchodce. Celkem v nich žije asi 380 tisíc lidí. Nejvíc jich bydlí v rodinných domech na plyn a uhlí, často v odlehlých venkovských oblastech, například na Broumovsku nebo Frýdlantsku. Skoro polovina z celých 190 tisíc si nemůže dovolit ani neočekávaný výdaj 16 800 Kč.[^silc]

**Past je v tom, že na levnější topení nemají.** Zateplení nebo tepelné čerpadlo stojí stovky tisíc korun. Bohatší si novou technologii zvládnou pořídit sami. Chudší zůstanou u toho, co mají, a každý cenový šok, jako v letech 2022–2023 nebo v roce 2026, je zasáhne naplno. Rodinný dům na plyn spotřebuje asi o 70 % víc plynu než byt s plynovým kotlem.[^plyn] Uhlí na vytápění domácností ubývá: těžba v posledním hnědouhelném dole Bílina má skončit nejpozději v roce 2033.[^konec-uhli]

Kdo přesně to je, kde bydlí a o kolik by jim ETS2 topení zdražilo, rozebíráme v [textu o tom, kdo pomoc potřebuje](/explainery/ets2-zranitelne-domacnosti).

<script type="application/json" id="graf-skupiny-data">{{ site.data.ets2.skupiny | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-skupiny"
    title="Kolik domácností topí uhlím a plynem a kolik z nich na změnu nemá"
    caption="Jeden čtvereček = 10 tisíc domácností, červeně domácnosti, které na změnu nemají (základní scénář)"
    alt="Velikost skupin domácností podle typu bydlení a vytápění a počet zranitelných domácností v nich"
    source='výpočet IDEA při CERGE-EI z <a href="https://csu.gov.cz/zivotni-podminky">ČSÚ EU-SILC 2025</a>; byty na teple rozdělené na asi 380 tis. domácností napojených na zdroj v ETS2 a zbytek na zdrojích v ETS1, kterým by ETS2 topení nezdražilo (<a href="https://faktaoklimatu.cz/studie/2026-odchod-teplaren-od-uhli">Fakta o klimatu</a>).'
%}

## Jak z pasti ven?

**Trvale pomůže hlavně snížit spotřebu.** Základem je zateplení: zateplený dům spotřebuje méně, ať topí čímkoli, a příští fosilní krize ho tolik nezasáhne. Pomůže i výměna starého kotle za úspornější. Kdo navíc vymění kotel za tepelné čerpadlo nebo kotel na dřevo či pelety, toho by ETS2 u topení vůbec nezasáhlo. Teplo z tepelného čerpadla je už dnes levnější než z plynu a s povolenkou by bylo levnější i než z uhlí.

<script type="application/json" id="graf-cena-tepla-data">{{ site.data.ets2.cena_tepla_rd | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-cena-tepla"
    class="narrow-figure"
    title="Topit tepelným čerpadlem vyjde levněji než plynem, s ETS2 i levněji než uhlím"
    caption="Roční náklad na vytápění rodinného domu, který spotřebuje 15 MWh tepla ročně, Kč (provoz, bez ceny pořízení)"
    alt="Roční náklad na teplo pro rodinný dům: tepelné čerpadlo 24–38 tisíc Kč dnes i s ETS2, plynový kotel 43 tisíc dnes a 49 tisíc s ETS2, kotel na uhlí 32–38 tisíc dnes a 47–55 tisíc s ETS2."
    source='výpočet Fakt o klimatu z cen ČSÚ (1. pololetí 2026), povolenka ETS2 61 € za tunu CO₂; předpoklady výpočtu v <a href="/explainery/ets2-zranitelne-domacnosti">textu o tom, kdo pomoc potřebuje</a>.'
%}

## Kde na to vzít?

**Pokud by ETS2 platilo, přineslo by Česku do roku 2032 zhruba 155 miliard korun.**[^vynos] Asi 50 miliard by šlo na plán renovací a čistšího topení,[^skf] zbytek by musel stát podle evropských pravidel použít hlavně na úspory energie, dopravu a pomoc domácnostem. Dočasná platba pro domácnosti s nízkými příjmy by za pět let stála 8–11 miliard.

**Víc by platil ten, kdo víc spálí. Vrátilo by se to těm, kdo to potřebují.** Povolenku by v ceně paliva platil každý podle toho, kolik uhlí, plynu, benzínu a nafty spotřebuje. Domácnosti s vyššími příjmy jich spotřebují víc, hlavně proto, že víc jezdí autem: nejbohatší desetina by platila asi 400 Kč měsíčně, nejchudší asi 300 Kč. K tomu by přispěla i nákladní doprava a firmy. Cílená platba by část výnosu vrátila jen domácnostem s nízkými příjmy.[^decily]

<script type="application/json" id="graf-tok-data">{{ site.data.ets2.tok_penez | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-tok"
    title="Po Sociálním klimatickém plánu a přímých platbách by státu zůstalo 103 mld. Kč"
    caption="Česko, mld. Kč: kdo by zaplatil povolenky v cenách paliv a DPH z nich, kam by peníze šly (souhrn za roky 2028–2032; u Sociálního klimatického fondu celá alokace pro Česko) a na co by se použily podle našeho návrhu. Po odečtení plánu a přímých plateb by státu zůstalo asi 103 miliard korun za pět let, z toho 95 z povolenek a 8 z DPH (šedá část sloupce). Výnos z povolenek by formálně musel použít na klima a sociální opatření, smí do nich ale započítat i dnešní výdaje, a mohl by tak zčásti snižovat deficit."
    alt="Tok peněz z povolenek ETS2: kdo platí, kam jde výnos a na co by šel"
    source='výpočet Fakt o klimatu; povolenka 61 € za tunu CO₂, kurz 24,2 Kč/€, bez DPH; podrobně v <a href=\"/explainery/ets2-socialni-klimaticka-politika#kde-na-to-vzít\">textu o tom, jak pomoc zaplatit</a>.'
%}

## Proč s tím neotálet?

**Všechno to potrvá roky.** Najít poradce, připravit programy a zateplit nebo vyměnit kotle ve statisících domů nejde za jednu sezonu. Čím dřív se začne, tím víc času zbude na to, vše nastavit v klidu a dobře.

**Čím dřív domácnosti přejdou, tím dřív přestanou posílat peníze za plyn a ropu do zahraničí.** Skoro všechen zemní plyn i ropu Česko dováží. Domácnost, která zateplí a přejde na tepelné čerpadlo nebo kotel na dřevo či pelety, platí místo toho za technologie, které se často vyrábějí v Česku. Čekání přechod nezlevní: domácnosti jen déle zůstanou u paliv, jejichž cenu určují světové trhy.

## Komu by peníze měly jít?

**Peníze z plánu by měly jít nejdřív tam, kde by ETS2 zdražilo nejvíc a kde na úspory domácnost sama nemá.** Návrh Sociálního klimatického plánu zatím cílí podle příjmu a stavu domu, ne podle toho, čím se v něm topí. Výměnu zdroje počítá jen v asi 7 200 domech a domy na uhlí zvlášť nevyčleňuje. Podle Centra pro dopravu a energetiku (CDE) by přitom ETS2 nejvíc zasáhlo chudé domácnosti a ty, které topí uhlím.[^cde]

**Úplně první na řadě by měly být domácnosti se zakázaným kotlem.** Mezi zranitelnými je odhadem 8–12 tisíc domácností, které topí kotlem 1. nebo 2. emisní třídy, zakázaným od září 2024. Dočasnou platbu by nedostaly a bez pomoci by jim zůstala jen volba mezi pokutou a zimou.

**Hned po nich jsou na řadě rodinné domy na uhlí.** Zranitelných je asi 63 tisíc a ETS2 by jim zdražilo topení v průměru asi o 960 Kč měsíčně, víc než komukoli jinému. Pomůže jim hlavně výměna kotle za čistší zdroj. Je to i nejsnáz ověřitelná podpora: starý kotel se při výměně odveze, takže je jasné, že peníze šly tam, kam měly. **Domům na plyn může jako první krok stačit zateplení, třeba jen půdy nebo oken.** Spotřebu plynu sníží hned a později umožní menší a levnější tepelné čerpadlo.

**U uhlí to spěchá i z dalšího důvodu.** Těžba v dole Bílina má podle rozhodnutí Českého báňského úřadu skončit nejpozději v roce 2033.[^bilina] Uhlím dnes topí asi 200 tisíc rodinných domů. Zda a za kolik pak pro ně bude tříděné uhlí k dostání, je nejisté. Kdo do té doby kotel nevymění, může zůstat bez paliva i bez podpory, protože fond poběží jen do roku 2032.

**Těmto domácnostem ale nestačí běžná dotace na část ceny.** Nemají na spoluúčast, práce nemohou předfinancovat a často nezvládnou papíry. Čím menší příjem, tím menší doplatek: někomu postačí dotace 60 nebo 80 %, nejchudším by stát zaplatil všechno. Spoluúčast lze navíc rozložit: ve Francii si majitelé mohou na renovaci půjčit a půjčku splatí až při prodeji domu nebo z dědictví.[^par] Vždy ale platí, že domácnost nemusí nic předfinancovat a celou změnou ji provede poradce, například z místní akční skupiny nebo energetické poradny, jako už dnes u Nové zelené úsporám Light. Ve Slovinsku navíc stát stanovuje maximální ceny, aby se zakázky nenafukovaly.[^at-si] Posílit poradenství a kapacity obcí doporučuje i CDE.

**Peníze by stačily.** Výměna zdroje ve všech 63 tisících domech na uhlí by do roku 2032 stála 3,8–5,0 miliardy korun ročně, síť poradců asi čtvrt miliardy. Plán sám má asi 7 miliard ročně, s výnosem povolenek, který jde do státního rozpočtu, by peníze stačily i na zateplení, přednostně zranitelných domů na plyn. Podmínkou je, aby peníze dostali nejdřív ti, kdo by sami neinvestovali. Kdo na to má, zvládne přechod sám.


## Proč k tomu dočasná platba?

**Vyměnit kotle a zateplit domy všem, kdo to potřebují, potrvá roky.** ETS2 by ale zdražilo topení hned. Do té doby by domácnostem s nízkými příjmy pomohla měsíční platba podle toho, čím topí: 500 Kč pro rodinný dům s kotlem na uhlí nebo dřevo, 470 Kč na plyn, 360 Kč pro byt s plynovým kotlem a 290 Kč pro byt na teple z menší výtopny, z uhelné výtopny 570 Kč.

**Nárok by měla spodní polovina domácností podle příjmu.** Celou částku by dostalo nejchudších 30 %, třeba jednotlivec s čistým příjmem do zhruba 30 tisíc korun měsíčně nebo pár do 50 tisíc, s vyšším příjmem by plynule klesala: rodinný dům s kotlem na hranici nejchudších 40 % by dostal asi polovinu, zhruba 250 Kč, a u střední domácnosti by platba skončila. **Nikde tak nevznikne ostrá hranice, za kterou by se nevyplatilo vydělat víc.**

| Měsíčně | 2028 | 2029 | 2030 | 2031 | 2032 |
|---|---|---|---|---|---|
| Rodinný dům s kotlem na uhlí nebo dřevo | 500 Kč | 500 Kč | 380 Kč | 250 Kč | 130 Kč |
| Rodinný dům na plyn | 470 Kč | 470 Kč | 350 Kč | 240 Kč | 120 Kč |
| Byt s plynovým kotlem | 360 Kč | 360 Kč | 270 Kč | 180 Kč | 90 Kč |
| Byt na teple z menší výtopny | 290 Kč | 290 Kč | 220 Kč | 150 Kč | 70 Kč |
| Byt na teple z menší uhelné výtopny | 570 Kč | 570 Kč | 430 Kč | 290 Kč | 140 Kč |
{: .table}

Důchodcům by část zdražení od roku 2029 vrátila valorizace důchodu, v průměru asi 320 Kč měsíčně. Platba by se o ni snížila, dohromady by tak důchodci dostali zhruba stejně jako ostatní.

**Platbu by dostalo asi 1,1 milionu domácností s 2,7 milionu lidí. V polovině z nich, asi 570 tisících, žije starobní důchodce.** Jsou to domácnosti s nízkými příjmy, které topí uhlím, dřevem, plynem nebo teplem z menší výtopny. Patřilo by mezi ně i asi 170 tisíc zranitelných domácností, víc než čtyři pětiny.

**Dům s kotlem by dostal stejně, ať pálí uhlí, nebo dřevo.** Úřad nepozná, co kdo v kotli pálí, a třetina domácností s kotlem pálí obojí. Peníze přitom nejdou mimo cíl: dřevem topí spíš chudší domácnosti. Třetina z nich patří k 30 % nejchudších, u domů na plyn je to čtvrtina a u domů s tepelným čerpadlem pětina. Domu, který zůstane u uhlí a dostane plnou platbu, by v prvním roce vyrovnala zhruba polovinu zdražení. Dřevo by ETS2 nezdražilo. Kdo z uhlí přejde na dřevo, dostane platbu dál, ale přestane platit za dražší uhlí. Přechod se mu tak vyplatí.[^tuha]

**Kdo topí zakázaným kotlem, platbu by nedostal.** Kotle 1. a 2. emisní třídy jsou zakázané od září 2024 a stále jich topí asi 100–150 tisíc.[^zakaz-kotlu] Chudým domácnostem s takovým kotlem by měl stát přednostně vyměnit kotel, ne platit za jeho provoz.

Návrh plánu přitom s dočasnou přímou podporou vůbec nepočítá.

„…chybí kompenzace pro toto kritické přechodné období.“
{: .citace}

veřejný ochránce práv[^ochrance]
{: .citace-autor}

- **Je to most, ne trvalá dávka.** V letech 2028 a 2029 by byla plná, pak by každý rok klesala o čtvrtinu plné výše a po roce 2032 skončila.
- **Motivaci k přechodu nebere.** Je to pevná částka, takže každá ušetřená tuna uhlí se domácnosti vyplatí stejně jako bez ní. A kdo vymění kotel, platbu neztratí.
- **Vešla by se do výnosu povolenek.** Za roky 2028–2032 by stála asi 11 miliard korun, zlomek výnosu povolenek. Typické zranitelné domácnosti by v prvních letech pokryla asi čtyři pětiny zdražení topení, za celé období asi 63 %.[^typ]

<script type="application/json" id="graf-prubeh-data">{{ site.data.ets2.prubeh_platby | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-prubeh"
    title="Platba by po dvou letech každý rok klesla o čtvrtinu"
    caption="Náklad cílené platby, mld. Kč ročně; pod rokem výše platby proti plné, základní scénář"
    alt="Náklad cílené platby v letech 2028–2032: 4,8, 2,9, 2,0, 1,1 a 0,5 mld. Kč"
    source='výpočet IDEA při CERGE-EI z <a href="https://csu.gov.cz/zivotni-podminky">ČSÚ EU-SILC 2025</a>; náklad počítá s tím, že o platbu požádají všichni oprávnění; od roku 2029 u domácností s důchodcem bere v úvahu valorizaci důchodu vyvolanou ETS2, aby se stejné zdražení nehradilo dvakrát.'
%}

Jak platbu nastavit, doručit a zaplatit a jak si stojí proti plošné kompenzaci, popisujeme v [textu o tom, jak pomoc nastavit a zaplatit](/explainery/ets2-socialni-klimaticka-politika).

## Plošně, nebo cíleně?

**Plošná kompenzace podle návrhu PAQ Research a CVF je jednoduchá a dosáhne skoro na všechny. Stála by ale víc a nejzranitelnějším by pomohla jen zčásti.** Za roky 2028–2032 by nové výdaje stály asi 38 miliard korun, cílená platba asi 11. Typické zranitelné domácnosti by za tu dobu pokryl jen 41 % zdražení topení, cílená platba 63 %. U domácností důchodců je rozdíl ještě větší: 49 % proti 73 %, protože plošný návrh jim první rok nedá nic. Důchodci by dostali pomoc až v roce 2029 s valorizací, cílená platba by jim pomohla už od roku 2028.

<script type="application/json" id="graf-kompenzace-data">{{ site.data.ets2.kompenzace | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-kompenzace"
    title="Cílená platba by za menší peníze pomohla víc zranitelným domácnostem"
    caption="Pravidla přímé platby v základním scénáři: kolik by stála a kolik procent zdražení topení by pokryla typické zranitelné domácnosti, v letech plné výše"
    alt="Pravidla přímé platby: náklad proti tomu, kolik procent zdražení topení by pokryla typické zranitelné domácnosti"
    source='výpočet IDEA při CERGE-EI z <a href="https://ec.europa.eu/eurostat/web/microdata/european-union-statistics-on-income-and-living-conditions">EU-SILC 2025</a>; návrh PAQ a CVF podle <a href="https://www.paqresearch.cz/content/files/2026/03/PAQ-CVF_ETS2.pdf">PAQ Research a CVF (2026)</a>.'
%}

## Zvládneme to

Peníze by byly. Kontroly kotlů ukazují, kdo topí v kotli na tuhá paliva. Síť poradců, kteří chudším domácnostem pomáhají s dotací, už v Česku funguje z Nové zelené úsporám Light. A ze zahraničí víme, jak pomoc doručit. Vláda by k tomu potřebovala tři rozhodnutí:

1. v Sociálním klimatickém plánu poslat výměny kotlů a zateplení hlavně domácnostem, které na ně samy nemají, s podporou podle příjmu a s poradcem;
2. připravit zákon o dočasné platbě tak, aby od roku 2028 šla s důchodem, s dávkami na bydlení a na jednoduchou žádost;
3. využít výnos z povolenek tam, kde pomůže nejvíc: na trvalé snížení účtů za energie a na dočasnou platbu pro ty, kdo by na zdražení doplatili nejvíc.

## Poznámky a zdroje

[^tuha]: Výpočet IDEA při CERGE-EI z EU-SILC 2025. Třetina domácností s kotlem na tuhá paliva pálí uhlí i biomasu. Ve spodních 30 % podle příjmu je 35 % domácností v rodinných domech na dřevo, 34 % na uhlí, 25 % na plyn a 18 % s tepelným čerpadlem. Průměrné zdražení u zranitelných domů na uhlí by bylo asi 960 Kč měsíčně. Plná platba by ho v roce 2028 vyrovnala z 51 %; za všechny zranitelné domy na uhlí, včetně těch se sníženou platbou nebo zakázaným kotlem, z 41 %.

[^zakaz-kotlu]: Zákon č. 201/2012 Sb., o ochraně ovzduší. Odhady počtu: asi 150 tisíc těsně před zákazem ([MŽP, květen 2024](https://mzp.gov.cz/sites/mzp.cz/files/tiskove-zpravy/TK_20.05.2024_Kotle.pdf)), v roce 2026 podle výrobců a asociací 100–150 tisíc ([oEnergetice](https://oenergetice.cz/teplarenstvi/k-vymene-stale-zbyva-az-150-tisic-kotlu-firmy-cekaji-napor-po-lete)).

[^konec-uhli]: Uhlí pro domácnosti ubývá nezávisle na ETS2: od 1. září 2024 platí zákaz provozu kotlů na tuhá paliva 1. a 2. emisní třídy ([MŽP](https://mzp.gov.cz/sites/mzp.cz/files/tiskove-zpravy/TK_20.05.2024_Kotle.pdf)), ostatní hnědouhelné doly mají skončit kolem roku 2030 a Bílina jako poslední nejpozději v roce 2033 ([Ekonomický deník](https://ekonomickydenik.cz/konec-uhli-v-cesku-vetsina-dolu-zavre-do-peti-let/), [oEnergetice](https://oenergetice.cz/uhli/tezba-hnedeho-uhli-v-dole-bilina-skonci-v-roce-2033-potvrdil-cesky-bansky-urad)).
[^silc]: Výpočet IDEA při CERGE-EI z [ČSÚ EU-SILC 2025](https://csu.gov.cz/zivotni-podminky); zranitelné domácnosti jsou ve spodních třech desetinách podle příjmu, 95% interval spolehlivosti 170–210 tisíc; postup a intervaly spolehlivosti v [textu o tom, kdo pomoc potřebuje](/explainery/ets2-zranitelne-domacnosti#metodika).
[^vynos]: Český podíl na vydražených povolenkách ETS2 při ceně 61 € za tunu CO₂ a kurzu 24,2 Kč za euro, bez DPH; výpočet v [textu o tom, jak pomoc zaplatit](/explainery/ets2-socialni-klimaticka-politika#kde-na-to-vzít).
[^plyn]: Roční spotřeba plynu v rodinném domě 1 554 m³ a v bytě s vlastním plynovým kotlem 916 m³, veškerá spotřeba plynu v domácnosti (ČSÚ, šetření ENERGO 2021, tabulka 2-10).
[^vytopny]: Zdroje do 20 MW celkového jmenovitého tepelného příkonu. Větší teplárny a výtopny jsou v ETS1 od roku 2005 a ETS2 by jejich teplo nezdražilo.
[^skf]: Česko může z fondu za roky 2026–2032 dostat až 1,56 miliardy eur, asi 38 miliard korun ([nařízení (EU) 2023/955](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023R0955)); nejméně čtvrtinu plánu platí stát sám, a to může z výnosu povolenek ETS2, ne z rozpočtu navíc. Podrobněji v [textu o tom, jak pomoc zaplatit](/explainery/ets2-socialni-klimaticka-politika#kde-na-to-vzít).
[^decily]: Výpočet IDEA při CERGE-EI z [ČSÚ EU-SILC 2025](https://csu.gov.cz/zivotni-podminky), základní scénář (61 € za tunu CO₂, rok 2028): průměrné zdražení vytápění a pohonných hmot na domácnost v nejchudší a nejbohatší desetině podle příjmu a podíl domácností v horních pěti desetinách na celkovém zdražení placeném domácnostmi (54 %).
[^ochrance]: Veřejný ochránce práv, [připomínky k první verzi Sociálního klimatického plánu](https://www.ochrance.cz/uploads-import/ESO/57597-2025_soci%C3%A1ln%C3%AD_klimatick%C3%BD_pl%C3%A1n.pdf).
[^cde]: Centrum pro dopravu a energetiku, [Sociální klimatický plán. Co obsahuje a co v něm chybí?](https://www.cde-org.cz/media/object/2884/skf_analyza_04_2026.docx.pdf) (duben 2026).
[^par]: Prêt avance rénovation, [Ministère de l'Économie](https://www.economie.gouv.fr/particuliers/pret-avance-renovation-energetique-financement-travaux) (2026); bez úroků prvních deset let, nejvýš 50 000 €.
[^bilina]: [Těžba hnědého uhlí v dole Bílina skončí v roce 2033, potvrdil Český báňský úřad](https://oenergetice.cz/uhli/tezba-hnedeho-uhli-v-dole-bilina-skonci-v-roce-2033-potvrdil-cesky-bansky-urad), oEnergetice.cz (2025).
[^typ]: Typická domácnost je medián: polovina zranitelných domácností by dostala víc, polovina méně. Počítají se i ty, které by nedostaly nic. Výpočet IDEA při CERGE-EI z EU-SILC 2025, průměr let 2028–2032.
[^prijem]: Spodní tři desetiny domácností podle ekvivalizovaného příjmu, tedy příjmu přepočteného na spotřební jednotky. První dospělý má váhu 1, další členové od 14 let 0,5 a děti 0,3 (stupnice OECD, kterou používá ČSÚ). Hranice je 30. percentil.
[^at-si]: [Sauber Heizen für Alle](https://www.umweltfoerderung.at/fileadmin/user_upload/umweltfoerderung/private/sauber_heizen_fuer_alle/SHFA2026_Infoblatt.pdf) (Rakousko), [ZERO 500](https://zero500.ekosklad.si/uploads/5b300c08-5c34-4700-a3cf-018ce424ed34/Javni-poziv-ZERO-500.pdf) (Slovinsko).
