---
layout:      explainer
title:       "Statisíce lidí jsou v pasti drahého topení. Státnímu plánu chybí dočasná přímá podpora"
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
  Asi 380 tisíc lidí s nízkými příjmy, často důchodci, topí plynem nebo uhlím, doma nebo přes výtopnu. Na zateplení či nový účinnější kotel většinou nemají. Cena dováženého plynu kolísá a hnědé uhlí brzy nebude. Skoro polovina jejich domácností nemá rezervu na nečekaný výdaj 16 800 Kč. Zpoplatnění emisí z topení a dopravy (ETS2) by jim od roku 2028 topení dál zdražilo. Stát by z něj ale za pět let získal asi 155 miliard, které by šlo využít na pomoc zranitelným domácnostem. Státní plán pomoci však nepočítá s dočasnou přímou podporou na kritické přechodné období, než pomoc dorazí. Na problém upozorňují veřejný ochránce práv i další odborníci.
---

{% include tldr.html title="Hlavní zjištění" content="
- **Konec hnědého uhlí a drahý plyn ohrožují především chudé, kteří žijí v rodinných domech ve špatném stavu.** Zdražení topení by citelně zasáhlo asi 380 tisíc lidí s nízkými příjmy. Asi <mark>[TODO: X tisíc lidí po nové várce dat od IDEA]</mark> z nich topí v rodinném domě uhlím nebo plynem. Zhruba <mark>[TODO: Y tisíc důchodců]</mark> jsou důchodci a skoro polovina nemá rezervu ani na nečekaný výdaj 16 800 Kč.
- **Zranitelným domácnostem trvale pomůže hlavně zateplení.** I zateplení půdy nebo nová okna sníží spotřebu a příští zdražení paliv domácnost tolik nezasáhne. Zateplením nejvíc ušetří rodinné domy, které spotřebují zhruba o dvě třetiny víc energie než byty. Kde dosluhuje starý kotel, pomůže jeho výměna za úspornější zdroj. **Peníze pak zůstanou doma**, místo aby odcházely za dovážený plyn.
- **Peníze, které by stát získal ze zpoplatnění emisí, je potřeba použít cíleně, jinak se rozmělní.** Dodavatelé paliv by museli kupovat emisní povolenky a stát by z jejich prodeje za pět let získal zhruba **155 miliard korun**. Z nich by šlo pomoci potřebným domácnostem zateplit a pořídit účinnější zdroj, a ušetřit tak energii i peníze. Domácnosti s vyššími příjmy zvládnou přechod samy. Bez cílené a dostatečné pomoci hrozí, že chudší domácnosti zůstanou v nezateplených domech a z fosilní pasti se nedostanou.
- **Zateplit a vyměnit kotle v tolika domech ale nejde za jeden rok. Na přechod by proto pomohla přechodná platba pro zranitelné, se kterou státní plán nepočítá.** Upozorňuje na to veřejný ochránce práv i analýza Centra pro dopravu a energetiku. Přechodná platba by zranitelným domácnostem dala čas najít dlouhodobé řešení a požádat o pomoc s renovací.
- **Platba by zmírnila zdražení hned od roku 2028 a po roce 2032 skončila.** Domácnosti by dostávaly 290–570 Kč měsíčně podle toho, čím topí. Celou by dostal třeba důchodcovský pár s čistým příjmem do zhruba 39 tisíc korun měsíčně v dnešních cenách. Od roku 2030 by postupně klesala.
- **Modelovaná cílená platba by za roky 2028–2032 stála 8–11 miliard korun, 5–7 % příjmů z povolenek a příslušné DPH.** Zranitelným domácnostem by v prvních dvou letech vrátila asi dvě třetiny zdražení topení, za celých pět let zhruba polovinu.
" %}

{% include includes-local/ets2-blog/partner-idea.html %}

## Drahé topení nejvíc ohrožuje chudé v rodinných domech

**Zdražení topení by citelně zasáhlo asi 380 tisíc lidí s nízkými příjmy, převážně v rodinných domech na uhlí a plyn.** Žijí v asi 190 tisících domácností s nejnižšími příjmy,[^prijem] které topí uhlím, plynem nebo teplem z menší výtopny (velké teplárny už povolenky platí).[^vytopny] Nejvíc jich bydlí v rodinných domech na plyn a uhlí, často v odlehlých venkovských oblastech, například na Broumovsku, Frýdlantsku nebo Sedlčansku. Jejich domácnosti mají čistý příjem v průměru asi 27 tisíc korun měsíčně v dnešních cenách. Patří sem třeba důchodcovský pár s příjmem do zhruba 39 tisíc nebo samoživitelka s malým dítětem do zhruba 35 tisíc. <mark>[TODO: kolik z nich jsou důchodci, po nové várce dat od IDEA]</mark>

**Bez státní pomoci chudé domácnosti investice ve výši stovek tisíc korun nezvládnou.** Skoro polovina ze 190 tisíc ohrožených domácností si nemůže dovolit ani neočekávaný výdaj 16 800 Kč.[^silc] Zateplení nebo nový kotel na biomasu přitom stojí stovky tisíc korun. Zatímco domácnosti s vyššími příjmy si investice do energetických úspor dokážou pořídit bez státní pomoci, zranitelným domácnostem bez dostatečné pomoci hrozí, že budou muset volit mezi teplem a jinými nezbytnými výdaji. Zvlášť pokud ceny energie znovu náhle vyskočí, jako v letech 2022–2023 nebo v roce 2026.

**Nejzranitelnější skupinou je zhruba 60–65 tisíc domácností s nízkými příjmy v rodinných domech na uhlí.** Zpoplatnění emisí z uhlí by jim zdražilo topení v průměru asi o 960 Kč měsíčně, víc než komukoli jinému. Zranitelná je zhruba každá třetí domácnost, která topí uhlím.

**Hnědé uhlí navíc brzy nebude.** Uhlím dnes topí asi 200 tisíc rodinných domů, 90 % z nich hnědým. Hnědé uhlí se v dole Bílina má podle rozhodnutí Českého báňského úřadu těžit nejpozději do roku 2033.[^bilina] Zda a za kolik pak bude tříděné hnědé uhlí k dostání, je nejisté. Kdo do té doby kotel nevymění, může zůstat bez paliva. Černým uhlím dnes topí jen zhruba 15–25 tisíc domácností a dováží se převážně z Polska.[^cerne-dovoz]

**Zakázanými kotli dnes podle odhadů stále topí 100–150 tisíc domácností, odhadem 5–16 tisíc z nich jsou zranitelné.**[^zakaz-kotlu] Kotle 1. a 2. emisní třídy jsou zakázané od září 2024. Kompenzovat jim zdražení uhlí by nedávalo smysl. Zranitelným domácnostem by ale měl stát přednostně pomoci přejít na úspornější kotel nebo biomasu, aby v roce 2028 nezůstaly bez pomoci a s volbou mezi pokutou a zimou.


<script type="application/json" id="graf-skupiny-data">{{ site.data.ets2.skupiny | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-skupiny"
    title="Kolik domácností topí uhlím a plynem a kolik z nich na změnu nemá"
    caption="Jeden čtvereček = 10 tisíc domácností (základní scénář)"
    alt="Velikost skupin domácností podle typu bydlení a vytápění a počet zranitelných domácností v nich"
    source='výpočet IDEA při CERGE-EI z <a href="https://csu.gov.cz/zivotni-podminky">ČSÚ EU-SILC 2025</a>; byty na teple rozdělené na asi 380 tis. domácností napojených na zdroj v ETS2 a zbytek na zdrojích v ETS1, kterým by ETS2 topení nezdražilo (<a href="https://faktaoklimatu.cz/studie/2026-odchod-teplaren-od-uhli">Fakta o klimatu</a>).'
%}

## Z pasti vyvede hlavně zateplení

**Trvale pomůže hlavně snížit spotřebu.** Základem je zateplení: zateplený dům spotřebuje méně, ať topí čímkoli, a příští fosilní krize ho tolik nezasáhne. Stačí i zateplení půdy nebo nová okna. Rodinný dům na plyn spotřebuje asi o 70 % víc plynu než byt s plynovým kotlem,[^plyn] zateplení tu proto ušetří nejvíc. Kdo vymění kotel za tepelné čerpadlo nebo kotel na dřevo či pelety, toho by ETS2 u topení vůbec nezasáhlo. Teplo z tepelného čerpadla je už dnes levnější než z plynu a s povolenkou by bylo levnější i než z uhlí. **Peníze pak zůstanou doma**: skoro všechen plyn i ropu Česko dováží, kdežto izolace i tepelná čerpadla vyrábí řada českých firem.

<script type="application/json" id="graf-cena-tepla-data">{{ site.data.ets2.cena_tepla_rd | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-cena-tepla"
    class="narrow-figure"
    title="Nezateplený dům na uhlí by s ETS2 platil za topení o 24–29 tisíc ročně víc, zateplený o polovinu méně"
    caption="Roční náklad na vytápění rodinného domu z roku 1980 (120 m²) před zateplením a po něm, Kč (provoz, bez ceny pořízení)"
    alt="Roční náklad na teplo pro rodinný dům, nezateplený (25 MWh tepla) a po zateplení (12,6 MWh): tepelné čerpadlo 40–63 tisíc Kč, po zateplení 20–32 tisíc, dnes i s ETS2; plynový kotel 72 tisíc dnes a 81 tisíc s ETS2, po zateplení 36 a 41 tisíc; kotel na uhlí 54–63 tisíc dnes a 78–92 tisíc s ETS2, po zateplení 27–32 a 39–46 tisíc."
    source='výpočet Fakt o klimatu z cen ČSÚ (1. pololetí 2026), povolenka ETS2 61 € za tunu CO₂. Dům třídy E a jeho potřeba tepla před zateplením a po něm podle <a href="/studie/2026-analyza-opatreni-domacnosti">Analýzy opatření pro dekarbonizaci domácností</a>; předpoklady výpočtu v <a href="/explainery/ets2-zranitelne-domacnosti">textu o tom, kdo pomoc potřebuje</a>.'
%}

Kdo přesně to je, kde bydlí, o kolik by jim ETS2 topení zdražilo a co by jim pomohlo, rozebíráme v [textu o tom, kdo pomoc potřebuje](/explainery/ets2-zranitelne-domacnosti).

## Zpoplatnění emisí by přineslo 155 miliard, i na pomoc domácnostem

**Pokud by ETS2 platilo, přineslo by Česku do roku 2032 zhruba 155 miliard korun v cenách roku 2028.**[^vynos] Asi 50 miliard by šlo do Sociálního klimatického plánu na renovace a čistší topení,[^skf] zbytek by musel stát podle evropských pravidel použít hlavně na úspory energie, dopravu a pomoc domácnostem.

**Víc by platil ten, kdo víc spálí. Vrátilo by se to těm, kdo to potřebují.** Povolenku by v ceně paliva platil každý podle toho, kolik uhlí, plynu, benzínu a nafty spotřebuje. Domácnosti s vyššími příjmy jich spotřebují víc, hlavně proto, že víc jezdí autem: nejbohatší desetina by platila asi 400 Kč měsíčně, nejchudší asi 300 Kč. K tomu by přispěla i nákladní doprava a firmy. Část výnosu by se mohla vrátit domácnostem s nízkými příjmy.[^decily]

## Pomoc by měla jít těm, kdo na změnu nemají

Jak pomoc nastavit, doručit a zaplatit, rozebíráme v [druhém dílu](/explainery/ets2-socialni-klimaticka-politika).

**Peníze je potřeba použít cíleně, jinak se rozmělní.** Domácnosti s vyššími příjmy zvládnou přechod samy, chudší bez pomoci zůstanou v nezateplených domech a budou volit mezi teplem a jinými nezbytnými výdaji. Sociální klimatický plán ale zatím cílí podle příjmu a stavu domu, ne podle toho, čím se v něm topí. Výměnu zdroje počítá jen v asi 7 200 domech a domy na uhlí zvlášť nevyčleňuje, přestože by je ETS2 podle Centra pro dopravu a energetiku (CDE) zasáhlo nejvíc.[^cde]

„…ti nejzasaženější, tedy příjmově chudé domácnosti a domácnosti topící uhlím, budou zasaženy významně.“
{: .citace}

Centrum pro dopravu a energetiku[^cde]
{: .citace-autor}

**Peníze z plánu by měly jít nejdřív na zakázané kotle a domy na uhlí.** Výměna kotle je i nejsnáz ověřitelná podpora: starý kotel se odveze, takže je jasné, že peníze šly tam, kam měly. Domům na plyn může jako první krok stačit zateplení, třeba jen půdy nebo oken.

**Nejchudším ale nestačí běžná dotace na část ceny.** Nemají na spoluúčast, práce nemohou předfinancovat a často nezvládnou papíry. Čím menší příjem, tím vyšší by měla být podpora, u nejchudších až plná, bez předfinancování a s poradcem, jako už dnes u Nové zelené úsporám Light. Jak to dělají jinde, popisujeme v [druhém dílu](/explainery/ets2-socialni-klimaticka-politika#jak-to-dělají-jinde).

**Peníze by stačily, potrvá to ale roky.** Výměna zdroje ve všech 63 tisících domech na uhlí by do roku 2032 stála 3,8–5,0 miliardy korun ročně, síť poradců asi čtvrt miliardy. Najít poradce, připravit programy a vyměnit kotle ve statisících domů ale nejde za jednu sezonu: kotlíkové dotace vyměnily od roku 2015 asi 115 tisíc kotlů, zhruba 12 tisíc ročně.[^kotliky]

## Státnímu plánu chybí platba na přechod

**ETS2 by ale zdražilo topení hned.** Do té doby by domácnostem s nízkými příjmy pomohla měsíční platba 290–570 Kč podle toho, čím topí.

Návrh plánu přitom s dočasnou přímou podporou vůbec nepočítá.

„…chybí kompenzace pro toto kritické přechodné období.“
{: .citace}

veřejný ochránce práv[^ochrance]
{: .citace-autor}

„Okamžitý negativní dopad na domácnosti, které nejsou schopny pružně reagovat na výkyvy cen tak český SKP nijak neřeší.“
{: .citace}

Centrum pro dopravu a energetiku[^cde]
{: .citace-autor}

## Cílená a dočasná platba by pomohla hned a stála zlomek výnosu

**Nárok by měla spodní polovina domácností podle příjmu.** Celou částku by dostalo nejchudších 30 %, třeba jednotlivec s čistým příjmem do zhruba 23 tisíc korun měsíčně v dnešních cenách nebo pár do zhruba 39 tisíc, s vyšším příjmem by plynule klesala: rodinný dům s kotlem na hranici nejchudších 40 % by dostal asi polovinu, zhruba 250 Kč, a u střední domácnosti by platba skončila. **Nikde tak nevznikne ostrá hranice, za kterou by se nevyplatilo vydělat víc.**

| Kč měsíčně | 2028 | 2029 | 2030 | 2031 | 2032 |
|---|---|---|---|---|---|
{% assign skupiny = site.data.ets2.castky_roky | group_by: "nazev" %}{% for g in skupiny %}| **{{ g.name }}** |{% for r in g.items %} {{ r.bez_duchodce }} |{% endfor %}
| s důchodcem: platba + valorizace |{% for r in g.items %} {% if r.valorizace != "0" %}{{ r.platba_duchodce }}&nbsp;+&nbsp;{{ r.valorizace }}{% else %}{{ r.platba_duchodce }}{% endif %} |{% endfor %}
{% endfor %}{: .table}

Domácnostem s důchodcem by od roku 2029 část platby nahradila valorizace důchodu, u domácností s plným nárokem asi 250–290 Kč měsíčně. Do roku 2029 by tak dostaly stejně jako ostatní, později víc: valorizace jim zůstane i po skončení platby.

**Platbu by dostalo asi 1,1 milionu domácností s 2,7 milionu lidí. V polovině z nich, asi 570 tisících, žije starobní důchodce.** Jsou to domácnosti s nízkými příjmy, které topí uhlím, dřevem, plynem nebo teplem z menší výtopny. Patřilo by mezi ně i asi 170 tisíc zranitelných domácností, víc než čtyři pětiny.

**Dům s kotlem by dostal stejně, ať pálí uhlí, nebo dřevo.** Úřad nepozná, co kdo v kotli pálí, a třetina domácností s kotlem pálí obojí. Peníze přitom nejdou mimo cíl: dřevem topí spíš chudší domácnosti. Třetina z nich patří k 30 % nejchudších, u domů na plyn je to čtvrtina a u domů s tepelným čerpadlem pětina. Domu, který zůstane u uhlí a dostane plnou platbu, by v prvním roce vyrovnala zhruba polovinu zdražení. Dřevo by ETS2 nezdražilo. Kdo z uhlí přejde na dřevo, dostane platbu dál, ale přestane platit za dražší uhlí. Přechod se mu tak vyplatí.[^tuha]

**Kdo topí zakázaným kotlem, platbu by nedostal.** Kotle 1. a 2. emisní třídy jsou zakázané od září 2024 a v roce 2028 by jich podle našeho odhadu mohlo topit ještě 60–200 tisíc.[^zakaz-kotlu] Chudým domácnostem s takovým kotlem by měl stát přednostně vyměnit kotel, ne platit za jeho provoz.

- **Je to most, ne trvalá dávka.** V letech 2028 a 2029 by byla plná, pak by každý rok klesala o čtvrtinu plné výše a po roce 2032 skončila.
- **Motivaci k přechodu nebere.** Je to pevná částka, takže každá ušetřená tuna uhlí se domácnosti vyplatí stejně jako bez ní. A kdo vymění kotel, platbu neztratí.
- **Vešla by se do výnosu povolenek.** Modelovaná platba by za roky 2028–2032 stála 8–11 miliard korun, 5–7 % příjmů z povolenek a příslušné DPH. Zranitelným domácnostem by v prvních dvou letech vrátila asi dvě třetiny zdražení topení, za celých pět let zhruba polovinu.[^typ]

<script type="application/json" id="graf-tok-data">{{ site.data.ets2.tok_penez | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-tok"
    title="Po Sociálním klimatickém plánu a přímých platbách by státu zůstalo 103–106 mld. Kč"
    caption="Celkem za roky 2028–2032: kdo by zaplatil povolenky a DPH z nich, kam by peníze šly a na co podle našeho návrhu. U Sociálního klimatického fondu celá alokace, šedě je DPH."
    alt="Tok peněz z povolenek ETS2: kdo platí, kam jde výnos a na co by šel"
    source='výpočet Fakt o klimatu; povolenka 61 € za tunu CO₂, kurz 24,2 Kč/€, bez DPH; podrobně v <a href=\"/explainery/ets2-socialni-klimaticka-politika#kde-na-to-vzít\">textu o tom, jak pomoc zaplatit</a>.'
%}

<script type="application/json" id="graf-prubeh-data">{{ site.data.ets2.prubeh_platby | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-prubeh"
    title="Platba by po dvou letech každý rok klesla o čtvrtinu"
    caption="Náklad cílené platby, mld. Kč ročně; pod rokem výše platby proti plné, základní scénář"
    alt="Náklad cílené platby v letech 2028–2032: 4,8, 2,9, 2,0, 1,1 a 0,5 mld. Kč"
    source='výpočet IDEA při CERGE-EI z <a href="https://csu.gov.cz/zivotni-podminky">ČSÚ EU-SILC 2025</a>; náklad počítá s tím, že o platbu požádají všichni oprávnění; od roku 2029 u domácností s důchodcem bere v úvahu valorizaci důchodu vyvolanou ETS2, aby se stejné zdražení nehradilo dvakrát.'
%}


## Cílená platba by byla levnější a rychlejší než plošná

**Plošná kompenzace podle návrhu PAQ Research a CVF je jednoduchá a dosáhne skoro na všechny. Stála by ale víc a nejzranitelnějším by pomohla jen zčásti.** Za roky 2028–2032 by nové výdaje stály asi 38 miliard korun, cílená platba 8–11. Plošná kompenzace by zranitelným domácnostem v prvních dvou letech vrátila asi čtvrtinu, respektive polovinu zdražení topení, cílená platba asi dvě třetiny. Za celých pět let by se rozdíl zmenšil (46 % proti 51 %), protože plošná kompenzace by běžela dál, kdežto cílená by klesala. U domácností důchodců je rozdíl na začátku ještě větší, protože plošný návrh jim první rok nedá nic. Důchodci by dostali pomoc až v roce 2029 s valorizací, cílená platba by jim pomohla už od roku 2028.

## Zvládneme to

Peníze by byly. Kontroly kotlů ukazují, kdo topí v kotli na tuhá paliva. Síť poradců, kteří chudším domácnostem pomáhají s dotací, už v Česku funguje z Nové zelené úsporám Light. A ze zahraničí víme, jak pomoc doručit. Vláda by k tomu potřebovala tři rozhodnutí:

1. v Sociálním klimatickém plánu poslat výměny kotlů a zateplení hlavně domácnostem, které na ně samy nemají, s podporou podle příjmu a s poradcem;
2. připravit zákon o dočasné platbě tak, aby od roku 2028 šla s důchodem, s dávkami na bydlení a na jednoduchou žádost;
3. využít výnos z povolenek tam, kde pomůže nejvíc: na trvalé snížení účtů za energie a na dočasnou platbu pro ty, kdo by na zdražení doplatili nejvíc.

## Poznámky a zdroje

[^kotliky]: Ministerstvo životního prostředí, stav k květnu 2024 ([ČT24](https://ct24.ceskatelevize.cz/clanek/domaci/prehledne-jak-poznat-zda-se-vas-tyka-vymena-stareho-kotle-a-jak-vybrat-nahradu-349402)).
[^tuha]: Výpočet IDEA při CERGE-EI z EU-SILC 2025. Třetina domácností s kotlem na tuhá paliva pálí uhlí i biomasu. Statistika MPO sleduje jen prodeje kotlů podle typu, ne palivo ani kotle v provozu ([MPO, Kotle na tuhá paliva 2025](https://mpo.gov.cz/assets/cz/energetika/statistika/tuha-paliva/2026/4/Kotle-na-tuha-paliva_publikace_2025.pdf)). Ve spodních 30 % podle příjmu je 35 % domácností v rodinných domech na dřevo, 34 % na uhlí, 25 % na plyn a 18 % s tepelným čerpadlem. Průměrné zdražení u zranitelných domů na uhlí by bylo asi 960 Kč měsíčně. Plná platba by ho v roce 2028 vyrovnala z 51 %; za všechny zranitelné domy na uhlí, včetně těch se sníženou platbou nebo zakázaným kotlem, z 41 %.

[^zakaz-kotlu]: Zákon č. 201/2012 Sb., o ochraně ovzduší. Odhady počtu: asi 150 tisíc těsně před zákazem ([MŽP, květen 2024](https://mzp.gov.cz/sites/mzp.cz/files/tiskove-zpravy/TK_20.05.2024_Kotle.pdf)), v roce 2026 podle výrobců a asociací 100–150 tisíc ([oEnergetice](https://oenergetice.cz/teplarenstvi/k-vymene-stale-zbyva-az-150-tisic-kotlu-firmy-cekaji-napor-po-lete)).

[^silc]: Výpočet IDEA při CERGE-EI z [ČSÚ EU-SILC 2025](https://csu.gov.cz/zivotni-podminky); zranitelné domácnosti jsou ve spodních třech desetinách podle příjmu, 95% interval spolehlivosti 170–210 tisíc; postup a intervaly spolehlivosti v [textu o tom, kdo pomoc potřebuje](/explainery/ets2-zranitelne-domacnosti#metodika).
[^vynos]: Český podíl na vydražených povolenkách ETS2 při ceně 61 € za tunu CO₂ a kurzu 24,2 Kč za euro, bez DPH; výpočet v [textu o tom, jak pomoc zaplatit](/explainery/ets2-socialni-klimaticka-politika#kde-na-to-vzít).
[^plyn]: Roční spotřeba plynu v rodinném domě 1 554 m³ a v bytě s vlastním plynovým kotlem 916 m³, veškerá spotřeba plynu v domácnosti (ČSÚ, šetření ENERGO 2021, tabulka 2-10). Srovnání domácností, které topí plynem; u ostatních paliv lze čekat podobný rozdíl.
[^vytopny]: Zdroje do 20 MW celkového jmenovitého tepelného příkonu. Větší teplárny a výtopny jsou v ETS1 od roku 2005 a ETS2 by jejich teplo nezdražilo.
[^skf]: Česko může z fondu za roky 2026–2032 dostat až 1,56 miliardy eur, asi 38 miliard korun ([nařízení (EU) 2023/955](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023R0955)); nejméně čtvrtinu plánu platí stát sám, a to může z výnosu povolenek ETS2, ne z rozpočtu navíc. Podrobněji v [textu o tom, jak pomoc zaplatit](/explainery/ets2-socialni-klimaticka-politika#kde-na-to-vzít).
[^decily]: Výpočet IDEA při CERGE-EI z [ČSÚ EU-SILC 2025](https://csu.gov.cz/zivotni-podminky), základní scénář (61 € za tunu CO₂, rok 2028): průměrné zdražení vytápění a pohonných hmot na domácnost v nejchudší a nejbohatší desetině podle příjmu a podíl domácností v horních pěti desetinách na celkovém zdražení placeném domácnostmi (54 %).
[^ochrance]: Veřejný ochránce práv, [připomínky k první verzi Sociálního klimatického plánu](https://www.ochrance.cz/uploads-import/ESO/57597-2025_soci%C3%A1ln%C3%AD_klimatick%C3%BD_pl%C3%A1n.pdf).
[^cde]: Centrum pro dopravu a energetiku, [Sociální klimatický plán. Co obsahuje a co v něm chybí?](https://www.cde-org.cz/media/object/2884/skf_analyza_04_2026.docx.pdf) (duben 2026).
[^cerne-dovoz]: Náš hrubý odhad: v roce 2021 používalo černé uhlí asi 84 tisíc rodinných domů (ČSÚ, šetření ENERGO 2021, tabulka 2-10) a spotřeba černého uhlí v domácnostech do roku 2025 klesla o tři čtvrtiny; v roce 2025 tvořilo asi desetinu uhlí spáleného v domácnostech (hnědé 10 850 TJ, černé 1 384 TJ; [Eurostat, nrg_bal_c](https://ec.europa.eu/eurostat/databrowser/view/nrg_bal_c/default/table)). OKD ukončilo těžbu černého uhlí na konci ledna 2026 ([Zdař Bůh](https://www.zdarbuh.cz/reviry/okd/spolecnost-okd-uzavrela-posledni-rok-tezby-cerneho-uhli-ziskem-7-milionu-korun-a-investuje-do-novych-projektu/)); tříděné černé uhlí se dováží hlavně z Polska ([Ekonomický deník](https://ekonomickydenik.cz/cerne-uhli-je-nedostatkove-i-v-polsku-do-ceska-se-musi-dovazet-z-usa-kanady-ci-australie/)).
[^bilina]: [Těžba hnědého uhlí v dole Bílina skončí v roce 2033, potvrdil Český báňský úřad](https://oenergetice.cz/uhli/tezba-hnedeho-uhli-v-dole-bilina-skonci-v-roce-2033-potvrdil-cesky-bansky-urad), oEnergetice.cz (2025).
[^typ]: Podíl zdražení topení, který by platba vrátila všem zranitelným domácnostem dohromady, včetně těch, které by nedostaly nic. Výpočet IDEA při CERGE-EI z EU-SILC 2025.
[^prijem]: Spodní tři desetiny domácností podle ekvivalizovaného příjmu, tedy příjmu přepočteného na spotřební jednotky. První dospělý má váhu 1, další členové od 14 let 0,7 a děti do 13 let 0,5 (původní stupnice OECD, kterou používá ČSÚ). Hranice je 30. percentil. Za zranitelné počítáme ty, kterým by ETS2 zdražilo topení aspoň o 1 % příjmu.
