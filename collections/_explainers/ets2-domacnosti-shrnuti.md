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
  Zhruba 240 tisíc domácností s nízkými příjmy je v pasti drahého topení uhlím a plynem a na čistší topení nemají. Dostat je z ní jde: zacílit na ně investice z výnosu povolenek ETS2 a do doby, než se k nim investice dostanou, je chránit dočasnou platbou.
---

{% include tldr.html title="Hlavní zjištění" content="
- **Asi 240 tisíc domácností je v pasti drahého topení.** Mají nízké příjmy, topí uhlím, plynem nebo teplem z menší výtopny a ETS2 by jim bez pomoci vzalo aspoň 1 % příjmu. Většina z nich už dnes dává za energie neúměrně velkou část příjmu a skoro polovina nemá rezervu ani na nečekaný výdaj.
- **Ven vede méně fosilního topení.** Zateplený dům s tepelným čerpadlem nebo moderním kotlem na dřevo či pelety příští cenový šok s uhlím a plynem nezasáhne. Teplo z tepelného čerpadla se sazbou pro tepelná čerpadla je už dnes levnější než z plynového kotle, s ETS2 i levnější než z uhlí.
- **Peníze na to by byly.** Povolenky ETS2 by Česku za roky 2028–2032 vynesly zhruba 155 miliard korun, část z nich přes Sociální klimatický fond.
- **Investice je potřeba zacílit.** Kdo na zateplení nebo nový zdroj má, přejde i sám. Peníze by proto měly jít hlavně domácnostem, které na to nemají: s dotací podle toho, kolik zvládnou, platbou rovnou firmě a s průvodcem, který je celou změnou provede.
- **Do roku 2028 to celé nestihneme.** Výměna kotlů a zateplení trvá roky, ETS2 by ale zdražilo topení hned. Na přechodnou dobu proto navrhujeme dočasnou měsíční platbu 300–870 Kč podle toho, čím domácnost topí. Za roky 2028–2032 by stála asi 16 miliard korun, zlomek výnosu z povolenek.
" %}

{% include includes-local/ets2-blog/partner-idea.html %}

## Kdo je v pasti?

**Zhruba 240 tisícům domácností, asi 5,3 % všech, by ETS2 bez pomoci ještě přitížilo.** Jsou to domácnosti s nejnižšími příjmy, které topí uhlím, plynem nebo teplem z menší výtopny a kterým by zdražení vzalo aspoň 1 % příjmu. Jde asi o 495 tisíc lidí. Nejvíc jich bydlí v rodinných domech na plyn a uhlí, často na periferiích, například na Broumovsku nebo Frýdlantsku. Víc než polovina těchto domácností má důchodce, v rodinných domech dvě třetiny. Skoro polovina z nich si nemůže dovolit ani neočekávaný výdaj 15 600 Kč.[^silc]

**Past je v tom, že na levnější topení nemají.** Tepelné čerpadlo nebo zateplení stojí stovky tisíc korun. Hrozí, že od uhlí a plynu odejdou hlavně bohatší domácnosti a chudší zůstanou u paliv, která se zdražují. Každý cenový šok, jako v letech 2022–2023 nebo v roce 2026, je proto zasáhne naplno.

Kdo přesně to je, kde bydlí a o kolik by jim ETS2 topení zdražilo, rozebíráme v [textu o tom, kdo pomoc potřebuje](/explainery/ets2-zranitelne-domacnosti).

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
    source='výpočet Fakt o klimatu z cen ČSÚ (1. pololetí 2026), povolenka ETS2 61 € za tunu CO₂; předpoklady výpočtu v <a href="/explainery/ets2-zranitelne-domacnosti">textu o tom, kdo pomoc potřebuje</a>.'
%}

## Kde na to vzít?

**Peníze by byly.** Od roku 2028 by dodavatelé uhlí, plynu, benzínu a nafty kupovali evropské povolenky ETS2. Česku by do roku 2032 vynesly zhruba 155 miliard korun.[^vynos] Část by šla přes Sociální klimatický fond, ze kterého se platí plán renovací a čistšího vytápění (s českým podílem asi 50 miliard).[^skf] I po jeho zaplacení by zbývalo kolem 100 miliard. Ty musí stát podle evropských pravidel použít na klimatická a sociální opatření: renovace budov, čistší vytápění včetně modernizace tepláren, veřejnou dopravu a čistší auta, nebo přímou podporu domácností s nízkými příjmy. Přímá platba tedy není odklon peněz jinam, je to jeden z účelů, na které výnos podle pravidel smí jít. Na ostatní by zbylo dost: platba by za roky 2028–2032 stála asi 16 miliard ze zhruba 100. A protože by byla dočasná, s každým rokem by na renovace, teplo a dopravu zbývalo víc.

**Peníze by se braly hlavně těm, kdo spálí víc, a vracely by se těm, kdo to potřebují.** Povolenku by v ceně paliva platil každý podle toho, kolik uhlí, plynu, benzínu a nafty spotřebuje. Domácnosti s vyššími příjmy jich spotřebují víc, hlavně kvůli autům: nejbohatší desetina by platila asi 410 Kč měsíčně, nejchudší asi 270 Kč. Víc než polovinu toho, co by zaplatily domácnosti, by nesla příjmově vyšší polovina. K tomu by přispěla i nákladní doprava a firmy. Cílená platba by část výnosu vrátila jen domácnostem s nízkými příjmy. Ekonomové tomu říkají progresivní využití výnosů: cenový signál zůstává pro všechny, protože platba nezávisí na tom, kolik kdo spálí, zátěž ale nese ten, kdo ji unese.[^decily]

<script type="application/json" id="graf-tok-data">{{ site.data.ets2.tok_penez | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-tok"
    title="Kam by šly peníze z povolenek ETS2"
    caption="Česko, mld. Kč: kdo by povolenky v cenách paliv zaplatil a kam by šel výnos (souhrn za roky 2028–2032), Sociální klimatický fond za roky 2026–2032 a na co by se peníze použily podle našeho návrhu"
    alt="Tok peněz z povolenek ETS2: kdo platí, kam jde výnos a na co by šel"
    source='výpočet Fakt o klimatu; povolenka 61 € za tunu CO₂, kurz 24,2 Kč/€, bez DPH; podrobně v <a href=\"/explainery/ets2-socialni-klimaticka-politika#kde-na-to-vzít\">textu o tom, jak pomoc zaplatit</a>.'
%}

## Komu by peníze měly jít?

**Peníze z plánu by měly jít přednostně tam, kde by ETS2 zdražilo nejvíc a kde domácnost sama nepřejde.** Český návrh Sociálního klimatického plánu ale cílí podle příjmu a stavu domu, ne podle toho, čím se v něm topí. Výměnu zdroje počítá jen v asi 7 200 domech a domy na uhlí zvlášť nevyčleňuje. Centrum pro dopravu a energetiku (CDE) upozorňuje, že dopady ETS2 se podle způsobu vytápění velmi liší a nejvíc by zasáhly příjmově chudé domácnosti a domácnosti topící uhlím. Se zdroji je proto podle něj „třeba pracovat důsledně a cíleně“.[^cde]

**Na prvním místě jsou rodinné domy na uhlí.** Zranitelných je asi 66 tisíc a ETS2 by jim zdražilo topení v průměru o 890 Kč měsíčně, víc než komukoli jinému. Pomůže jim hlavně výměna kotle za čistší zdroj. Je to i nejsnáz ověřitelná podpora: starý kotel se při výměně odveze, takže je jasné, že peníze šly tam, kam měly. **Domům na plyn může jako první krok stačit zateplení.** Spotřebu plynu sníží hned a později umožní menší a levnější tepelné čerpadlo. Kdo dostane kolik, by šlo určit podle hranice zranitelnosti z naší analýzy.

**U uhlí to spěchá i z dalšího důvodu.** Těžba v dole Bílina má podle rozhodnutí Českého báňského úřadu skončit nejpozději v roce 2033.[^bilina] Uhlím dnes topí asi 220 tisíc rodinných domů. Zda a za kolik pak pro ně bude tříděné uhlí k dostání, je nejisté. Kdo do té doby kotel nevymění, může zůstat bez paliva i bez podpory, protože fond poběží jen do roku 2032.

**Těmto domácnostem ale nestačí běžná dotace na část ceny.** Nemají na spoluúčast, práce nemohou předfinancovat a často nezvládnou papíry. Podpora by proto měla odstupňovat, kolik domácnost doplatí, podle toho, kolik zvládne. Někomu postačí dotace 60 nebo 80 %, nejchudším plná úhrada. Spoluúčast lze navíc rozložit: ve Francii si majitelé mohou na renovaci půjčit a půjčku splatí až při prodeji domu nebo z dědictví.[^par] Vždy ale platí, že peníze jdou rovnou firmě a domácnost provede celou změnou průvodce z obce. Tak to dělají Rakousko a Slovinsko. Posílit kapacity obcí doporučuje i CDE.

**Vyšlo by to.** Výměna zdroje ve všech 66 tisících domech na uhlí by do roku 2032 stála 4,0–5,3 miliardy korun ročně, síť průvodců asi čtvrt miliardy. Plán má asi 7 miliard ročně, takže by zbyly peníze i na zateplení, přednostně zranitelných domů na plyn. Podmínkou je, aby peníze dostali nejdřív ti, kdo by sami neinvestovali.


## Proč k tomu dočasná platba?

**Snížit fosilní náročnost vytápění u všech domácností v pasti potrvá roky.** ETS2 by ale zdražilo topení hned. Do té doby by domácnostem s nízkými příjmy pomohla měsíční platba podle toho, čím topí: 870 Kč pro rodinný dům na uhlí, 490 Kč na plyn, 340 Kč pro byt s plynovým kotlem a 300 Kč pro byt na teple z menší výtopny.

**Platbu by dostalo asi 1,1 milionu domácností, v nichž žije 2,7 milionu lidí, a víc než polovina z nich, asi 630 tisíc, by byly domácnosti s důchodcem.** Jsou to domácnosti s nízkými příjmy, které topí uhlím, plynem nebo teplem z menší výtopny. Mezi nimi by bylo 210 tisíc zranitelných, 87 % všech.

Návrh plánu s přímou podporou přesto nepočítá a veřejný ochránce práv mu vytýká, že v něm „chybí kompenzace pro toto kritické přechodné období“.[^ochrance]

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

Jak platbu nastavit, doručit a zaplatit a jak si stojí proti plošné kompenzaci, popisujeme v [textu o tom, jak pomoc nastavit a zaplatit](/explainery/ets2-socialni-klimaticka-politika).

## Plošně, nebo cíleně?

**Plošná kompenzace podle návrhu PAQ Research a CVF je jednoduchá a dosáhne skoro na všechny. Stála by ale asi čtyřikrát víc a nejzranitelnějším by pomohla jen zčásti.** Za roky 2028–2032 by stála asi 66 miliard korun, cílená platba asi 16. Zranitelným domácnostem by pokryla v průměru 46 % zdražení topení, cílená platba 85 %.

<script type="application/json" id="graf-kompenzace-data">{{ site.data.ets2.kompenzace | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-kompenzace"
    title="Cílená platba by za menší peníze pomohla víc zranitelným domácnostem"
    caption="Pravidla přímé platby v základním scénáři: kolik by stála ročně a kolika zranitelným domácnostem by vyrovnala zdražení vytápění (po platbě jim ETS2 nebere ani 1 % příjmu), v letech plné výše"
    alt="Pravidla přímé platby: roční náklad proti počtu zranitelných domácností, kterým platba vyrovná zdražení"
    source='výpočet Fakt o klimatu z <a href="https://ec.europa.eu/eurostat/web/microdata/european-union-statistics-on-income-and-living-conditions">EU-SILC 2024</a>; návrh PAQ a CVF podle <a href="https://www.paqresearch.cz/content/files/2026/03/PAQ-CVF_ETS2.pdf">PAQ Research a CVF (2026)</a>.'
%}

## Proč s tím neotálet?

**Každý rok odkladu znamená další rok, kdy za plyn a ropu posíláme peníze do zahraničí.** Plyn i ropu Česko skoro celé dováží. Domácnost, která zateplí a přejde na tepelné čerpadlo nebo kotel na dřevo či pelety, platí místo toho za elektřinu a palivo vyrobené převážně doma a peníze zůstávají v české ekonomice. Odklad ETS2 by přechod nezlevnil, jen posunul: domácnosti by déle zůstaly u paliv, jejichž cenu určují světové trhy, a s odkladem by se posunuly i peníze ze Sociálního klimatického fondu na zateplení a čistší zdroje. Kdo začne dřív, dřív přestane platit za dovoz a dřív bude odolný proti příští krizi.

## Zvládneme to

Peníze by byly, máme kontroly kotlů, podle kterých jde poznat, kdo čím topí, obce, které své lidi znají, a zkušenosti ze zahraničí, jak pomoc doručit. Návrh Sociálního klimatického plánu zatím s přímou pomocí nepočítá, evropská pravidla ji ale dovolují. Jde to. Vláda by k tomu potřebovala tři rozhodnutí:

1. v Sociálním klimatickém plánu poslat výměny kotlů hlavně domácnostem, které na ně nemají, s plnou úhradou a průvodcem;
2. připravit zákon o dočasné platbě tak, aby od roku 2028 šla s důchodem, s dávkami na bydlení a na jednoduchou žádost;
3. zaplatit ji z výnosu povolenek.

## Poznámky a zdroje

[^silc]: Výpočet Fakt o klimatu z [ČSÚ EU-SILC 2024](https://csu.gov.cz/zivotni-podminky); zranitelné domácnosti jsou ve spodních třech desetinách podle příjmu, 95% interval spolehlivosti 220–262 tisíc; postup a intervaly spolehlivosti v [textu o tom, kdo pomoc potřebuje](/explainery/ets2-zranitelne-domacnosti#metodika).
[^vynos]: Český podíl na vydražených povolenkách ETS2 při ceně 61 € za tunu CO₂ a kurzu 24,2 Kč za euro, bez DPH; výpočet v [textu o tom, jak pomoc zaplatit](/explainery/ets2-socialni-klimaticka-politika#kde-na-to-vzít).
[^skf]: Česko může z fondu za roky 2026–2032 dostat až 1,56 miliardy eur, asi 38 miliard korun ([nařízení (EU) 2023/955](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023R0955)); nejméně čtvrtinu plánu doplácí stát ze svého rozpočtu. Podrobněji v [textu o tom, jak pomoc zaplatit](/explainery/ets2-socialni-klimaticka-politika#kde-na-to-vzít).
[^decily]: Výpočet Fakt o klimatu z [ČSÚ EU-SILC 2024](https://csu.gov.cz/zivotni-podminky), základní scénář (61 € za tunu CO₂, rok 2028): průměrné zdražení vytápění a pohonných hmot na domácnost v nejchudší a nejbohatší desetině podle příjmu a podíl domácností v horních pěti desetinách na celkovém zdražení placeném domácnostmi (55 %).
[^ochrance]: Veřejný ochránce práv, [připomínky k první verzi Sociálního klimatického plánu](https://www.ochrance.cz/uploads-import/ESO/57597-2025_soci%C3%A1ln%C3%AD_klimatick%C3%BD_pl%C3%A1n.pdf).
[^cde]: Centrum pro dopravu a energetiku, [Sociální klimatický plán. Co obsahuje a co v něm chybí?](https://www.cde-org.cz/media/object/2884/skf_analyza_04_2026.docx.pdf) (duben 2026).
[^par]: Prêt avance rénovation, [Ministère de l'Économie](https://www.economie.gouv.fr/particuliers/pret-avance-renovation-energetique-financement-travaux) (2026); bez úroků prvních deset let, nejvýš 50 000 €.
[^bilina]: [Těžba hnědého uhlí v dole Bílina skončí v roce 2033, potvrdil Český báňský úřad](https://oenergetice.cz/uhli/tezba-hnedeho-uhli-v-dole-bilina-skonci-v-roce-2033-potvrdil-cesky-bansky-urad), oEnergetice.cz (2025).
