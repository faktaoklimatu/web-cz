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
- /assets-local/js/chart-download.js
- /assets-local/js/ets2-grafy.js
perex: |
  Zhruba 240 tisíc domácností s nízkými příjmy topí uhlím, plynem nebo teplem z menší výtopny a na výměnu topení nemají. Ven z této pasti vede méně fosilního topení: zateplení a čistší zdroj. Peníze na to by mohly přijít z evropské povolenky ETS2 a Sociálního klimatického fondu, pokud by šly hlavně těm, kdo na výměnu sami nemají. Výměna potrvá roky, ETS2 by ale zdražilo uhlí a plyn už v roce 2028. Do té doby proto navrhujeme dočasnou přímou platbu. Zvládneme to.
---

{% include tldr.html title="Hlavní zjištění" content="
- **Asi 240 tisíc domácností je v pasti drahého topení.** Mají nízké příjmy, topí uhlím, plynem nebo teplem z menší výtopny a ETS2 by jim bez pomoci vzalo aspoň 1 % příjmu. Většina z nich už dnes dává za energie neúměrně velkou část příjmu a skoro polovina nemá rezervu ani na nečekaný výdaj.
- **Ven vede méně fosilního topení.** Zateplený dům s tepelným čerpadlem nebo moderním kotlem na dřevo či pelety příští cenový šok s uhlím a plynem nezasáhne. Teplo z tepelného čerpadla se sazbou pro tepelná čerpadla je už dnes levnější než z plynového kotle, s ETS2 i levnější než z uhlí.
- **Peníze na to by byly.** Povolenky ETS2 by Česku za roky 2028–2032 vynesly zhruba 155 miliard korun, část z nich přes Sociální klimatický fond.
- **Investice je potřeba zacílit.** Kdo na výměnu má, přejde i sám. Peníze na výměny by proto měly jít hlavně domácnostem, které na výměnu nemají: celou úhradou, platbou rovnou firmě a s průvodcem, který domácnost výměnou provede.
- **Do roku 2028 to celé nestihneme.** Výměna kotlů a zateplení trvá roky, ETS2 by ale zdražilo topení hned. Na přechodnou dobu proto navrhujeme dočasnou měsíční platbu 300–870 Kč podle toho, čím domácnost topí. Za roky 2028–2032 by stála asi 16 miliard korun, zlomek výnosu z povolenek.
" %}

## Kdo je v pasti?

**Zhruba 240 tisícům domácností, asi 5,3 % všech, by ETS2 bez pomoci ještě přitížilo.** Jsou to domácnosti s nejnižšími příjmy, které topí uhlím, plynem nebo teplem z menší výtopny a kterým by zdražení vzalo aspoň 1 % příjmu. Nejvíc jich bydlí v rodinných domech na plyn a uhlí, často na periferiích. Skoro polovina z nich si nemůže dovolit ani neočekávaný výdaj 15 600 Kč.[^silc]

**Past je v tom, že na levnější topení nemají.** Tepelné čerpadlo nebo zateplení stojí stovky tisíc korun. Hrozí, že od uhlí a plynu odejdou hlavně bohatší domácnosti a chudší zůstanou u paliv, která se zdražují. Každý cenový šok, jako v letech 2022–2023 nebo v roce 2026, je proto zasáhne naplno.

Kdo přesně to je, kde bydlí a o kolik by jim ETS2 topení zdražilo, rozebíráme v [prvním dílu série](/explainery/ets2-zranitelne-domacnosti).

<script type="application/json" id="graf-skupiny-data">{{ site.data.ets2.skupiny | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-skupiny"
    title="Kolik domácností topí uhlím a plynem a kolik z nich je zranitelných"
    caption="Jeden čtvereček = 10 tisíc domácností, červeně zranitelné domácnosti (základní scénář)"
    alt="Velikost skupin domácností podle typu bydlení a vytápění a počet zranitelných domácností v nich"
    source='výpočet Fakt o klimatu z <a href="https://csu.gov.cz/zivotni-podminky">ČSÚ EU-SILC 2024</a>; byty na teple rozdělené na asi 380 tis. domácností napojených na zdroj v ETS2 a zbytek na zdrojích v ETS1, kterým by ETS2 topení nezdražilo (<a href="https://faktaoklimatu.cz/studie/2026-odchod-teplaren-od-uhli">Fakta o klimatu</a>).'
%}

## Jak z pasti ven?

**Trvalé řešení je méně uhlí a plynu v topení.** Domácnost, která zateplí a přejde na tepelné čerpadlo nebo moderní kotel na dřevo či pelety, už při příští krizi nezaplatí víc a ETS2 by se jí netýkalo. Provoz tepelného čerpadla vychází levněji už dnes a přechod se za dobu životnosti často vyplatí.

<script type="application/json" id="graf-cena-tepla-data">{{ site.data.ets2.cena_tepla_rd | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-cena-tepla"
    class="narrow-figure"
    title="Topit tepelným čerpadlem vyjde levněji než plynem, s ETS2 i levněji než uhlím"
    caption="Roční náklad na vytápění rodinného domu, který spotřebuje 15 MWh tepla ročně, Kč (provoz, bez ceny pořízení)"
    alt="Roční náklad na teplo pro rodinný dům: tepelné čerpadlo 24–38 tisíc Kč dnes i s ETS2, plynový kotel 43 tisíc dnes a 49 tisíc s ETS2, kotel na uhlí 32–38 tisíc dnes a 47–55 tisíc s ETS2."
    source='výpočet Fakt o klimatu z cen ČSÚ (1. pololetí 2026), povolenka ETS2 61 € za tunu CO₂; předpoklady výpočtu v <a href="/explainery/ets2-zranitelne-domacnosti">prvním dílu</a>.'
%}

## Kde na to vzít?

**Peníze by byly.** Od roku 2028 by dodavatelé uhlí, plynu, benzínu a nafty kupovali evropské povolenky ETS2. Česku by do roku 2032 vynesly zhruba 155 miliard korun.[^vynos] Část by šla přes Sociální klimatický fond, ze kterého se platí plán výměn a renovací (s českým podílem asi 50 miliard).[^skf] I po jeho zaplacení by zbývalo kolem 100 miliard.

## Komu by peníze měly jít?

**Rozhodující je, komu peníze půjdou.** Kdo na tepelné čerpadlo nebo zateplení má, přejde i sám a ETS2 mu dá další důvod. Domácnostem v pasti ale nestačí dotace na část ceny. Potřebují:

- **celou úhradu**, protože nemají na spoluúčast;
- **platbu rovnou firmě**, aby výměnu nemusely předfinancovat;
- **průvodce z obce**, který jim pomůže s žádostí i s výběrem řešení.

Tak to dělají Rakousko a Slovinsko. Český návrh plánu zatím počítá s výměnou zdroje jen v asi 7 200 domech a na domy na uhlí zvlášť nemíří.

Vyměnit zdroj ve všech 66 tisících zranitelných domech na uhlí by do roku 2032 stálo 4,0–5,3 miliardy korun ročně, síť průvodců asi čtvrt miliardy. Z plánu (asi 7 miliard ročně) by to šlo zaplatit, pokud se peníze nerozdrobí mezi ty, kdo by investovali i sami. Na dočasnou platbu by zbyly výnosy z povolenek mimo plán.

<script type="application/json" id="graf-financovani-data">{{ site.data.ets2.financovani | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-financovani"
    title="Sociální klimatický plán by měl asi 7 miliard ročně, cílená pomoc by stála 10–11"
    caption="Základní scénář, mld. Kč ročně"
    alt="Peníze ze Sociálního klimatického fondu a náklad pomoci zranitelným domácnostem, mld. Kč ročně"
    source='výpočet Fakt o klimatu z <a href="https://ec.europa.eu/eurostat/web/microdata/european-union-statistics-on-income-and-living-conditions">EU-SILC 2024</a>; <a href="https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023R0955">nařízení (EU) 2023/955</a>.'
%}

## Proč k tomu dočasná platba?

**Výměny se ke všem dostanou až za roky.** ETS2 by ale zdražilo topení hned. Do té doby by domácnostem s nízkými příjmy pomohla měsíční platba podle toho, čím topí: 870 Kč pro rodinný dům na uhlí, 490 Kč na plyn, 340 Kč pro byt s plynovým kotlem a 300 Kč pro byt na teple z menší výtopny.

- **Je to most, ne trvalá dávka.** V letech 2028 a 2029 by byla plná, pak by každý rok klesala o čtvrtinu plné výše a po roce 2032 skončila.
- **Motivaci k přechodu nebere.** Je to pevná částka, takže každá ušetřená tuna uhlí se domácnosti vyplatí stejně jako bez ní. A kdo vymění kotel, platbu neztratí.
- **Vešla by se do výnosu povolenek.** Za roky 2028–2032 by stála asi 16 miliard korun, zlomek výnosu povolenek. Zranitelným domácnostem by v průměru pokryla 85 % zdražení topení.

<script type="application/json" id="graf-prubeh-data">{{ site.data.ets2.prubeh_platby | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-prubeh"
    title="Platba by po dvou letech každý rok klesla o čtvrtinu"
    caption="Náklad cílené platby, mld. Kč ročně; pod rokem výše platby proti plné, základní scénář"
    alt="Náklad cílené platby v letech 2028–2032: 5,7, 4,6, 3,2, 1,9 a 0,7 mld. Kč"
    source='výpočet Fakt o klimatu z <a href="https://csu.gov.cz/zivotni-podminky">ČSÚ EU-SILC 2024</a>; náklad počítá s tím, že o platbu požádají všichni oprávnění; od roku 2029 je u domácností s důchodcem snížená o valorizaci důchodu vyvolanou ETS2.'
%}

Jak platbu nastavit, doručit a zaplatit a jak si stojí proti plošné kompenzaci, popisujeme ve [druhém dílu série](/explainery/ets2-socialni-klimaticka-politika).

## Co z toho plyne pro otázky premiérů V4

Předsedové vlád Polska, Maďarska, Slovenska a Česka v listopadu 2026 požádali Evropskou komisi o nové posouzení dopadů ETS2 v osmi oblastech.[^v4] Na několik otázek už česká data odpovídají:

- **Dopady na skupiny domácností** (oblast 2). Zdražení by nejvíc zasáhlo rodinné domy na uhlí a plyn s nízkými příjmy, často na periferiích. Bytů na teple z velkých tepláren by se ETS2 netýkalo. Bez možnosti přejít na jiné topení jsou hlavně domácnosti bez úspor.
- **Realistická cena povolenky** (oblast 1). Počítáme s 61 eury za tunu v roce 2028. Dopady rostou s cenou zhruba úměrně: při o pětinu vyšší ceně by byly zhruba o pětinu vyšší.
- **Hrubá zátěž proti čistému dopadu** (oblast 4). Domácnosti by za roky 2028–2032 zaplatily v cenách paliv zhruba 155 miliard korun, stát by je ale dostal zpět. Cílená platba za asi 16 miliard by zranitelným domácnostem pokryla v průměru 85 % zdražení topení.
- **Stačí Sociální klimatický fond a přijde pomoc včas?** (oblast 7). Plán by měl asi 7 miliard ročně, cílená pomoc by stála 10–11 miliard. Zbytek by šlo zaplatit z ostatních výnosů z dražeb. Investice se do roku 2028 ke všem nedostanou, proto je potřeba dočasná platba.
- **Start v roce 2028 a tempo přechodu** (oblast 8). Výměna uhelných kotlů ve všech 66 tisících zranitelných domech by do roku 2032 stála 4,0–5,3 miliardy ročně. Je to proveditelné, pokud se začne hned.

Na inflaci, makroekonomické dopady, firmy a srovnání s jinými zeměmi (oblasti 3, 5 a 6) naše analýza neodpovídá.

## Zvládneme to

Peníze by byly, máme kontroly kotlů, podle kterých jde poznat, kdo čím topí, obce, které své lidi znají, a zkušenosti ze zahraničí, jak pomoc doručit. Návrh Sociálního klimatického plánu zatím s přímou pomocí nepočítá, evropská pravidla ji ale dovolují. Jde to. Vláda by k tomu potřebovala tři rozhodnutí:

1. v Sociálním klimatickém plánu poslat výměny kotlů hlavně domácnostem, které na ně nemají, s plnou úhradou a průvodcem;
2. připravit zákon o dočasné platbě tak, aby od roku 2028 šla s důchodem, s dávkami na bydlení a na jednoduchou žádost;
3. zaplatit ji z výnosu povolenek.

## Poznámky a zdroje

[^silc]: Výpočet Fakt o klimatu z [ČSÚ EU-SILC 2024](https://csu.gov.cz/zivotni-podminky); zranitelné domácnosti jsou ve spodních třech desetinách podle příjmu, 95% interval spolehlivosti 220–262 tisíc; postup a intervaly spolehlivosti v [prvním dílu](/explainery/ets2-zranitelne-domacnosti#metodika).
[^vynos]: Český podíl na vydražených povolenkách ETS2 při ceně 61 € za tunu CO₂ a kurzu 24,2 Kč za euro, bez DPH; výpočet v [druhém dílu](/explainery/ets2-socialni-klimaticka-politika#kde-na-to-vzít).
[^skf]: Česko může z fondu za roky 2026–2032 dostat až 1,56 miliardy eur, asi 38 miliard korun ([nařízení (EU) 2023/955](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023R0955)); nejméně čtvrtinu plánu doplácí stát ze svého rozpočtu. Podrobněji v [druhém dílu](/explainery/ets2-socialni-klimaticka-politika#kde-na-to-vzít).
[^v4]: Dopis Donalda Tuska, Pétera Magyara, Roberta Fica a Andreje Babiše předsedkyni Evropské komise Ursule von der Leyenové z 23. listopadu 2026 s přílohou „ETS2: Eight Areas the Commission’s New Assessment Should Not Overlook“.
