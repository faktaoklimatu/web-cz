// ?dev=1 on a slide deck (slides.js loads this): a side panel to try the
// paragraph styles and spacing of _slides.scss live, the deck's chart text
// sizes and chart sizes, over the layout grid if wanted. Values are design px of
// the 1920-wide canvas, as u() in the SCSS. Edits stay in this browser (until
// Reset); "SCSS" lists them to copy into _slides.scss, "Texty" the edited texts.
(function () {
    const deck = document.getElementById("slide-deck");
    const KEY = "slides-dev";
    const D = 19.2; // design px in 1cqw
    const SANS = ", system-ui, sans-serif";

    const TYPE = ["font-family", "font-size", "font-weight", "line-height", "color", "margin-top", "margin-bottom"];
    // [label, selector as compiled from _slides.scss, properties]
    const GROUPS = [
        ["Odstavcové štýly", [
            ["Eyebrow nad nadpisom", ".slide__eyebrow", TYPE],
            ["Nadpis snímky", ".slide__title", TYPE],
            ["Lead", ".slide__lead", TYPE],
            ["Nadpis grafu", ".slide-chart__title", TYPE],
            ["Podtitulok grafu", ".slide-chart__subtitle", TYPE],
            ["Nadpis karty", ".slide__cards dl dt", TYPE],
            ["Text karty", ".slide__cards dl dd", TYPE],
            ["Zdroj", ".slide__source", TYPE],
            ["Poznámka vpravo dole", ".slide--side > .slide__note", TYPE],
            ["Obsah: otázka", ".slide__toc li", TYPE],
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
    <div class="bar"><button data-do="texts">Texty</button><button data-do="scss">SCSS</button><button data-do="redraw">Prekresliť grafy</button><button data-do="reset">Reset</button></div>
    <label class="grid-toggle"><input type="checkbox" data-texts> Upraviť texty kliknutím</label>
    <label class="grid-toggle"><input type="checkbox" data-grid> Mriežka (12 stĺpcov, okraje)</label>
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

    // ── Notes with arrows (window.slideCharts.notes, as the dataviz ?dev=1 editor):
    // drag a text to move it (dx, dy), the two ○ to bend its arrow (curve, along
    // and across the line from the text to its point); gap in the panel.
    const NOTE_KEY = KEY + "-notes:" + location.pathname;
    let noteEdits = {};
    if (charts && charts.notes) {
        try { noteEdits = JSON.parse(localStorage.getItem(NOTE_KEY)) || {}; } catch (e) { /* private window */ }
        for (const [id, o] of Object.entries(noteEdits)) charts.notes[id] = { ...charts.notes[id], ...o };
        if (Object.keys(noteEdits).length) redraw();
        panel.insertAdjacentHTML("beforeend", `<h2>Poznámky a popisky</h2>
            <label class="grid-toggle"><input type="checkbox" data-notes> Upraviť ťahaním: text, ○ ohyb šípky</label>
            <div data-note-sel><code>Klikni na text poznámky.</code></div>`);
        const SVG = "http://www.w3.org/2000/svg";
        const toggle = panel.querySelector("[data-notes]");
        const selBox = panel.querySelector("[data-note-sel]");
        const edit = (id, o) => {
            noteEdits[id] = { ...noteEdits[id], ...o };
            Object.assign(charts.notes[id] = charts.notes[id] || {}, o);
            try { localStorage.setItem(NOTE_KEY, JSON.stringify(noteEdits)); } catch (e) { /* private window */ }
        };
        const add = (parent, tag, attrs) => {
            const el = parent.appendChild(document.createElementNS(SVG, tag));
            for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
            return el;
        };
        const decorate = () => deck.querySelectorAll("[data-note]").forEach((node) => {
            const a = node.__note;
            if (!a || node.querySelector(".dev-handles")) return;
            const layer = add(node, "g", { class: "dev-handles" });
            const b = [...node.querySelectorAll("text")].map((t) => t.getBBox())
                .reduce((p, q) => ({ x: Math.min(p.x, q.x), y: Math.min(p.y, q.y), r: Math.max(p.r, q.x + q.width), b: Math.max(p.b, q.y + q.height) }),
                    { x: Infinity, y: Infinity, r: -Infinity, b: -Infinity });
            add(layer, "rect", { x: b.x - 3, y: b.y - 3, width: b.r - b.x + 6, height: b.b - b.y + 6, fill: "transparent",
                stroke: "#1a88ff", "stroke-dasharray": "3 2", "data-edit": "text", style: "cursor: move" });
            // A label without an arrow (slide 11's bubbles) only moves.
            if (!a.c1) return;
            [[a.start, a.c1], [a.target, a.c2]].forEach(([p, c]) => add(layer, "line",
                { x1: p[0], y1: p[1], x2: c[0], y2: c[1], stroke: "#1a88ff", "stroke-width": 0.75, "stroke-dasharray": "2 2" }));
            ["c1", "c2"].forEach((k) => add(layer, "circle",
                { cx: a[k][0], cy: a[k][1], r: 6, fill: "white", stroke: "#1a88ff", "stroke-width": 1.5, "data-edit": k, style: "cursor: grab" }));
        });
        new MutationObserver(() => { if (toggle.checked) decorate(); }).observe(deck, { childList: true, subtree: true });
        const select = (id) => {
            const n = charts.notes[id] || {};
            selBox.innerHTML = `<label>${id} – odstup hrotu od bodu<input type="number" step="1" value="${n.gap ?? 5}"></label>`;
            selBox.querySelector("input").addEventListener("input", (e) => {
                edit(id, { gap: +e.target.value });
                charts.draw(deck.querySelector(`[data-note="${CSS.escape(id)}"]`).closest(".slide-chart"));
            });
        };
        toggle.addEventListener("change", () => (toggle.checked ? decorate() : deck.querySelectorAll(".dev-handles").forEach((h) => h.remove())));
        // The chord coordinates of a control point (dataviz.arrow.toCurve).
        const toCurve = (s0, t, c) => {
            const dx = t[0] - s0[0], dy = t[1] - s0[1], L2 = dx * dx + dy * dy || 1;
            const rx = c[0] - s0[0], ry = c[1] - s0[1];
            return [+((rx * dx + ry * dy) / L2).toFixed(3), +((-rx * dy + ry * dx) / L2).toFixed(3)];
        };
        document.addEventListener("pointerdown", (ev) => {
            const kind = toggle.checked && ev.target.dataset && ev.target.dataset.edit;
            const node = kind && ev.target.closest("[data-note]");
            if (!node) return;
            ev.preventDefault();
            ev.stopPropagation();
            const id = node.dataset.note, a = node.__note, el = node.closest(".slide-chart");
            // Once: each redraw replaces the SVG, and a detached one has no CTM.
            const m = node.ownerSVGElement.getScreenCTM().inverse();
            const at = (e) => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m); return [p.x, p.y]; };
            const p0 = at(ev);
            select(id);
            let frame;
            const move = (e) => {
                const p = at(e), d = [p[0] - p0[0], p[1] - p0[1]];
                if (kind === "text") edit(id, { dx: Math.round(a.n.dx + d[0]), dy: Math.round(a.n.dy + d[1]) });
                else {
                    const c = { c1: a.c1, c2: a.c2, [kind]: [a[kind][0] + d[0], a[kind][1] + d[1]] };
                    edit(id, { curve: [toCurve(a.start, a.target, c.c1), toCurve(a.start, a.target, c.c2)] });
                }
                cancelAnimationFrame(frame);
                frame = requestAnimationFrame(() => charts.draw(el));
            };
            const up = () => { document.removeEventListener("pointermove", move); document.removeEventListener("pointerup", up); };
            document.addEventListener("pointermove", move);
            document.addEventListener("pointerup", up);
        }, true);
    }

    // ── Pictures (window.slideCharts.place, e.g. slide 2's collage): with the
    // box on, a picture moves by dragging and its lower right corner resizes
    // it; "SCSS" lists left, top and width of each in % of its box, in order.
    const PLACE_KEY = KEY + "-place:" + location.pathname;
    let placeText = () => "";
    if (charts && charts.place) {
        const items = [...deck.querySelectorAll(charts.place)];
        let places = {};
        try { places = JSON.parse(localStorage.getItem(PLACE_KEY)) || {}; } catch (e) { /* private window */ }
        const pct = (v) => +v.toFixed(1);
        const geom = (el) => {
            const p = el.offsetParent;
            return { l: pct((100 * el.offsetLeft) / p.clientWidth), t: pct((100 * el.offsetTop) / p.clientHeight), w: pct((100 * el.offsetWidth) / p.clientWidth) };
        };
        const put = (i) => { const g = places[i]; if (g) Object.assign(items[i].style, { left: g.l + "%", top: g.t + "%", width: g.w + "%" }); };
        items.forEach((_, i) => put(i));
        placeText = () => (Object.keys(places).length
            ? `// Obrázky (${charts.place}), (poradie, left, top, width v %):\n    ` + items.map((el, i) => { const g = geom(el); return `(${i + 1}, ${g.l}, ${g.t}, ${g.w})`; }).join(", ")
            : "");
        panel.insertAdjacentHTML("beforeend", `<h2>Obrázky</h2>
            <label class="grid-toggle"><input type="checkbox" data-place> Posúvať ťahaním, modrý roh mení veľkosť</label>`);
        const box = panel.querySelector("[data-place]");
        const look = document.head.appendChild(document.createElement("style"));
        box.addEventListener("change", () => {
            look.textContent = box.checked ? `#slide-deck ${charts.place} { outline: 2px dashed #1a88ff; cursor: move; }
                #slide-deck ${charts.place}::after { content: "" !important; position: absolute; inset: auto 0 0 auto !important; width: 18px; height: 18px; margin: 0; transform: none; background: #1a88ff; cursor: nwse-resize; }` : "";
        });
        document.addEventListener("pointerdown", (ev) => {
            const el = box.checked && ev.target.closest(charts.place);
            if (!el) return;
            ev.preventDefault();
            const i = items.indexOf(el), r = el.getBoundingClientRect(), pr = el.offsetParent.getBoundingClientRect();
            const resize = ev.clientX > r.right - 24 && ev.clientY > r.bottom - 24;
            const g0 = geom(el), x0 = ev.clientX, y0 = ev.clientY;
            const move = (e) => {
                const dx = (100 * (e.clientX - x0)) / pr.width, dy = (100 * (e.clientY - y0)) / pr.height;
                places[i] = resize ? { ...g0, w: pct(g0.w + dx) } : { ...g0, l: pct(g0.l + dx), t: pct(g0.t + dy) };
                put(i);
            };
            const up = () => {
                document.removeEventListener("pointermove", move);
                document.removeEventListener("pointerup", up);
                try { localStorage.setItem(PLACE_KEY, JSON.stringify(places)); } catch (e) { /* private window */ }
            };
            document.addEventListener("pointermove", move);
            document.addEventListener("pointerup", up);
        }, true);
        // A dragged link does not open.
        deck.addEventListener("click", (ev) => { if (box.checked && ev.target.closest(charts.place)) ev.preventDefault(); }, true);
    }

    // ── Texts: with the box on, a slide's text is typed into (Enter ends,
    // Shift+Enter a <br>, Cmd+B bold); a chart's text asks in a dialog. "Texty"
    // lists old → new, for the .md and the deck JS. Keyed by slide and old text.
    const TEXT_KEY = KEY + "-texts:" + location.pathname;
    let texts = {};
    try { texts = JSON.parse(localStorage.getItem(TEXT_KEY)) || {}; } catch (e) { /* private window */ }
    const saveTexts = () => { try { localStorage.setItem(TEXT_KEY, JSON.stringify(texts)); } catch (e) { /* private window */ } };
    // Markdown of the rendered text: **bold**, *italic*, <br>; nbsp as a space.
    const md = (n) => [...n.childNodes].map((c) => (c.nodeType === 3 ? c.data : c.nodeName === "BR" ? "<br>"
        : /^(B|STRONG)$/.test(c.nodeName) ? `**${md(c)}**` : /^(I|EM)$/.test(c.nodeName) ? `*${md(c)}*` : md(c)))
        .join("").replace(/\s+/g, " ").trim();
    // The title's own text apart from the eyebrow in it.
    deck.querySelectorAll(".slide__title > .slide__eyebrow").forEach((eb) => {
        const span = document.createElement("span");
        while (eb.nextSibling) span.appendChild(eb.nextSibling);
        eb.after(span);
    });
    const TEXT_SEL = "h2, h3, p, li, dt, dd, th, td, .slide__eyebrow, .slide__title > span, .slide__letter, .slide__number, .slide__kicker, .slide__statement, .slide__byline";
    const blocks = [...deck.querySelectorAll(".slide")].flatMap((slide) => [...slide.querySelectorAll(TEXT_SEL)]
        .filter((el) => !el.closest(".slide-chart") && !el.querySelector(TEXT_SEL) && md(el))
        .map((el) => ({ el, key: slide.dataset.number + "|" + md(el) })));
    // An edit the .md now has (its old text gone) is done.
    for (const [k, e] of Object.entries(texts)) {
        if (e.chart) {
            if (charts && charts.texts) (charts.texts[e.chart] = charts.texts[e.chart] || {})[e.old] = e.new;
            continue;
        }
        const b = blocks.find((x) => x.key === k);
        if (b) b.el.innerHTML = e.html;
        else delete texts[k];
    }
    saveTexts();
    if (Object.values(texts).some((e) => e.chart)) redraw();
    const textBox = panel.querySelector("[data-texts]");
    const textStyle = document.head.appendChild(document.createElement("style"));
    textBox.addEventListener("change", () => {
        blocks.forEach(({ el }) => (textBox.checked ? Object.assign(el, { contentEditable: "true", spellcheck: false }) : el.removeAttribute("contenteditable")));
        textStyle.textContent = textBox.checked ? `#slide-deck [contenteditable]:hover, #slide-deck [contenteditable]:focus { outline: 1px dashed #1a88ff; outline-offset: 2px; }
            #slide-deck .slide-chart text[data-src] { cursor: text; } #slide-deck .slide-chart text[data-src]:hover { opacity: .6; }` : "";
    });
    deck.addEventListener("input", (ev) => {
        const b = blocks.find((x) => x.el === ev.target);
        if (!b) return;
        const [slide, old] = b.key.split(/\|(.*)/s), now = md(b.el);
        const cls = (b.el.closest("[class*='slide__'], [class*='slide-chart__']") || b.el).className.split(" ")[0];
        if (now === old) delete texts[b.key];
        else texts[b.key] = { slide, where: cls, old, new: now, html: b.el.innerHTML };
        saveTexts();
    });
    deck.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" && !ev.shiftKey && ev.target.isContentEditable) { ev.preventDefault(); ev.target.blur(); }
    });
    deck.addEventListener("click", (ev) => {
        const t = textBox.checked && charts && charts.texts && ev.target.closest(".slide-chart text[data-src]");
        if (!t) return;
        const el = t.closest(".slide-chart"), chart = el.dataset.chart, old = t.dataset.src;
        const own = charts.texts[chart] = charts.texts[chart] || {};
        const v = prompt(`${chart}: **tučné**, | nový riadok v poznámke`, own[old] ?? old);
        if (v == null) return;
        const key = "graf " + chart + "|" + old;
        if (v === old) { delete own[old]; delete texts[key]; } else {
            own[old] = v;
            texts[key] = { slide: el.closest(".slide").dataset.number, chart, old, new: v };
        }
        saveTexts();
        charts.draw(el);
    });

    // ── Grid: the 12 columns and margins of _slides.scss over every slide ──
    const COL = (1920 - 2 * 80 - 11 * 48) / 12;
    const cq = (px) => `${round(px / D, 4)}cqw`;
    const gridStyle = document.head.appendChild(document.createElement("style"));
    const gridBox = panel.querySelector("[data-grid]");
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
            if (Object.keys(noteEdits).length) {
                js.push("// JS prezentácie, NOTES:\n" + Object.keys(noteEdits)
                    .map((id) => `    "${id}": ${JSON.stringify(charts.notes[id]).replace(/"(\w+)":/g, "$1: ").replace(/,/g, ", ")},`).join("\n"));
            }
            out.value = [text(scss), ...js, chText(false), placeText()].filter(Boolean).join("\n") || "(žiadne zmeny)";
            out.select();
            if (navigator.clipboard) navigator.clipboard.writeText(out.value).catch(() => {});
        } else if (action === "texts") {
            out.hidden = false;
            const list = Object.values(texts).map((e) => `slajd ${e.slide}, ${e.chart ? "graf " + e.chart : e.where}: „${e.old}“ → „${e.new}“`);
            out.value = list.length ? [`Oprav texty prezentácie ${location.pathname} (starý → nový):`, ...list].join("\n") : "(žiadne zmeny textov)";
            out.select();
            if (navigator.clipboard) navigator.clipboard.writeText(out.value).catch(() => {});
        } else if (action === "redraw") {
            location.reload();
        } else if (action === "reset") {
            edits = {};
            apply();
            try { JS.forEach((j) => localStorage.removeItem(j.store)); localStorage.removeItem(CH_KEY); localStorage.removeItem(NOTE_KEY); localStorage.removeItem(PLACE_KEY); localStorage.removeItem(TEXT_KEY); } catch (e) { /* private window */ }
            location.reload();
        }
    });
    document.body.appendChild(panel);
})();
