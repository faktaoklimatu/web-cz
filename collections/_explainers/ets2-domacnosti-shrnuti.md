---
layout:      explainer
title:       "Statisíce lidí jsou v pasti drahého topení. Státnímu plánu chybí přechodná přímá podpora"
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
  Asi 380 tisíc lidí s nízkými příjmy topí plynem, uhlím nebo z menší výtopny. Často to jsou důchodci. Na zateplení či nový účinnější kotel většinou nemají. Cena dováženého plynu kolísá a hnědé uhlí brzy nebude. Zpoplatnění emisí z topení a dopravy (ETS2) by jim topení dál zdražilo. Stát by z něj ale za pět let získal asi 154 miliard, které by šlo využít na úsporná opatření pro zranitelné domácnosti. Státní plán pomoci však nepočítá s přechodnou podporou, než pomoc dorazí. Na problém upozorňují veřejný ochránce práv i další odborníci.
---

{% include includes-local/ets2-blog/partner-idea.html %}

## Drahé topení nejvíc ohrožuje chudé v nezateplených rodinných domech

**Drahý plyn a ubývání hnědého uhlí ohrožují především chudé, kteří žijí v rodinných domech ve špatném stavu.** Zdražení topení by citelně zasáhlo asi 380 tisíc lidí v asi 190 tisících domácností s nejnižšími příjmy,[^prijem] které topí uhlím, plynem nebo teplem z menší výtopny (velké teplárny už povolenky platí).[^vytopny] Mezi „chudé“ domácnosti řadíme například jednotlivce s čistým příjmem do zhruba 30 tisíc korun měsíčně nebo důchodcovský pár do zhruba 50 tisíc (v příjmech roku 2028). Většina z nich bydlí v rodinných domech na uhlí nebo plyn, často v odlehlých venkovských oblastech, například na Frýdlantsku nebo Sedlčansku.

**Nejzranitelnější skupinou je zhruba 60–65 tisíc domácností s nízkými příjmy v rodinných domech na uhlí.** Zpoplatnění emisí z uhlí by jim zdražilo topení v průměru asi o 960 Kč měsíčně, víc než komukoli jinému. Zranitelná je zhruba každá třetí domácnost, která topí uhlím. Uhlím dnes topí asi 200 tisíc rodinných domů, 90 % z nich hnědým. Nabídka hnědého uhlí bude po roce 2033 omezená, v dole Bílina se má těžit nejpozději do té doby.[^bilina]

<script type="application/json" id="graf-skupiny-data">{{ site.data.ets2.skupiny | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-skupiny"
    title="Zranitelná je zhruba každá třetí domácnost na uhlí"
    caption="Jeden čtvereček = 10 tisíc domácností (základní scénář)"
    alt="Velikost skupin domácností podle typu bydlení a vytápění a počet zranitelných domácností v nich"
    source='výpočet IDEA při CERGE-EI z <a href="https://csu.gov.cz/zivotni-podminky">ČSÚ EU-SILC 2025</a>; byty na teple rozdělené na ty, které berou teplo ze zdroje v ETS2, a ty na zdrojích v ETS1, kterým by ETS2 topení nezdražilo (<a href="https://faktaoklimatu.cz/studie/2026-odchod-teplaren-od-uhli">Fakta o klimatu</a>).'
%}

**Zranitelným domácnostem trvale pomůže hlavně zateplení.** Zateplený dům spotřebuje méně, ať topí čímkoli, a příští zdražení paliv ho tolik nezasáhne. Pomůže i zateplení půdy nebo nová okna. Kdo přesně to je, kde bydlí, o kolik by jim ETS2 topení zdražilo a co by jim pomohlo, rozebíráme v [textu o tom, kdo pomoc potřebuje](/explainery/ets2-zranitelne-domacnosti).

<script type="application/json" id="graf-zatepleni-data">{{ site.data.ets2.cena_tepla_rd | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-zatepleni"
    class="narrow-figure"
    title="Zateplení by topení zlevnilo víc, než by ho ETS2 zdražilo"
    caption="Roční náklad na vytápění rodinného domu z roku 1980 (120 m²), Kč (provoz, bez ceny pořízení); světlejší část pruhu je rozpětí"
    alt="Nezateplený dům dnes: tepelné čerpadlo 40–63 tisíc Kč ročně, plynový kotel 72 tisíc, kotel na uhlí 54–63 tisíc. Zateplený dům s povolenkou ETS2: tepelné čerpadlo 20–32 tisíc, plynový kotel 41 tisíc, kotel na uhlí 39–46 tisíc."
    source='výpočet Fakt o klimatu z cen ČSÚ (1. pololetí 2026), povolenka ETS2 61 € za tunu CO₂. Dům třídy E a jeho potřeba tepla před zateplením (25 MWh) a po něm (12,6 MWh) podle <a href="/studie/2026-analyza-opatreni-domacnosti">Analýzy opatření pro dekarbonizaci domácností</a>; předpoklady výpočtu v <a href="/explainery/ets2-zranitelne-domacnosti">textu o tom, kdo pomoc potřebuje</a>.'
%}

## Peníze z povolenek by mohly pomoci těm, kdo nemají na zateplení ani nový kotel

**Zateplení ale stojí peníze, které chudší domácnosti nemají. Zpoplatnění emisí by přineslo Česku do roku 2032 zhruba 154 miliard korun v cenách roku 2028.**[^vynos] Asi 50 miliard by šlo přes Sociální klimatický plán, státní program pomoci, na renovace a čistší topení.[^skf] Zbytek musí stát podle evropských pravidel použít na klimatická a sociální opatření. Může jím ale platit i to, co už dnes platí, třeba objednávku veřejné dopravy. Bez cíleného využití se peníze rozmělní.

**Víc by platil ten, kdo víc spálí, vrátit by se to mělo těm, kdo to potřebují.** Povolenku by v ceně paliva platil každý podle toho, kolik uhlí, plynu, benzínu a nafty spotřebuje. Domácnosti s vyššími příjmy jich spotřebují víc, hlavně proto, že víc jezdí autem. Přechod zvládnou samy. Chudší domácnosti investice ve výši stovek tisíc korun bez státní pomoci nezvládnou: skoro polovina z nich si nemůže dovolit ani neočekávaný výdaj 16 800 Kč.[^silc] Bez včasné a dostatečné pomoci by mohly volit mezi teplem a jinými nezbytnými výdaji, zvlášť pokud ceny energie znovu náhle vyskočí jako v letech 2022–2023 nebo v roce 2026.

„…ti nejzasaženější, tedy příjmově chudé domácnosti a domácnosti topící uhlím, budou zasaženy významně.“
{: .citace}

Centrum pro dopravu a energetiku[^cde]
{: .citace-autor}

**Peníze z plánu by měly jít nejdřív na zakázané kotle a domy na uhlí.** Zakázanými kotli dnes podle odhadů stále topí 100–150 tisíc domácností, odhadem 5–16 tisíc z nich jsou zranitelné.[^zakaz-kotlu]

## V první verzi státního plánu chybí dočasná platba na přechod. Stála by zlomek výnosu

**Zateplení a výměna kotlů v tolika domech potrvají roky. Na přechod by proto pomohla přechodná platba pro zranitelné, se kterou první verze Sociálního klimatického plánu z prosince 2025 nepočítá.**[^skp-verze] Dala by jim čas najít dlouhodobé řešení a požádat o pomoc s renovací. Upozorňují na to veřejný ochránce práv i Centrum pro dopravu a energetiku.

„…chybí kompenzace pro toto kritické přechodné období.“
{: .citace}

veřejný ochránce práv[^ochrance]
{: .citace-autor}

<script type="application/json" id="graf-osa-data">[{"rok": 2028, "text": "zpoplatnění emisí"}, {"rok": 2029, "text": "valorizace důchodů"}, {"rok": 2032, "text": "konec Sociálního klimatického fondu"}, {"rok": 2033, "popis_roku": "zhruba 2033", "text": "konec hnědého uhlí"}, {"od": 2028, "do": 2029, "silne": true, "text": "nejnaléhavější: renovace teprve začínají"}, {"od": 2028, "do": 2032, "text": "přechodné kritické období"}]</script>
{% include includes-local/chart-panel.html
    id="graf-osa"
    alt="Časová osa: 2028 zpoplatnění emisí, 2029 valorizace důchodů, 2032 konec Sociálního klimatického fondu, zhruba 2033 konec hnědého uhlí. Roky 2028–2032 jsou přechodné kritické období, nejnaléhavější jsou roky 2028–2029, kdy renovace teprve začínají."
    source='Fakta o klimatu; podrobnosti a zdroje v textu.'
%}

„Okamžitý negativní dopad na domácnosti, které nejsou schopny pružně reagovat na výkyvy cen tak český SKP nijak neřeší.“
{: .citace}

Centrum pro dopravu a energetiku[^cde]
{: .citace-autor}

{% include tldr.html title="Jak by mohla přechodná platba vypadat" content="
**Modelovali jsme platbu, která by od roku 2028 dávala 290–560 Kč měsíčně podle toho, čím domácnost topí.** Nárok by měla polovina domácností s nejnižšími příjmy, které topí tuhými palivy, plynem nebo teplem z menší výtopny: asi 1,1 milionu domácností s 2,7 milionu lidí. V polovině z nich, asi 570 tisících, žije starobní důchodce. Je jich víc než zranitelných, protože stát neumí ověřit, komu by ETS2 topení zdražilo nejvíc. Pozná jen příjem a čím se topí.

**Kdo si přivydělá, o platbu skokem nepřijde.** Celou částku by dostalo nejchudších 30 %, s vyšším příjmem by plynule klesala. Od roku 2029 by domácnostem s důchodcem část zdražení vyrovnala už valorizace důchodu, u domácností s plným nárokem asi 250–290 Kč měsíčně. Platba by jim proto byla nižší, valorizace jim ale zůstane i po roce 2032.

- **Je to most, ne trvalá dávka.** V letech 2028 a 2029 by byla plná, pak by každý rok klesala o čtvrtinu plné výše a po roce 2032 skončila.
- **Motivaci k přechodu nebere.** Je to pevná částka, takže každá ušetřená tuna uhlí se domácnosti vyplatí stejně jako bez ní. A kdo vymění kotel, platbu neztratí.
- **Modelovaná cílená platba by za roky 2028–2032 stála 8–11 miliard korun, 5–7 % příjmů z povolenek a příslušné DPH.** Zranitelným domácnostem by v prvních dvou letech vrátila asi dvě třetiny zdražení topení, za celých pět let zhruba polovinu.
" %}

<script type="application/json" id="graf-vynos-data">{{ site.data.ets2.tok_penez | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-vynos"
    title="Platba by stála zlomek výnosu z povolenek, většina by zůstala ve státním rozpočtu"
    caption="Kam by šly peníze z povolenek ETS2, mld. Kč celkem za roky 2028–2032; světle DPH z povolenky, která by připadla státu"
    alt="Výnos z povolenek ETS2 za roky 2028–2032, asi 154 mld. Kč: Sociální klimatický plán asi 48 mld., přímá platba 8–11 mld., ve státním rozpočtu zbývá 95–98 mld.; navíc DPH pro stát asi 8 mld."
    source='výpočet Fakt o klimatu; povolenka 61 € za tunu CO₂, kurz 24,2 Kč/€. Sociální klimatický plán jen z povolenek ETS2 (fond a národní spoluúčast), bez příspěvku z ETS1 v roce 2026; DPH krajů a obcí (asi 5 mld.) není zahrnuta; podrobně v <a href="/explainery/ets2-socialni-klimaticka-politika#kde-na-to-vzít">textu o tom, jak pomoc zaplatit</a>.'
%}

**Alternativou je plošná kompenzace. Nevyžaduje náročné dokazování, byla by však dražší a zranitelným by pomohla méně.** Návrh PAQ Research a CVF by za stejné období stál asi 38 miliard korun a zranitelným by v prvních dvou letech vrátil jen čtvrtinu až polovinu zdražení topení.[^typ] Jak pomoc nastavit, doručit a zaplatit, rozebíráme v [druhém dílu](/explainery/ets2-socialni-klimaticka-politika).

## Poznámky a zdroje
{: .js-toc-ignore}


[^zakaz-kotlu]: Zákon č. 201/2012 Sb., o ochraně ovzduší. Odhady počtu: asi 150 tisíc těsně před zákazem ([MŽP, květen 2024](https://mzp.gov.cz/sites/mzp.cz/files/tiskove-zpravy/TK_20.05.2024_Kotle.pdf)), v roce 2026 podle výrobců a asociací 100–150 tisíc ([oEnergetice](https://oenergetice.cz/teplarenstvi/k-vymene-stale-zbyva-az-150-tisic-kotlu-firmy-cekaji-napor-po-lete)).

[^silc]: Výpočet IDEA při CERGE-EI z [ČSÚ EU-SILC 2025](https://csu.gov.cz/zivotni-podminky); zranitelné domácnosti jsou ve spodních třech desetinách podle příjmu, 95% interval spolehlivosti 170–210 tisíc; postup a intervaly spolehlivosti v [textu o tom, kdo pomoc potřebuje](/explainery/ets2-zranitelne-domacnosti#metodika).
[^vynos]: Český podíl na vydražených povolenkách ETS2 při ceně 61 € za tunu CO₂ a kurzu 24,2 Kč za euro, bez DPH; výpočet v [textu o tom, jak pomoc zaplatit](/explainery/ets2-socialni-klimaticka-politika#kde-na-to-vzít). K tomu by stát na DPH z povolenky vybral asi 8 miliard, kraje a obce dalších asi 5 miliard.
[^vytopny]: Zdroje do 20 MW celkového jmenovitého tepelného příkonu. Větší teplárny a výtopny jsou v ETS1 od roku 2005 a ETS2 by jejich teplo nezdražilo.
[^skf]: Česko může z fondu za roky 2026–2032 dostat až 1,56 miliardy eur, asi 38 miliard korun ([nařízení (EU) 2023/955](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023R0955)); nejméně čtvrtinu plánu platí stát sám, a to může z výnosu povolenek ETS2, ne z rozpočtu navíc. Podrobněji v [textu o tom, jak pomoc zaplatit](/explainery/ets2-socialni-klimaticka-politika#kde-na-to-vzít).
[^skp-verze]: Ministerstvo životního prostředí, [první verze Sociálního klimatického plánu](https://mzp.gov.cz/system/files/2026-01/OFDE-prvni_verze_SKP_pro_MPR-20251218.docx) (18. 12. 2025).
[^ochrance]: Veřejný ochránce práv, [připomínky k první verzi Sociálního klimatického plánu](https://www.ochrance.cz/uploads-import/ESO/57597-2025_soci%C3%A1ln%C3%AD_klimatick%C3%BD_pl%C3%A1n.pdf).
[^cde]: Centrum pro dopravu a energetiku, [Sociální klimatický plán. Co obsahuje a co v něm chybí?](https://www.cde-org.cz/media/object/2884/skf_analyza_04_2026.docx.pdf) (duben 2026).
[^bilina]: [Těžba hnědého uhlí v dole Bílina skončí v roce 2033, potvrdil Český báňský úřad](https://oenergetice.cz/uhli/tezba-hnedeho-uhli-v-dole-bilina-skonci-v-roce-2033-potvrdil-cesky-bansky-urad), oEnergetice.cz (2025).
[^typ]: Podíl zdražení topení, který by platba vrátila všem zranitelným domácnostem dohromady, včetně těch, které by nedostaly nic. Výpočet IDEA při CERGE-EI z EU-SILC 2025.
[^prijem]: Spodní tři desetiny domácností podle ekvivalizovaného příjmu, tedy příjmu přepočteného na spotřební jednotky. První dospělý má váhu 1, další členové od 14 let 0,7 a děti do 13 let 0,5 (původní stupnice OECD, kterou používá ČSÚ). Hranice je 30. percentil. Za zranitelné počítáme ty, kterým by ETS2 zdražilo topení aspoň o 1 % příjmu.
