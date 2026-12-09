// ?dev=1 on a slide deck (slides.js loads this): a side panel to try the
// paragraph styles and spacing of _slides.scss live, the deck's chart text
// sizes and chart sizes, over the layout grid if wanted. Values are design px of
// the 1920-wide canvas, as u() in the SCSS. Edits stay in this browser (until
// Reset); "SCSS" lists them to copy into _slides.scss.
(function () {
    const deck = document.getElementById("slide-deck");
    const KEY = "slides-dev";
    const D = 19.2; // design px in 1cqw
    const SANS = ", system-ui, sans-serif";

    const TYPE = ["font-family", "font-size", "font-weight", "line-height", "color", "margin-top", "margin-bottom"];
    // [label, selector as compiled from _slides.scss, properties]
    const GROUPS = [
        ["Odstavcové štýly", [
            ["Nadpis snímky", ".slide__title", TYPE],
            ["Lead", ".slide__lead", TYPE],
            ["Nadpis grafu", ".slide-chart__title", TYPE],
            ["Podtitulok grafu", ".slide-chart__subtitle", TYPE],
            ["Nadpis karty", ".slide__cards dl dt", TYPE],
            ["Text karty", ".slide__cards dl dd", TYPE],
            ["Zdroj", ".slide__source", TYPE],
            ["Poznámka vpravo dole", ".slide--side > .slide__note", TYPE],
            ["Body: nadpis", ".slide__points h3", TYPE],
            ["Body: text", ".slide__points li", TYPE],
            ["Tabuľka", ".slide__body table", TYPE],
            ["Titulka: nadpis", ".slide--title h2", TYPE],
            ["Titulka: podnadpis", ".slide--title .slide__subtitle", TYPE],
            ["Titulka s otázkami: podnadpis", ".slide--title.slide--aside .slide__subtitle", TYPE],
            ["Titulka: otázky", ".slide--title.slide--aside .slide__aside li", TYPE],
            ["Titulka: byline", ".slide--title .slide__byline", TYPE],
            ["Číslo na prázdnom slajde: úvod", ".slide--statement .slide__kicker", TYPE],
            ["Číslo na prázdnom slajde: číslo", ".slide--statement .slide__number", TYPE],
            ["Číslo na prázdnom slajde: veta", ".slide--statement .slide__statement", TYPE],
            ["Predel: číslo v krúžku", ".slide--section .slide__letter", TYPE],
            ["Predel: otázka", ".slide--section h2", TYPE],
            ["Predel: odpoveď", ".slide--section .slide__subtitle", TYPE],
        ]],
        ["Medzery", [
            ["Okraje snímky", ".slide", ["padding-top", "padding-left", "padding-right", "padding-bottom"]],
            ["Graf pod leadom", ".slide__body", ["margin-top"]],
            ["Stĺpce: graf | karty vpravo", ".slide--side", ["column-gap"]],
            ["Karty vpravo", ".slide--side > .slide__cards", ["margin-top"]],
            ["Karty vpravo: medzera pod kartou", ".slide--side > .slide__cards dd", ["margin-bottom"]],
            ["Panely vedľa seba", ".slide__panels", ["column-gap"]],
            ["Karty pod grafmi", ".slide__cards dl", ["column-gap", "margin-top"]],
        ]],
        // A deck's own rows (window.slideCharts.styles: [label, selector, properties]).
        ["Táto prezentácia", (window.slideCharts && window.slideCharts.styles) || []],
    ];
    const NAMES = {
        "font-family": "písmo", "font-size": "veľkosť", "font-weight": "rez", "line-height": "riadkovanie",
        color: "farba", "margin-top": "medzera nad", "margin-bottom": "medzera pod",
        "padding-top": "hore", "padding-left": "vľavo", "padding-right": "vpravo", "padding-bottom": "dole",
        "column-gap": "medzi stĺpcami",
    };

    // Values as the SCSS declares them, read from the compiled stylesheet;
    // what a rule leaves to inheritance comes from the first matching element.
    const own = document.getElementById("slides-dev-css");
    const flat = (rules) => [...rules].flatMap((r) => (r.cssRules && !r.selectorText ? flat(r.cssRules) : [r]));
    const RULES = [...document.styleSheets].filter((s) => s.ownerNode !== own)
        .flatMap((s) => { try { return flat(s.cssRules); } catch (e) { return []; } });
    function declared(sel, prop) {
        let v = "";
        for (const r of RULES) {
            if (r.selectorText && r.selectorText.split(/\s*,\s*/).includes(sel)) v = r.style.getPropertyValue(prop) || v;
        }
        return v;
    }
    const ctx = document.createElement("canvas").getContext("2d");
    const hex = (c) => { ctx.fillStyle = c; return ctx.fillStyle; };
    const round = (v, d = 1) => +(+v).toFixed(d);
    function initial(sel, prop) {
        const el = deck.querySelector(sel);
        const cs = getComputedStyle(el);
        const k = 1920 / deck.querySelector(".slide").offsetWidth;
        const v = declared(sel, prop);
        if (prop === "font-family") return /Inter/.test(v || cs.fontFamily) ? "Inter" : "Roboto";
        if (prop === "font-weight") return String({ bold: 700, normal: 400 }[v] || v || cs.fontWeight);
        if (prop === "color") return hex(v || cs.color);
        if (prop === "line-height") {
            if (v && !/[a-z]/.test(v)) return +v;
            return cs.lineHeight === "normal" ? 1.2 : round(parseFloat(cs.lineHeight) / parseFloat(cs.fontSize), 2);
        }
        if (v.endsWith("cqw")) return round(parseFloat(v) * D);
        return round(parseFloat(cs.getPropertyValue(prop)) * k);
    }

    const css = (prop, v) => (prop === "font-family" ? `"${v}"${SANS}`
        : ["font-weight", "line-height", "color"].includes(prop) ? v : `${round(v / D, 4)}cqw`);
    const scss = (prop, v) => (prop === "font-family" ? `"${v}"${SANS}`
        : ["font-weight", "line-height", "color"].includes(prop) ? v : `u(${v})`);
    let edits = {};
    try { edits = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* private window */ }
    const text = (fmt) => Object.entries(edits)
        .map(([sel, props]) => `${sel} { ${Object.entries(props).map(([p, v]) => `${p}: ${fmt(p, v)};`).join(" ")} }`)
        .join("\n");
    // A deck whose JS publishes window.slideCharts ({ fontSize, redraw }) gets
    // its chart text sizes and colorNames' colours in the panel, and its
    // charts redrawn after each edit.
    const charts = window.slideCharts;
    const FS_NAMES = { tick: "čísla na osiach", label: "popisky", value: "hodnoty", legend: "legenda", small: "poznámky" };
    const JS = !charts ? [] : [
        { key: "fs", title: "Text v grafoch", summary: "Veľkosti písma <code>FS</code>", name: "FS",
            obj: charts.fontSize, names: { ...FS_NAMES, ...charts.fontSizeNames }, keys: Object.keys(charts.fontSize), type: "number" },
        { key: "colors", title: "Farby v grafoch", summary: "Farby skupín <code>C</code>", name: "C",
            obj: charts.colors || {}, names: charts.colorNames || {}, keys: Object.keys(charts.colorNames || {}), type: "color" },
        { key: "options", title: "Nastavenia grafov", summary: "Prepínače a rozmery v design px", name: "options",
            obj: charts.options || {}, names: charts.optionNames || {}, keys: Object.keys(charts.options || {}), type: "mixed" },
    ].filter((j) => j.keys.length);
    for (const j of JS) {
        j.store = `${KEY}-${j.key}:${location.pathname}`;
        j.start = Object.fromEntries(j.keys.map((k) => [k, j.type === "color" ? hex(j.obj[k]) : j.obj[k]]));
        try { j.edits = JSON.parse(localStorage.getItem(j.store)) || {}; } catch (e) { j.edits = {}; }
        Object.assign(j.obj, j.edits);
    }
    if (JS.some((j) => Object.keys(j.edits).length)) charts.redraw();
    let timer;
    const redraw = () => { clearTimeout(timer); timer = setTimeout(() => (charts ? charts.redraw() : location.reload()), 300); };

    function apply() {
        if (charts) redraw();
        own.textContent = text(css);
        try {
            localStorage.setItem(KEY, JSON.stringify(edits));
            localStorage.setItem(KEY + "-css", own.textContent);
        } catch (e) { /* private window: edits last until reload */ }
    }

    // ── Panel ──
    const panel = document.createElement("aside");
    panel.id = "slides-dev";
    panel.innerHTML = `<style>
        #slides-dev { position: fixed; top: 0; right: 0; bottom: 0; width: 360px; overflow: auto; z-index: 2000;
            padding: 12px 14px 40px; background: #fafafa; border-left: 1px solid #ccc; font: 13px/1.4 system-ui, sans-serif; color: #222; }
        #slides-dev h2 { margin: 16px 0 6px; font: 700 12px system-ui; text-transform: uppercase; letter-spacing: .05em; color: #777; }
        #slides-dev details { border-bottom: 1px solid #e4e4e4; }
        #slides-dev summary { padding: 5px 0; cursor: pointer; }
        #slides-dev details.changed summary { font-weight: 700; color: #b0006a; }
        #slides-dev label { display: grid; grid-template-columns: 1fr 130px; align-items: center; margin: 3px 0 3px 14px; }
        #slides-dev label.changed { color: #b0006a; font-weight: 600; }
        #slides-dev input, #slides-dev select { width: 100%; font: inherit; }
        #slides-dev input[type=color] { height: 24px; padding: 0; }
        #slides-dev .bar { display: flex; gap: 6px; position: sticky; top: -12px; padding: 8px 0; background: #fafafa; }
        #slides-dev button { flex: 1; font: inherit; }
        #slides-dev textarea { width: 100%; height: 160px; font: 11px/1.35 ui-monospace, monospace; }
        #slides-dev code { font-size: 11px; color: #777; }
        #slides-dev label.grid-toggle { display: flex; gap: 6px; margin: 4px 0; }
        #slides-dev label.grid-toggle input { width: auto; }
    </style>
    <div class="bar"><button data-do="scss">SCSS</button><button data-do="redraw">Prekresliť grafy</button><button data-do="reset">Reset</button></div>
    <label class="grid-toggle"><input type="checkbox"> Mriežka (12 stĺpcov, okraje)</label>
    <textarea hidden readonly></textarea>`;
    const out = panel.querySelector("textarea");
    const hl = document.createElement("style");
    panel.appendChild(hl);

    // The starting values are the SCSS ones, without this browser's edits.
    own.sheet.disabled = true;

    for (const [title, items] of GROUPS) {
        const present = items.filter(([, sel]) => deck.querySelector(sel));
        if (!present.length) continue;
        panel.insertAdjacentHTML("beforeend", `<h2>${title}</h2>`);
        for (const [name, sel, props] of present) {
            const box = document.createElement("details");
            box.innerHTML = `<summary>${name} <code>${sel}</code></summary>`;
            box.addEventListener("mouseenter", () => { hl.textContent = `${sel} { outline: 2px dashed #e6007e; outline-offset: 2px; }`; });
            box.addEventListener("mouseleave", () => { hl.textContent = ""; });
            const mark = () => box.classList.toggle("changed", !!edits[sel]);
            for (const prop of props) {
                const start = initial(sel, prop);
                const row = document.createElement("label");
                row.textContent = NAMES[prop];
                const input = prop === "font-family" || prop === "font-weight"
                    ? Object.assign(document.createElement("select"), {
                        innerHTML: (prop === "font-family" ? ["Inter", "Roboto"] : ["300", "400", "500", "700"])
                            .map((o) => `<option>${o}</option>`).join(""),
                    })
                    : Object.assign(document.createElement("input"), {
                        type: prop === "color" ? "color" : "number",
                        step: prop === "line-height" ? 0.05 : 1,
                    });
                const saved = edits[sel] && edits[sel][prop];
                input.value = saved != null ? saved : start;
                row.classList.toggle("changed", saved != null);
                input.addEventListener("input", () => {
                    const v = input.type === "number" ? +input.value : input.value;
                    edits[sel] = edits[sel] || {};
                    if (v === start || String(v) === String(start)) delete edits[sel][prop];
                    else edits[sel][prop] = v;
                    if (!Object.keys(edits[sel]).length) delete edits[sel];
                    row.classList.toggle("changed", edits[sel] && edits[sel][prop] != null);
                    mark();
                    apply();
                });
                row.appendChild(input);
                box.appendChild(row);
            }
            mark();
            panel.appendChild(box);
        }
    }
    own.sheet.disabled = false;

    for (const j of JS) {
        panel.insertAdjacentHTML("beforeend", `<h2>${j.title}</h2>`);
        const box = document.createElement("details");
        box.innerHTML = `<summary>${j.summary}</summary>`;
        const mark = () => box.classList.toggle("changed", Object.keys(j.edits).length > 0);
        for (const [key, start] of Object.entries(j.start)) {
            const row = document.createElement("label");
            row.textContent = j.names[key] || key;
            const type = j.type === "mixed" ? (typeof start === "boolean" ? "checkbox" : "number") : j.type;
            const input = Object.assign(document.createElement("input"), { type, step: 1, value: j.edits[key] ?? start, checked: j.edits[key] ?? start });
            row.classList.toggle("changed", key in j.edits);
            input.addEventListener("input", () => {
                const v = type === "number" ? +input.value : type === "checkbox" ? input.checked : input.value;
                if (v === start) delete j.edits[key];
                else j.edits[key] = v;
                j.obj[key] = v;
                try { localStorage.setItem(j.store, JSON.stringify(j.edits)); } catch (e) { /* private window */ }
                row.classList.toggle("changed", key in j.edits);
                mark();
                redraw();
            });
            row.appendChild(input);
            box.appendChild(row);
        }
        mark();
        panel.appendChild(box);
    }

    // ── Grid: the 12 columns and margins of _slides.scss over every slide ──
    const COL = (1920 - 2 * 80 - 11 * 48) / 12;
    const cq = (px) => `${round(px / D, 4)}cqw`;
    const gridStyle = document.head.appendChild(document.createElement("style"));
    const gridBox = panel.querySelector(".grid-toggle input");
    function grid(on) {
        gridStyle.textContent = on ? `#slide-deck .slide::before {
            content: ""; position: absolute; z-index: 50; pointer-events: none;
            top: ${cq(64)}; bottom: ${cq(28)}; left: ${cq(80)}; right: ${cq(80)};
            border-top: 1px dashed #e6007e; border-bottom: 1px dashed #e6007e;
            background: repeating-linear-gradient(to right, rgba(230, 0, 126, 0.09) 0 ${cq(COL)}, transparent ${cq(COL)} ${cq(COL + 48)}); }` : "";
        try { localStorage.setItem(KEY + "-grid", on ? "1" : ""); } catch (e) { /* private window */ }
    }
    try { gridBox.checked = localStorage.getItem(KEY + "-grid") === "1"; } catch (e) { /* private window */ }
    grid(gridBox.checked);
    gridBox.addEventListener("change", () => grid(gridBox.checked));

    // ── Charts of this deck: width in columns, height in design px ──
    const CH_KEY = KEY + "-charts:" + location.pathname;
    let chEdits = {};
    try { chEdits = JSON.parse(localStorage.getItem(CH_KEY)) || {}; } catch (e) { /* private window */ }
    const chStyle = document.head.appendChild(document.createElement("style"));
    const colsPx = (n) => n * COL + (n - 1) * 48;
    const chText = (live) => Object.entries(chEdits).map(([id, e]) => `${live ? "#slide-deck " : ""}.slide-chart[data-chart="${id}"] { `
        + (e.cols ? `width: ${live ? cq(colsPx(e.cols)) : `cols(${e.cols})`}; ` : "")
        + (e.h ? `flex: none; height: ${live ? cq(e.h) : `u(${e.h})`}; ` : "") + "}").join("\n");
    function applyCharts() {
        chStyle.textContent = chText(true);
        try { localStorage.setItem(CH_KEY, JSON.stringify(chEdits)); } catch (e) { /* private window */ }
    }
    applyCharts();
    if (charts && Object.keys(chEdits).length) redraw();
    const chartEls = [...deck.querySelectorAll(".slide-chart[data-chart]")];
    if (chartEls.length) {
        panel.insertAdjacentHTML("beforeend", "<h2>Rozmery grafov</h2>");
        const k = 1920 / deck.querySelector(".slide").offsetWidth;
        for (const el of chartEls) {
            const id = el.dataset.chart;
            const box = document.createElement("details");
            box.innerHTML = `<summary>${el.closest(".slide").dataset.number}: ${id}</summary>`;
            box.addEventListener("mouseenter", () => { hl.textContent = `#slide-deck .slide-chart[data-chart="${id}"] { outline: 2px dashed #e6007e; outline-offset: 2px; }`; });
            box.addEventListener("mouseleave", () => { hl.textContent = ""; });
            const mark = () => box.classList.toggle("changed", !!chEdits[id]);
            const now = { cols: round((el.offsetWidth * k + 48) / (COL + 48)), h: Math.round(el.offsetHeight * k) };
            for (const [prop, name] of [["cols", "šírka (stĺpce)"], ["h", "výška (px)"]]) {
                const row = document.createElement("label");
                row.textContent = name;
                const input = Object.assign(document.createElement("input"), {
                    type: "number", step: prop === "cols" ? 1 : 10, min: prop === "cols" ? 1 : 0, max: prop === "cols" ? 12 : 1080,
                    placeholder: `auto (${now[prop]})`, value: (chEdits[id] && chEdits[id][prop]) || "",
                });
                row.classList.toggle("changed", !!input.value);
                input.addEventListener("input", () => {
                    chEdits[id] = chEdits[id] || {};
                    if (input.value) chEdits[id][prop] = +input.value;
                    else delete chEdits[id][prop];
                    if (!Object.keys(chEdits[id]).length) delete chEdits[id];
                    row.classList.toggle("changed", !!input.value);
                    mark();
                    applyCharts();
                    redraw();
                });
                row.appendChild(input);
                box.appendChild(row);
            }
            mark();
            panel.appendChild(box);
        }
    }

    panel.querySelector(".bar").addEventListener("click", (event) => {
        const action = event.target.dataset.do;
        if (action === "scss") {
            out.hidden = false;
            const js = JS.filter((j) => Object.keys(j.edits).length)
                .map((j) => `// JS prezentácie, ${j.name}: ${Object.entries(j.edits).map(([k, v]) => `${k}: ${v}`).join(", ")}`);
            out.value = [text(scss), ...js, chText(false)].filter(Boolean).join("\n") || "(žiadne zmeny)";
            out.select();
            if (navigator.clipboard) navigator.clipboard.writeText(out.value).catch(() => {});
        } else if (action === "redraw") {
            location.reload();
        } else if (action === "reset") {
            edits = {};
            apply();
            try { JS.forEach((j) => localStorage.removeItem(j.store)); localStorage.removeItem(CH_KEY); } catch (e) { /* private window */ }
            location.reload();
        }
    });
    document.body.appendChild(panel);
})();
