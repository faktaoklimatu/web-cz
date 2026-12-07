---
layout:      explainer
title:       "Statisíce domácností jsou v pasti drahého topení. Dostat je z ní jde"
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
  Zhruba 240 tisíc domácností s nízkými příjmy topí uhlím, plynem nebo teplem z menší výtopny a na výměnu topení nemají. Ven z této pasti vede méně fosilního topení: zateplení a čistší zdroj. Peníze na to by mohly přijít z evropské povolenky ETS2 a Sociálního klimatického fondu, pokud by šly hlavně těm, kdo na výměnu sami nemají. Protože výměna potrvá roky a ETS2 zdraží uhlí a plyn už v roce 2028, navrhujeme na přechodnou dobu dočasnou přímou platbu. Zvládnout se to dá.
---

{% include tldr.html title="Hlavní zjištění" content="
- **Asi 240 tisíc domácností je v pasti drahého topení.** Mají nízké příjmy, topí uhlím, plynem nebo teplem z menší výtopny a ETS2 by jim bez pomoci vzalo aspoň 1 % příjmu. Většina z nich už dnes dává za energie neúměrně velkou část příjmu a skoro polovina nemá rezervu ani na nečekaný výdaj.
- **Ven vede méně fosilního topení.** Zateplený dům s tepelným čerpadlem nebo moderním kotlem na dřevo či pelety příští cenový šok s uhlím a plynem nezasáhne. Teplo z tepelného čerpadla se sazbou pro tepelná čerpadla je už dnes levnější než z plynového kotle, s ETS2 i levnější než z uhlí.
- **Peníze na to by byly.** Povolenky ETS2 by Česku za roky 2028–2032 vynesly zhruba 155 miliard korun, část z nich přes Sociální klimatický fond.
- **Investice je potřeba zacílit.** Kdo na výměnu má, přejde i sám. Peníze ze Sociálního klimatického plánu by proto měly jít hlavně domácnostem, které na výměnu nemají: celou úhradou, platbou rovnou firmě a s průvodcem, který domácnost výměnou provede.
- **Do roku 2028 to celé nestihneme.** Výměna kotlů a zateplení trvá roky, ETS2 by ale zdražilo topení hned. Na přechodnou dobu proto navrhujeme dočasnou měsíční platbu 300–870 Kč podle toho, čím domácnost topí. Za roky 2028–2032 by stála asi 16 miliard korun, zlomek výnosu z povolenek.
" %}

## Kdo je v pasti?

**Zhruba 240 tisíc domácností (220–262 tisíc), asi 5,3 % všech, by ETS2 bez pomoci jen přitížilo.** Jsou to domácnosti v dolních třech desetinách podle příjmu, které topí uhlím, plynem nebo teplem z menší výtopny a kterým by zdražení vzalo aspoň 1 % příjmu. Nejvíc jich bydlí v rodinných domech na plyn a uhlí, často na periferiích. Skoro polovina z nich si nemůže dovolit ani neočekávaný výdaj 15 600 Kč.[^silc]

**Past je v tom, že na levnější topení nemají.** Tepelné čerpadlo nebo zateplení stojí stovky tisíc korun. Hrozí, že od uhlí a plynu odejdou hlavně domácnosti s vyššími příjmy a chudší zůstanou u paliv, která se zdražují. Každý cenový šok, jako v letech 2022–2023 nebo v roce 2026, je proto zasáhne naplno.

Kdo přesně to je, kde bydlí a o kolik by jim ETS2 topení zdražilo, rozebíráme v [prvním dílu série](/explainery/ets2-zranitelne-domacnosti).

## Jak z pasti ven?

**Trvalé řešení je méně uhlí a plynu v topení.** Domácnost, která zateplí a přejde na tepelné čerpadlo nebo moderní kotel na dřevo či pelety, už při příští krizi nezaplatí víc a ETS2 by se jí netýkalo. Provoz tepelného čerpadla vychází levněji už dnes a přechod se za dobu životnosti často vyplatí.

<script type="application/json" id="graf-cena-tepla-data">{{ site.data.ets2.cena_tepla_rd | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-cena-tepla"
    class="narrow-figure"
    title="Topit tepelným čerpadlem vyjde levněji než plynem, s ETS2 i levněji než uhlím"
    caption="Roční náklad na vytápění rodinného domu, který spotřebuje 15 MWh tepla ročně, Kč (provoz, bez ceny pořízení)"
    alt="Roční náklad na teplo pro rodinný dům: tepelné čerpadlo 24–38 tisíc Kč dnes i s ETS2, plynový kotel 43 tisíc dnes a 49 tisíc s ETS2, kotel na uhlí 32–38 tisíc dnes a 47–55 tisíc s ETS2."
    source='výpočet Fakt o klimatu; ceny paliv a elektřiny ČSÚ (1. pololetí 2026), tepelné čerpadlo s cenou elektřiny v pásmech spotřeby DD a DE jako náhradou za sazbu pro tepelná čerpadla, topný faktor 2,5–3, starší plynový kotel s účinností 85 %, starý kotel na uhlí 55–65 %, povolenka ETS2 61 € za tunu CO₂.'
%}

## Kde na to vzít?

**Peníze by byly.** Od roku 2028 by dodavatelé uhlí, plynu, benzínu a nafty museli kupovat evropské povolenky ETS2. Česku by za roky 2028–2032 vynesly zhruba 155 miliard korun.[^vynos] Z dražeb v celé EU by se plnil i Sociální klimatický fond, ze kterého může Česko za roky 2026–2032 dostat asi 38 miliard korun; s povinným podílem státu jde zhruba o 50 miliard.[^skf] Z výnosů z dražeb by i po zaplacení Sociálního klimatického plánu zbývalo kolem 100 miliard.

## Investice zacílit na ty, kdo na ně nemají

**Rozhodne, komu peníze půjdou.** Kdo na tepelné čerpadlo nebo zateplení má, přejde i sám a ETS2 mu dá další důvod. Domácnostem v pasti ale nestačí dotace na část ceny. Potřebují:

- **celou úhradu**, protože nemají na spoluúčast;
- **platbu rovnou firmě**, aby výměnu nemusely předfinancovat;
- **průvodce**, který jim pomůže s žádostí i s výběrem řešení. Obce své lidi znají nejlíp.

Tak to dělají Rakousko a Slovinsko. Návrh českého plánu zatím počítá s výměnou zdroje jen v asi 7 200 domech a necílí na ty, kdo topí uhlím. Výměna zdroje ve všech 66 tisících zranitelných domech na uhlí by do roku 2032 stála 4,0–5,3 miliardy korun ročně a síť průvodců asi čtvrt miliardy. Na výměny by peníze z plánu (asi 7 miliard ročně) stačily, pokud se nerozdrobí mezi ty, kdo by investovali i bez nich. Na dočasnou platbu by zbyly výnosy z povolenek mimo plán.

## Proč k tomu dočasná platba?

**Do roku 2028 to celé nestihneme.** Výměna kotlů a zateplení se ke všem dostane až za roky, ETS2 by ale zdražilo topení hned. Na přechodnou dobu proto navrhujeme dočasnou měsíční platbu domácnostem s nízkými příjmy podle toho, čím topí: 870 Kč pro rodinný dům na uhlí, 490 Kč na plyn, 340 Kč pro byt s plynovým kotlem a 300 Kč pro byt na teple z menší výtopny.

- **Je to most, ne trvalá dávka.** V letech 2028 a 2029 by byla plná, pak by každý rok klesla o čtvrtinu a po roce 2032 skončila.
- **Motivaci k přechodu nebere.** Je to pevná částka, takže každá ušetřená tuna uhlí se domácnosti vyplatí stejně jako bez ní. A kdo vymění kotel, platbu neztratí.
- **Stála by málo.** Za roky 2028–2032 asi 16 miliard korun, zlomek výnosu z povolenek. Zranitelným domácnostem by v průměru pokryla 85 % zdražení topení.

Jak platbu nastavit, doručit a zaplatit a jak si stojí proti plošné kompenzaci, popisujeme ve [druhém dílu série](/explainery/ets2-socialni-klimaticka-politika).

## Zvládneme to

Peníze by byly, máme revize kotlů, na kterých jde nárok postavit, obce, které své lidi znají, a zkušenosti ze zahraničí, jak pomoc doručit. Návrh Sociálního klimatického plánu zatím s přímou pomocí nepočítá, evropská pravidla ji ale dovolují. Jde to. Rozhodnutí je teď na politicích: zacílit investice a do roku 2028 připravit most.

## Poznámky a zdroje

[^silc]: Výpočet Fakt o klimatu z [ČSÚ EU-SILC 2024](https://csu.gov.cz/zivotni-podminky); postup a intervaly spolehlivosti v [prvním dílu](/explainery/ets2-zranitelne-domacnosti#metodika).
[^vynos]: Český podíl na vydražených povolenkách ETS2 při ceně 61 € za tunu CO₂ a kurzu 24,2 Kč za euro, bez DPH; výpočet v [druhém dílu](/explainery/ets2-socialni-klimaticka-politika#kde-na-to-vzít).
[^skf]: Česko může z fondu za roky 2026–2032 dostat až 1,56 miliardy eur ([nařízení (EU) 2023/955](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023R0955)); nejméně čtvrtinu plánu doplácí stát ze svého rozpočtu. Podrobněji v [druhém dílu](/explainery/ets2-socialni-klimaticka-politika#kde-na-to-vzít).
