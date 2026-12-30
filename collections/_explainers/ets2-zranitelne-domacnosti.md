---
layout:      explainer
title:       "Statisíce domácností dávají za energie neúměrně moc. Na levnější topení nemají"
slug:        "ets2-zranitelne-domacnosti"
series-id:   "serie-dekarbonizace-domacnosti"
series-order: "I"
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
  Asi 380 tisíc lidí s nízkými příjmy topí plynem, uhlím nebo teplem z menší výtopny. Často to jsou důchodci. Na zateplení či nový účinnější kotel většinou nemají. Cena dováženého plynu kolísá a hnědé uhlí brzy nebude. Zpoplatnění emisí z topení a dopravy (ETS2) by jim od roku 2028 topení dál zdražilo. Ohrožené jsou především chudé domácnosti v nezateplených rodinných domech topících uhlím nebo plynem.
---

{% include tldr.html title="Hlavní zjištění" content="
- **Statisíce domácností už dnes dávají za energie neúměrně moc a na levnější topení nemají.** Asi 250 tisíc domácností ze spodních dvou pětin podle příjmu, které topí uhlím, plynem nebo teplem z menší výtopny, dává za energie víc než dvojnásobek toho, co typická domácnost. Víc než dvě pětiny z nich nemá rezervu ani na nečekaný výdaj. Bez pomoci zůstanou ve fosilní pasti, zatímco bohatší domácnosti od uhlí a plynu odejdou.
- **Konec hnědého uhlí a drahý plyn ohrožují především chudé, kteří žijí v rodinných domech ve špatném stavu.** Zpoplatnění emisí z topení a dopravy (ETS2) by jim od roku 2028 topení dál zdražilo: uhlí o 33–42 %, plyn o 12–13 %. Plynová krize je ale stála víc, než by stálo ETS2, a výnos z povolenek by na rozdíl od plateb za dovoz zůstal v Česku.
- **Zranitelným domácnostem trvale pomůže hlavně zateplení.** Zateplený dům by i s ETS2 platil za topení méně než nezateplený dnes. Zateplením nejvíc ušetří rodinné domy, které spotřebují zhruba o dvě třetiny víc energie než byty. Kde dosluhuje starý kotel, pomůže jeho výměna za úspornější zdroj.
- **Zdražení by citelně zasáhlo asi 190 tisíc domácností s 380 tisíci lidí.** Jsou to domácnosti ze spodních tří desetin podle příjmu, kterým by ETS2 zdražilo topení aspoň o 1 % příjmu. Nejtvrději by to dopadlo na rodinné domy na uhlí: zranitelná je tam zhruba každá třetí domácnost a topení by jí podražilo asi o 960 Kč měsíčně. Víc než polovina zranitelných domácností má důchodce (57 %) a skoro polovina nemá rezervu na nečekaný výdaj.
- **Nejvíc jsou ohrožené periferie s rodinnými domy ve špatném stavu,** například Frýdlantsko, Broumovsko nebo Sedlčansko. Tam by pomoc dávala největší smysl.
- **Peníze na pomoc by byly.** Jak pomoc nastavit, doručit a zaplatit, popisujeme v [navazujícím textu](/explainery/ets2-socialni-klimaticka-politika), celý příběh stručně shrnuje [manažerské shrnutí](/explainery/ets2-domacnosti-shrnuti).
" %}

{% include includes-local/ets2-blog/partner-idea.html %}

## Kdo si dnes nemůže dovolit levnější topení?

**Vycházíme z toho, jak energetickou chudobu pro účely Sociálního klimatického fondu vymezuje Ministerstvo průmyslu a obchodu:** domácnost je energeticky chudá, když kvůli vysokým výdajům za energie nebo energeticky náročnému bydlení nemá dost peněz na základní energetické služby. Prakticky to znamená, že dává za energie na bydlení víc než dvojnásobek toho, co typická domácnost: ta dává asi 8,6 % příjmu, hranice je tedy asi 17 %. Tomuto ukazateli se říká 2M a používáme ho i my.[^energeticka-chudoba]

Podle šetření EU-SILC 2025 (výdaje za rok 2025, příjmy za rok 2024) je takto ohrožená zhruba každá sedmá domácnost (14 %). Mezi domácnostmi ve spodních dvou pětinách podle příjmu jde asi o 510 tisíc a zhruba 250 tisíc z nich topí uhlím, plynem nebo teplem z menší výtopny. Víc než dvě pětiny z těchto 250 tisíc (43 %) si nemůže dovolit zaplatit ani neočekávaný výdaj 16 800 Kč.[^silc-rezerva]

**Takové domácnosti nejsou odolné.** Každé zdražení, ať přijde ze světových trhů jako v letech 2022–2023 nebo v roce 2026, nebo z nových pravidel, jim vezme peníze na jiné nezbytnosti. Trvalou odolnost jim dá až změna topení: zateplení, tepelné čerpadlo nebo moderní kotel na dřevo či pelety, kterých se ceny uhlí a plynu ani povolenky netýkají. Domácnosti se středními a vyššími příjmy si takovou investici spíš mohou dovolit. Chudším častěji chybějí úspory i přístup k úvěru. Hrozí proto, že od uhlí a plynu odejdou dřív bohatší domácnosti a chudší zůstanou u dražších paliv, v takzvané fosilní pasti. Ven jim může pomoct stát spolu s obcí, která své lidi zná nejlíp.

Nejde jen o peníze. Část domácností se nechce vázat na zdroj, který jim může někdo vypnout. Výjimečně chybí i rozvody tepla: asi 2 % rodinných domů na uhlí topí jen kamny, a tam výměna znamená celou otopnou soustavu, kterou kotlíkové dotace nepodporovaly.[^kamna] Pomoc s přechodem proto musí počítat i s tím, nejen s penězi.

**Hnědé uhlí navíc brzy nebude.** Uhlím dnes topí asi 200 tisíc rodinných domů, 90 % z nich hnědým. Nabídka hnědého uhlí bude po roce 2033 omezená, v dole Bílina se má těžit nejpozději do té doby.[^bilina] Černým uhlím dnes topí jen zhruba 15–25 tisíc domácností a dováží se převážně z Polska.[^cerne-dovoz]

**Zakázanými kotli dnes podle odhadů stále topí 100–150 tisíc domácností, odhadem 5–16 tisíc z nich jsou zranitelné.**[^zakaz-kotlu] Kotle 1. a 2. emisní třídy jsou zakázané od září 2024. Kompenzovat jim zdražení uhlí by bylo v rozporu se zákazem. Zranitelným domácnostem by ale měl stát přednostně pomoci přejít na úspornější kotel nebo biomasu, aby v roce 2028 nezůstaly bez pomoci a s volbou mezi pokutou a zimou.

## Co by k tomu přidalo ETS2?

{% include preview-box.html title="Související explainer" slug="emisni-povolenky-ets-2" %}

Druhý systém emisních povolenek (ETS2) by se týkal paliv pro vytápění budov, silniční dopravu a menší provozy. Povolenky by kupovali dodavatelé uhlí, plynu, benzínu a nafty a jejich cenu by promítli do cen paliv. Velké elektrárny, teplárny a průmysl platí povolenky už od roku 2005.

Ropu a plyn Česko téměř celé dováží,[^dovoz] takže domácnosti na plynu a s autem zasahují cenové šoky ze zahraničí. Plynová krize v letech 2022–2023 i uzavření Hormuzského průlivu v roce 2026[^hormuz] je stály víc, než by stálo ETS2. U uhlí je to jinak: těží se doma a ETS2 by ho zdražilo nejvíc ze všech paliv.

<script type="application/json" id="graf-soky-data">{{ site.data.ets2.soky | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-soky"
    class="narrow-figure"
    title="Plyn a benzín zdražily šoky ze zahraničí víc, než by je zdražilo ETS2"
    caption="Náklad navíc pro typovou domácnost v rodinném domě s plynovým kotlem a pro typickou domácnost s autem na benzín (asi 600 litrů ročně), Kč měsíčně včetně DPH"
    alt="Plyn v rodinném domě: zdražení 2021–2023 asi 1 770 Kč měsíčně, ETS2 asi 450 Kč. Benzín: zdražení 2025–2026 asi 540 Kč měsíčně, ETS2 asi 210 Kč."
    source='<a href="https://csu.gov.cz/produkty/spotreba-paliv-a-energii-v-domacnostech-energo-2021">ČSÚ ENERGO 2021</a>, <a href="https://ec.europa.eu/eurostat/databrowser/view/nrg_pc_202/default/table">Eurostat nrg_pc_202</a>, ceny benzínu viz odkazy v textu, spotřeba benzínu: medián domácností s autem podle EU-SILC 2025 a Statistiky rodinných účtů; výpočet IDEA při CERGE-EI.'
%}

Rozdíl je v tom, kam peníze odtečou. Za dražší ropu a plyn platíme do zahraničí. Většina výnosu z povolenek ETS2 by zůstala v Česku. Stát by z něj, ne z daní, mohl zaplatit dočasnou pomoc domácnostem, které zdražení zasáhne nejvíc, a výměnu zdroje, která je ochrání natrvalo: domácnost, která topí tepelným čerpadlem nebo dřevem a spotřebuje méně, už světové ceny uhlí a plynu tolik netrápí.
{: .callout}

ETS2 by podle evropských pravidel mělo začít platit v roce 2028, o rok později, než se původně plánovalo.[^odklad] [V našem základním scénáři](#metodika) počítáme s cenou povolenky 61 eur za tunu CO₂ v roce 2028. Pravidla ETS2 mají cenu držet kolem 45 eur v cenách roku 2020; po přepočtu inflací je to v roce 2028 právě asi 61 eur. Pevný strop to ale není: když cena přesáhne tuto hranici, EU uvolní další povolenky, a cena ji tak může i překročit. Dopady na domácnosti rostou s cenou zhruba úměrně: při o pětinu vyšší ceně povolenky by byly zhruba o pětinu vyšší. Při 61 eurech by vytápění rodinného domu hnědým uhlím zdražilo o 33–42 % a vytápění plynem o 12–13 %. U uhlí zdražení záleží i na tom, zda domácnost přitápí dřevem, které ETS2 nepodléhá.

<script type="application/json" id="graf-osa-data">[{"rok": 2028, "text": "zpoplatnění emisí"}, {"rok": 2029, "text": "valorizace důchodů"}, {"rok": 2032, "text": "konec Sociálního klimatického fondu"}, {"rok": 2033, "popis_roku": "zhruba 2033", "text": "konec hnědého uhlí"}, {"od": 2028, "do": 2029, "silne": true, "text": "nejnaléhavější: renovace teprve začínají"}, {"od": 2028, "do": 2032, "text": "přechodné kritické období"}]</script>
{% include includes-local/chart-panel.html
    id="graf-osa"
    alt="Časová osa: 2028 zpoplatnění emisí, 2029 valorizace důchodů, 2032 konec Sociálního klimatického fondu, zhruba 2033 konec hnědého uhlí. Roky 2028–2032 jsou přechodné kritické období, nejnaléhavější jsou roky 2028–2029, kdy renovace teprve začínají."
    source='Fakta o klimatu; podrobnosti a zdroje v textu.'
%}


{% include preview-box.html title="Související studie" slug="2026-analyza-opatreni-domacnosti" %}

**Zranitelným domácnostem trvale pomůže hlavně zateplení.** Zateplený dům spotřebuje méně, ať topí čímkoli, a příští zdražení paliv ho tolik nezasáhne. Pomůže i zateplení půdy nebo nová okna. Rodinné domy spotřebují zhruba o dvě třetiny víc energie než byty,[^plyn] zateplení tu proto ušetří nejvíc. ETS2 by zdražilo uhlí víc než plyn. Přechod na tepelné čerpadlo by se tak vyplatil ještě víc než dnes. Už teď, bez povolenek, je teplo z tepelného čerpadla se sazbou pro tepelná čerpadla levnější než ze staršího plynového kotle a zhruba stejně drahé jako ze starého kotle na uhlí. S povolenkou by bylo levnější než z obou. Počítáme jen provoz, bez ceny pořízení.[^cena-tepla] Pořízení je ale drahé a jeho návratnost závisí na domě: čerpadlo potřebuje rozumně zateplený dům a vhodné radiátory nebo podlahové topení. Kde přesně se přechod vyplatí, záleží na ceně povolenky a elektřiny i na spotřebě a stavu domu. Naše [Analýza opatření pro dekarbonizaci domácností](/studie/2026-analyza-opatreni-domacnosti) ukazuje, že tepelné čerpadlo i zateplení se za dobu životnosti často vyplatí už dnes (záleží na energetické třídě domu a cenách energií) a zároveň snižují závislost na dovozu plynu a ropy.

<script type="application/json" id="graf-cena-tepla-data">{{ site.data.ets2.cena_tepla_rd | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-cena-tepla"
    class="narrow-figure"
    title="Zateplení by topení zlevnilo víc, než by ho ETS2 zdražilo"
    caption="Roční náklad na vytápění rodinného domu z roku 1980 (120 m²) před zateplením a po něm, Kč (provoz, bez ceny pořízení); světlejší část pruhu je rozpětí"
    alt="Roční náklad na teplo pro rodinný dům, nezateplený (25 MWh tepla) a po zateplení (12,6 MWh): tepelné čerpadlo 40–63 tisíc Kč, po zateplení 20–32 tisíc, dnes i s ETS2; plynový kotel 58–72 tisíc dnes a 66–81 tisíc s ETS2, po zateplení 29–36 a 33–41 tisíc; kotel na uhlí 54–63 tisíc dnes a 78–92 tisíc s ETS2, po zateplení 27–32 a 39–46 tisíc."
    source='výpočet Fakt o klimatu; ceny paliv a elektřiny ČSÚ (1. pololetí 2026), tepelné čerpadlo s cenou elektřiny v pásmech spotřeby DD a DE jako náhradou za sazbu pro tepelná čerpadla, topný faktor 2,5–3, plynový kotel s účinností 85 % (starší) až 105 % (kondenzační), starý kotel na uhlí 55–65 %, povolenka ETS2 61 € za tunu CO₂. Dům třídy E a jeho potřeba tepla před zateplením a po něm podle <a href="/studie/2026-analyza-opatreni-domacnosti">Analýzy opatření pro dekarbonizaci domácností</a>.'
%}

**Na tuto pobídku ale nemohou reagovat všichni stejně.** Domácnosti, které na čerpadlo nebo zateplení mají, by dostaly další důvod přejít. Ty, kterým na výměnu chybějí peníze, jak jsme popsali [výše](#kdo-si-dnes-nemůže-dovolit-levnější-topení), by jen platily víc.

Kolik by zdražení stálo právě vaši domácnost a jak by si vedlo tepelné čerpadlo, si můžete spočítat v kalkulačce.

{% include includes-local/ets2-blog/kalkulacka.html %}

{% capture ex_doprava %}

**Pro rozpočty domácností by doprava byla menší problém než vytápění.** Proto se v tomto textu soustředíme na vytápění. Tankování by zdražilo zhruba o 11–12 %, typicky asi o 210 Kč měsíčně, vytápění rodinného domu uhlím o třetinu až dvě pětiny, u zranitelných domů na uhlí kolem 960 Kč měsíčně (roční náklad rozpočítaný na 12 měsíců). Ceny benzínu a nafty navíc kolísají víc, než by s nimi pohnulo ETS2.

Doprava je oblast, kde fosilních paliv v Česku neubývá. Konečná spotřeba ropy, z velké části v dopravě osobní i nákladní, je o 13 % vyšší než v roce 2005 a její podíl na konečné spotřebě energie stoupl z 26 na 33 % (2005–2024; Eurostat, [energetická bilance](https://ec.europa.eu/eurostat/databrowser/view/nrg_bal_c/default/table)).

Zavedení ETS2 by při ceně 61 € za tunu zdražilo benzín [asi o 3,9 Kč a naftu asi o 4,5 Kč za litr](#metodika) včetně DPH. **Zdražení dopravy by ale dopadlo velmi nerovnoměrně.** Polovina domácností s autem by připlatila méně než 210 Kč měsíčně, čtvrtina méně než 110 Kč. Desetina by ale dala víc než 560 Kč měsíčně, typicky ti, kdo denně dojíždějí autem daleko.

Rozhoduje hlavně, zda domácnost dojíždí za prací. Chudší domácnosti na venkově, kde někdo pracuje, by typicky připlatily asi 250 Kč měsíčně a desetina přes 650 Kč. Kde nikdo nepracuje, jen asi 80 Kč. Velikost obce sama hraje menší roli. Nejvíc by tak doprava zatížila chudší domácnosti na venkově, kde někdo denně dojíždí autem za prací. Auto má asi tři pětiny domácností, mezi zranitelnými víc než polovina. (Aut je v registru víc, protože zahrnuje i firemní vozy a auta, která už nejezdí.) Pro srovnání: benzín v roce 2026 po uzavření Hormuzského průlivu zdražil asi o 10 Kč za litr, víc než dvakrát tolik, co by přidalo ETS2.

Elektroauto by ETS2 nezatížilo, protože elektřina spadá pod stávající systém ETS1. U dopravy je ale přechod pro chudší domácnosti ještě těžší než u vytápění: ojeté elektroauto je zatím drahé, kdo nemůže nabíjet doma, závisí na [veřejných nabíječkách, kterých je zatím málo](https://www.seznamzpravy.cz/clanek/ekonomika-byznys-doprava-cesko-ma-jednu-nabijecku-na-kazdych-pet-aut-sit-ale-eu-stale-nestaci-282982), a na venkově často chybí veřejná doprava. Sociální klimatický fond proto umožňuje podporovat i čistší a dostupnou dopravu, například příspěvky na veřejnou dopravu nebo na ojeté nízkoemisní vozy. Český návrh plánu počítá hlavně s [poptávkovou dopravou a nákupem bezemisních autobusů](https://www.cde-org.cz/media/object/2884/skf_analyza_04_2026.docx.pdf) v hůře obsloužených oblastech. To je dlouhodobé řešení: domácnostem, které dnes dojíždějí autem, v prvních letech ETS2 výdaje nesníží. Dopravní chudobě v Česku se podrobně věnuje [studie Institutu 2050](https://institut2050.cz/wp-content/uploads/2025/07/dopravnichudobacz.pdf).

{% endcapture %}
{% include expander.html name="doprava" label="Na okraj: Jak ETS2 dopadne na dopravu?" content=ex_doprava %}

## Kdo by potřeboval pomoc s vytápěním?

Pro většinu domácností by zavedení ETS2 znamenalo stokoruny měsíčně. U části z nich by ale prohloubilo chudobu, ve které už jsou. **Podle našeho výpočtu jde o zhruba 190 tisíc domácností, většinou ve čtyřech skupinách:** rodinné domy na plyn (asi 60 tisíc), rodinné domy na uhlí (asi 63 tisíc), byty na teple z menší výtopny (asi 30 tisíc) a byty s plynovým kotlem (asi 25 tisíc). **Víc než polovina z nich (57 %) jsou domácnosti s důchodcem.**

**Zranitelnost posuzujeme podle vytápění, ne podle dopravy.** Topit se musí a domácnost je v krátké době odkázaná na kotel, který má. Výměna stojí desítky až stovky tisíc korun. Doprava zatěžuje rozpočty méně a nerovnoměrně: auto má jen asi 53 % zranitelných domácností, ale tři pětiny všech domácností, a zdražení tankování se dá zčásti omezit tím, že člověk jezdí méně. Dopravní chudoba je skutečná, hlavně na venkově, potřebuje ale jiné nástroje (veřejnou dopravu, sdílení, příspěvky na dojíždění). Proto ji rozebíráme zvlášť v rámečku o dopravě výše.

Za zranitelné považujeme domácnosti, které splňují dvě podmínky současně:

- patří do **spodních tří desetin podle příjmu přepočteného na velikost domácnosti**;
- zdražení vytápění kvůli ETS2 by jim **vzalo aspoň 1 % čistého příjmu**.[^podminka-1]

Tato hranice příjmu (horní hranice 3. decilu) odpovídá plné přímé platbě, kterou navrhujeme v [navazujícím textu](/explainery/ets2-socialni-klimaticka-politika), i programu Nová zelená úsporám Light, který také míří do 3. decilu. Ukazatel 2M, který jsme popsali [na začátku](#kdo-si-dnes-nemůže-dovolit-levnější-topení), do vymezení nezahrnujeme: vyřazoval by domy na uhlí. Uhlí je levné, takže tyto domácnosti dávají za energie menší část příjmu, zavedení ETS2 by jim ale vytápění zdražilo nejvíc. S podmínkou 2M by zranitelných rodinných domů na uhlí bylo jen asi 30 tisíc, bez ní asi 63 tisíc.

Takových domácností je podle [našeho výpočtu](#metodika) z šetření EU-SILC zhruba 170–210 tisíc, asi 4,2 % všech. Většina z nich (asi 74 %, 141 tisíc) má už dnes zároveň vysoké výdaje na energie (nad dvojnásobkem mediánu, ukazatel 2M), u dalších asi 9 tisíc by je nad tuto hranici posunulo až zavedení ETS2. Zdražení vytápění by je stálo v průměru kolem 590 Kč měsíčně, 1,7 % příjmu. Vážné je to i proto, že rezervu nemají: skoro polovina z těchto 190 tisíc (45 %) si podle šetření nemůže dovolit zaplatit neočekávaný výdaj 16 800 Kč, mezi všemi domácnostmi je to pětina.[^silc-rezerva] Kdo jezdí autem, připlatil by navíc i za benzín nebo naftu.

**Drahý plyn a konec hnědého uhlí ohrožují především chudé, kteří žijí v rodinných domech ve špatném stavu.** Nejvíc zranitelných bydlí v rodinných domech vytápěných plynem. **Nejtvrději by to ale dopadlo na rodinné domy na uhlí: zranitelná je tam zhruba každá třetí domácnost** a zdražení vytápění by jí vzalo 2,3 % příjmu. Energetická chudoba v uhelných domech by stoupla ze 17 na 23 %.

„…ti nejzasaženější, tedy příjmově chudé domácnosti a domácnosti topící uhlím, budou zasaženy významně.“
{: .citace}

Centrum pro dopravu a energetiku[^cde]
{: .citace-autor}

<script type="application/json" id="graf-rezerva-data">{{ site.data.ets2.rezerva | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-rezerva"
    title="Rezervu na nečekaný výdaj nemá skoro polovina zranitelných domácností, u nezaměstnaných skoro žádná"
    caption="Zranitelné domácnosti podle pracovní aktivity, jeden čtvereček = 10 tisíc domácností; červeně domácnosti, které si nemohou dovolit zaplatit neočekávaný výdaj 16 800 Kč"
    alt="Zranitelné domácnosti důchodců, pracujících a nezaměstnaných a podíl těch, které si nemohou dovolit neočekávaný výdaj"
    source='výpočet IDEA při CERGE-EI z <a href="https://csu.gov.cz/zivotni-podminky">ČSÚ EU-SILC 2025</a>; druh domácnosti podle pracovní aktivity podle ČSÚ (proměnná DOM_EA). Nezobrazeny ostatní ekonomicky neaktivní domácnosti, ve vzorku jich je méně než 30.'
%}

U dálkového tepla by zdražení nebylo plošné. Velké teplárny nad 20 MW už povolenky platí ve stávajícím systému ETS1,[^ets1-teplarny] v němž jsou od roku 2005. Reálně za ně platí až od roku 2013, kdy začalo ubývat povolenek zdarma, a citelně od roku 2018, kdy povolenky zdražily; část jich dostávají zdarma dodnes.[^ets1-teplo] Pod ETS2 by spadly jen menší výtopny na plyn a uhlí. Dražší teplo by se tak týkalo hlavně bytů napojených na menší výtopnu, typicky v menších městech nebo na jednotlivých sídlištích s vlastní kotelnou.

{% include includes-local/ets2-blog/typove-domacnosti.html %}

Kartičky výše ukazují tři typické zranitelné domácnosti; byty na teple z menší výtopny rozebíráme v odstavci o dálkovém teple výše. Graf níže ukazuje, proč na palivu tolik záleží. Rodinných domů na uhlí je jen asi 200 tisíc, zranitelný je ale zhruba každý třetí. Domů na plyn je skoro pětkrát víc a zranitelných je mezi nimi jen asi 6 %, v absolutních číslech je jich proto nejvíc. Z 1,5 milionu bytů na teple z velkých tepláren je zranitelných jen velmi málo, ve vzorku méně než 30 domácností, a to kvůli plynu na vaření nebo ohřev vody. Povolenky ETS1 tyto domácnosti platí v ceně tepla už dnes.

<script type="application/json" id="graf-skupiny-data">{{ site.data.ets2.skupiny | jsonify }}</script>
{% include includes-local/chart-panel.html
    id="graf-skupiny"
    title="Kolik domácností topí uhlím a plynem a kolik z nich je zranitelných"
    caption="Jeden čtvereček = 10 tisíc domácností (základní scénář)"
    alt="Velikost skupin domácností podle typu bydlení a vytápění a počet zranitelných domácností v nich"
    source='výpočet IDEA při CERGE-EI z <a href="https://csu.gov.cz/zivotni-podminky">ČSÚ EU-SILC 2025</a>; byty na teple rozdělené na asi 380 tis. domácností napojených na zdroj v ETS2 a zbytek na zdrojích v ETS1, kterým by ETS2 topení nezdražilo (<a href="https://faktaoklimatu.cz/studie/2026-odchod-teplaren-od-uhli">Fakta o klimatu</a>).'
%}

## Proč hodně záleží na mikroregionu?

Kde by zavedení ETS2 dopadlo nejvíc, záleží na tom, čím se v regionu topí. Uhlím topí podle sčítání 2021,[^sldb] které na rozdíl od výběrových šetření zahrnuje všechny domácnosti (od té doby domů na uhlí ubývá), zhruba každý desátý rodinný dům, nejčastěji v [Ústeckém](#graf-mapy){: data-mapa="rd_uhli-kraj-CZ042"}, [Libereckém](#graf-mapy){: data-mapa="rd_uhli-kraj-CZ051"}, [Plzeňském](#graf-mapy){: data-mapa="rd_uhli-kraj-CZ032"} a [Karlovarském](#graf-mapy){: data-mapa="rd_uhli-kraj-CZ041"} kraji a na periferiích: na [Broumovsku](#graf-mapy){: data-mapa="rd_uhli-orp-broumov"}, [Frýdlantsku](#graf-mapy){: data-mapa="rd_uhli-orp-frydlant"} nebo [Sedlčansku](#graf-mapy){: data-mapa="rd_uhli-orp-sedlcany"} je to přes čtvrtinu domů.

Plyn převažuje v rodinných domech na [jižní Moravě](#graf-mapy){: data-mapa="rd_plyn-kraj-CZ064"} a v [Praze](#graf-mapy){: data-mapa="rd_plyn-orp-praha"}, v bytových domech hlavně v [Libereckém](#graf-mapy){: data-mapa="bj_plyn-kraj-CZ051"}, [Jihomoravském](#graf-mapy){: data-mapa="bj_plyn-kraj-CZ064"} kraji a na [Vysočině](#graf-mapy){: data-mapa="bj_plyn-kraj-CZ063"}.

Dálkové teplo ze zdrojů, které by spadaly pod ETS2, je hlavně v menších městech s vlastní plynovou nebo uhelnou výtopnou, například v [Rýmařově](#graf-mapy){: data-mapa="teplo_ets2-orp-rymarov"}, [Varnsdorfu](#graf-mapy){: data-mapa="teplo_ets2-orp-varnsdorf"} nebo [Aši](#graf-mapy){: data-mapa="teplo_ets2-orp-as"}.[^eru]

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

Samotné palivo ale nerozhoduje. Stejné zdražení dopadne jinak na domácnost s vysokým a s nízkým příjmem a jinak na zateplený a nezateplený dům. Ministerstvo financí proto pro každý správní obvod obce s rozšířenou působností spočítalo, jakou část příjmů domácnosti v průměru dávají za vytápění. Nejvyšší podíl vychází na periferiích s rodinnými domy ve špatném energetickém stavu, často tam, kde se topí uhlím: v [Broumově](#graf-mapa-mf){: data-mapa="mf-orp-broumov"}, [Podbořanech](#graf-mapa-mf){: data-mapa="mf-orp-podborany"} nebo [Frýdlantu](#graf-mapa-mf){: data-mapa="mf-orp-frydlant"} je to přes 16 % příjmů, v [Praze](#graf-mapa-mf){: data-mapa="mf-orp-praha"} necelých 6 % (2026).[^mf-mikroregiony] Energetická chudoba je ale vlastnost konkrétní domácnosti, ne území. **Kolik energeticky chudých domácností v daném obvodu přesně žije, se z dostupných dat určit nedá.** Ukazatel Ministerstva je odhad z průměrů: říká, kde je energetická chudoba pravděpodobně nejvíc soustředěná. Tam by zavedení ETS2 nejspíš dopadlo nejcitelněji a tam by se vyplatilo nejvíc posílit podporu výměny zdrojů a zateplení.
{: #mapa-chudoby}

{% include includes-local/chart-panel.html
    id="graf-mapa-mf"
    title="Energetickou chudobou jsou nejvíc ohrožené periferie s rodinnými domy ve špatném energetickém stavu"
    caption="SO ORP podle podílu předpokládaných výdajů na vytápění na disponibilních příjmech domácností, rozdělené jako v reportu MF do kvartilů, tmavě hranice krajů"
    alt="Mapa správních obvodů ORP podle ohrožení energetickou chudobou podle Ministerstva financí: nejvíc ohrožené jsou periferie s rodinnými domy."
    source='<a href="https://mpo.gov.cz/assets/cz/energetika/uspory-energie/aktuality/2026/11/Tematicky-report_Mikroregionalni_ukazatel_energeticke_chudoby_MF.pdf">Ministerstvo financí, Mikroregionální ukazatel energetické chudoby</a> (2026). Hranice SO ORP: <a href="https://vdp.cuzk.cz/">ČÚZK</a> přes balík <a href="https://github.com/jlacko/RCzechia">RCzechia</a>, zjednodušené. Ukazatel popisuje průměr území, ne jednotlivé domácnosti.'
%}

Kde je energetická chudoba nejvíc soustředěná, tam pomoc dává největší smysl. Hned by domácnostem pomohla s účty, natrvalo by jim pomohlo až nové topení. Jak takovou pomoc nastavit, doručit a zaplatit, ukazuje [navazující text](/explainery/ets2-socialni-klimaticka-politika).

{% include preview-box.html title="Pokračování série" slug="ets2-socialni-klimaticka-politika" %}

{% capture ex_lim %}
- **Pracujeme se vzorkem domácností z šetření EU-SILC, ne s konkrétními domy.** Výdaje za energie známe od domácností, spotřebu z nich přepočítáváme cenami a kalibrujeme na energetickou bilanci Česka. Benzín a naftu doplňujeme ze Statistiky rodinných účtů podle typu bydlení a příjmu. Dopady počítáme pro dnešní spotřebu a průměrnou zimu roku 2028, bez úspor ze zateplení a výměny kotlů do té doby. Jde tedy spíš o horní odhad zátěže. Výnos z povolenek v navazujícím textu naopak počítá s poklesem emisí, takže je spíš opatrný.
- **Neznáme energetický stav domu.** Data neříkají, zda je dům zateplený, jaká má okna nebo jak starý je kotel. Dvě domácnosti se stejnými příjmy, které topí uhlím, tak mohou mít podle stavu domu velmi odlišný účet i dopad ETS2.
- **Nevíme, zda domácnost nedotápí, nebo přetápí.** Vycházíme ze skutečné spotřeby, takže domácnost, která šetří na úkor tepla a zdraví, se může jevit méně zasažená, než by odpovídalo potřebě. Skutečnou energetickou chudobu tak spíš podceňujeme.
- **Nezohledňujeme reakci domácností.** Výpočet předpokládá stejnou spotřebu před a po zavedení ETS2. Ve skutečnosti část domácností začne šetřit nebo vymění zdroj.
- **Zdroj dálkového tepla u jednotlivých bytů neznáme.** Kolik bytů bere teplo ze zdroje v ETS2, odhadujeme z cenových lokalit ERÚ a sčítání 2021 (viz [metodika](#metodika)). Odhad je nejistý, protože data ERÚ neoddělují domácnosti od ostatních odběratelů tepla.
- **Výsledky stojí na výběrovém šetření.** Počty zranitelných domácností mají 95% interval spolehlivosti zhruba ±10 %. Nejistotu v prazích a v počtu bytů na teple z menších zdrojů interval nezahrnuje.
- **Cena povolenky je nejistá.** Základní scénář počítá s 61 € za tunu v roce 2028, trh na konci roku 2026 čekal víc. Dopady rostou s cenou zhruba úměrně.
{% endcapture %}
{% capture ex_metodika %}

- **Data o domácnostech:** mikrodata [EU-SILC 2025](https://csu.gov.cz/zivotni-podminky) (příjmy, typ bydlení, vytápění, výdaje za energie); pohonné hmoty a podíl uhlí v pevných palivech ze [Statistiky rodinných účtů 2025](https://csu.gov.cz/rodinne_ucty).
- **Od výdajů k emisím:** výdaje za energie převádíme přes ceny na spotřebu paliv a dál na emise podle emisních faktorů ČHMÚ. Plyn podle realizovaných cen Eurostatu, dálkové teplo podle [předběžných cen ERÚ k 1. 1. 2025](https://eru.gov.cz/predbezne-ceny-tepelne-energie-v-cr-k-01012025) (výsledné ceny za rok 2025 ERÚ zatím nezveřejnil), uhlí podle ceníků uhelných skladů, elektřina a pohonné hmoty podle ČSÚ. Spotřebu uhlí kalibrujeme na energetickou bilanci Eurostatu.
- **Ceny v roce 2028 rostou s inflací podle Evropské komise:** inflace v Česku podle [prognózy Evropské komise](https://economy-finance.ec.europa.eu/economic-surveillance-eu-economies/czechia/economic-forecast-czechia_en) (HICP, 2,8 % v roce 2027 a 2,5 % v roce 2028). HICP na rozdíl od indexu ČSÚ nezahrnuje imputované nájemné vlastníků bytů. Ceny energií tak reálně zůstávají na úrovni roku 2026. Benzín a nafta se řídí cenou ropy podle [prognózy ČNB](https://www.cnb.cz/cs/menova-politika/prognoza/prognoza-cnb-archiv/Prognoza-CNB-podzim-2026), která do roku 2028 čeká pokles asi o pětinu; spotřební daň zůstává. Spotřebu energií necháváme na dnešní úrovni, bez úspor a výměn zdrojů.
- **Příjmy v roce 2028 rostou se mzdami podle ČNB:** skutečný růst průměrné mzdy do roku 2025 podle ČSÚ, pro roky 2026–2028 prognóza růstu nominálních mezd [ČNB](https://www.cnb.cz/cs/menova-politika/prognoza/prognoza-cnb-archiv/Prognoza-CNB-podzim-2026) (asi 6 % ročně). Růst mezd se týká i domácností s nízkými příjmy. Důchody se valorizují o inflaci a třetinu růstu reálných mezd. Minimální mzda se od roku 2025 odvozuje z průměrné mzdy, jak to žádá [evropská směrnice o přiměřených minimálních mzdách](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32022L2041). Na všechny příjmy proto používáme stejný růst.
- **Cena povolenky:** 45 eur za tunu v cenách roku 2020, horní hranice, nad kterou EU uvolní další povolenky. Přepočítáváme ji inflací v EU (HICP 2020 → 2028 = 1,354: skutečnost 2021–2025 podle [Eurostatu](https://ec.europa.eu/eurostat/databrowser/product/view/tec00118), roky 2026–2028 podle [projekce ECB ze září 2026](https://www.ecb.europa.eu/press/projections/html/ecb.projections202609_ecbstaff~8e340fc69d.en.html), 3,0, 2,5 a 2,1 %). Vychází 45 × 1,354 = 61 eur v roce 2028. Nejde o pevnou cenu, ale o mechanismus stability trhu: cena nad ni vystoupat může, trh s termínovými kontrakty na prosinec 2028 koncem roku 2026 čekal asi 76 eur. Eura převádíme kurzem 24,2 Kč, který [ČNB čeká pro rok 2028](https://www.cnb.cz/cs/menova-politika/prognoza/).
- **Dálkové teplo v ETS2:** za zdroj v ETS2 považujeme cenovou lokalitu z předběžných cen tepla ERÚ k 1. 1. 2025, jejíž vlastní zdroje mají výkon nejvýš 20 MW, uhlí a plyn tvoří aspoň polovinu paliva a lokalita nedodá víc tepla, než její zdroje zvládnou (výkon × 3 000 hodin). Lokalita, která dodá víc, teplo nakupuje, typicky z velké teplárny v ETS1 (např. Havířov z Dětmarovic), a za zdroj v ETS2 ji nepočítáme; distributor bez vlastního zdroje tak do ETS2 nespadá. Teplo lokality bereme jen na úrovni dodávky nejbližší konečné spotřebě, aby se nepočítalo dvakrát. Počet bytů na teple ze zdroje v ETS2 (asi 290 tisíc) je součet za SO ORP: byty na dálkovém teple ze [SLDB 2021](https://vdb.czso.cz) × podíl tepla z lokalit v ETS2 v SO ORP. Emisní faktor dodaného tepla (asi 75 kg CO₂/GJ) vychází z mixu paliv těchto lokalit, s účinností zdroje 90 % u plynu a 75 % u uhlí a ztrátami v rozvodech 15 %.
- **Nejistota:** počty zranitelných domácností mají 95% interval spolehlivosti (bootstrap po domácnostech). Nezahrnuje nejistotu ceny povolenky ani počtu bytů na teple. Výpočet je statický, nepočítá se změnou chování domácností.
- Odhady nákladů jednotlivých možností jsou řádové a slouží k porovnání, ne jako rozpočtová kalkulace.
- Ekonomiku tepelných čerpadel, zateplení a elektroaut za celou dobu životnosti počítá naše [Analýza opatření pro dekarbonizaci domácností](/studie/2026-analyza-opatreni-domacnosti).
- Regionální rozložení energetické chudoby: Ministerstvo financí, [Mikroregionální ukazatel energetické chudoby](https://mpo.gov.cz/assets/cz/energetika/uspory-energie/aktuality/2026/11/Tematicky-report_Mikroregionalni_ukazatel_energeticke_chudoby_MF.pdf) (2026).

{% include expander.html name="omezeni" label="Omezení výpočtu" content=ex_lim %}

{% endcapture %}
<span id="metodika"></span>
{% include expander.html name="metodika" label="Na okraj: Jak jsme počítali?" content=ex_metodika %}

## Poznámky a zdroje
{: .js-toc-ignore}

[^cde]: Centrum pro dopravu a energetiku, [Sociální klimatický plán. Co obsahuje a co v něm chybí?](https://www.cde-org.cz/media/object/2884/skf_analyza_04_2026.docx.pdf) (duben 2026).

[^dovoz]: Eurostat, [závislost na dovozu energie nrg_ind_id](https://ec.europa.eu/eurostat/databrowser/view/nrg_ind_id/default/table).
[^hormuz]: [IEA, Strait of Hormuz](https://www.iea.org/about/oil-security-and-emergency-response/strait-of-hormuz).
[^odklad]: [Nařízení (EU) 2026/667](https://eur-lex.europa.eu/eli/reg/2026/667/oj/ces).
[^cena-tepla]: Výpočet Fakt o klimatu: cena elektřiny [ČSÚ](https://csu.gov.cz/ceny-energii) v pásmu spotřeby 5–15 a nad 15 MWh (1. pololetí 2026) jako přiblížení sazby pro tepelná čerpadla, sezónní topný faktor 2,5–3, plynový kotel s účinností 85 %, uhelný 55–65 %. Dřevo, kterého se ETS2 netýká, zůstává nejlevnější.
[^podminka-1]: Bez této podmínky by mezi zranitelné spadaly i chudé domácnosti, kterým by zavedení ETS2 skoro nic nevzalo, například byty na elektřinu nebo na teple z velké teplárny v ETS1. Ty jsou chudé už dnes a potřebují pomoc z jiných důvodů. Podmínka vybírá ty, kterým by chudobu prohloubilo právě ETS2, a podporu ze Sociálního klimatického fondu lze proto zacílit na dopad ETS2. Benzín a naftu do této podmínky nezapočítáváme: podpora ze Sociálního klimatického fondu by měla mířit hlavně na vytápění, kde domácnost nemá snadnou náhradu. Hranice 1 % je naše volba: odpovídá zhruba 250 Kč měsíčně u domácnosti s čistým příjmem 25 tisíc Kč.
[^silc-rezerva]: Výpočet IDEA při CERGE-EI z [EU-SILC 2025](https://csu.gov.cz/zivotni-podminky), otázka na schopnost zaplatit neočekávaný výdaj.
[^ets1-teplo]: [Směrnice 2009/29/ES](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32009L0029), čl. 10a odst. 11: od roku 2013 bezplatné povolenky ve výši 80 % srovnávací hodnoty, v roce 2020 už jen 30 %; dálkové vytápění dostává 30 % i po roce 2020. Vývoj ceny povolenky: [Ember, Carbon Price Viewer](https://ember-energy.org/data/carbon-price-viewer/).
[^kamna]: Výpočet IDEA při CERGE-EI z [EU-SILC 2025](https://csu.gov.cz/zivotni-podminky), převažující způsob vytápění: vlastní ústřední nebo etážové topení (kotel) proti lokálním topidlům (kamna).
[^energeticka-chudoba]: Podle [Ministerstva průmyslu a obchodu](https://mpo.gov.cz/cz/energetika/uspory-energie/dotace-a-setreni-energie/energeticka-chudoba/energeticka-chudoba--283379/) je domácnost energeticky chudá, pokud nemá dostatečný disponibilní příjem a přístup k základním energetickým službám kvůli vysokým výdajům za energie nebo vysoké energetické náročnosti bydlení. Výdajové kritérium je podíl výdajů za energie na příjmu vyšší než dvojnásobek mediánu (tzv. 2M). Definice obsahuje i další kritéria, například vlhkost v bytě; my z ní používáme jen výdajové.
[^ets1-teplarny]: [Směrnice (EU) 2023/959](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32023L0959) o systému pro obchodování s povolenkami na emise skleníkových plynů.
[^sldb]: ČSÚ, [Sčítání lidu, domů a bytů 2021](https://vdb.czso.cz).
[^eru]: [ERÚ, Výsledné ceny tepelné energie 2024](https://eru.gov.cz/vysledne-ceny-tepelne-energie-v-cr-2024), výpočet Fakt o klimatu.
[^mf-mikroregiony]: Ministerstvo financí, [Mikroregionální ukazatel energetické chudoby](https://mpo.gov.cz/assets/cz/energetika/uspory-energie/aktuality/2026/11/Tematicky-report_Mikroregionalni_ukazatel_energeticke_chudoby_MF.pdf) (2026).
[^bilina]: [Těžba hnědého uhlí v dole Bílina skončí v roce 2033, potvrdil Český báňský úřad](https://oenergetice.cz/uhli/tezba-hnedeho-uhli-v-dole-bilina-skonci-v-roce-2033-potvrdil-cesky-bansky-urad), oEnergetice.cz (2025).
[^cerne-dovoz]: Náš hrubý odhad: v roce 2021 používalo černé uhlí asi 84 tisíc rodinných domů (ČSÚ, šetření ENERGO 2021, tabulka 2-10) a spotřeba černého uhlí v domácnostech do roku 2025 klesla o tři čtvrtiny; v roce 2025 tvořilo asi desetinu uhlí spáleného v domácnostech (hnědé 10 850 TJ, černé 1 384 TJ; [Eurostat, nrg_bal_c](https://ec.europa.eu/eurostat/databrowser/view/nrg_bal_c/default/table)). OKD ukončilo těžbu černého uhlí na konci ledna 2026 ([Zdař Bůh](https://www.zdarbuh.cz/reviry/okd/spolecnost-okd-uzavrela-posledni-rok-tezby-cerneho-uhli-ziskem-7-milionu-korun-a-investuje-do-novych-projektu/)); tříděné černé uhlí se dováží hlavně z Polska ([Ekonomický deník](https://ekonomickydenik.cz/cerne-uhli-je-nedostatkove-i-v-polsku-do-ceska-se-musi-dovazet-z-usa-kanady-ci-australie/)).
[^zakaz-kotlu]: Zákon č. 201/2012 Sb., o ochraně ovzduší. Odhady počtu: asi 150 tisíc těsně před zákazem ([MŽP, květen 2024](https://mzp.gov.cz/sites/mzp.cz/files/tiskove-zpravy/TK_20.05.2024_Kotle.pdf)), v roce 2026 podle výrobců a asociací 100–150 tisíc ([oEnergetice](https://oenergetice.cz/teplarenstvi/k-vymene-stale-zbyva-az-150-tisic-kotlu-firmy-cekaji-napor-po-lete)).
[^plyn]: Roční spotřeba plynu v rodinném domě 1 554 m³ a v bytě s vlastním plynovým kotlem 916 m³, veškerá spotřeba plynu v domácnosti (ČSÚ, šetření ENERGO 2021, tabulka 2-10). Srovnání domácností, které topí plynem; u ostatních paliv lze čekat podobný rozdíl.
