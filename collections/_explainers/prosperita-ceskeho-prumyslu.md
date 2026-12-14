---
layout:        slides
type:          "Prezentace"
title:         "Ohrožují ceny energií a povolenek český průmysl?"
slug:          "prosperita-ceskeho-prumyslu"
published:     2026-10-12
authors:
  - id: "ondras-pribyla"
  - id: "jakub-komarek"
preview_type:  "Prezentace"
preview_image: "/assets-local/figures/prosperita-ceskeho-prumyslu/nahled.png"
perex: |
  Co ceny energií a emisní povolenky doopravdy znamenají pro český průmysl – obor po oboru. Většina oborů roste rychleji než v Německu, energie je u nich do 5 % nákladů a povolenky dnes stojí průmysl zhruba půl procenta nákladů. Každý segment ale čelí jiné výzvě.
extra-scripts:
- https://d3js.org/d3.v7.min.js
- https://cdn.jsdelivr.net/npm/d3-weighted-voronoi@1.1.3/build/d3-weighted-voronoi.min.js
- https://cdn.jsdelivr.net/npm/d3-voronoi-map@2.1.1/build/d3-voronoi-map.min.js
- https://cdn.jsdelivr.net/npm/d3-voronoi-treemap@1.1.2/build/d3-voronoi-treemap.min.js
- /assets-local/charts/fok-theme.js
- /assets-local/charts/fok-utils.js
- /assets-local/js/prosperita-ceskeho-prumyslu.js
---

{% comment %}
Jedna snímka = jeden include, texty v Markdownu. Parametry popisují
web-core/_includes/slide.html, slide-section.html, slide-statement.html a slide-cover.html;
grafy (chart, panels) kreslí assets-local/js/prosperita-ceskeho-prumyslu.js,
vlastní rozvržení (pcp-…) jsou v assets-local/_prosperita-ceskeho-prumyslu.scss.
{% endcomment %}

{% include slide-cover.html
  logo="/assets-local/logo-negative.svg"
  class="pcp-cover"
  title="Ohrožují český průmysl<br>ceny povolenek<br>a energií?"
  byline="**Ondráš Přibyla, Jakub Komárek, Kateřina Kolouch Grabovská**<br>prosinec 2026"
  chart="titulka"
  chart-notes="obory: **Který průmysl?**|Oborů jsou desítky|a každý je na tom jinak; povolenky: **Kolik za povolenky průmysl**|**opravdu platí?** Většinu emisí kryjí|povolenky zdarma; energie: **Kterých energií?**|Ocelárny spalují koks, papírny|na biomase, automobilky na elektřině"
%}

{% include slide.html
  title="Takhle o tom mluví politici, svazy i média"
  body="
<div class='pcp-collage'>
<a href='https://www.novinky.cz/clanek/ekonomika-cesko-bude-hledat-podporu-k-zasadni-uprave-povolenek-chce-cenovy-strop-40561889' target='_blank' rel='noopener'><img src='/assets-local/img/prosperita-ceskeho-prumyslu/novinky.webp' alt='Novinky: Česko bude hledat podporu k zásadní úpravě povolenek, chce cenový strop'></a>
<a href='https://ekonomickydenik.cz/drahe-energie-drti-cesky-prumysl/' target='_blank' rel='noopener'><img src='/assets-local/img/prosperita-ceskeho-prumyslu/ekonomicky-dennik.webp' alt='Ekonomický deník: Drahé energie drtí český průmysl'></a>
<a href='https://energozrouti.cz/clanek/andrej-babis-cesky-prumysl-prodelal-uz-159-miliard-potrebujeme-zacit-tezit-ropu-a-zemni-plyn' target='_blank' rel='noopener'><img src='/assets-local/img/prosperita-ceskeho-prumyslu/energozrouti.webp' alt='Energozrouti: Andrej Babiš: Český průmysl prodělal už 159 miliard'></a>
<a href='https://oenergetice.cz/emise-co2/sest-statu-vcetne-ceska-tlaci-na-eu-chrante-prumysl-pred-emisnimi-naklady' target='_blank' rel='noopener'><img src='/assets-local/img/prosperita-ceskeho-prumyslu/oenergetice.webp' alt='oEnergetice: Šest států včetně Česka tlačí na EU: Chraňte průmysl před emisními náklady'></a>
<a href='https://www.e15.cz/byznys/e15-a-byznys/drahe-energie-a-zelene-cile-ohrozuji-konkurenceschopnost-varuji-lidri-ceskeho-prumyslu-1427867' target='_blank' rel='noopener'><img src='/assets-local/img/prosperita-ceskeho-prumyslu/e15.webp' alt='E15: Drahé energie a zelené cíle ohrožují konkurenceschopnost, varují lídři českého průmyslu'></a>
<a href='https://tn.nova.cz/zpravodajstvi/clanek/661354-vysoke-ceny-plynu-pohrbivaji-cesky-prumysl-firmy-omezuji-vyrobu' target='_blank' rel='noopener'><img src='/assets-local/img/prosperita-ceskeho-prumyslu/tn-nova.webp' alt='TN Nova: Vysoké ceny plynu pohřbívají český průmysl. Firmy omezují výrobu'></a>
</div>
"
  source="Výběr je ilustrační, ne reprezentativní. Odkazy v příloze."
%}

{% include slide.html
  eyebrow="Shrnutí"
  class="pcp-tint pcp-eyebrow-dark"
  body="
- **Průmysl není jeden, je potřeba rozlišovat jednotlivé obory.**
  Problém s energií a povolenkami se týká jen malé části průmyslu, zatímco většina oborů jako automotiv nebo strojírenství mají jiné starosti.
- **Pro většinu oborů jsou náklady za energie malá položka,**
  tzn. do 5 % nákladů, zatímco mzdy jsou několikanásobně víc. Kde energie bolí, je to hlavně cena plynu.
- **Povolenky zatím o konkurenceschopnosti nerozhodují.**
  Průmysl většinu dostává zdarma. S jejich ubýváním ale budou ocel a chemie tlačeny k drahým rozhodnutím.
- **Každý segment má jinou hlavní výzvu.**
  Strojírenské jádro řeší konkurenci Číny a slabou německou poptávku. Pro ocel a komoditní chemii je problémem přeplněný evropský trh s nízkými maržemi.
- **Konkurenceschopnost je potřeba řešit<br>na úrovni EU a opatření cílit na reálné<br>problémy jednotlivých oborů.**
{: .pcp-claims}
"
%}

{% include slide.html
  eyebrow="Obsah"
  class="pcp-tint pcp-eyebrow-dark"
  body="
1. Jak se českému průmyslu daří?
2. Kolik obory platí za energii?
3. Jakou roli hrají emisní povolenky?
4. Co rozhoduje o prosperitě odvětví?
5. Příloha
{: .slide__toc}
"
%}

{% include slide-section.html
  letter="1"
  title="Jak se českému průmyslu daří?"
  subtitle="
- Průmysl je ve skutečnosti mozaika oborů a každý z nich řeší odlišnou situaci.
- Mnoho oborů v českém průmyslu roste rychleji než v německém.
"
%}

{% include slide.html
  title="Český průmysl je pestrá mozaika"
  lead="Hrubá přidaná hodnota podle průmyslových odvětví (2025)"
  class="slide--side"
  chart="treemap-sedy"
  cards="
Co je hrubá přidaná hodnota
: Hodnota produkce minus nakoupené vstupy (materiál, energie, služby). Zhruba to, z čeho obor platí mzdy, odpisy a zisk.

Jak číst rozdělení na obory?
: Graf zachycuje zpracovatelský průmysl (asi 21 % HPH Česka) členěný podle CZ-NACE. Jednotlivé obory nepředstavují jednolité provozy – třeba pod „chemií“ se skrývá základní petrochemie i výroba barev nebo výbušnin. Obory zároveň nefungují izolovaně, ale jsou provázány dodavatelsko-odběratelskými vztahy. (Detailní rozpad oborů viz příloha.)
"
  source="Zdroj: Eurostat nama_10_a64, nama_10_a64_e (2025, předběžně). Bez rafinerií."
%}

{% include slide.html
  title="Tři velké segmenty"
  lead="Prakticky všechny emise CO₂ z průmyslu vznikají v **energeticky náročných oborech**{: .pcp-energy}"
  class="slide--side pcp-groups"
  chart="treemap-barevny"
  cards="
Strojírenské exportní jádro
: Auta, vlaky, stroje, elektrická zařízení, elektronika a jejich přímí dodavatelé. Tvoří 65 % hrubé přidané hodnoty průmyslu, 70 % hodnoty vývozu zboží z ČR a zaměstnává 60 % pracovníků v průmyslu.

Energeticky náročné obory
: Hutě, chemie, výroba cementu, cihel a skla a výroba papíru. Odpovídají za 90 % emisí z českého průmyslu a na jedno euro přidané hodnoty spotřebují víc než 4 kWh energie. Tvoří jen 12 % hrubé přidané hodnoty a zaměstnávají ~10 % pracovníků v průmyslu.

Ostatní obory
: Pestrá směs od potravin po farmacii, každá s vlastní logikou trhu. Dávají práci zhruba třetině lidí v průmyslu a tvoří 23 % hrubé přidané hodnoty.
"
  source="Zdroj: Eurostat nama_10_a64, nama_10_a64_e (2025, předběžně). Bez rafinerií."
%}

{% include slide.html
  variant="B"
  title="Tři velké segmenty"
  lead="Prakticky všechny emise CO₂ z průmyslu vznikají v **energeticky náročných oborech**{: .pcp-energy}"
  class="slide--side pcp-groups"
  chart="treemap-barevny"
  cards="
Strojírenské exportní jádro
: Auta, vlaky, stroje, elektrická zařízení, elektronika a jejich přímí dodavatelé. Tvoří 65 % hrubé přidané hodnoty průmyslu, 70 % hodnoty vývozu zboží z ČR a zaměstnává 60 % pracovníků v průmyslu.<span class='pcp-pict pcp-pict--gears'></span><span class='pcp-pict-label'>**~70 %** vývozu zboží z ČR</span><span class='pcp-pict pcp-pict--people'></span><span class='pcp-pict-label'>**~60 %** pracovníků v průmyslu</span>

Energeticky náročné obory
: Hutě, chemie, výroba cementu, cihel a skla a výroba papíru. Odpovídají za 90 % emisí z českého průmyslu a na jedno euro přidané hodnoty spotřebují víc než 4 kWh energie. Tvoří jen 12 % hrubé přidané hodnoty a zaměstnávají ~10 % pracovníků v průmyslu.

Ostatní obory
: Pestrá směs od potravin po farmacii, každá s vlastní logikou trhu. Dávají práci zhruba třetině lidí v průmyslu a tvoří 23 % hrubé přidané hodnoty.
"
  source="Zdroj: Eurostat nama_10_a64, nama_10_a64_e (2025, předběžně). Bez rafinerií."
%}

{% include slide.html
  title="Většina oborů českého průmyslu roste nebo stagnuje"
  lead="Změna hrubé přidané hodnoty ve stálých cenách, 2015 → 2024"
  class="slide--side pcp-as-cards pcp-lead-2"
  chart="vyvoj"
  chart-notes="
C17: Papír roste, přestože patří k energeticky nejnáročnějším.|Skoro polovinu energie má z biomasy.;
C24: Liberty Ostrava zastavila většinu výroby v roce 2023.
"
  note="Mimo graf: nábytek a ostatní +43 %, opravy a instalace −2 %, tisk −29 %."
  source="Zdroj: Eurostat nama_10_a64 (řetězené objemy, 2015)."
%}

{% include slide.html
  variant="B"
  title="Většina oborů českého průmyslu roste nebo stagnuje"
  lead="Změna hrubé přidané hodnoty ve stálých cenách oproti roku 2015"
  chart="vyvoj-rocne"
  wide="true"
  class="pcp-multiples"
  source="Mimo graf: nábytek a ostatní +49 %, opravy a instalace +4 %, tisk −32 %. Zdroj: Eurostat nama_10_a64 (řetězené objemy, 2015)."
%}

{% include slide.html
  variant="C"
  title="Většina oborů českého průmyslu roste nebo stagnuje"
  lead="Změna indexu průmyslové výroby, 2015 → 2025"
  class="slide--side pcp-as-cards pcp-lead-2"
  chart="vyvoj-vyroba"
  chart-notes="
C17: Papír roste, přestože patří k energeticky nejnáročnějším.|Skoro polovinu energie má z biomasy.;
C24: Liberty Ostrava zastavila většinu výroby v roce 2023.
"
  note="Mimo graf: nábytek a ostatní +21 %, opravy a instalace +18 %, tisk −10 %."
  source="Zdroj: Eurostat sts_inpr_a (očištěno o pracovní dny)."
%}

{% include slide.html
  variant="D"
  title="Většina oborů českého průmyslu roste nebo stagnuje"
  lead="Změna indexu průmyslové výroby oproti roku 2015"
  chart="vyvoj-vyroba-rocne"
  wide="true"
  class="pcp-multiples"
  source="Mimo graf: nábytek a ostatní +21 %, opravy a instalace +18 %, tisk −10 %. Zdroj: Eurostat sts_inpr_a (očištěno o pracovní dny)."
%}

{% include slide.html
  title="V mnoha oborech roste <span class='pcp-cz'>Česko</span> rychleji než <span class='pcp-de'>Německo</span>"
  lead="Změna HPH ve stálých cenách, 2015 → 2024. Německo odebírá zhruba třetinu českého vývozu, má podobný průmysl a stejná pravidla emisních povolenek."
  chart="cz-de"
  class="slide--side pcp-as-cards pcp-lead-2"
  note="Mimo graf (Česko / Německo): nábytek a ostatní +43 / +17 %, opravy a instalace −2 / +5 %, tisk −29 / −11 %."
  source="Zdroj: Eurostat nama_10_a64."
%}

{% include slide.html
  variant="B"
  title="V mnoha oborech roste <span class='pcp-cz'>Česko</span> rychleji než <span class='pcp-de'>Německo</span>"
  lead="Změna hrubé přidané hodnoty ve stálých cenách oproti roku 2015: Česko do 2025."
  chart="cz-de-rocne"
  wide="true"
  class="pcp-lead-2 pcp-multiples"
  source="Mimo graf (Česko / Německo): nábytek a ostatní +49 / +17 %, opravy a instalace +4 / +5 %, tisk −32 / −11 %. Zdroj: Eurostat nama_10_a64."
%}

{% include slide.html
  variant="C"
  title="V mnoha oborech roste <span class='pcp-cz'>Česko</span> rychleji než <span class='pcp-de'>Německo</span>"
  lead="Změna indexu průmyslové výroby, 2015 → 2025. Německo odebírá zhruba třetinu českého vývozu, má podobný průmysl a stejná pravidla emisních povolenek."
  chart="cz-de-vyroba"
  class="slide--side pcp-as-cards pcp-lead-2"
  note="Mimo graf (Česko / Německo): nábytek a ostatní +21 / −4 %, opravy a instalace +18 / +16 %, tisk −10 / −43 %."
  source="Zdroj: Eurostat sts_inpr_a (očištěno o pracovní dny)."
%}

{% include slide.html
  variant="D"
  title="V mnoha oborech roste <span class='pcp-cz'>Česko</span> rychleji než <span class='pcp-de'>Německo</span>"
  lead="Změna indexu průmyslové výroby oproti roku 2015."
  chart="cz-de-vyroba-rocne"
  wide="true"
  class="pcp-lead-2 pcp-multiples"
  source="Mimo graf (Česko / Německo): nábytek a ostatní +21 / −4 %, opravy a instalace +18 / +16 %, tisk −10 / −43 %. Zdroj: Eurostat sts_inpr_a (očištěno o pracovní dny)."
%}

{% include slide-section.html
  letter="2"
  title="Kolik obory platí za energii?"
  subtitle="
- Většina oborů platí za energie do 5 % nákladů a řádově významnější náklad jsou další suroviny nebo mzdy.
- Výrazně více nákladů stojí energie jen pro hutě, chemický průmysl a výrobu cementu, skla a keramiky.
"
%}

{% include slide.html
  title="Energie a mzdy: podíl na celkových nákladech"
  lead="Lidská práce, energie a kapitál jsou hlavními nákladovými položkami oborů"
  chart="naklady"
  class="slide--side"
  cards="Pro většinu oborů jsou mzdy několikanásobně větší položka než energie. Zdražení energie o 10 % zvedne náklady automobilky o desetinu procenta, stejné zvýšení mezd o celé procento. Pro většinu oborů tedy rozhoduje o konkurenceschopnosti cena práce vůči produktivitě a cena surovin, dílů či služeb."
  source="Zdroj: ČSÚ, tabulky dodávek a užití 2024–2025 (2025 předběžně)"
%}

{% include slide.html
  title="Spotřeba energie na euro přidané hodnoty"
  lead="Hutě, chemie, papírny a výroba cementu, skla a keramiky spotřebují víc než 4 kWh/€"
  class="slide--side"
  chart="energie-popisky"
  chart-notes="hute: Hutě a slévárny spotřebují 18 kWh energie na každé euro přidané hodnoty.||**Energeticky náročné obory** jsou citlivé na zdražení energie. Zároveň je pro ně dražší a náročnější přechod na čisté zdroje.;
auta: **Strojírenské**|**exportní jádro**"
  note="Graf ukazuje energii, kterou obory nakupují a spotřebují jako palivo, elektřinu nebo teplo. Nezahrnuje ropu a plyn, které chemický průmysl používá jako surovinu pro plasty a hnojiva, ani energii, kterou si obory samy vyrobí a znovu spotřebují – plyny z koksoven a vysokých pecí v hutích nebo výluhy v papírnách. Chemie a petrochemie zahrnuje i rafinerie (CZ-NACE 19)."
  source="Zdroj: Eurostat env_ac_pefa04 (čisté domácí užití pro energetické účely, 2023), nama_10_a64 (přidaná hodnota 2023)."
%}

{% include slide.html
  variant="B"
  title="Spotřeba energie na euro přidané hodnoty"
  lead="Hutě, chemie, papírny a výroba cementu, skla a keramiky spotřebují víc než 4 kWh/€"
  class="slide--side"
  chart="energie"
  cards="
Co je energetická náročnost
: Kolik energie obor spotřebuje na každé euro, které vytvoří. Čím je vyšší, tím víc obor zasáhne zdražení energie – a tím náročnější a dražší pro něj bude přechod na čisté zdroje."
  note="Graf ukazuje energii, kterou obory nakupují a spotřebují jako palivo, elektřinu nebo teplo. Nezahrnuje ropu a plyn, které chemický průmysl používá jako surovinu pro plasty a hnojiva, ani energii, kterou si obory samy vyrobí a znovu spotřebují – plyny z koksoven a vysokých pecí v hutích nebo výluhy v papírnách. Chemie a petrochemie zahrnuje i rafinerie (CZ-NACE 19)."
  source="Zdroj: Eurostat env_ac_pefa04 (čisté domácí užití pro energetické účely, 2023), nama_10_a64 (přidaná hodnota 2023)."
%}

{% include slide.html
  title="Každý obor potřebuje jiný mix energií"
  lead="Skladba nakupované energie podle paliva, 2023"
  class="slide--side pcp-fuel"
  chart="mix-paliv"
  chart-notes="jadro: Obory strojírenského exportního jádra mají podobný energetický mix:|zhruba **polovinu tvoří elektřina**, necelou **třetinu zemní plyn**.|Zbytek jsou hlavně **pohonné hmoty** do firemních vozidel a strojů a **teplo**.;
ostatni: Energetický mix ostatních oborů se **navzájem liší**.|Dřevozpracující podniky topí hlavně dřevem, tiskárny a textilky plynem."
  note="**Papírny** navíc pokrývají velkou část potřeby energie vlastní biomasou (výluhy, kůra), kterou samy vyrobí – v grafu není, protože ji nenakupují.

Nakupovaná energie pro energetické účely: bez surovin pro chemii a bez energie, kterou si obory samy vyrobí a spotřebují (koks a plyny v hutích, výluhy v papírnách, teplo v cementárnách) – stejný základ jako graf náročnosti. U chemie bez rafinerií, jejichž spotřebu nelze rozdělit podle paliv. Data za rok 2023 zahrnují i Liberty Ostrava, která v prosinci 2023 zastavila výrobu."
  source="Zdroj: Eurostat env_ac_pefasu (2023), užití minus vlastní výroba energetických produktů."
%}

{% include slide.html
  title="Energie nemá jednu cenovku"
  lead="Kolik stála MWh energie podle paliva, €/MWh"
  chart="ceny-energie"
  chart-notes="
plyn: **Plyn je v Evropě dražší než v USA.**|V roce 2026 plyn v Evropě zdražil o polovinu, zatímco ceny v USA se téměř nezměnily. To má zásadní dopad na obory, které plyn používají jako palivo či surovinu.;
povolenka: Cena|povolenky;
elektrina: **Ceny elektřiny se odvíjí od ceny plynu**,  jeho zdražení se proto přímo promítlo i do cen elektřiny. Emisní povolenky zdražují elektřinu o 25 - 30 €/MWh."
  source="Zdroj: OTE, ICE, INSEE, Argus a IEA (uhlí API2), Evropská komise (TTF), EIA, ESMA, ECB. 2026 = průměr leden–listopad, zčásti odhad."
%}

{% include slide.html
  title="Energie nemá jednu cenovku"
  lead="Kolik stála MWh energie podle paliva, €/MWh"
  variant="B"
  chart="ceny-energie-b"
  chart-notes="
plyn: **Plyn je v Evropě dražší než v USA.**|V roce 2026 plyn v Evropě zdražil o polovinu, zatímco ceny v USA se téměř nezměnily. To má zásadní dopad na obory, které plyn používají jako palivo či surovinu.;
povolenka: Cena|povolenky;
elektrina: **Ceny elektřiny se odvíjí od ceny plynu**,  jeho zdražení se proto přímo promítlo i do cen elektřiny. Emisní povolenky zdražují elektřinu o 25 - 30 €/MWh."
  source="Zdroj: OTE, ICE, INSEE, Argus a IEA (uhlí API2), Evropská komise (TTF), EIA, ESMA, ECB. 2026 = průměr leden–listopad, zčásti odhad."
%}

{% include slide.html
  title="Odhad dopadu zdražení energií"
  lead="Nákupy paliv a energie, mld. Kč: skutečnost 2024 a odhad pro ceny roku 2026"
  class="slide--side pcp-fuel"
  chart="nakupy-odhad"
  cards="**Zdražení energií v roce 2026 způsobilo zdražení plynu**, které se propsalo do cen elektřiny. Zatímco ceny plynu jsou pro všechny evropské země stejné, ceny elektřiny se výrazně liší. Průměrné ceny uhlí a ropy se mezi roky 2024-2026 významně nezměnily."
  note="**Zjednodušený odhad.** Předpokládá, že firmy nakupují za ceny roku 2026 bez dlouhodobých kontraktů a spotřebují stejně jako v roce 2024. Zdraží jen komodita – zhruba 70 % ceny elektřiny, 85 % ceny plynu a 65 % ceny ropných produktů; distribuce, poplatky a daně zůstávají."
  chart-notes="papir: + cena biomasy"
  source="Zdroj: ČSÚ, tabulky dodávek a užití 2024 (semidefinitivní); vlastní odhad pro ceny 2026. Exportní jádro = CZ-NACE 22, 25–30. U chemie bez ropy a surovin pro petrochemii. Nákupy nezahrnují biomasu a odpady spalované jako palivo – papírny využívají hlavně vlastní odpad z výroby a za odpadní paliva cementárny často neplatí."
%}

{% include slide.html
  variant="B"
  title="Kolik platí odvětví za energie – podle paliva"
  lead="Nákupy paliv a energie (2024). Energeticky nejnáročnější obory a strojírenské exportní jádro."
  class="slide--side pcp-fuel"
  chart="nakupy-paliv"
  source="Zdroj: ČSÚ, tabulky dodávek a užití 2024 (semidefinitivní), vlastní výpočet. Nezahrnuje biomasu ani odpady jako palivo."
%}

{% include slide.html
  variant="C"
  title="Odhad dopadu zdražení energií"
  lead="Nákupy paliv a energie, mld. Kč: skutečnost 2024 a odhad pro ceny roku 2026"
  class="slide--side pcp-fuel"
  chart="nakupy-odhad-palivo"
  cards="**Zdražení energií v roce 2026 způsobilo zdražení plynu**, které se propsalo do cen elektřiny. Zatímco ceny plynu jsou pro všechny evropské země stejné, ceny elektřiny se výrazně liší. Průměrné ceny uhlí a ropy se mezi roky 2024-2026 významně nezměnily."
  note="**Zjednodušený odhad.** Předpokládá, že firmy nakupují za ceny roku 2026 bez dlouhodobých kontraktů a spotřebují stejně jako v roce 2024. Zdraží jen komodita – zhruba 70 % ceny elektřiny, 85 % ceny plynu a 65 % ceny ropných produktů; distribuce, poplatky a daně zůstávají."
  chart-notes="papir: + cena biomasy"
  source="Zdroj: ČSÚ, tabulky dodávek a užití 2024 (semidefinitivní); vlastní odhad pro ceny 2026. Exportní jádro = CZ-NACE 22, 25–30. U chemie bez ropy a surovin pro petrochemii. Nákupy nezahrnují biomasu a odpady spalované jako palivo – papírny využívají hlavně vlastní odpad z výroby a za odpadní paliva cementárny často neplatí."
%}

{% include slide.html
  title="Odhad: srovnání růstu mezd a růstu cen energií"
  lead="Exportnímu jádru zvýšily náklady mezi lety 2024 a 2026 víc mzdy, energeticky náročným oborům dražší energie."
  chart="mzdy-energie"
  wide="true"
  source="Náklady = mezispotřeba + mzdy (ČSÚ, tabulky dodávek a užití 2024); chemie bez ropy a surovin. Energie: ceny 2026, zdraží jen komodita, bez dlouhodobých kontraktů. POZE: poplatek 495 Kč/MWh, který od 2026 platí stát (horní odhad). Bez kompenzací nepřímých nákladů povolenek. Mzdy: náklady práce na zaměstnance po oborech 2025 (národní účty) a 2026 +6 % (průměr ekonomiky, ČSÚ). Povolenky: (ověřené emise − povolenky zdarma) × 74 €/t (průměr 2025), podíl na nákladech; u chemie horní odhad."
%}

{% include slide-section.html
  letter="3"
  title="Jakou roli hrají emisní povolenky?"
  subtitle="
- Průmysl dnes většinu povolenek dostává zdarma.
- S nástupem CBAM a ubýváním bezplatných alokací budou hutě a chemie tlačeny k drahým rozhodnutím.
"
%}

{% include slide-statement.html
  class="pcp-ets-statement"
  kicker="V letech 2021–2025 bylo"
  number="74 %"
  text="**emisí průmyslu** pokryto povolenkami,<br>které průmyslové podniky dostávají **bezplatně**."
%}

{% include slide-statement.html
  variant="B"
  class="pcp-ets-statement"
  chart="zdarma-ctverec"
  chart-notes="popisek: **65 Mt emisí** (74 %) průmyslu|bylo pokryto povolenkami zdarma"
  kicker="V letech 2021–2025 bylo"
  number="74 %"
  text="**emisí průmyslu** pokryto povolenkami,<br>které průmyslové podniky dostávají **bezplatně**."
%}

{% include slide.html
  variant="C"
  title="V letech 2021–2025 bylo **74 % emisí průmyslu** pokryto povolenkami, které průmyslové podniky dostávají bezplatně."
  lead="Průmysl většinu svých emisí pokryje bezplatnými povolenkami"
  chart="zdarma-podil"
  wide="true"
  source="Výpočet zahrnuje jak procesní emise, tak emise z průmyslové energetiky. Zdroj: Evropská komise, registr Unie EU ETS (2013–2025)"
%}

{% include slide.html
  title="Podíl povolenek zdarma ve vybraných oborech"
  lead="Kolik emisí pokryly povolenky zdarma, souhrnně za roky 2021–2025"
  class="pcp-ets-panels pcp-ets-big"
  panels="
zdarma-ocel: Hutě a slévárny |
zdarma-cement: Cement |
zdarma-sklo: Sklo a keramika |
zdarma-chemie: Chemie a petrochemie<br><span class='pcp-sub'>včetně rafinerií</span>
"
  source="Zdroj: Evropská komise, registr Unie EU ETS (2021–2025)"
%}

{% include slide.html
  variant="B"
  title="Podíl povolenek zdarma ve vybraných oborech"
  lead="Kolik emisí pokryly povolenky zdarma, souhrnně za roky 2021–2025"
  class="pcp-ets-panels"
  panels="
zdarma-ocel-ctverec: Hutě a slévárny |
zdarma-cement-ctverec: Cement |
zdarma-sklo-ctverec: Sklo a keramika |
zdarma-chemie-ctverec: Chemie a petrochemie<br><span class='pcp-sub'>včetně rafinerií</span>
"
  source="Podíl = povolenky zdarma / ověřené emise za celé období; tmavá část čtverce. Plocha čtverce odpovídá emisím oboru. Zdroj: Evropská komise, registr Unie EU ETS (2021–2025)"
%}

{% include slide.html
  variant="C"
  title="Podíl povolenek zdarma ve vybraných oborech"
  lead="Kolik emisí pokryly povolenky zdarma, souhrnně za roky 2021–2025"
  class="pcp-ets-panels pcp-ets-big pcp-ets-boxed"
  panels="
zdarma-ocel: Hutě a slévárny |
zdarma-cement: Cement |
zdarma-sklo: Sklo a keramika |
zdarma-chemie: Chemie a petrochemie<br><span class='pcp-sub'>včetně rafinerií</span>
"
  source="Zdroj: Evropská komise, registr Unie EU ETS (2021–2025)"
%}

{% include slide-section.html
  letter="4"
  title="Co jsou hlavní výzvy v jednotlivých odvětvích?"
  subtitle="
- V každém odvětví jsou jiné výzvy
- Problémem řady oborů je komoditní výroba na klesajícím, přesyceném trhu a tlak dovozu z Číny a dalších zemí.
- Zlevnění nebo zrušení emisní povolenky neřeší hlavní problém
"
%}

{% include slide.html
  class="pcp-eyebrow-core pcp-cards-first"
  title="Exportnímu jádru nehrozí povolenky – jeho výzvy jsou jinde"
  panels="
auta-cina: Čínský průmysl: dovoz osobních aut z Číny do EU (mld. €) |
auta-vyroba: Německý odbyt: výroba aut a vývoz aut a dílů do Německa (2015 = 100) |
auta-prace: Česká produktivita: auta (2015 = 100)
"
  cards="
Čína vyrábí to, co vyvážíme my
: Dovoz čínských aut do EU vzrostl za deset let z 0,1 na 13,9 mld. €. Evropa ale ztrácí podíly také ve strojírenství. Česko má exportní koš nejpodobnější Číně v celé EU.

Hlavní zákazník slábne
: Do Německa míří asi 30 % českého vývozu. Německý průmysl klesá čtvrtý rok po sobě, výroba aut je v Německu o 20 % pod rokem 2015. Český vývoz aut a dílů tam přesto roste – zatím bereme podíl jiným dodavatelům.

Mzdy předbíhají produktivitu
: V automotive vzrostly od 2015 náklady práce na zaměstnance o 116 %, přidaná hodnota na pracujícího o 71 %. U strojů vzrostly náklady práce o 93 %, produktivita jen o 64 % (nominálně).
"
  source="Zdroj: Eurostat sts_inpr_a, nama_10_a64, nama_10_a64_e, Comext DS-059341, DS-045409 (vývoz do Německa = dovoz Německa z Česka, deflováno dovozními cenami Německa sts_inpi_a); ECB Economic Bulletin 6/2026; MZV"
%}

{% include slide.html
  variant="B"
  class="pcp-eyebrow-core pcp-challenges"
  title="Exportnímu jádru nehrozí povolenky – jeho výzvy jsou jinde"
  cards="
Čína vyrábí to, co vyvážíme my
: Dovoz čínských aut do EU vzrostl za deset let z 0,1 na 13,9 mld. €. Evropa ale ztrácí podíly také ve strojírenství. Česko má exportní koš nejpodobnější Číně v celé EU.

Hlavní zákazník slábne
: Do Německa míří asi 30 % českého vývozu. Německý průmysl klesá čtvrtý rok po sobě, výroba aut je v Německu o 20 % pod rokem 2015. Český vývoz aut a dílů tam přesto roste – zatím bereme podíl jiným dodavatelům.

Mzdy předbíhají produktivitu
: V automotive vzrostly od 2015 náklady práce na zaměstnance o 116 %, přidaná hodnota na pracujícího o 71 %. U strojů vzrostly náklady práce o 93 %, produktivita jen o 64 % (nominálně).
"
  source="Zdroj: Eurostat sts_inpr_a, nama_10_a64, nama_10_a64_e, Comext DS-059341, DS-045409 (vývoz do Německa = dovoz Německa z Česka, deflováno dovozními cenami Německa sts_inpi_a); ECB Economic Bulletin 6/2026; MZV"
%}

{% include slide.html
  class="slide--side pcp-eyebrow-energy pcp-map-right"
  title="Cementárny a cihelny soutěží regionálně"
  lead="Stavební materiály se nevyplatí dovážet na vzdálenosti větší než 300 km."
  chart="cement-mapa"
  cards="
**Povolenky dnes dostávají z 80–90 % zdarma.** Se zaváděním CBAM bude bezplatná alokace ubývat, ale dovozu do ČR ze zemí mimo EU brání především vzdálenost – konkurence mimo EU nehrozí.

Energie a povolenky zasahují srovnatelně všechny výrobce v regionu, takže jim konkurenceschopnost neberou. Konkurenční výhodu lze získat lepší technologií.

**O prosperitě rozhoduje poptávka po stavbách.** Určují ji úrokové sazby, stav ekonomiky a veřejné investice. Stavební hmoty tvoří jen zlomek ceny stavby: i kdyby nebyly povolenky zdarma, rodinný dům by zdražil o méně než 1 %.

**Velká výzva přijde s dekarbonizací.** Snižovat emise lze elektrifikací (cihelny), změnou výrobních postupů nebo CCS, což bude vyžadovat velké investice.
"
  source="Zdroj: Svaz výrobců cementu ČR, GEM, IEA/GCCA, Sustainability by Numbers; ČSÚ, Eurostat, EK Union Registry"
%}

{% include slide.html
  title="Ocel není jedna"
  lead="Typy oceli podle odhadované spotřeby v EU"
  class="slide--side pcp-eyebrow-energy"
  chart="ocel-typy"
  cards="
Výzvy pro české ocelářství
: **Nízké marže na přeplněném trhu.** Evropské hutě jedou na ~65 % kapacit a soutěží mezi sebou i s levným dovozem. U komoditní oceli rozhoduje cena, u ušlechtilé jakost a vztahy s odběrateli.
: **Přechod na elektrickou pec je riziková sázka.** S koncem povolenek zdarma nebude třinecká vysoká pec schopna konkurovat evropským elektrickým pecím – bez přechodu na elektřinu tedy nepřežije. Není ale jasné, jaké by byly její konkurenční výhody, zvlášť když sousední státy dotují elektřinu i nové pece.
"
  note="Plocha: odhad spotřeby v EU vč. odlitků (EUROFER, CAEF)."
  source="Zdroj: EUROFER, OECD, Ocelářská unie, TŽ"
%}

{% include slide.html
  class="pcp-chemie"
  title="Chemie není jedna"
  lead="Komoditní petrochemické výroby mají problémy, specializovaná chemie roste."
  body="
<div class='pcp-chem'>
<section class='pcp-chem__card pcp-chem__card--big'>
<h3><span class='pcp-chem__arrow'>↓</span>Petrochemie a polymery</h3>
<p class='pcp-chem__firms'>Orlen Unipetrol (Litvínov, Kralupy), Synthos Kralupy, Spolana Neratovice – zhruba polovina přidané hodnoty chemie</p>
<p>Z ropy a plynu etylen vyrábí granulovaný polyetylen, polypropylen a další suroviny pro výrobce plastových výrobků.</p>
<h4>Výzvy</h4>
<p>Ropa a plyn jsou tu surovinou, ne jen palivem – a v Evropě jsou drahé. Granulát je globální komodita, levněji ho nabízejí výrobci z USA a Blízkého východu. České provozy nepotřebují lokální výrobu granulátu. Dlouhodobě přibude tlak povolenek a světového odklonu od ropných paliv.</p>
</section>
<section class='pcp-chem__card'>
<h3>Dusíkatá hnojiva</h3>
<p class='pcp-chem__firms'>Lovochemie (AGF Nitrogen)</p>
<p>Ze zemního plynu nebo čpavku vyrábí ledek a další hnojiva pro zemědělce. Náklady na povolenky srovnává CBAM, skutečný problém je vysoká cena plynu.</p>
</section>
<section class='pcp-chem__card'>
<h3>Základní chemikálie</h3>
<p class='pcp-chem__firms'>Spolchemie, Precheza, BorsodChem MCHZ, DEZA</p>
<p>Chlor a louhy, titanová běloba, anilin, dehet – suroviny pro barvy, plasty, auta i hliníkárny. Tlačí je levný dovoz z Asie a osud odběratelů.</p>
</section>
<section class='pcp-chem__card pcp-chem__card--big'>
<h3><span class='pcp-chem__arrow'>↑</span>Speciality a spotřební chemie</h3>
<p class='pcp-chem__firms'>Draslovka, Explosia, Synthesia, výrobci barev, lepidel a kosmetiky – zhruba čtvrtina přidané hodnoty chemie</p>
<p>Menší objemy s vyšší přidanou hodnotou: kyanidy pro těžbu zlata, nitrocelulózu a výbušniny, barvy, lepidla, kosmetiku a čisticí prostředky.</p>
<h4>Výzvy</h4>
<p>Energie tvoří menší část nákladů. Rozhodují inovace, kvalifikovaní lidé a přístup na zahraniční trhy. Obranná chemie roste s poptávkou po munici.</p>
</section>
</div>
"
  source="Podíl na přidané hodnotě chemie: Eurostat (sbs_ovw_act 2023, třídy CZ-NACE). Zdroj: rešerše Fakt o klimatu."
%}

{% include slide.html
  class="pcp-synteza"
  title="Každý segment čelí jiné výzvě a potřebuje jiná opatření"
  body="
| Odvětví | Současná výzva | Dlouhodobá výzva | Opatření |
|---|---|---|---|
| Strojírenské exportní jádro | Slabá německá poptávka, Čína ve stejném zboží, rostoucí mzdy | Proměna autoprůmyslu, Čína v dalších oborech | <img class='pcp-flag' src='/assets-local/img/prosperita-ceskeho-prumyslu/vlajka-eu.svg' alt='EU'>obchodní politika vůči Číně<br><img class='pcp-flag' src='/assets-local/img/prosperita-ceskeho-prumyslu/vlajka-cz.svg' alt='ČR'>produktivita: automatizace, inovace, vzdělávání |
| Cement a cihly | Slabá poptávka po stavbách | Dekarbonizace výroby cementu vyžaduje CCS, Elektrifikace výroby cihel investice do připojení. | <img class='pcp-flag' src='/assets-local/img/prosperita-ceskeho-prumyslu/vlajka-cz.svg' alt='ČR'>povolování a stabilní veřejné investice<br><img class='pcp-flag' src='/assets-local/img/prosperita-ceskeho-prumyslu/vlajka-eu.svg' alt='EU'>CBAM, infrastruktura pro CO₂ |
| Hutě a slévárny | Nízké marže na přeplněném evropském trhu | Bez levné elektřiny nedává elektrifikace smysl | <img class='pcp-flag' src='/assets-local/img/prosperita-ceskeho-prumyslu/vlajka-eu.svg' alt='EU'>strategickou ocel řešit společně: ochrana trhu, pravidla podpory místo dotačních závodů<br><img class='pcp-flag' src='/assets-local/img/prosperita-ceskeho-prumyslu/vlajka-cz.svg' alt='ČR'>dostupná elektřina a připojení |
| Petrochemie a polymery | Drahý plyn a ropa jako surovina, levný dovoz z USA a Blízkého východu | Odklon od ropných paliv, povolenky | <img class='pcp-flag' src='/assets-local/img/prosperita-ceskeho-prumyslu/vlajka-eu.svg' alt='EU'>určit, které výroby jsou strategické; recyklace a nízkoemisní suroviny |
| Specializovaná chemie | | Inovace a kvalifikovaní lidé | <img class='pcp-flag' src='/assets-local/img/prosperita-ceskeho-prumyslu/vlajka-cz.svg' alt='ČR'>výzkum, vzdělávání, investice<br><img class='pcp-flag' src='/assets-local/img/prosperita-ceskeho-prumyslu/vlajka-eu.svg' alt='EU'>společné obranné zakázky |
| Ostatní obory | Růst mezd, u části oborů cena plynu | | <img class='pcp-flag' src='/assets-local/img/prosperita-ceskeho-prumyslu/vlajka-cz.svg' alt='ČR'>produktivita: automatizace, lidé |
"
  source="Výzvy shrnují bloky 1–4; opatření jsou typ nebo princip, ne konkrétní návrhy."
%}

{% include slide-cover.html
  logo="/assets-local/logo-negative.svg"
  class="pcp-cover"
  title="Ohrožují český průmysl<br>ceny povolenek<br>a energií?"
  byline="**Ondráš Přibyla, Jakub Komárek, Kateřina Kolouch Grabovská**<br>prosinec 2026"
  chart="titulka"
  chart-notes="obory: Většina oborů roste.|Výzvu má každý obor jinou.; povolenky: Povolenky dnes stojí|zhruba půl procenta nákladů.; energie: Ceny energií většinu oborů|neohrožují, tvoří u nich|do 5 % nákladů."
%}

{% include slide-section.html
  letter="P"
  title="Příloha"
  subtitle="Podrobná data"
%}

{% include slide.html
  title="Většina oborů českého průmyslu roste"
  lead="Změna hrubé přidané hodnoty ve stálých cenách oproti roku 2015"
  chart="vyvoj-rocne"
  wide="true"
  class="pcp-multiples"
  source="Mimo graf: nábytek a ostatní +49 %, opravy a instalace +4 %, tisk −32 %. Zdroj: Eurostat nama_10_a64 (řetězené objemy, 2015)."
%}

{% include slide.html
  title="<span class='pcp-cz'>Česko</span> roste rychleji než <span class='pcp-de'>Německo</span> skoro ve všech oborech"
  lead="Změna hrubé přidané hodnoty ve stálých cenách oproti roku 2015: Česko do 2025."
  chart="cz-de-rocne"
  wide="true"
  class="pcp-lead-2 pcp-multiples"
  source="Mimo graf (Česko / Německo): nábytek a ostatní +49 / +17 %, opravy a instalace +4 / +5 %, tisk −32 / −11 %. Zdroj: Eurostat nama_10_a64."
%}

{% include slide.html
  title="Příloha: změna výroby za poslední dva roky"
  lead="Změna objemu výroby 3Q 2024 → 3Q 2026. Zpracovatelský průmysl celkem +5 %."
  class="slide--side"
  chart="vyvoj-ctvrtleti"
  source="Mimo graf: nábytek a ostatní +9 %, opravy a instalace +6 %, tisk +1 %. Zdroj: Eurostat sts_inpr_m, sezónně očištěno, čtvrtletí = průměr tří měsíců. Potraviny, textil a nábytek = vážený průměr podoborů."
%}

{% include slide.html
  title="Příloha: skladba užité energie ve všech 18 oborech"
  lead="Na zemním plynu nejvíc závisí **tisk (66 %)** a **textil (54 %)**. Hutě jen zhruba z 6 %."
  chart-title="Jakou energii obory používají a kolik"
  chart-note="(hrubé užití energie 2023)"
  chart="priloha-energie"
  wide="true"
  source="Hrubé užití energie bez nafty jako suroviny, vč. vstupů do koksoven a vysokých pecí; rafinerie vynechány. Náročnost jen pro energetické účely (env_ac_pefa04). Zdroj: Eurostat env_ac_pefasu (2023)"
%}

{% include slide.html
  title="Příloha: přehled oborů podle NACE kódů"
  class="pcp-nace"
  body="
| Segment | CZ-NACE | Oficiální název (CZ-NACE 2025) | Název ve studii | Příklady firem |
|---|---|---|---|---|
| Strojírenské exportní jádro | 22 | Výroba pryžových a plastových výrobků | Pryž a plasty | Continental Barum (Otrokovice), Mitas, Fatra (Napajedla) |
|  | 25 | Výroba kovových výrobků, kromě strojů a zařízení | Kovovýroba | Česká zbrojovka (Uherský Brod), Kovárna VIVA (Zlín), Vítkovice Cylinders |
|  | 26 | Výroba počítačů a elektronických a optických přístrojů a zařízení | Elektronika | Foxconn (Pardubice, Kutná Hora), Thermo Fisher Scientific (Brno), Meopta (Přerov) |
|  | 27 | Výroba elektrických zařízení | Elektrická zařízení | Siemens (Mohelnice), ABB (Brno), Hitachi Energy (Brno) |
|  | 28 | Výroba strojů a zařízení j. n. | Stroje | Doosan Bobcat (Dobříš), Zetor (Brno), TOS Varnsdorf |
|  | 29 | Výroba motorových vozidel, přívěsů a návěsů | Auta | Škoda Auto, Hyundai (Nošovice), Toyota (Kolín), Bosch (díly) |
|  | 30 | Výroba ostatních dopravních prostředků a zařízení | Ostatní doprava | Škoda Group (Plzeň), Aero Vodochody, GE Aerospace (Praha) |
| Energeticky náročné obory | 17 | Výroba papíru a výrobků z papíru | Papír | Mondi Štětí, Model Obaly (Opava), Papírna Moudrý (Pacov) |
|  | 20 (+ 19) | Výroba chemických látek a chemických výrobků (19: Výroba koksu a rafinovaných ropných produktů) | Chemie a petrochemie | Orlen Unipetrol (Litvínov, Kralupy), Lovochemie, Spolchemie, Precheza, DEZA, BorsodChem MCHZ, Synthos Kralupy, Draslovka, Explosia |
|  | 23 | Výroba ostatních nekovových minerálních výrobků | Cement, sklo, keramika | Českomoravský cement (Heidelberg Materials), Holcim, Wienerberger, AGC Flat Glass Czech (Teplice), Lasselsberger (Rako) |
|  | 24 | Výroba základních kovů (vč. 24.5 Odlévání kovů) | Hutě a slévárny | Třinecké železárny, Nová Huť (Ostrava), Vítkovice Steel, Hydro Extrusion (Chomutov), Kovolis Hedvikov |
| Ostatní obory | 10–12 | Výroba potravinářských výrobků · nápojů · tabákových výrobků | Potraviny a nápoje | Plzeňský Prazdroj, Kofola, Madeta, Kostelecké uzeniny, Philip Morris ČR (Kutná Hora) |
|  | 13–15 | Výroba textilií · oděvů · usní a souvisejících výrobků z jakýchkoli materiálů | Textil a oděvy | Juta (Dvůr Králové), Pleas (Havlíčkův Brod), Toray Textiles Central Europe (Prostějov) |
|  | 16 | Zpracování dřeva, výroba dřevěných, korkových, proutěných a slaměných výrobků, kromě nábytku | Dřevo | Kronospan (Jihlava), Stora Enso Wood Products (Ždírec nad Doubravou) |
|  | 18 | Tisk a rozmnožování nahraných nosičů | Tisk | Tiskárny Havlíčkův Brod, Graspo (Zlín) |
|  | 21 | Výroba základních farmaceutických výrobků a farmaceutických přípravků | Farmacie | Zentiva (Praha), Teva (Opava), Bioveta (Ivanovice na Hané) |
|  | 31–32 | Výroba nábytku · Ostatní zpracovatelský průmysl | Nábytek a ostatní | TON (Bystřice pod Hostýnem), Koh-i-noor Hardtmuth, Petrof (Hradec Králové) |
|  | 33 | Opravy, údržba a instalace strojů a zařízení | Opravy a instalace | LOM Praha (opravy letadel), Pars nova (Šumperk, kolejová vozidla) |
"
%}

{% include slide-section.html
  letter="S"
  title="Sklad"
  subtitle="Varianty slajdů, které teď v prezentaci nejsou"
%}

{% include slide.html
  title="Energie nemá jednu cenovku"
  lead="Kolik stála MWh energie podle paliva, €/MWh"
  class="slide--side"
  chart="ceny-energie-dumbbell"
  cards="
Plyn je v Evropě 3–6× dražší než v USA
: V roce 2026 evropský plyn zdražil o ~55 %, americký mírně zlevnil. Dopadá to na obory, které plyn spalují nebo z něj vyrábějí.

Elektřinu zdražuje hlavně plyn
: Povolenka tvoří asi čtvrtinu ceny a meziročně se skoro nezměnila. Zdražení elektřiny o ~40 % jde na vrub plynu v elektrárně, která cenu určuje.
"
  source="Zdroj: OTE, ICE, INSEE, Argus a IEA (uhlí API2), Evropská komise (TTF), EIA, ESMA, ECB. 2026 = průměr leden–listopad, zčásti odhad."
%}

{% include slide.html
  title="Hlavní náklad je <span class='pcp-c-energie'>energie</span>, ne <span class='pcp-c-povolenky'>povolenky</span>"
  lead="Přímé náklady za povolenky jsou nízké (díky povolenkám zdarma), o něco větší jsou náklady za povolenky v ceně elektřiny"
  class="slide--side"
  chart="naklady-ets"
  cards="
Povolenky přímo
: Náklady za emise CO₂ ze spalování a procesů vyprodukované v podniku po odečtení povolenek, které obor obdržel bezplatně. Uvažujeme cenu povolenky 65 €/t CO₂. Data za rok 2024.

Povolenky v ceně elektřiny
: Nepřímé náklady za povolenky v ceně nakupované elektřiny. Předpokládáme emisní faktor 0,85 t CO₂/MWh a cenu povolenky 65 €/t CO₂. Data o spotřebě elektřiny jsou za rok 2023.

Kompenzace nákladů (šrafy)
: Podniky ohrožené únikem uhlíku mohou každý rok žádat MPO o kompenzaci nákladů na povolenky v ceně elektřiny. Vyplácí se z části aukčních výnosů Česka z prodeje povolenek.

Pomlčka = obor bez zařízení v ETS. ¹ Horní odhad vč. elektráren a kotelen podniků. ² Nejlepší odhad.
{: .pcp-side-note}
"
  source="Zdroj: ČSÚ, Eurostat, EK Union Registry, DEHSt"
%}

{% include slide.html
  variant="B"
  title="Hlavní náklad je <span class='pcp-c-energie'>energie</span>, ne <span class='pcp-c-povolenky'>povolenky</span>"
  lead="Přímé náklady za povolenky jsou nízké (díky povolenkám zdarma), o něco větší jsou náklady za povolenky v ceně elektřiny"
  class="slide--side"
  chart="naklady-ets-b"
  cards="
Povolenky přímo
: Náklady za emise CO₂ ze spalování a procesů vyprodukované v podniku po odečtení povolenek, které obor obdržel bezplatně. Uvažujeme cenu povolenky 65 €/t CO₂. Data za rok 2024.

Povolenky v ceně elektřiny
: Nepřímé náklady za povolenky v ceně nakupované elektřiny. Předpokládáme emisní faktor 0,85 t CO₂/MWh a cenu povolenky 65 €/t CO₂. Data o spotřebě elektřiny jsou za rok 2023.

Kompenzace nákladů (šrafy)
: Podniky ohrožené únikem uhlíku mohou každý rok žádat MPO o kompenzaci nákladů na povolenky v ceně elektřiny. Vyplácí se z části aukčních výnosů Česka z prodeje povolenek.

Pomlčka = obor bez zařízení v ETS. ¹ Horní odhad vč. elektráren a kotelen podniků. ² Nejlepší odhad.
{: .pcp-side-note}
"
  source="Zdroj: ČSÚ, Eurostat, EK Union Registry, DEHSt"
%}

{% include slide.html
  variant="C"
  title="Hlavní náklad je <span class='pcp-c-energie'>energie</span>, ne <span class='pcp-c-povolenky'>povolenky</span>"
  lead="Přímé náklady za povolenky jsou nízké (díky povolenkám zdarma), o něco větší jsou náklady za povolenky v ceně elektřiny"
  class="slide--side"
  chart="naklady-ets-c"
  cards="
Povolenky přímo
: Náklady za emise CO₂ ze spalování a procesů vyprodukované v podniku po odečtení povolenek, které obor obdržel bezplatně. Uvažujeme cenu povolenky 65 €/t CO₂. Data za rok 2024.

Povolenky v ceně elektřiny
: Nepřímé náklady za povolenky v ceně nakupované elektřiny. Předpokládáme emisní faktor 0,85 t CO₂/MWh a cenu povolenky 65 €/t CO₂. Data o spotřebě elektřiny jsou za rok 2023.

Kompenzace nákladů (šrafy)
: Podniky ohrožené únikem uhlíku mohou každý rok žádat MPO o kompenzaci nákladů na povolenky v ceně elektřiny. Vyplácí se z části aukčních výnosů Česka z prodeje povolenek.

Pomlčka = obor bez zařízení v ETS. ¹ Horní odhad vč. elektráren a kotelen podniků. ² Nejlepší odhad.
{: .pcp-side-note}
"
  source="Zdroj: ČSÚ, Eurostat, EK Union Registry, DEHSt"
%}
