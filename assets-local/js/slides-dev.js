// ?dev=1 on a slide deck (slides.js loads this): a side panel to try the
// paragraph styles and spacing of _slides.scss live. Values are design px of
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
            ["Body: nadpis", ".slide__points h3", TYPE],
            ["Body: text", ".slide__points li", TYPE],
            ["Tabuľka", ".slide__body table", TYPE],
            ["Titulka: nadpis", ".slide--title h2", TYPE],
            ["Titulka: podnadpis", ".slide--title .slide__subtitle", TYPE],
            ["Titulka s otázkami: podnadpis", ".slide--title.slide--aside .slide__subtitle", TYPE],
            ["Titulka: otázky", ".slide--title.slide--aside .slide__aside li", TYPE],
            ["Titulka: byline", ".slide--title .slide__byline", TYPE],
            ["Predel: nadpis", ".slide--section h2", TYPE],
            ["Predel: podnadpis", ".slide--section .slide__subtitle", TYPE],
            ["Predel: text", ".slide--section .slide__tagline", TYPE],
        ]],
        ["Medzery", [
            ["Okraje snímky", ".slide", ["padding-top", "padding-left", "padding-right", "padding-bottom"]],
            ["Graf pod leadom", ".slide__body", ["margin-top"]],
            ["Graf pod leadom (snímka s kartami)", ".slide:has(.slide__cards) .slide__body", ["margin-top"]],
            ["Stĺpce: graf | karty vpravo", ".slide--side", ["column-gap"]],
            ["Karty vpravo", ".slide--side > .slide__cards", ["margin-top"]],
            ["Karty vpravo: medzera pod kartou", ".slide--side > .slide__cards dd", ["margin-bottom"]],
            ["Panely vedľa seba", ".slide__panels", ["column-gap"]],
            ["Karty pod grafmi", ".slide__cards dl", ["column-gap", "margin-top"]],
        ]],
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
    function apply() {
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
    </style>
    <div class="bar"><button data-do="scss">SCSS</button><button data-do="redraw">Prekresliť grafy</button><button data-do="reset">Reset</button></div>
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

    panel.querySelector(".bar").addEventListener("click", (event) => {
        const action = event.target.dataset.do;
        if (action === "scss") {
            out.hidden = false;
            out.value = text(scss) || "(žiadne zmeny)";
            out.select();
            if (navigator.clipboard) navigator.clipboard.writeText(out.value).catch(() => {});
        } else if (action === "redraw") {
            location.reload();
        } else if (action === "reset") {
            edits = {};
            apply();
            location.reload();
        }
    });
    document.body.appendChild(panel);
})();
