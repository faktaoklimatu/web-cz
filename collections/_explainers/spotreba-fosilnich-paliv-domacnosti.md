---
layout:      explainer
title:       "České domácnosti topí stále méně uhlím a plynem"
slug:        "spotreba-fosilnich-paliv-domacnosti"
series-id:   "serie-dekarbonizace-domacnosti"
series-order: "III"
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
  Uhlí a plyn tvořily v roce 2005 tři čtvrtiny energie, kterou české domácnosti spotřebovaly na bydlení, v roce 2024 už jen polovinu. Přibylo dřeva, pelet a tepelných čerpadel a emise CO₂ ze spotřeby energie domácností klesly o 44 %. Jak se domácnosti od fosilních paliv odklánějí a co ten přechod urychlilo?
---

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

Kdo na přechod nemá a koho by proto zasáhlo zdražení uhlí a plynu po zavedení ETS2, rozebíráme v textu [Statisíce domácností dávají za energie neúměrně moc](/explainery/ets2-zranitelne-domacnosti).

## Poznámky a zdroje

[^bilance]: Fosilní paliva včetně jejich podílu na elektřině a teple ze sítě. Eurostat, [energetické bilance nrg_bal_c](https://ec.europa.eu/eurostat/databrowser/view/nrg_bal_c/default/table), konečná spotřeba energie domácností (2005–2024).

[^tc-2022]: [oEnergetice.cz](https://oenergetice.cz/teplo/asociace-zajem-domacnosti-o-tepelna-cerpadla-stagnuje-je-nejnizsi-za-tri-roky).

[^tc-2024]: [Energožrouti.cz](https://energozrouti.cz/clanek/trh-s-tepelnymi-cerpadly-v-cr-se-vraci-k-normalu-vyrobci-zustavaji-optimisticti); důvody poklesu podle AVTČ: [Ekolist.cz](https://ekolist.cz/cz/zpravodajstvi/zpravy/poptavka-po-tepelnych-cerpadlech-v-cr-prudce-klesa-loni-mezirocne-o-60-procent), [oEnergetice.cz](https://oenergetice.cz/energetika-v-cr/zajem-o-tepelna-cerpadla-v-cr-stagnuje-obor-jedna-se-statem-o-podpore).

[^tc-energie]: Na 10 GJ tepla spálí starý kotel na uhlí s účinností kolem 60 % asi 16–17 GJ uhlí. Tepelné čerpadlo (sezónní topný faktor 2,5–3) spotřebuje 3,3–4 GJ elektřiny a zbytek, 6–6,7 GJ, vezme z okolního vzduchu nebo země. Viz [výpočet ceny tepla](#metodika).

