---
layout:      explainer
title:       "Statisíce domácností dávají za energie neúměrně moc. Na levnější topení nemají"
slug:        "ets2-zranitelne-domacnosti"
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
  Statisíce domácností s nízkými příjmy dávají za energie neúměrně velkou část příjmu a na výměnu topení nemají. Domácnost, která přejde na levnější a stabilnější zdroj, příští cenový šok už tolik nezatíží. Pomoct jí může stát spolu s obcemi. Peníze by mohly přijít z evropské povolenky ETS2, která by od roku 2028 uhlí a plyn zdražila. Zhruba 240 tisícům domácností by bez pomoci jen přitížila, Česku by ale za roky 2028–2032 vynesla zhruba 155 miliard korun. Kdo pomoc potřebuje nejvíc a kde bydlí?
---

{% include tldr.html title="Hlavní zjištění" content="
- **Statisíce domácností dávají za energie neúměrně moc.** Asi 230 tisíc domácností s nízkými příjmy, které topí uhlím, plynem nebo teplem z menší výtopny, už dnes dává za energie neúměrně velkou část příjmu. Skoro polovina z nich nemá rezervu ani na nečekaný výdaj, takže každé zdražení je zasáhne naplno.
- **Dnes je ochrání pomoc s účty, odolnost jim dá až změna topení a zateplení.** Domácnost se zatepleným domem a tepelným čerpadlem nebo moderním kotlem na dřevo či pelety příští cenový šok s uhlím a plynem nezasáhne. Výměna kotle a zateplení ale stojí desítky až stovky tisíc korun a bez pomoci s penězi i se zařizováním na ni tyto domácnosti nedosáhnou.
- **Pomoct mohou stát a obce:** penězi na výměnu zdroje a zateplení, platbou rovnou firmě, aby domácnost nemusela investici předfinancovat, a průvodcem, který s žádostí pomůže ([víc ve druhém dílu](/explainery/ets2-socialni-klimaticka-politika)).
- **Od roku 2028 by k tomu mohla přibýt evropská povolenka ETS2, která by uhlí, plyn, benzín i naftu zdražila.** U rodinných domů na uhlí by topení podražilo o 600 až 1 100 Kč měsíčně, na plyn o 230 až 450 Kč. Litr benzínu by byl dražší asi o 4 Kč.
- **Zhruba 240 tisíc domácností by bez pomoci jen platilo víc.** Většina z nich (asi 63 %, 152 tisíc) už dnes dává za energie víc než dvojnásobek toho, co typická domácnost. Zranitelné domácnosti mají často vyšší spotřebu než typový dům, polovina z nich by v rodinných domech na uhlí platila za topení o 600 až 1 100 Kč měsíčně víc, v domech na plyn o 340 až 600 Kč.
- **Nejvíc zranitelných domácností bydlí v rodinných domech na plyn a uhlí**, často na periferiích. Byty napojené na velké teplárny platí povolenky v ceně tepla už dnes (ETS1), ETS2 by jim topení nezdražilo.
- **Peníze na pomoc by byly.** Povolenky by Česku za roky 2028–2032 vynesly zhruba 155 miliard korun. Navrhujeme dočasnou měsíční platbu 300–870 Kč podle toho, čím domácnost topí, a výměnu zdrojů. Podrobně v [druhém dílu](/explainery/ets2-socialni-klimaticka-politika).
" %}

{% include includes-local/ets2-blog/partner-idea.html dil="první" %}

## Kdo si dnes nemůže dovolit levnější topení?

**Vycházíme z toho, jak energetickou chudobu pro účely Sociálního klimatického fondu vymezuje Ministerstvo průmyslu a obchodu:** domácnost je energeticky chudá, když kvůli vysokým výdajům za energie nebo energeticky náročnému bydlení nemá dost peněz na základní energetické služby. Prakticky to znamená, že dává za energie na bydlení víc než dvojnásobek toho, co typická domácnost: ta dává asi 8,6 % příjmu, hranice je tedy asi 17 %. Tomuto ukazateli se říká 2M a používáme ho i my.[^energeticka-chudoba]

Takto ohrožená energetickou chudobou je podle šetření EU-SILC 2024 (výdaje za rok 2024, příjmy za rok 2023) zhruba každá sedmá domácnost (14 %). Mezi domácnostmi ve spodních dvou pětinách podle příjmu jde asi o 490 tisíc a zhruba 230 tisíc z nich topí uhlím, plynem nebo teplem z menší výtopny. Skoro polovina z těchto 230 tisíc (46 %) si nemůže dovolit zaplatit ani neočekávaný výdaj 15 600 Kč.[^silc-rezerva]

**Takové domácnosti nejsou odolné.** Každé zdražení, ať přijde ze světových trhů jako v letech 2022–2023 nebo v roce 2026, nebo z nových pravidel, jim vezme peníze na jiné nezbytnosti. Trvalou odolnost jim dá až změna topení: zateplení, tepelné čerpadlo nebo moderní kotel na dřevo či pelety, kterých se ceny uhlí a plynu ani povolenky netýkají. Domácnosti se středními a vyššími příjmy si takovou investici spíše mohou dovolit. Chudším častěji chybějí úspory i přístup k úvěru. Hrozí proto, že od uhlí a plynu odejdou dříve domácnosti s vyššími příjmy a chudší zůstanou u dražších paliv déle, v takzvané fosilní pasti, pokud jim s výměnou nepomůže stát nebo obec, která své lidi zná nejlíp.

Nejde jen o peníze. Malá část domů, podle šetření EU-SILC asi 2 % rodinných domů na uhlí, topí kamny nebo jinými lokálními topidly. Ty nejdou vyměnit za kotel ani za čerpadlo bez celé otopné soustavy a kotlíkové dotace rozvody nepodporovaly. Zbytek má kotel s ústředním nebo etážovým topením.[^kamna] Část domácností se navíc nechce vázat na zdroj, který jim může někdo vypnout. Pomoc s přechodem proto není jen kompenzace. Domácnost, která přejde od uhlí a plynu, už při příští krizi nezaplatí víc a ETS2 by se jí netýkalo.

## Co by k tomu přidalo ETS2?

{% include preview-box.html title="Související explainer" slug="emisni-povolenky-ets-2" %}

Cílem ETS2 je přenést na domácnosti a další menší spotřebitele stejnou motivaci k úsporám a přechodu na čistší zdroje, jakou mají elektrárny, teplárny a velký průmysl v systému povolenek od roku 2005. Druhý evropský systém emisních povolenek by se týkal paliv na vytápění budov, do silniční dopravy a do menších průmyslových a energetických provozů, které nejsou ve stávajícím systému povolenek (ETS1). Jejich dodavatelé by za každé prodané palivo museli odevzdat povolenky za emise, které vzniknou jeho spálením u koncového spotřebitele, a cenu by promítli do koncových cen uhlí, plynu, benzínu a nafty.

Ropu a plyn Česko téměř celé dováží,[^dovoz] takže světové cenové šoky dopadají přímo na domácnosti. Plynová krize i uzavření Hormuzského průlivu v roce 2026[^hormuz] je stály víc, než by je stálo zavedení ETS2.

<script type="application/json" id="graf-soky-data">{{ site.data.ets2.soky | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-soky"
    class="narrow-figure"
    title="Fosilní šoky stály domácnosti víc, než by stálo ETS2"
    caption="Náklad navíc pro typovou domácnost v rodinném domě s plynovým kotlem a pro typickou domácnost s autem na benzín (asi 600 litrů ročně), Kč měsíčně včetně DPH"
    alt="Plyn v rodinném domě: zdražení 2021–2023 asi 1 770 Kč měsíčně, ETS2 asi 450 Kč. Benzín: zdražení 2025–2026 asi 510 Kč měsíčně, ETS2 asi 190 Kč."
    source='<a href="https://csu.gov.cz/produkty/spotreba-paliv-a-energii-v-domacnostech-energo-2021">ČSÚ ENERGO 2021</a>, <a href="https://ec.europa.eu/eurostat/databrowser/view/nrg_pc_202/default/table">Eurostat nrg_pc_202</a>, ceny benzínu viz odkazy v textu, spotřeba benzínu: medián domácností s autem podle EU-SILC 2024 a Statistiky rodinných účtů; výpočet Fakt o klimatu.'
%}

Rozdíl je i v tom, kam peníze odtečou. Za dražší ropu a plyn platíme zahraničním dodavatelům. Většina výnosu z ETS2 by zůstala v Česku a zbytek v EU. Dobře nastavené ETS2 a Sociální klimatický fond by posílaly peníze domácnostem, které potřebují pomoc, aby přechod zvládly. Kdo dostane podporu, může dostat víc, než kolik ho ETS2 stojí.

Každé tepelné čerpadlo místo kotle na fosilní paliva a každá cesta veřejnou dopravou nebo elektroautem místo spalovacího motoru chrání domácnost před dalším šokem, který nemá pod kontrolou.
{: .callout}


ETS2 by podle evropských pravidel mělo začít platit v roce 2028, o rok později, než se původně plánovalo.[^odklad] [V našem základním scénáři](#metodika) počítáme s cenou povolenky 61 eur za tunu CO₂ v roce 2028. Povolenku by platili dodavatelé paliv za každou tunu CO₂ z paliva, které prodají, a promítli by ji do ceny. Pravidla ETS2 mají cenu držet kolem 45 eur v cenách roku 2020; po přepočtu inflací je to v roce 2028 právě asi 61 eur. Pevný strop to ale není: když cena přesáhne tuto hranici, EU uvolní další povolenky, a cena ji tak může i překročit. Dopady na domácnosti rostou s cenou zhruba úměrně: při o pětinu vyšší ceně povolenky by byly zhruba o pětinu vyšší. Při 61 eurech by vytápění rodinného domu hnědým uhlím zdražilo o 33–42 % a vytápění plynem o 12–13 %. U uhlí záleží výsledná míra zdražení na tom, zda domácnost přitápí dřevem, které ETS2 nepodléhá.

{% include preview-box.html title="Související studie" slug="2026-analyza-opatreni-domacnosti" %}

Zavedení ETS2 by zdražilo uhlí a plyn (uhlí výrazně víc), takže přechod na jiný zdroj by se vyplatil ještě víc než dnes: teplo z tepelného čerpadla v sazbě pro tepelná čerpadla už dnes, tedy bez povolenek, vychází v provozních nákladech (bez ceny pořízení) zhruba o desetinu až dvě pětiny levněji než ze staršího plynového kotle a zhruba stejně jako ze starého kotle na uhlí. S povolenkou za 61 eur by bylo o pětinu až polovinu levnější než z plynu i z uhlí.[^cena-tepla] Kde přesně se přechod vyplatí, záleží na ceně povolenky a elektřiny i na spotřebě a stavu domu. Pořízení je ale dražší a jeho návratnost závisí na domě: čerpadlo potřebuje rozumně zateplený dům a vhodné otopné těleso. Naše [Analýza opatření pro dekarbonizaci domácností](/studie/2026-analyza-opatreni-domacnosti) ukazuje, že tepelné čerpadlo i zateplení se za dobu životnosti často vyplatí už dnes (záleží na energetické třídě domu a cenách energií) a zároveň snižují závislost na dovozu plynu a ropy.

**Na tuto pobídku ale nemohou reagovat všichni stejně.** Domácnosti, které na čerpadlo nebo zateplení mají, by dostaly další důvod přejít. Ty, kterým na výměnu chybějí peníze, jak jsme popsali [výše](#kdo-si-dnes-nemůže-dovolit-levnější-topení), by jen platily víc.

Kolik by zdražení stálo právě vaši domácnost a jak by si vedlo tepelné čerpadlo, si můžete spočítat v kalkulačce.

{% include includes-local/ets2-blog/kalkulacka.html %}

{% capture ex_doprava %}

**Pro rozpočty domácností by doprava byla menší problém než vytápění.** Proto se v tomto textu soustředíme na vytápění. Tankování by zdražilo zhruba o 10 %, v mediánu asi o 190 Kč měsíčně, vytápění rodinného domu uhlím o třetinu až dvě pětiny, u zranitelných domácností kolem 900 Kč měsíčně (roční náklad rozpočítaný na 12 měsíců). Ceny benzínu a nafty navíc kolísají víc, než by s nimi pohnulo ETS2.

Doprava je oblast, kde fosilních paliv v Česku neubývá. Konečná spotřeba ropy, z velké části v dopravě osobní i nákladní, je o 13 % vyšší než v roce 2005 a její podíl na konečné spotřebě energie stoupl z 26 na 33 % (2005–2024; Eurostat, [energetická bilance](https://ec.europa.eu/eurostat/databrowser/view/nrg_bal_c/default/table)).

Zavedení ETS2 by při ceně 61 € za tunu zdražilo benzín [asi o 3,9 Kč a naftu asi o 4,5 Kč za litr](#metodika) včetně DPH. **Zdražení dopravy by ale dopadlo velmi nerovnoměrně, záleží hlavně na tom, kolik kdo dojíždí.** Polovina domácností s autem by připlatila méně než 190 Kč měsíčně, čtvrtina méně než 110 Kč. Desetina by ale dala víc než 500 Kč měsíčně, typicky ti, kdo denně dojíždějí autem daleko. Rozhoduje hlavně, zda domácnost dojíždí za prací. Chudší domácnosti na venkově, kde někdo pracuje, by připlatily v mediánu asi 220 Kč měsíčně a desetina přes 570 Kč. Kde nikdo nepracuje, jen asi 60 Kč. Velikost obce sama hraje menší roli. Nejvíc by tak doprava zatížila chudší domácnosti na venkově, kde někdo denně dojíždí autem za prací. Auto má asi dvě třetiny domácností, mezi zranitelnými víc než polovina. (Aut je v registru víc, protože zahrnuje i firemní vozy a auta, která už nejezdí.) Pro srovnání: benzín v roce 2026 po uzavření Hormuzského průlivu zdražil asi o 10 Kč za litr, tedy víc než dvojnásobně.

Elektroauto by ETS2 nezatížilo, protože elektřina spadá pod stávající systém ETS1. U dopravy je ale přechod pro chudší domácnosti ještě těžší než u vytápění: ojeté elektroauto je zatím drahé, kdo nemůže nabíjet doma, závisí na [veřejných nabíječkách, kterých je zatím málo](https://www.seznamzpravy.cz/clanek/ekonomika-byznys-doprava-cesko-ma-jednu-nabijecku-na-kazdych-pet-aut-sit-ale-eu-stale-nestaci-282982), a na venkově často chybí veřejná doprava. Sociální klimatický fond proto umožňuje podporovat i čistší a dostupnou dopravu, například příspěvky na veřejnou dopravu nebo na ojeté nízkoemisní vozy. Český návrh plánu počítá hlavně s [poptávkovou dopravou a nákupem bezemisních autobusů](https://www.cde-org.cz/media/object/2884/skf_analyza_04_2026.docx.pdf) v hůře obsloužených oblastech. To je dlouhodobé řešení: domácnostem, které dnes dojíždějí autem, v prvních letech ETS2 výdaje nesníží. Dopravní chudobě v Česku se podrobně věnuje [studie Institutu 2050](https://institut2050.cz/wp-content/uploads/2025/07/dopravnichudobacz.pdf).

{% endcapture %}
{% include expander.html name="doprava" label="Na okraj: Jak ETS2 dopadne na dopravu?" content=ex_doprava %}

## Jak se mění spotřeba fosilních paliv?

České domácnosti topí čím dál méně uhlím a plynem. Fosilní paliva, včetně těch spálených na elektřinu a teplo ze sítě, tvořila v roce 2005 tři čtvrtiny jejich spotřeby energie na bydlení (bez dopravy), v roce 2024 už jen polovinu.[^bilance] Uhlí ubylo o polovinu, plynu o třetinu, přibylo dřeva, pelet a tepelných čerpadel. Zhruba třetinu energie domácností by zpoplatnilo ETS2: uhlí, plyn a teplo z menších výtopen. Další třetinu, elektřinu a teplo z velkých tepláren, už zpoplatňuje ETS1. Zbytek, tedy dřevo a teplo z okolí pro tepelná čerpadla, povolenky nezatěžují.[^tc-energie]

<script type="application/json" id="graf-spotreba-data">{{ site.data.ets2.spotreba_domacnosti | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-spotreba"
    title="V domácnostech se spaluje méně uhlí a plynu, elektřiny ze sítě je zhruba stejně"
    alt="Spotřeba energie domácností 2005–2024 podle toho, co do domácností přiteklo: ubývá uhlí, plynu a tepla ze sítě, přibývá dřeva a okolního a solárního tepla, elektřiny je zhruba stejně."
    source='Eurostat, <a href="https://ec.europa.eu/eurostat/databrowser/view/nrg_bal_c/default/table">energetické bilance nrg_bal_c</a>, konečná spotřeba energie domácností (FC_OTH_HH_E).'
%}

Mění se i vytápění. V roce 2022, kdy prudce zdražil plyn, si české domácnosti koupily přes 60 tisíc tepelných čerpadel, zhruba dvakrát víc než rok předtím.[^tc-2022] Když ceny energií opadly, prodeje v roce 2024 klesly asi na 20 tisíc. Podle Asociace pro využití tepelných čerpadel hlavně kvůli levnějšímu plynu, roli hrály i změny pravidel dotací a návrat k běžné poptávce po dvou rekordních letech.[^tc-2024] V roce 2024 tak tepelná čerpadla domácnostem poprvé dodala víc energie než uhlí: 17 proti 14 petajoulům. Když se fosilní paliva prodraží, přechod se nejspíš zrychlí, jako v roce 2022.

{% include includes-local/chart-panel.html
    id="graf-uhli-tc"
    class="narrow-figure"
    title="Uhlí v domácnostech ubývá, tepla z tepelných čerpadel přibývá"
    caption="Uhlí spálené v domácnostech a okolní a solární teplo (hlavně z tepelných čerpadel), PJ (2005–2024)"
    alt="Uhlí spálené v domácnostech kleslo z 29 PJ v roce 2005 na 14 PJ v roce 2024, okolní a solární teplo vzrostlo z 0,5 PJ na 17 PJ."
    source='Eurostat, <a href="https://ec.europa.eu/eurostat/databrowser/view/nrg_bal_c/default/table">energetické bilance nrg_bal_c</a>, konečná spotřeba energie domácností (FC_OTH_HH_E).'
%}

{% capture ex_emise %}

Emise CO₂ ze spotřeby energie domácností klesly mezi lety 2005 a 2024 zhruba o 44 %, z 27 na 15 milionů tun. Dvě třetiny z nich nevznikají v domácnostech, ale v elektrárnách a teplárnách, které vyrábějí elektřinu a teplo ze sítě. Tam emise klesly o 46 %. Emise z uhlí a plynu spálených přímo v domácnostech klesly o 41 %, z 8,3 na 4,9 milionu tun. Právě ty by zpoplatnilo ETS2, elektřina a velké teplárny už povolenky platí v ETS1.

<script type="application/json" id="graf-emise-data">{{ site.data.ets2.emise_domacnosti | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-emise"
    title="Emise CO₂ ze spotřeby energie domácností"
    caption="Emise CO₂ ze spotřeby energie domácností podle zdroje, Mt CO₂ (2005–2024)"
    alt="Emise CO₂ ze spotřeby energie domácností 2005–2024: z uhlí a plynu spálených v domácnosti a z výroby elektřiny a tepla ze sítě v elektrárnách a teplárnách."
    source='Eurostat, <a href="https://ec.europa.eu/eurostat/databrowser/view/nrg_bal_c/default/table">energetické bilance nrg_bal_c</a>; emisní faktory <a href="https://mzp.gov.cz/system/files/2026-02/opok-Vypoctove_faktory_2025_ETS2-20260213.pdf">ČHMÚ</a> a výchozí hodnoty IPCC; výpočet Fakt o klimatu.'
%}

{% endcapture %}
{% include expander-figure.html name="emise" label="Emise klesají v domácnostech i při výrobě elektřiny a tepla" content=ex_emise %}

## Kdo by potřeboval pomoc s vytápěním?

Pro většinu domácností by zavedení ETS2 znamenalo stokoruny měsíčně. U části z nich by ale prohloubilo chudobu, ve které už jsou. **Podle našeho výpočtu jde o zhruba 240 tisíc domácností, většinou ve třech skupinách:** rodinné domy na plyn (asi 85 tisíc), rodinné domy na uhlí (asi 65 tisíc) a byty s plynovým kotlem nebo na teple z menší výtopny (asi 55 tisíc). **Víc než polovina z nich (56 %) jsou domácnosti s důchodcem.**

**Zranitelnost posuzujeme podle vytápění, ne podle dopravy.** Topit se musí a domácnost je v krátké době odkázaná na kotel, který má. Výměna stojí desítky až stovky tisíc korun. Doprava zatěžuje rozpočty méně a nerovnoměrně: auto má jen asi 56 % zranitelných domácností, ale dvě třetiny všech domácností, a zdražení tankování se dá zčásti omezit tím, že člověk jezdí méně. Dopravní chudoba je skutečná, hlavně na venkově, potřebuje ale jiné nástroje (veřejnou dopravu, sdílení, příspěvky na dojíždění). Proto ji rozebíráme zvlášť v části o dopravě výše.

Za zranitelné považujeme domácnosti, které splňují dvě podmínky současně:

- patří do **spodních tří desetin podle příjmu přepočteného na velikost domácnosti** (1.–3. decil);
- zdražení vytápění kvůli ETS2 by jim **vzalo aspoň 1 % čistého příjmu**.[^podminka-1]

Hranice 3. decilu odpovídá plné přímé platbě, kterou navrhujeme ve [druhém dílu](/explainery/ets2-socialni-klimaticka-politika), i programu Nová zelená úsporám Light, který také míří do 3. decilu. Ukazatel 2M, který jsme popsali [na začátku](#kdo-si-dnes-nemůže-dovolit-levnější-topení), do vymezení nezahrnujeme: vyřazoval by domy na uhlí. Uhlí je levné, takže tyto domácnosti dávají za energie menší část příjmu, zavedení ETS2 by jim ale vytápění zdražilo nejvíc. S podmínkou 2M by zranitelných rodinných domů na uhlí bylo jen asi 37 tisíc, bez ní asi 66 tisíc.

Takových domácností je podle [našeho výpočtu](#metodika) z šetření EU-SILC zhruba 220–262 tisíc, asi 5,3 % všech. Většina z nich (asi 63 %, 152 tisíc) má už dnes zároveň vysoké výdaje na energie (nad dvojnásobkem mediánu, ukazatel 2M), u dalších asi 21 tisíc by je nad tuto hranici posunulo až zavedení ETS2. Zdražení vytápění by je stálo v průměru kolem 580 Kč měsíčně, 1,8 % příjmu. Vážné je to i proto, že rezervu nemají: skoro polovina z nich (45 %) si podle šetření nemůže dovolit zaplatit neočekávaný výdaj 15 600 Kč, mezi všemi domácnostmi je to pětina.[^silc-rezerva] Kdo jezdí autem, připlatil by navíc i za benzín nebo naftu. Nejvíc jich bydlí v rodinných domech vytápěných plynem. Nejtvrději by to ale dopadlo na rodinné domy na uhlí: zranitelná je tam skoro každá třetí domácnost a zdražení vytápění by jí vzalo 2,6 % příjmu. Energetická chudoba v uhelných domech by stoupla z 16 na 21 %.

<script type="application/json" id="graf-rezerva-data">{{ site.data.ets2.rezerva | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-rezerva"
    title="Rezervu na nečekaný výdaj nemá skoro polovina zranitelných domácností, u nezaměstnaných skoro žádná"
    caption="Zranitelné domácnosti podle pracovní aktivity, jeden čtvereček = 10 tisíc domácností; červeně domácnosti, které si nemohou dovolit zaplatit neočekávaný výdaj 15 600 Kč"
    alt="Zranitelné domácnosti důchodců, pracujících a nezaměstnaných a podíl těch, které si nemohou dovolit neočekávaný výdaj"
    source='výpočet Fakt o klimatu z <a href="https://csu.gov.cz/zivotni-podminky">ČSÚ EU-SILC 2024</a>; druh domácnosti podle pracovní aktivity podle ČSÚ (proměnná DOM_EA). Nezobrazeny ostatní ekonomicky neaktivní domácnosti, asi 7 tisíc.'
%}


U dálkového tepla by zdražení nebylo plošné. Velké teplárny nad 20 MW už povolenky platí ve stávajícím systému ETS1,[^ets1-teplarny] v němž jsou od roku 2005. Reálně za ně platí až od roku 2013, kdy začalo ubývat povolenek zdarma, a citelně od roku 2018, kdy povolenky zdražily; část jich dostávají zdarma dodnes.[^ets1-teplo] Pod ETS2 by spadly jen menší výtopny na plyn a uhlí. Dražší teplo by se tak týkalo hlavně bytů napojených na menší výtopnu, typicky v menších městech nebo na jednotlivých sídlištích s vlastní kotelnou.

{% include includes-local/ets2-blog/typove-domacnosti.html %}

Kartičky výše ukazují tři nejčastější typy zranitelných domácností; čtvrtou, zhruba stejně velkou skupinou jsou byty na teple z menší výtopny (asi 30 tisíc). Graf níže ukazuje, proč na palivu tolik záleží. Rodinných domů na uhlí je jen asi 220 tisíc, zranitelný je ale skoro každý třetí. Domů na plyn je čtyřikrát víc a zranitelný je zhruba každý desátý, v absolutních číslech je jich proto nejvíc. Z 1,5 milionu bytů na teple z velkých tepláren je zranitelných jen asi 7 tisíc, a to kvůli plynu na vaření nebo ohřev vody. Povolenky ETS1 tyto domácnosti platí v ceně tepla už dnes.

<script type="application/json" id="graf-skupiny-data">{{ site.data.ets2.skupiny | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-skupiny"
    title="Kolik domácností topí uhlím a plynem a kolik z nich je zranitelných"
    caption="Jeden čtvereček = 10 tisíc domácností, červeně zranitelné domácnosti (základní scénář)"
    alt="Velikost skupin domácností podle typu bydlení a vytápění a počet zranitelných domácností v nich"
    source='výpočet Fakt o klimatu z <a href="https://csu.gov.cz/zivotni-podminky">ČSÚ EU-SILC 2024</a>; byty na teple rozdělené na asi 380 tis. domácností napojených na zdroj v ETS2 a zbytek na zdrojích v ETS1, kterým by ETS2 topení nezdražilo (<a href="https://faktaoklimatu.cz/studie/2026-odchod-teplaren-od-uhli">Fakta o klimatu</a>).'
%}

## Proč hodně záleží na mikroregionu?

Kde by zavedení ETS2 dopadlo nejvíc, záleží na tom, čím se v regionu topí. Uhlím topí podle sčítání 2021,[^sldb] které na rozdíl od výběrových šetření zahrnuje všechny domácnosti (od té doby domů na uhlí ubývá), zhruba každý desátý rodinný dům, nejčastěji v [Ústeckém](#graf-mapy){: data-mapa="rd_uhli-kraj-CZ042"}, [Libereckém](#graf-mapy){: data-mapa="rd_uhli-kraj-CZ051"}, [Plzeňském](#graf-mapy){: data-mapa="rd_uhli-kraj-CZ032"} a [Karlovarském](#graf-mapy){: data-mapa="rd_uhli-kraj-CZ041"} kraji a na periferiích: ve správních obvodech obcí s rozšířenou působností [Broumov](#graf-mapy){: data-mapa="rd_uhli-orp-broumov"}, [Frýdlant](#graf-mapy){: data-mapa="rd_uhli-orp-frydlant"} nebo [Sedlčany](#graf-mapy){: data-mapa="rd_uhli-orp-sedlcany"} je to přes čtvrtinu domů. Plyn převažuje v rodinných domech na [jižní Moravě](#graf-mapy){: data-mapa="rd_plyn-kraj-CZ064"} a v [Praze](#graf-mapy){: data-mapa="rd_plyn-orp-praha"}, v bytových domech hlavně v [Libereckém](#graf-mapy){: data-mapa="bj_plyn-kraj-CZ051"}, [Jihomoravském](#graf-mapy){: data-mapa="bj_plyn-kraj-CZ064"} kraji a na [Vysočině](#graf-mapy){: data-mapa="bj_plyn-kraj-CZ063"}. Dálkové teplo ze zdrojů, které by spadaly pod ETS2, je hlavně v menších městech s vlastní plynovou nebo uhelnou výtopnou, například v [Rýmařově](#graf-mapy){: data-mapa="teplo_ets2-orp-rymarov"}, [Varnsdorfu](#graf-mapy){: data-mapa="teplo_ets2-orp-varnsdorf"} nebo [Aši](#graf-mapy){: data-mapa="teplo_ets2-orp-as"}.[^eru]

<script type="application/json" id="graf-mapy-data">{{ site.data.ets2.orp_mapa.features | jsonify }}</script>
<script type="application/json" id="graf-kraje-data">{{ site.data.ets2.kraje_mapa | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-mapy"
    class="wide-figure-desktop"
    title="Kde se topí uhlím a kde plynem"
    caption="Podíl obydlených bytů podle paliva, správní obvody obcí s rozšířenou působností (2021), tmavě hranice krajů"
    alt="Čtyři mapy správních obvodů ORP: podíl rodinných domů na plyn a na uhlí, bytů v bytových domech na plyn a odhad bytů na teple ze zdroje v ETS2."
    source='<a href="https://vdb.czso.cz">ČSÚ, Sčítání lidu, domů a bytů 2021</a>, <a href="https://eru.gov.cz/vysledne-ceny-tepelne-energie-v-cr-2024">ERÚ, Výsledné ceny tepelné energie 2024</a>, výpočet Fakt o klimatu. Hranice SO ORP: <a href="https://vdp.cuzk.cz/">ČÚZK</a> přes balík <a href="https://github.com/jlacko/RCzechia">RCzechia</a>.'
%}

Palivo ale nestačí. Stejné zdražení dopadne jinak na domácnost s vysokým a s nízkým příjmem a jinak na zateplený a nezateplený dům. Ministerstvo financí proto pro každý správní obvod obce s rozšířenou působností spočítalo, jakou část příjmů domácnosti v průměru dávají za vytápění. Nejvyšší podíl vychází na periferiích s rodinnými domy ve špatném energetickém stavu, často tam, kde se topí uhlím: v [Broumově](#graf-mapa-mf){: data-mapa="mf-orp-broumov"}, [Podbořanech](#graf-mapa-mf){: data-mapa="mf-orp-podborany"} nebo [Frýdlantu](#graf-mapa-mf){: data-mapa="mf-orp-frydlant"} je to přes 16 % příjmů, v [Praze](#graf-mapa-mf){: data-mapa="mf-orp-praha"} necelých 6 % (2026).[^mf-mikroregiony] Energetická chudoba je ale vlastnost konkrétní domácnosti, ne území. **Kolik energeticky chudých domácností v daném obvodu přesně žije, se z dostupných dat určit nedá.** Ukazatel Ministerstva je odhad z průměrů: říká, kde je energetická chudoba pravděpodobně nejvíc soustředěná. Tam by zavedení ETS2 nejspíš dopadlo nejcitelněji a tam by se vyplatilo nejvíc posílit podporu výměny zdrojů a zateplení.
{: #mapa-chudoby}

{% include includes-local/chart-panel.html
    id="graf-mapa-mf"
    title="Energetickou chudobou jsou nejvíc ohrožené periferie s rodinnými domy ve špatném energetickém stavu"
    caption="SO ORP podle podílu předpokládaných výdajů na vytápění na disponibilních příjmech domácností, rozdělené jako v reportu MF do kvartilů, tmavě hranice krajů"
    alt="Mapa správních obvodů ORP podle ohrožení energetickou chudobou podle Ministerstva financí: nejvíc ohrožené jsou periferie s rodinnými domy."
    source='<a href="https://mpo.gov.cz/assets/cz/energetika/uspory-energie/aktuality/2026/11/Tematicky-report_Mikroregionalni_ukazatel_energeticke_chudoby_MF.pdf">Ministerstvo financí, Mikroregionální ukazatel energetické chudoby</a> (2026). Hranice SO ORP: <a href="https://vdp.cuzk.cz/">ČÚZK</a> přes balík <a href="https://github.com/jlacko/RCzechia">RCzechia</a>, zjednodušené. Ukazatel popisuje průměr území, ne jednotlivé domácnosti.'
%}

Kde je energetická chudoba nejvíc soustředěná, tam pomoc dává největší smysl. Dnes by domácnostem pomohla s účty, natrvalo jim pomůže až nové topení. Jak takovou pomoc nastavit, doručit a zaplatit, ukazuje druhý díl.

{% include preview-box.html title="Pokračování série" slug="ets2-socialni-klimaticka-politika" %}

{% capture ex_lim %}
- **Pracujeme se vzorkem domácností z šetření EU-SILC, ne s konkrétními domy.** Výdaje za energie známe od domácností, spotřebu z nich přepočítáváme cenami a kalibrujeme na energetickou bilanci Česka. Benzín a naftu doplňujeme ze Statistiky rodinných účtů podle typu bydlení a příjmu. Dopady počítáme pro dnešní spotřebu a průměrnou zimu roku 2028, bez úspor ze zateplení a výměny kotlů do té doby. Jde tedy spíš o horní odhad zátěže. Výnos z povolenek v druhém díle naopak počítá s poklesem emisí, takže je spíš opatrný.
- **Neznáme energetický stav domu.** Data neříkají, zda je dům zateplený, jaká má okna nebo jak starý je kotel. Dvě domácnosti se stejnými příjmy, které topí uhlím, tak mohou mít podle stavu domu velmi odlišný účet i dopad ETS2.
- **Nevíme, zda domácnost dotápí, nebo přetápí.** Vycházíme ze skutečné spotřeby, takže domácnost, která šetří na úkor tepla a zdraví, se může jevit méně zasažená, než by odpovídalo potřebě. Skutečnou energetickou chudobu tak spíš podceňujeme.
- **Nezohledňujeme reakci domácností.** Výpočet předpokládá stejnou spotřebu před a po zavedení ETS2. Ve skutečnosti část domácností začne šetřit nebo vymění zdroj.
- **Zdroj dálkového tepla neznáme.** U bytů na teple počítáme s asi 380 tisíci byty napojenými na menší zdroje spadající pod ETS2 podle [dashboardu tepláren](https://faktaoklimatu.cz/studie/2026-odchod-teplaren-od-uhli).
- **Výsledky stojí na výběrovém šetření.** Počty zranitelných domácností mají 95% interval spolehlivosti zhruba ±10 %. Nejistotu v prazích a v počtu bytů na teple z menších zdrojů interval nezahrnuje.
- **Cena povolenky je nejistá.** Základní scénář počítá s 61 € za tunu v roce 2028, trh nyní čeká víc. Dopady rostou s cenou zhruba úměrně.
{% endcapture %}
{% capture ex_metodika %}

- Dopady na domácnosti: mikrodata [EU-SILC 2024](https://csu.gov.cz/zivotni-podminky) (příjmy, typ bydlení, vytápění, výdaje na energie), pohonné hmoty a podíl uhlí v pevných palivech ze [Statistiky rodinných účtů 2023](https://csu.gov.cz/rodinne_ucty).
- Ceny: plyn podle realizovaných cen Eurostatu, dálkové teplo podle [ERÚ 2024](https://eru.gov.cz/vysledne-ceny-tepelne-energie-v-cr-2024), uhlí podle ceníků uhelných skladů; vše převedeno na rok 2028.
- Základní scénář: 45 eur za tunu v cenách roku 2020, horní hranice, nad kterou EU uvolní další povolenky. Přepočítáváme ho indexem spotřebitelských cen EU (HICP) 2020 → 2028 = 1,354: skutečná inflace 2021–2025 podle [Eurostatu](https://ec.europa.eu/eurostat/databrowser/product/view/tec00118), pro roky 2026–2028 [projekce ECB ze září 2026](https://www.ecb.europa.eu/press/projections/html/ecb.projections202609_ecbstaff~8e340fc69d.en.html) (3,0, 2,5 a 2,1 %). Vychází 45 × 1,354 = 61 eur v roce 2028. O „stropu 45 €“ se mluví v cenách roku 2020. Nejde o pevnou cenu, ale o mechanismus stability trhu: cena nad ni vystoupat může. Trh s termínovými kontrakty na prosinec 2028 dnes čeká asi 76 eur. Eura převádíme kurzem 24,2 Kč, který [Česká národní banka čeká pro rok 2028](https://www.cnb.cz/cs/menova-politika/prognoza/). Emisní faktory podle ČHMÚ.
- Odhady nákladů jednotlivých možností jsou řádové a slouží k porovnání, ne jako rozpočtová kalkulace.
- Ekonomiku tepelných čerpadel, zateplení a elektroaut za celou dobu životnosti počítá naše [Analýza opatření pro dekarbonizaci domácností](/studie/2026-analyza-opatreni-domacnosti).
- Regionální rozložení energetické chudoby: Ministerstvo financí, [Mikroregionální ukazatel energetické chudoby](https://mpo.gov.cz/assets/cz/energetika/uspory-energie/aktuality/2026/11/Tematicky-report_Mikroregionalni_ukazatel_energeticke_chudoby_MF.pdf) (2026).

{% include expander.html name="omezeni" label="Omezení výpočtu" content=ex_lim %}

{% endcapture %}
<span id="metodika"></span>
{% include expander.html name="metodika" label="Na okraj: Jak jsme počítali?" content=ex_metodika %}

## Poznámky a zdroje

[^bilance]: Fosilní paliva včetně jejich podílu na elektřině a teple ze sítě. Eurostat, [energetické bilance nrg_bal_c](https://ec.europa.eu/eurostat/databrowser/view/nrg_bal_c/default/table), konečná spotřeba energie domácností (2005–2024).
[^tc-2022]: [oEnergetice.cz](https://oenergetice.cz/teplo/asociace-zajem-domacnosti-o-tepelna-cerpadla-stagnuje-je-nejnizsi-za-tri-roky).
[^tc-2024]: [Energožrouti.cz](https://energozrouti.cz/clanek/trh-s-tepelnymi-cerpadly-v-cr-se-vraci-k-normalu-vyrobci-zustavaji-optimisticti); důvody poklesu podle AVTČ: [Ekolist.cz](https://ekolist.cz/cz/zpravodajstvi/zpravy/poptavka-po-tepelnych-cerpadlech-v-cr-prudce-klesa-loni-mezirocne-o-60-procent), [oEnergetice.cz](https://oenergetice.cz/energetika-v-cr/zajem-o-tepelna-cerpadla-v-cr-stagnuje-obor-jedna-se-statem-o-podpore).
[^dovoz]: Eurostat, [závislost na dovozu energie nrg_ind_id](https://ec.europa.eu/eurostat/databrowser/view/nrg_ind_id/default/table).
[^hormuz]: [IEA, Strait of Hormuz](https://www.iea.org/about/oil-security-and-emergency-response/strait-of-hormuz).
[^odklad]: [Notes from Poland](https://notesfrompoland.com/2025/11/05/poland-hails-success-in-delaying-new-eu-emissions-system/) (5. 11. 2025).
[^cena-tepla]: Výpočet Fakt o klimatu (skript 12_cena_tepla.R): cena elektřiny [ČSÚ](https://csu.gov.cz/ceny-energii) v pásmu spotřeby 5–15 a nad 15 MWh (1. pololetí 2026) jako přiblížení sazby pro tepelná čerpadla, sezónní topný faktor 2,5–3, plynový kotel s účinností 85 %, uhelný 55–65 %. Dřevo, kterého se ETS2 netýká, zůstává nejlevnější.
[^podminka-1]: Bez této podmínky by mezi zranitelné spadaly i chudé domácnosti, kterým by zavedení ETS2 skoro nic nevzalo, například byty na elektřinu nebo na teple z velké teplárny v ETS1. Ty jsou chudé už dnes a potřebují pomoc z jiných důvodů. Podmínka vybírá ty, kterým by chudobu prohloubilo právě ETS2, a podporu ze Sociálního klimatického fondu lze proto zacílit na dopad ETS2. Benzín a naftu do této podmínky nezapočítáváme: podpora ze Sociálního klimatického fondu by měla mířit hlavně na vytápění, kde domácnost nemá snadnou náhradu. Hranice 1 % je naše volba: odpovídá zhruba 250 Kč měsíčně u domácnosti s čistým příjmem 25 tisíc Kč.
[^tc-energie]: Na 10 GJ tepla spálí starý kotel na uhlí s účinností kolem 60 % asi 16–17 GJ uhlí. Tepelné čerpadlo (sezónní topný faktor 2,5–3) spotřebuje 3,3–4 GJ elektřiny a zbytek, 6–6,7 GJ, vezme z okolního vzduchu nebo země. Viz [výpočet ceny tepla](#metodika).
[^silc-rezerva]: Výpočet Fakt o klimatu z [EU-SILC 2024](https://csu.gov.cz/zivotni-podminky), otázka na schopnost zaplatit neočekávaný výdaj.
[^ets1-teplo]: [Směrnice 2009/29/ES](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32009L0029), čl. 10a odst. 11: od roku 2013 bezplatné povolenky ve výši 80 % srovnávací hodnoty, v roce 2020 už jen 30 %; dálkové vytápění dostává 30 % i po roce 2020. Vývoj ceny povolenky: [Ember, Carbon Price Viewer](https://ember-energy.org/data/carbon-price-viewer/).
[^kamna]: Výpočet Fakt o klimatu z [EU-SILC 2024](https://csu.gov.cz/zivotni-podminky), převažující způsob vytápění: vlastní ústřední nebo etážové topení (kotel) proti lokálním topidlům (kamna).
[^energeticka-chudoba]: Podle [Ministerstva průmyslu a obchodu](https://mpo.gov.cz/cz/energetika/uspory-energie/dotace-a-setreni-energie/energeticka-chudoba/energeticka-chudoba--283379/) je domácnost energeticky chudá, pokud nemá dostatečný disponibilní příjem a přístup k základním energetickým službám kvůli vysokým výdajům za energie nebo vysoké energetické náročnosti bydlení. Výdajové kritérium je podíl výdajů za energie na příjmu vyšší než dvojnásobek mediánu (tzv. 2M). Definice obsahuje i další kritéria, například vlhkost v bytě; my z ní používáme jen výdajové.
[^ets1-teplarny]: [Směrnice (EU) 2023/959](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023L0959) o systému pro obchodování s povolenkami na emise skleníkových plynů.
[^sldb]: ČSÚ, [Sčítání lidu, domů a bytů 2021](https://vdb.czso.cz).
[^eru]: [ERÚ, Výsledné ceny tepelné energie 2024](https://eru.gov.cz/vysledne-ceny-tepelne-energie-v-cr-2024), výpočet Fakt o klimatu.
[^mf-mikroregiony]: Ministerstvo financí, [Mikroregionální ukazatel energetické chudoby](https://mpo.gov.cz/assets/cz/energetika/uspory-energie/aktuality/2026/11/Tematicky-report_Mikroregionalni_ukazatel_energeticke_chudoby_MF.pdf) (2026).

