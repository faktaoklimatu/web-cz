// Grafy prezentace „Ohrožují ceny energií a povolenek český průmysl?“
// (collections/_explainers/prosperita-ceskeho-prumyslu.md).
//
// Every chart draws into a .slide-chart div of a slide. A slide is a 1920 × 1080
// design canvas scaled to the page (assets-local/_slides.scss), so each SVG gets the
// container's size in design pixels as its viewBox: text set to 22 here is 22 px
// on the canvas, and the drawing scales with the slide without a redraw.
//
// Data: the slides' charts read the CSVs of data-analysis, branch
// segmentace-prumyslu, scripts/segmentace-prumyslu/data_slajdy/ (lowercase
// names with underscores), copied here unchanged; a newer export replaces them
// one to one. Exceptions: hph_zmena_docasne.csv and hph_rocne_docasne.csv
// (Eurostat nama_10_a64, B1G, CLV15_MEUR, until Kuba's export has them), registry_installations.csv (his out/), kraje.json and
// ocel_typy.csv (an estimate from Slide-ocel.md of the Průmysl chat, to be verified),
// ceny_energie_docasne.csv (the table of 9. 12. from the Průmysl chat), energie_mix_docasne.csv
// (Ondráš's energy mix 2023, from the same chat), nakupy_paliv_odhad.csv (his
// estimate at 2026 prices, same chat). nakupy_paliv.csv:
// ČSÚ SUT 2024 (semidefinitivní), CZ-CPA3 supply-use table, own computation.
(function () {
  "use strict";

  const DIR = "/assets-local/files/prosperita-ceskeho-prumyslu/";
  // FoK chart style (assets-local/charts/fok-theme.js) at slide scale: the
  // canvas is shown at roughly 0.6× on a laptop, so 22 design px reads like
  // the theme's 12–13 px.
  const FS = { tick: 22, label: 26, value: 22, legend: 22, small: 20, etsShare: 80, etsBig: 128, etsBigLabel: 34, coverNote: 24, sector: 26,
    steelTitle: 28, steelMaker: 22, steelList: 20 };
  // Every bar chart: bar thickness at most, and the label column of charts
  // listing the branches, so bars line up from slide to slide.
  const BAR = 28;
  const ROW_MAX = 64;
  const LW = 360;
  const TH = {
    ...FoKTheme,
    get fontSize() { return { ...FoKTheme.fontSize, axisLabel: FS.tick, annotation: FS.small }; },
    axis: { ...FoKTheme.axis, tickSize: 8, tickPadding: 12 },
  };
  const C = {
    text: FoKTheme.colors.text,
    grey: FoKTheme.colors.grey,
    light: FoKTheme.colors.lightGrey,
    grid: FoKTheme.colors.gridLine,
    energy: FoKTheme.colors.sectors.energetika, // energeticky nejnáročnější obory
    core: FoKTheme.colors.sectors.doprava,      // exportní jádro: strojírenství, elektro, auta (barva dopravy)
    other: FoKTheme.colors.sectors.ostatni,
    cz: FoKTheme.colors.sectors.prumysl,        // Česko / hlavní řada
    dark: FoKTheme.colors.grey,                 // EU27, průmysl celkem
    energyLight: "#f9a8b2",
    tint: "#fde8ea",                            // podbarvení „rizikového“ kvadrantu
    zebra: "#f5f6f8",                           // každý druhý řádek (snímky 8 a 9)
  };
  // Switches in the ?dev=1 panel (window.slideCharts.options).
  const OPT = { zebra: true, groupGap: 72, mixGap: 20, mixGroupGap: 60, stemWidth: 2.25, etsGap: 130 };
  // Emissions vs. free allocation keep the look of the ETS overview
  // (/studie/2026-interaktivni-prehled-ets, assets-local/js/ets-dashboard.js),
  // with its line and hatch scaled up for the slide canvas.
  const ETS = {
    emissions: "#1b4c6f", uncovered: "#8ba1b1", allocBg: "#fffafa", hatch: "#ff9c66",
    line: "#000000", halo: "#ffffff", lineWidth: 5, haloWidth: 2, hatchSize: 9, hatchStroke: 7,
  };

  // The deck's three groups of manufacturing branches (NACE codes).
  const ENERGY = ["C17", "C20", "C23", "C24", "C19-20"]; // papír, chemie, cement/sklo/keramika, hutě
  // elektronika, el. zařízení, stroje, auta, ost. doprava a jejich přímí dodavatelé (kovovýroba, pryž a plasty)
  const CORE = ["C26", "C27", "C28", "C29", "C30", "C25", "C22"];
  const group = (nace) => (ENERGY.includes(nace) ? "energy" : CORE.includes(nace) ? "core" : "other");
  const groupColor = (nace) => C[group(nace)];
  const GROUPS = [
    { label: "Energeticky náročné obory", get color() { return C.energy; } },
    { label: "Strojírenské exportní jádro", get color() { return C.core; } },
    { label: "Ostatní obory", get color() { return C.other; } },
  ];
  const GROUP_KEYS = ["energy", "core", "other"]; // order of GROUPS
  const byGroup = (data) => GROUP_KEYS.map((key, k) => ({ ...GROUPS[k], items: data.filter((d) => group(d.nace) === key) }));

  // ── Loading ──────────────────────────────────────────────────────────────
  // Branch names on the slides where they differ from Kuba's files.
  const RENAME = { Auta: "Automobily", "Ostatní doprava": "Ostatní dopr.", Chemie: "Chemie a petrochemie" };
  const files = new Map();
  function sheet(name) {
    if (!files.has(name)) {
      files.set(name, d3.csv(DIR + name + ".csv", (d) => (d.obor in RENAME ? { ...d, obor: RENAME[d.obor] } : d)));
    }
    return files.get(name);
  }
  const num = (v) => (v == null || v === "" || v === "NA" ? null : +v);

  // ── Formatting ───────────────────────────────────────────────────────────
  const fmt = (v, d = 0) => v.toLocaleString("cs-CZ", { minimumFractionDigits: d, maximumFractionDigits: d });
  const pct = (v, d = 0) => fmt(v, d) + " %";
  // Signed, with a true minus; a value that rounds to zero carries no sign.
  function sgn(v, d = 0) {
    const r = +Math.abs(v).toFixed(d);
    return (r === 0 ? "" : v > 0 ? "+" : "−") + fmt(r, d);
  }
  const fmtTJ = (v) => fmt(v, v >= 10 ? 0 : 1);
  const change = (values) => (values[values.length - 1] / values[0] - 1) * 100;

  // ── Drawing helpers ──────────────────────────────────────────────────────
  let uidCount = 0;
  const uid = (name) => `pcp-${name}-${++uidCount}`;
  const tip = fokTooltip(FoKTheme);

  function canvas(el) {
    // Not rounded: a viewBox off the box by a fraction rescales the drawing,
    // and slides meant to overlay (8A, 9A) would not.
    const k = 1920 / el.closest(".slide").getBoundingClientRect().width;
    const box = el.getBoundingClientRect();
    const W = box.width * k;
    const H = box.height * k;
    // The id is what a chart-download.js button names (data-svg).
    d3.select(el).selectAll("svg").remove();
    const svg = d3.select(el).append("svg")
      .attr("id", "svg-" + el.dataset.chart)
      .attr("viewBox", `0 0 ${W} ${H}`)
      .attr("font-family", FoKTheme.font)
      .attr("font-size", FS.label)
      .attr("fill", C.text);
    return { svg, W, H };
  }

  // ?dev=1 text edits, { chart: { original: new } } (slides-dev.js); **bold** as in chart-notes.
  const TEXTS = {};
  const runs = (s) => s.split("**").map((r, k) => [r, { bold: k % 2 === 1 }]).filter(([r]) => r);
  const edited = (g, src) => { const el = g.node().closest(".slide-chart"); return el && (TEXTS[el.dataset.chart] || {})[src]; };

  // Text; `parts` is a string or a list of [string, options] runs. An edited
  // one comes as plain runs (ponytail: per-run colours dropped, fine for dev).
  function txt(g, x, y, parts, o = {}) {
    const src = parts.src ?? (typeof parts === "string" ? parts : parts.map(([s, po = {}]) => (po.bold ? `**${s}**` : s)).join(""));
    const ed = parts.src == null ? edited(g, src) : null;
    if (ed != null) parts = runs(ed);
    const t = g.append("text").attr("data-src", src)
      .attr("x", x).attr("y", y).attr("dy", o.dy ?? "0.35em")
      .attr("text-anchor", o.anchor || "start")
      .attr("font-size", o.size || FS.label)
      .attr("font-weight", o.weight ?? (o.bold ? 700 : null))
      .attr("fill", o.color || C.text);
    if (typeof parts === "string") return t.text(parts);
    parts.forEach(([s, po = {}]) => t.append("tspan")
      .attr("font-weight", po.bold ? 700 : null)
      .attr("fill", po.color || null)
      .attr("font-size", po.size || null)
      .text(s));
    return t;
  }

  // Several lines centred on y (o.top: the first line sits on y instead).
  function lines(g, x, y, list, o = {}) {
    const lh = (o.size || FS.label) * (o.lh || 1.2);
    const y0 = o.top ? y : y - ((list.length - 1) * lh) / 2;
    list.forEach((line, i) => txt(g, x, y0 + i * lh, line, o));
  }

  // Rows of bars spread over the height, but no bar thicker than BAR, so bars
  // match across slides; a short list gets wider gaps (up to ROW_MAX apart)
  // rather than fatter bars, and only a very short one leaves room below.
  function rows(n, top, bottom, padding = 0.3, max = BAR) {
    const step = Math.min((bottom - top) / n, ROW_MAX);
    const p = Math.max(padding, 1 - max / step);
    return d3.scaleBand().domain(d3.range(n)).range([top, top + step * n]).paddingInner(p).paddingOuter(p / 2);
  }

  function rect(g, x0, x1, y, h, fill) {
    return g.append("rect")
      .attr("x", Math.min(x0, x1)).attr("y", y)
      .attr("width", Math.max(Math.abs(x1 - x0), 0)).attr("height", h)
      .attr("fill", fill);
  }

  function vline(g, x, y0, y1, o = {}) {
    return g.append("line").attr("x1", x).attr("x2", x).attr("y1", y0).attr("y2", y1)
      .attr("stroke", o.color || C.light).attr("stroke-width", o.width || 2)
      .attr("stroke-dasharray", o.dashed ? "8 6" : null);
  }

  function hline(g, y, x0, x1, o = {}) {
    return g.append("line").attr("x1", x0).attr("x2", x1).attr("y1", y).attr("y2", y)
      .attr("stroke", o.color || C.light).attr("stroke-width", o.width || 2)
      .attr("stroke-dasharray", o.dashed ? "8 6" : null);
  }

  // A dark axis line from (x1, y1) to (x2, y2) with the open arrowhead of
  // faktaoklimatu/dataviz (headSize 6 × stroke, headAngle 35°).
  function axisArrow(g, x1, y1, x2, y2, color = C.text) {
    const sw = 2.5;
    g.append("line").attr("x1", x1).attr("y1", y1).attr("x2", x2).attr("y2", y2).attr("stroke", color).attr("stroke-width", sw);
    arrowHead(g, x1, y1, x2, y2, color, sw);
  }

  // The head at (x2, y2), pointing away from (x1, y1).
  function arrowHead(g, x1, y1, x2, y2, color, sw) {
    const len = Math.hypot(x2 - x1, y2 - y1);
    const [ux, uy] = [(x2 - x1) / len, (y2 - y1) / len];
    const hs = 6 * sw;
    const [c, s] = [Math.cos((35 * Math.PI) / 180), Math.sin((35 * Math.PI) / 180)];
    const head = [[-ux * c + uy * s, -uy * c - ux * s], [-ux * c - uy * s, -uy * c + ux * s]];
    g.append("path").attr("d", `M${x2 + head[0][0] * hs},${y2 + head[0][1] * hs}L${x2},${y2}L${x2 + head[1][0] * hs},${y2 + head[1][1] * hs}`)
      .attr("fill", "none").attr("stroke", color).attr("stroke-width", sw).attr("stroke-linejoin", "miter");
  }

  function hover(sel, html) {
    sel.style("cursor", "default")
      .on("mouseenter", (event, d) => { tip.show(html(d)); tip.move(event); })
      .on("mousemove", (event) => tip.move(event))
      .on("mouseleave", () => tip.hide());
  }

  // Diagonal hatch: the ETS overview's surplus pattern, or (with a colour)
  // the "of which UK" stripes on slide 23.
  function hatch(svg, color = ETS.hatch, bg = ETS.allocBg) {
    let defs = svg.select("defs");
    if (defs.empty()) defs = svg.insert("defs", ":first-child");
    const id = uid("hatch");
    const s = ETS.hatchSize;
    defs.append("pattern").attr("id", id)
      .attr("width", s).attr("height", s)
      .attr("patternUnits", "userSpaceOnUse")
      .attr("patternTransform", "rotate(45)")
      .call((p) => {
        p.append("rect").attr("width", s).attr("height", s).attr("fill", bg);
        p.append("line").attr("x1", 0).attr("y1", 0).attr("x2", 0).attr("y2", s)
          .attr("stroke", color).attr("stroke-width", color === ETS.hatch ? ETS.hatchStroke : s * 0.45);
      });
    return `url(#${id})`;
  }

  // Legend; items: {label, color, kind: box|line|ets-line|dash|ring|dot|diamond|fill}.
  function legend(g, items, x, y, o = {}) {
    const size = o.size || FS.legend;
    const sw = Math.round(size * 0.9);
    const gap = o.gap ?? 36;
    const lh = o.lineHeight || size * 1.55;
    let cx = x;
    let cy = y;
    items.forEach((it, i) => {
      if (o.columns) {
        const col = i % o.columns;
        cx = x + (o.columnWidths ? d3.sum(o.columnWidths.slice(0, col)) : col * o.columnWidth);
        cy = y + Math.floor(i / o.columns) * lh;
      }
      const item = g.append("g").attr("transform", `translate(${cx},${cy})`);
      swatch(item, it, sw);
      const t = txt(item, sw + 10, 0, it.label, { size, color: it.textColor });
      if (o.columns) return;
      if (o.vertical) cy += lh;
      else cx += sw + 10 + t.node().getComputedTextLength() + gap;
    });
  }

  function swatch(g, it, sw) {
    const kind = it.kind || "box";
    if (kind === "box" || kind === "fill") {
      g.append("rect").attr("x", 0).attr("y", -sw / 2).attr("width", sw).attr("height", sw)
        .attr("fill", it.color).attr("stroke", it.stroke || null).attr("stroke-width", it.stroke ? 1.5 : null);
    } else if (kind === "line" || kind === "dash") {
      g.append("line").attr("x1", 0).attr("x2", sw).attr("y1", 0).attr("y2", 0)
        .attr("stroke", it.color).attr("stroke-width", 4).attr("stroke-dasharray", kind === "dash" ? "6 4" : null);
    } else if (kind === "ets-line") {
      g.append("line").attr("x1", 0).attr("x2", sw).attr("y1", 0).attr("y2", 0)
        .attr("stroke", ETS.line).attr("stroke-width", ETS.lineWidth);
    } else if (kind === "ring" || kind === "dot") {
      g.append("circle").attr("cx", sw / 2).attr("cy", 0).attr("r", sw / 2.6)
        .attr("fill", kind === "ring" ? "white" : it.color).attr("stroke", it.color).attr("stroke-width", 3);
    } else if (kind === "diamond") {
      g.append("rect").attr("x", -sw / 3).attr("y", -sw / 3).attr("width", sw / 1.5).attr("height", sw / 1.5)
        .attr("transform", `translate(${sw / 2},0) rotate(45)`).attr("fill", it.color);
    }
  }

  // Pushes labels apart vertically: items {y, h}; keeps their order.
  function spread(items, top, bottom) {
    items.sort((a, b) => a.y - b.y);
    for (let i = 1; i < items.length; i++) {
      const min = items[i - 1].y + (items[i - 1].h + items[i].h) / 2;
      if (items[i].y < min) items[i].y = min;
    }
    const over = items.length ? items[items.length - 1].y + items[items.length - 1].h / 2 - bottom : 0;
    if (over > 0) {
      items[items.length - 1].y -= over;
      for (let i = items.length - 2; i >= 0; i--) {
        const max = items[i + 1].y - (items[i + 1].h + items[i].h) / 2;
        if (items[i].y > max) items[i].y = max;
      }
    }
    if (items.length && items[0].y - items[0].h / 2 < top) items[0].y = top + items[0].h / 2;
  }

  // Label next to a bubble: pos is t|b|l|r|tl|tr|bl|br, or [dx, dy, anchor]
  // with a thin leader line from the bubble.
  function bubbleLabel(g, cx, cy, r, name, pos, o = {}) {
    const pad = 8;
    if (Array.isArray(pos)) {
      const [dx, dy, anchor] = pos;
      const len = Math.hypot(dx, dy) || 1;
      if (o.leader !== false) g.append("line")
        .attr("x1", cx + (dx / len) * (r + 2)).attr("y1", cy + (dy / len) * (r + 2))
        .attr("x2", cx + dx - (anchor === "end" ? -6 : anchor === "start" ? 6 : 0)).attr("y2", cy + dy)
        .attr("stroke", C.light).attr("stroke-width", 1.5);
      return txt(g, cx + dx, cy + dy, name, { ...o, anchor });
    }
    const spec = {
      t: [0, -(r + pad + 8), "middle"], b: [0, r + pad + 8, "middle"],
      l: [-(r + pad), 0, "end"], r: [r + pad, 0, "start"],
      tl: [-(r * 0.7 + pad), -(r * 0.7 + pad), "end"], tr: [r * 0.7 + pad, -(r * 0.7 + pad), "start"],
      bl: [-(r * 0.7 + pad), r * 0.7 + pad, "end"], br: [r * 0.7 + pad, r * 0.7 + pad, "start"],
    }[pos];
    return txt(g, cx + spec[0], cy + spec[1], name, { ...o, anchor: spec[2] });
  }

  function yAxis(g, y, x0, width, o = {}) {
    g.append("g").attr("transform", `translate(${x0},0)`)
      .call(fokAxisY(y, { gridWidth: width, tickValues: o.ticks, tickFormat: o.format || ((v) => fmt(v, Number.isInteger(v) ? 0 : 1)) }, TH));
  }

  function xAxis(g, x, y0, o = {}) {
    g.append("g").attr("transform", `translate(0,${y0})`)
      .call(fokAxisX(x, { tickValues: o.ticks, tickFormat: o.format, gridLines: !!o.grid, gridHeight: o.grid }, TH));
  }

  // ── Reusable chart types ─────────────────────────────────────────────────

  // Time series indexed to 2015 = 100, labelled at their ends.
  function indexChart(el, series, o = {}) {
    const { svg, W, H } = canvas(el);
    const m = { top: 14, right: o.right ?? 250, bottom: 52, left: 64 };
    const years = series[0].values.map((d) => d.year);
    const x = d3.scaleLinear().domain(d3.extent(years)).range([m.left, W - m.right]);
    const y = d3.scaleLinear().domain(o.domain).range([H - m.bottom, m.top]);
    yAxis(svg, y, m.left, W - m.left - m.right, { ticks: o.ticks });
    xAxis(svg, x, H - m.bottom, { ticks: o.xTicks || [2015, 2018, 2021, 2025], format: d3.format("d") });
    svg.selectAll(".tick line").filter((d) => d === 100).attr("stroke", C.light).attr("stroke-width", 2);
    const line = d3.line().x((d) => x(d.year)).y((d) => y(d.v)).defined((d) => d.v != null);
    const labels = [];
    series.forEach((s) => {
      svg.append("path").datum(s.values)
        .attr("fill", "none").attr("stroke", s.color).attr("stroke-width", s.width || 5)
        .attr("stroke-linejoin", "round").attr("stroke-dasharray", s.dashed ? "12 8" : null)
        .attr("d", line);
      if (s.dots !== false) {
        svg.append("g").selectAll("circle").data(s.values.filter((d) => d.v != null)).join("circle")
          .attr("cx", (d) => x(d.year)).attr("cy", (d) => y(d.v)).attr("r", 5).attr("fill", s.color)
          .call(hover, (d) => `<strong>${s.name} ${d.year}</strong><br>${fmt(d.v, 1)}`);
      }
      const last = s.values.filter((d) => d.v != null).pop();
      const text = typeof s.label === "string" ? [s.label] : s.label;
      labels.push({ s, text, x: x(last.year), y: y(last.v), h: text.length * FS.label * 1.2 + 6 });
    });
    spread(labels, m.top, H - m.bottom);
    labels.forEach((l) => lines(svg, l.x + 14, l.y, l.text, { color: l.s.color, bold: true }));
  }

  const CHARTS = {};

  // 4 — change of output, the three groups under each other
  // Change per branch, rows by group: a line from 0 to the circle; with o.de
  // (slide 9) a second circle and line for Germany.
  // Small, mixed branches named in the slide's source line instead.
  const FOOTNOTED = ["C18", "C33", "C31_32"];
  // Slide 9: the countries, from the deck's emissions-chart colours.
  const CZ_DE = { cz: "#0a3385", de: "#f89851" };
  // Slides 8A and 8C: where a note of the slide's chart-notes sits, keyed
  // "chart:NACE". dx, dy: the first line's start from the branch's circle;
  // curve: the arrow's bend as in dataviz.arrow (control points along and
  // across the line from the text to the circle); gap: px between the tip and
  // the circle. ?dev=1 edits them by dragging (slides-dev.js).
  const NOTES = {
    "vyvoj:C17": { dx: 75, dy: -68, curve: [[0.446, 0.477], [0.715, 0.258]] },
    "vyvoj:C24": { dx: 65, dy: 38, curve: [[0.301, -0.192], [0.575, -0.253]] },
    "vyvoj-vyroba:C17": { dx: 130, dy: -42 }, "vyvoj-vyroba:C24": { dx: 60, dy: 40 },
    "titulka:obory": { ox: -147, oy: -78, dx: 199, dy: -113, sx: -42, sy: 14, gap: 0, curve: [[0.279, 0.222], [0.759, 0.335]] },
    "titulka:povolenky": { ox: 43, oy: 4, dx: 217, dy: 83, sx: -25, sy: 7, gap: 0, curve: [[0.337, -0.247], [0.656, 0.277]] },
    "titulka:energie": { ox: 11, oy: 60, dx: 148, dy: 71, sx: -26, sy: -5, gap: 0, curve: [[0.293, -0.229], [0.744, -0.34]] },
    "naklady:C31_32": { dx: -103, dy: -8 }, "naklady:C33": { dx: 27, dy: -34 }, "naklady:C18": { dx: -8, dy: -20 },
    "naklady:C13-15": { dx: 70, dy: 13 }, "naklady:C28": { dx: -10, dy: -1 }, "naklady:C25": { dx: -8, dy: -16 },
    "naklady:C21": { dx: -4, dy: -6 }, "naklady:C27": { dx: -7, dy: 10 }, "naklady:C22": { dx: 43, dy: -4 },
    "naklady:C16": { dx: 12, dy: 79 }, "naklady:C10-12": { dx: 5, dy: 16 }, "naklady:C17": { dx: 20, dy: -4 },
    "naklady:C26": { dx: 11, dy: 2 }, "naklady:C29": { dx: -30, dy: -5 }, "naklady:C24": { dx: -9, dy: 30 },
    "naklady:C20": { dx: 13, dy: 27 }, "naklady:C23": { dx: -14, dy: -35 },
    "energie-popisky:hute": { dx: -40, dy: 110, sx: 60, sy: -26, gap: 6 },
    "energie-popisky:auta": { dx: 183, dy: 54, sx: -12, sy: 14, curve: [[0.354, -0.063], [0.441, 0.164]], gap: 50 },
  };
  function changeRows(el, data, o = {}) {
    const { svg, W, H } = canvas(el);
    const lw = LW;
    const head = 36;
    const gap = 32;
    const r = 10;
    const notes = chartNotes(el);
    // The export core above the energy-intensive branches, the rest last.
    const [energy, core, other] = byGroup(data.filter((d) => !FOOTNOTED.includes(d.nace)));
    const blocks = [core, energy, other];
    // A fixed row height, not one from the canvas: slide 9's two-line source
    // leaves it a shorter canvas, and its Czech circles must sit where slide 8's do.
    const step = 36;
    // One scale for slides 8 and 9 (Czech steel's −67 % included), so they overlay.
    // A fixed range, not one from W: the chart keeps its size on a full-width slide,
    // and slide 8's notes take the room to the right of it. Zero as far left as
    // steel's "−67 %" lets it, so the names stay near their circles.
    const x = d3.scaleLinear().domain([-70, 85]).range([lw - 60, lw + 666]);
    const stem = (v, cy, color) => svg.append("line").attr("x1", x(0)).attr("x2", x(v)).attr("y1", cy).attr("y2", cy)
      .attr("stroke", color).attr("stroke-width", OPT.stemWidth);
    let top = 0;
    blocks.forEach((b) => {
      const grey = b.color === C.other; // the other branches recede, all in grey
      txt(svg, 0, top + head / 2 - 4, b.label, { bold: true, size: FS.label + 3, color: grey ? C.grey : o.de ? C.text : b.color });
      const y0 = top + head;
      if (OPT.zebra) b.items.forEach((d, i) => i % 2 && svg.append("rect")
        .attr("x", 0).attr("y", y0 + i * step).attr("width", x(85) + 100).attr("height", step).attr("fill", C.zebra));
      vline(svg, x(0), y0, y0 + b.items.length * step, { color: C.grey });
      b.items.forEach((d, i) => {
        const cy = y0 + i * step + step / 2;
        txt(svg, 0, cy, d.name, { color: grey ? C.grey : C.text });
        const dots = [{ v: d.v, color: o.de ? CZ_DE.cz : b.color, label: sgn(d.v) + " %", bold: true }];
        if (o.de) {
          Object.assign(dots[0], { text: CZ_DE.cz, name: "Česko" });
          dots.push({ v: d.de, color: CZ_DE.de, text: CZ_DE.de, name: "Německo", label: sgn(d.de) + " %" });
        }
        // The longer line first, so the shorter one stays visible on top of it.
        dots.slice().sort((a, b) => Math.abs(b.v) - Math.abs(a.v)).forEach((p) => stem(p.v, cy, p.color));
        // The circle further right is labelled to its right, the other to its left.
        const right = d3.max(dots, (p) => p.v);
        dots.slice().reverse().forEach((p) => {
          svg.append("circle").attr("cx", x(p.v)).attr("cy", cy).attr("r", p.ring ? r - 1.5 : r)
            .attr("fill", p.ring ? "white" : p.color).attr("stroke", p.ring ? p.color : null).attr("stroke-width", 3);
          const out = dots.length === 1 ? (p.v < 0 || +Math.abs(p.v).toFixed(0) === 0 ? -1 : 1) : (p.v === right && p !== dots.find((q) => q.v === right && q !== p) ? 1 : -1);
          const lab = txt(svg, x(p.v) + out * (r + 8), cy, p.label, { anchor: out < 0 ? "end" : "start", size: FS.value, bold: p.bold, color: p.text || (p.bold && !grey ? C.text : C.grey) });
          // The row's background behind the label: the shorter line's label sits on the lines.
          const bb = lab.node().getBBox();
          svg.insert("rect", () => lab.node()).attr("x", bb.x - 4).attr("y", bb.y).attr("width", bb.width + 8).attr("height", bb.height)
            .attr("fill", OPT.zebra && i % 2 ? C.zebra : "white");
          // Slide 9: the country named over its circle in the top row, instead of a legend.
          if (p.name && top === 0 && i === 0) txt(svg, x(p.v), cy - r - 16, p.name, { anchor: "middle", size: FS.value, bold: true, color: p.color });
        });
        if (notes[d.nace]) rowNote(svg, el.dataset.chart + ":" + d.nace, x(d.v), cy, r, notes[d.nace], W, grey ? C.grey : b.color);
        if (o.de) svg.append("rect").attr("x", 0).attr("y", cy - step / 2).attr("width", W).attr("height", step).attr("fill", "transparent")
          .call(hover, () => `<strong>${d.name}</strong><br>Česko: ${sgn(d.v, 1)} %<br>Německo: ${sgn(d.de, 1)} %`);
      });
      top = y0 + b.items.length * step + gap;
    });
  }

  // A note in the colour of its row, with an arrow to the circle; the text from
  // the slide (chart-notes), | for a new line.
  // o: the text size, line height (in sizes) and dashes of the arrow; NOTES
  // may start the arrow elsewhere than left of the first line (sx, sy from
  // the text's anchor).
  function rowNote(g, key, cx, cy, r, text, W, color, o = {}) {
    const n = { dx: 60, dy: 40, gap: 5, sx: -8, sy: 0, ...NOTES[key] };
    const size = o.size || FS.small;
    const lh = size * (o.lh || 1.3);
    const [tx, ty] = [cx + n.dx, cy + n.dy];
    const note = g.append("g").attr("data-note", key);
    richWrap(note, text, W - tx, size, o.colorOf).forEach((line, i) => txt(note, tx, ty + i * lh, line, { size, color: o.textColor || color }));
    // Without a curve: out of the text level, into the circle upright.
    const start = [tx + n.sx, ty + n.sy];
    const [dx, dy] = [cx - start[0], cy - start[1]];
    const chord = ([u, v]) => [start[0] + u * dx - v * dy, start[1] + u * dy + v * dx];
    const [c1, c2] = n.curve ? n.curve.map(chord) : [[start[0] + (dx * 2) / 3, start[1]], [cx, start[1] + dy / 3]];
    const a = Math.atan2(cy - c2[1], cx - c2[0]);
    const tip = [cx - (r + n.gap) * Math.cos(a), cy - (r + n.gap) * Math.sin(a)];
    note.append("path").attr("d", `M${start}C${c1} ${c2} ${tip}`).attr("fill", "none").attr("stroke", color).attr("stroke-width", 2)
      .attr("stroke-dasharray", o.dash || null);
    arrowHead(note, c2[0], c2[1], tip[0], tip[1], color, 2);
    note.node().__note = { start, target: [cx, cy], c1, c2, n };
  }

  // Deck S1: the questions right of the title (chart-notes, in order), each
  // with an arrow to the end of a title line (moved by NOTES ox, oy); drawn
  // over the whole slide.
  CHARTS.titulka = async (el) => {
    const { svg, W } = canvas(el);
    svg.attr("font-family", "Inter, system-ui, sans-serif");
    const box = el.getBoundingClientRect(), k = 1920 / box.width;
    const range = document.createRange();
    range.selectNodeContents(el.closest(".slide").querySelector("h2"));
    // Each title line: its right end and middle.
    const ends = d3.groups([...range.getClientRects()].filter((r) => r.width), (r) => Math.round(r.top + r.height / 2))
      .map(([mid, rs]) => [(d3.max(rs, (r) => r.right) - box.left) * k, (mid - box.top) * k]);
    Object.entries(chartNotes(el)).forEach(([id, text], i) => {
      const key = "titulka:" + id, n = NOTES[key] || {};
      if (ends[i]) rowNote(svg, key, ends[i][0] + (n.ox || 0), ends[i][1] + (n.oy || 0), 0, text, W, "#b0f3fe", { size: FS.coverNote, lh: 1.2, dash: "10 4" });
    });
  };

  CHARTS.vyvoj = async (el) => {
    const data = (await sheet("hph_zmena_docasne"))
      .map((d) => ({ nace: d.nace, name: d.obor, v: +d.cz_2015_2024_pct }))
      .sort((a, b) => b.v - a.v);
    changeRows(el, data);
  };

  // Annual series of each branch for Czechia and Germany, 2015 = 100: value
  // added, or with `vyroba` the industrial production index (Kuba's vyroba_index).
  async function annual(vyroba) {
    const byBranch = d3.group(await sheet(vyroba ? "vyroba_index" : "hph_rocne_docasne"), (d) => d.nace, (d) => d.zeme);
    const index = (list) => list && list.filter((d) => num(vyroba ? d.index : d.hph_mil_eur_2015) != null)
      .map((d) => ({ year: +d.rok, v: vyroba ? +d.index : (100 * d.hph_mil_eur_2015) / list[0].hph_mil_eur_2015 }));
    return [...byBranch].map(([nace, by]) => ({ nace, name: by.get("CZ")[0].obor, cz: index(by.get("CZ")), de: index(by.get("DE")) }))
      .sort((a, b) => b.cz.at(-1).v - a.cz.at(-1).v);
  }

  // Slides 8C and 9C: slide 8's rows from the production index, change 2015 → last year.
  async function productionRows(el, o = {}) {
    const data = (await annual(true)).map((d) => ({ nace: d.nace, name: d.name, v: d.cz.at(-1).v - 100, de: d.de.at(-1).v - 100 }));
    changeRows(el, data, o);
  }
  CHARTS["vyvoj-vyroba"] = (el) => productionRows(el);
  CHARTS["cz-de-vyroba"] = (el) => productionRows(el, { de: true });

  // Slides 8B, 9B (value added) and 8D, 9D (o.vyroba): slide 8's branches as
  // small multiples, change against 2015 (an index 2015 = 100, labelled −50 %,
  // 0 %, +50 %), in four columns – the export core (two), the energy-intensive
  // branches, the rest; with o.de Germany's line under Czechia's (9A's colours).
  // The grid of slides 8B, 9B, 8D and 9D: the branches (in their order) in four
  // columns – the export core (two), the energy-intensive branches, the rest –
  // group headings above (o.dark: in text colour), a name over each panel;
  // draw(g, d, { pw, ph, titleH, first, last }) fills a panel under its name.
  function branchGrid(svg, W, H, items, o, draw) {
    const of = (key) => items.filter((d) => group(d.nace) === key);
    const core = of("core");
    const columns = [core.slice(0, 4), core.slice(4), of("energy"), of("other")];
    const left = o.left ?? 0;
    const headH = 44;
    const titleH = 30;
    // The export core's two columns 36 apart, the groups OPT.groupGap apart.
    const pw = (W - left - 36 - 2 * OPT.groupGap) / 4;
    const colX = [0, pw + 36, 2 * pw + 36 + OPT.groupGap, 3 * pw + 36 + 2 * OPT.groupGap].map((v) => left + v);
    const rowH = (H - headH - (o.bottom ?? 0)) / 4;
    const ph = rowH - titleH - 8;
    [[0, "core"], [2, "energy"], [3, "other"]].forEach(([c, key]) => {
      const b = GROUPS[GROUP_KEYS.indexOf(key)];
      txt(svg, colX[c], headH / 2 - 6, b.label, { bold: true, size: FS.label + 3,
        color: key === "other" ? C.grey : o.dark ? C.text : b.color });
    });
    columns.forEach((col, c) => col.forEach((d, r) => {
      const g = svg.append("g").attr("transform", `translate(${colX[c]},${headH + r * rowH + titleH})`);
      txt(g, 0, -titleH / 2, d.name, { color: group(d.nace) === "other" ? C.grey : C.text });
      draw(g, d, { pw, ph, titleH, first: c === 0, last: r === col.length - 1 });
    }));
  }

  async function changePanels(el, o = {}) {
    const items = (await annual(o.vyroba)).filter((d) => !FOOTNOTED.includes(d.nace));
    const { svg, W, H } = canvas(el);
    const end = (s) => sgn(s.at(-1).v - 100) + " %";
    branchGrid(svg, W, H, items, { left: 76, bottom: 30, dark: o.de }, (g, d, { pw, ph, titleH, first, last }) => {
      const x = d3.scaleLinear().domain([2015, 2025]).range([0, pw]);
      const y = d3.scaleLinear().domain([10, 200]).range([ph, 0]);
      const line = d3.line().x((p) => x(p.year)).y((p) => y(p.v));
      const grey = group(d.nace) === "other";
      const czColor = o.de ? CZ_DE.cz : groupColor(d.nace);
      txt(g, pw, -titleH / 2, o.de ? [[end(d.cz), { color: CZ_DE.cz }], ["  "], [end(d.de), { color: CZ_DE.de }]] : end(d.cz),
        { anchor: "end", bold: true, size: FS.value, color: grey && !o.de ? C.grey : czColor });
      [50, 100, 150].forEach((t) => {
        hline(g, y(t), 0, pw, { color: t === 100 ? C.light : C.grid, width: t === 100 ? 2 : 1 });
        if (first) txt(g, -10, y(t), sgn(t - 100) + " %", { anchor: "end", size: FS.tick, color: C.grey });
      });
      if (last) [[2015, "start"], [2020, "middle"], [2025, "end"]]
        .forEach(([t, anchor]) => txt(g, x(t), ph + 22, String(t), { anchor, size: FS.tick, color: C.grey }));
      (o.de ? [[d.de, CZ_DE.de], [d.cz, czColor]] : [[d.cz, czColor]]).forEach(([s, color]) => g.append("path")
        .attr("d", line(s)).attr("fill", "none").attr("stroke", color).attr("stroke-width", 4).attr("stroke-linejoin", "round"));
    });
  }
  CHARTS["vyvoj-rocne"] = (el) => changePanels(el);
  CHARTS["cz-de-rocne"] = (el) => changePanels(el, { de: true });
  CHARTS["vyvoj-vyroba-rocne"] = (el) => changePanels(el, { vyroba: true });
  CHARTS["cz-de-vyroba-rocne"] = (el) => changePanels(el, { de: true, vyroba: true });

  // Appendix: the same rows over the last two years (2024Q3 → 2026Q3), slide 8's scale.
  CHARTS["vyvoj-ctvrtleti"] = async (el) => {
    const data = (await sheet("vyroba_zmena_ctvrtleti")).filter((d) => d.nace !== "C")
      .map((d) => ({ nace: d.nace, name: d.obor, v: +d.zmena_pct }))
      .sort((a, b) => b.v - a.v);
    changeRows(el, data);
  };

  // Energy vs. labour share of costs, ČSÚ supply and use tables 2024–25
  // (deck S11). Bubble = value added. The plot on eight of the chart's nine
  // columns, the x axis's title in the ninth; above 5 % energy the background
  // turns towards the energy-intensive red. Labels at their pos, moved by
  // NOTES "naklady:NACE" dx, dy (?dev=1 drags them, slides-dev.js).
  const COST_AXIS = (svg, x, y, title, anchor = "start") => {
    txt(svg, x, y, title, { size: FS.sector + 4, bold: true, anchor });
    txt(svg, x, y + 34, "Podíl na nákladech", { size: FS.label, color: C.grey, anchor });
  };
  CHARTS.naklady = async (el) => {
    const data = (await sheet("naklady_energie_prace")).filter((d) => d.nace !== "C").map((d) => ({
      nace: d.nace, name: d.obor, hph: +d.hph_mld_kc, prace: +d.prace_pct, energie: +d.energie_pct,
    }));
    const { svg, H } = canvas(el);
    const m = { top: 110, bottom: 56, left: 76, right: 8 * 102.67 + 7 * 48 };
    const x = d3.scaleLinear().domain([8, 31]).range([m.left, m.right]);
    const y = d3.scaleLinear().domain([0, 17]).range([H - m.bottom, m.top]);
    const r = d3.scaleSqrt().domain([0, d3.max(data, (d) => d.hph)]).range([0, 58]);
    const top = m.top - 30;
    // The red, 15 % strong at the axis arrow's tip, nothing at 5 %; under everything.
    // const grad = uid("energie");
    // svg.append("defs").append("linearGradient").attr("id", grad).attr("gradientUnits", "userSpaceOnUse")
    //   .attr("x1", 0).attr("x2", 0).attr("y1", y(5)).attr("y2", top)
    //   .selectAll("stop").data([[0, 0], [1, 0.15]]).join("stop")
    //   .attr("offset", (d) => d[0]).attr("stop-color", C.energy).attr("stop-opacity", (d) => d[1]);
    // svg.append("rect").attr("x", m.left).attr("y", top).attr("width", m.right - m.left).attr("height", y(5) - top).attr("fill", `url(#${grad})`);
    // Both axes as dark lines with an open arrowhead, titled at their ends; ticks outside.
    axisArrow(svg, m.left, y(0), m.right + 10, y(0));
    axisArrow(svg, m.left, y(0), m.left, top);
    [0, 5, 10, 15].forEach((v) => {
      svg.append("line").attr("x1", m.left - 10).attr("x2", m.left).attr("y1", y(v)).attr("y2", y(v)).attr("stroke", C.text).attr("stroke-width", 2);
      txt(svg, m.left - 18, y(v), pct(v), { anchor: "end", size: FS.tick, color: C.grey });
    });
    [10, 15, 20, 25, 30].forEach((v) => {
      svg.append("line").attr("x1", x(v)).attr("x2", x(v)).attr("y1", y(0)).attr("y2", y(0) + 10).attr("stroke", C.text).attr("stroke-width", 2);
      txt(svg, x(v), y(0) + 32, pct(v), { anchor: "middle", size: FS.tick, color: C.grey });
    });
    COST_AXIS(svg, m.right + 30, y(0) - 4, "Mzdy");
    COST_AXIS(svg, 0, 18, "Energie");
    const pos = {
      C24: "r", C20: "l", C23: "r", C17: "t", C22: "t", "C10-12": "l", C16: [10, -62, "start"], "C13-15": "t",
      C25: "tr", C27: [10, -75, "start"], C21: [10, 50, "start"], C30: "bl", C28: "b", C18: "r", C33: "r", C31_32: "b", C29: "t", C26: "r",
    };
    // Other branches underneath, then the rest; larger bubbles first in each layer.
    const order = data.slice().sort((a, b) => (group(b.nace) === "other") - (group(a.nace) === "other") || b.hph - a.hph);
    const g = svg.append("g");
    order.forEach((d) => {
      g.append("circle").datum(d).attr("cx", x(d.prace)).attr("cy", y(d.energie)).attr("r", r(d.hph))
        .attr("fill", groupColor(d.nace)).attr("stroke", "white").attr("stroke-width", 2)
        .call(hover, (d) => `<strong>${d.name}</strong><br>Mzdy: ${pct(d.prace, 1)} nákladů<br>Energie: ${pct(d.energie, 1)} nákladů<br>HPH: ${fmt(d.hph)} mld. Kč`);
    });
    order.forEach((d) => {
      const strong = group(d.nace) !== "other";
      const key = "naklady:" + d.nace;
      const n = { dx: 0, dy: 0, ...NOTES[key] };
      const lg = svg.append("g").attr("data-note", key);
      const t = bubbleLabel(lg, x(d.prace) + n.dx, y(d.energie) + n.dy, r(d.hph), d.name, pos[d.nace] || "t",
        { leader: false, size: strong ? FS.small : FS.small - 2, bold: strong, color: groupColor(d.nace) });
      // Two lines where one would run into the neighbouring bubbles.
      const two = { C27: ["Elektrická", "zařízení"], "C13-15": ["Textil", "a oděvy"] }[d.nace];
      if (two) {
        t.text(null);
        two.forEach((w, i) => t.append("tspan").attr("x", t.attr("x")).attr("dy", i ? "1.2em" : 0).text(w));
      }
      lg.node().__note = { n };
    });
    sideKey(el, r);
  };

  // Slide 11's key above the side text (.slide__cards), in design px like the
  // charts: the groups as dots named in their colours, then what the bubble size means.
  function sideKey(el, r) {
    const slide = el.closest(".slide");
    const box = slide.querySelector(".slide__cards") ?? slide.appendChild(Object.assign(document.createElement("div"), { className: "slide__cards" }));
    box.querySelector(".pcp-legend")?.remove();
    const k = 1920 / el.closest(".slide").getBoundingClientRect().width;
    const sizes = [100, 500];
    const lh = FS.legend * 1.55;
    const head = GROUPS.length * lh + 32; // "Hrubá přidaná hodnota" under the groups
    const base = head + FS.small + 28 + r(sizes[1]) * 2; // foot of the circles
    const svg = d3.select(box).insert("svg", ":first-child").attr("class", "pcp-legend")
      .attr("viewBox", `0 0 ${Math.round(box.clientWidth * k)} ${Math.ceil(base + 4)}`).attr("width", "100%")
      .attr("font-family", FoKTheme.font).attr("fill", C.text);
    const groups = GROUPS.map((b, i) => ({ label: b.label, color: b.color, kind: "dot", textColor: GROUP_KEYS[i] === "other" ? C.grey : b.color }));
    legend(svg, groups, 0, lh / 2, { vertical: true, lineHeight: lh });
    txt(svg, 0, head, "Hrubá přidaná hodnota", { size: FS.small, color: C.grey, dy: "0.8em" });
    sizes.forEach((v) => {
      svg.append("circle").attr("cx", r(sizes[1])).attr("cy", base - r(v)).attr("r", r(v))
        .attr("fill", "none").attr("stroke", C.grey).attr("stroke-width", 1.5);
      hline(svg, base - 2 * r(v), r(sizes[1]), r(sizes[1]) * 2 + 24, { color: C.grey, width: 1 });
      txt(svg, r(sizes[1]) * 2 + 32, base - 2 * r(v), fmt(v) + " mld. Kč", { size: FS.small, color: C.grey });
    });
  }

  // A key of squares in the side column (.slide__cards), labels in their
  // colours (textColor to override): above the text, or below it.
  function cardsKey(el, items, o = {}) {
    const slide = el.closest(".slide");
    const box = slide.querySelector(".slide__cards") ?? slide.appendChild(Object.assign(document.createElement("div"), { className: "slide__cards" }));
    box.querySelector(".pcp-legend")?.remove();
    const k = 1920 / el.closest(".slide").getBoundingClientRect().width;
    const lh = FS.legend * 1.55;
    const svg = d3.select(box).insert("svg", o.below ? null : ":first-child").attr("class", "pcp-legend")
      .attr("viewBox", `0 0 ${Math.round(box.clientWidth * k)} ${Math.ceil(items.length * lh)}`).attr("width", "100%")
      .attr("font-family", FoKTheme.font).attr("fill", C.text);
    legend(svg, items.map((it) => ({ ...it, textColor: it.textColor ?? it.color })), 0, lh / 2, { vertical: true, lineHeight: lh });
  }

  // 6 — energy intensity and main energy carrier
  // Carriers as named in energie_skladba.csv (palivo), in stacking order.
  const CARRIERS = [
    ["Elektřina", "#0d80d8"],
    ["Zemní plyn", "#fab519"],
    ["Uhlí a koks", "#3a3a45"],
    ["Koksárenský a vysokopecní plyn", "#8a949c"],
    ["Ostatní ropné produkty", "#9a7350"],
    ["Teplo", "#997bb0"],
    ["Biomasa", "#00aa95"],
    ["Odpady", "#f3a65a"],
  ];
  const DARK_CARRIERS = ["#0d80d8", "#3a3a45", "#9a7350", "#997bb0", "#00aa95"];
  const CARRIER_SHORT = { "Zemní plyn": "plyn", "Ostatní ropné produkty": "ropné prod.", "Koksárenský a vysokopecní plyn": "koksárenský plyn" };

  // Intensity and main carrier from energie_narocnost (energy use only), the
  // mix from energie_skladba (gross use without naphtha feedstock).
  async function energyRows() {
    const [intensity, mix] = await Promise.all([sheet("energie_narocnost"), sheet("energie_skladba")]);
    return intensity.map((d) => {
      const own = mix.filter((m) => m.nace === d.nace);
      return {
        nace: d.nace, name: d.obor, tj: +d.tj_na_mil_eur,
        shares: CARRIERS.map(([name]) => +(own.find((m) => m.palivo === name)?.podil ?? 0)),
        main: CARRIER_SHORT[d.hlavni_palivo] || d.hlavni_palivo.toLowerCase(), mainShare: +d.hlavni_podil,
      };
    }).sort((a, b) => b.tj - a.tj);
  }

  // In kWh per euro: TJ per million euro / 3.6.
  // callouts: slide 12A, the slide's notes (chart-notes "hute", "auta") with
  // arrows to the two bars instead of the key.
  async function energyChart(el, callouts) {
    const data = (await energyRows()).map((d) => ({ ...d, kwh: d.tj / 3.6 }));
    const { svg, W, H } = canvas(el);
    const lw = LW;
    const y = rows(data.length, 0, H);
    const x = d3.scaleLinear().domain([0, 20]).range([lw, W - 110]);
    data.forEach((d, i) => {
      const cy = y(i) + y.bandwidth() / 2;
      txt(svg, 0, cy, d.name);
      rect(svg, x(0), x(d.kwh), y(i), y.bandwidth(), groupColor(d.nace));
      txt(svg, x(d.kwh) + 10, cy, fmt(d.kwh, d.kwh >= 10 ? 0 : d.kwh < 1 ? 2 : 1) + (i ? "" : " kWh/€"), { size: FS.value });
    });
    if (!callouts) {
      cardsKey(el, GROUPS.map((b, i) => ({ label: b.label, color: b.color, textColor: GROUP_KEYS[i] === "other" ? C.grey : b.color })), { below: true });
      return;
    }
    // The notes point at the foot of Hutě's bar and past Automobily's value;
    // where they sit is NOTES "energie-popisky:hute" / ":auta". A bold run
    // naming a group is in its colour.
    const notes = chartNotes(el);
    const bw = y.bandwidth();
    const groupOf = (run) => GROUPS.find((g) => g.label.toLowerCase() === run.toLowerCase())?.color;
    const o = { size: FS.small + 2, textColor: C.text, colorOf: groupOf };
    rowNote(svg, "energie-popisky:hute", x(13), y(0) + bw, 4, notes.hute || "", W, C.text, o);
    const a = data.findIndex((d) => d.nace === "C29");
    rowNote(svg, "energie-popisky:auta", x(data[a].kwh) + 70, y(a) + bw / 2, 4, notes.auta || "", W, C.core, { size: FS.small + 2 });
  }
  CHARTS.energie = (el) => energyChart(el, false);
  CHARTS["energie-popisky"] = (el) => energyChart(el, true);

  // Energy and ETS costs as % of total costs (deck S19), three columns on one
  // scale: direct allowances (net, steel at the best estimate), allowances in
  // the price of grid electricity (the compensation hatched: paid, refunded
  // by the state), the rest of energy purchases. Each column's title and
  // values in its colour; the slide's title takes two of them (.pcp-c-*).
  const ETS_COST = { direct: "#244b6d", indirect: "#3492c2", rest: "#eda04d" };
  const ETS_ZERO = "#9aa3ab";
  async function etsCosts() {
    const raw = await sheet("naklady_ets");
    return raw.map((d) => ({
      nace: d.nace, name: d.nace === "C" ? "Průmysl celkem" : d.obor,
      indirect: +d.nepr_ets, gross: +d.nepr_ets_pred_kompenzaci, rest: +d.energie - +d.nepr_ets_pred_kompenzaci,
      direct: num(d.nace === "C24" ? d.prime_ets_nejlepsi : d.prime_ets),
    })).sort((a, b) => (a.nace === "C") - (b.nace === "C") || b.rest + b.gross - (a.rest + a.gross));
  }
  const ETS_MARKS = { C24: "²", C20: "¹" };
  // Průmysl celkem (sorted last) set apart by a gap instead of a line.
  function etsRows(n, top, H) {
    const totalGap = 36;
    const band = rows(n, top, H - totalGap, 0.22);
    return { y: (i) => band(i) + (i === n - 1 ? totalGap : 0), bw: band.bandwidth() };
  }
  const etsTitle = (svg, x, lines_, color, anchor) => lines(svg, x, 12, lines_, { size: FS.small, weight: 500, lh: 1.1, color, top: true, anchor });
  // grouped (19C): the branches under the headings of slide 8A, each group
  // sorted as in 19A; a heading takes a row.
  async function etsTable(el, grouped) {
    let data = await etsCosts();
    const heads = [];
    if (grouped) {
      const total = data[data.length - 1];
      data = byGroup(data.slice(0, -1)).flatMap((b) => { heads.push(b); return [b, ...b.items]; }).concat([total]);
    }
    const { svg, W, H } = canvas(el);
    const lw = LW;
    const head = 70;
    const { y, bw } = etsRows(data.length, head, H);
    const comp = hatch(svg, "white", ETS_COST.indirect);
    const cols = [
      { key: "direct", title: ["Povolenky", "přímo"], domain: [-0.5, 2] },
      { key: "indirect", title: ["Povolenky", "v ceně elektřiny"], domain: [0, 2] },
      { key: "rest", title: ["Ostatní náklady", "na energie"], domain: [0, 15] },
    ];
    // One scale for all three: a percentage point is equally long everywhere.
    const gap = OPT.etsGap;
    const unit = (W - lw - 20 - gap * cols.length) / d3.sum(cols, (c) => c.domain[1] - c.domain[0]);
    let x0 = lw + 10;
    cols.forEach((c) => {
      const color = ETS_COST[c.key];
      const x = d3.scaleLinear().domain(c.domain).range([x0, x0 + unit * (c.domain[1] - c.domain[0])]);
      x0 += unit * (c.domain[1] - c.domain[0]) + gap;
      etsTitle(svg, x(0), c.title, color);
      data.forEach((d, i) => {
        if (heads.includes(d)) return;
        const v = d[c.key];
        const cy = y(i) + bw / 2;
        if (v == null) return txt(svg, x(0) + 10, cy, "—", { size: FS.value, color: C.light });
        const tip = c.key === "indirect"
          ? () => `<strong>${d.name}</strong><br>Povolenky v ceně elektřiny: ${pct(d.gross, 1)} nákladů<br>z toho kompenzace: ${pct(d.gross - v, 1)}`
          : () => `<strong>${d.name}</strong><br>${c.title.join(" ")}: ${pct(v, 1)} nákladů`;
        rect(svg, x(0), x(v), y(i), bw, color).call(hover, tip);
        let end = Math.max(0, v);
        if (c.key === "indirect" && d.gross > v) {
          rect(svg, x(v), x(d.gross), y(i), bw, comp).call(hover, tip);
          end = d.gross;
        }
        const zero = +v.toFixed(1) === 0 && c.key === "direct";
        const s = (c.key === "direct" ? (zero ? fmt(0, 1) : sgn(v, 1)) : fmt(c.key === "indirect" ? d.gross : v, 1)) + " %" + (c.key === "direct" ? ETS_MARKS[d.nace] || "" : "");
        txt(svg, x(end) + 10, cy, s, { size: FS.value, bold: d.nace === "C", color: zero ? ETS_ZERO : color });
      });
    });
    data.forEach((d, i) => {
      if (heads.includes(d)) txt(svg, 0, y(i) + bw / 2, d.label, { bold: true, color: d.color === C.other ? C.grey : d.color });
      else txt(svg, 0, y(i) + bw / 2, d.name, { bold: d.nace === "C" });
    });
  }
  CHARTS["naklady-ets"] = (el) => etsTable(el, false);
  CHARTS["naklady-ets-c"] = (el) => etsTable(el, true);

  // Deck S19B: the same as one bar per branch from a zero line in the middle:
  // the allowances to the left (direct, in electricity, its compensation
  // hatched), the rest of energy to the right.
  CHARTS["naklady-ets-b"] = async (el) => {
    const data = await etsCosts();
    const { svg, W, H } = canvas(el);
    const lw = LW;
    const head = 100;
    const { y, bw } = etsRows(data.length, head, H);
    const comp = hatch(svg, "white", ETS_COST.indirect);
    const left = (d) => Math.max(0, d.direct ?? 0) + d.gross;
    const [lmax, rmax] = [d3.max(data, left), d3.max(data, (d) => d.rest)];
    const room = 80; // a value's label beyond each end
    const unit = (W - lw - 2 * room) / (lmax + rmax);
    const x0 = lw + room + unit * lmax;
    const x = (v) => x0 + unit * v;
    vline(svg, x0, head - 10, H, { color: C.grey });
    etsTitle(svg, x0 + 12, ["Ostatní náklady", "na energie"], ETS_COST.rest);
    [["Povolenky přímo", ETS_COST.direct], ["Povolenky v ceně elektřiny", ETS_COST.indirect], ["z toho kompenzace", comp]].forEach(([label, fill], k) => {
      const cy = 8 + k * FS.small * 1.3 + FS.small / 2;
      svg.append("rect").attr("x", x0 - 30).attr("y", cy - 9).attr("width", 18).attr("height", 18).attr("fill", fill);
      txt(svg, x0 - 40, cy, label, { anchor: "end", size: FS.small, weight: 500, color: k === 2 ? ETS_COST.indirect : fill });
    });
    data.forEach((d, i) => {
      const cy = y(i) + bw / 2;
      const strong = d.nace === "C";
      txt(svg, 0, cy, d.name, { bold: strong });
      const tip = () => `<strong>${d.name}</strong><br>Povolenky přímo: ${d.direct == null ? "—" : sgn(d.direct, 1) + " %"}`
        + `<br>Povolenky v ceně elektřiny: ${pct(d.gross, 1)}<br>z toho kompenzace: ${pct(d.gross - d.indirect, 1)}<br>Ostatní náklady na energie: ${pct(d.rest, 1)}`;
      // Leftwards from zero: direct, in electricity paid, compensation.
      let at = 0;
      [[Math.max(0, d.direct ?? 0), ETS_COST.direct], [d.indirect, ETS_COST.indirect], [d.gross - d.indirect, comp]].forEach(([v, fill]) => {
        rect(svg, x(-at - v), x(-at), y(i), bw, fill).call(hover, tip);
        at += v;
      });
      txt(svg, x(-at) - 10, cy, pct(at, 1) + (ETS_MARKS[d.nace] || ""), { anchor: "end", size: FS.value, bold: strong, color: ETS_COST.direct });
      rect(svg, x0, x(d.rest), y(i), bw, ETS_COST.rest).call(hover, tip);
      txt(svg, x(d.rest) + 10, cy, pct(d.rest, 1), { size: FS.value, bold: strong, color: ETS_COST.rest });
    });
  };

  const label = (name, values) => `${name} ${sgn(change(values.map((p) => p.v)))} %`;

  CHARTS["auta-vyroba"] = async (el) => {
    const d = (await sheet("vyroba_index")).filter((r) => r.nace === "C29");
    const of = (zeme) => d.filter((r) => r.zeme === zeme).map((r) => ({ year: +r.rok, v: +r.index }));
    const de = of("DE");
    // Vývoz aut a dílů (HS 87) z Česka do Německa ve stálých cenách (data-analysis 16_vyvoz_nemecko.R).
    const vyvoz = (await sheet("nemecko_vyvoz_rocne")).filter((r) => r.skupina_zbozi === "Auta a díly")
      .map((r) => ({ year: +r.rok, v: +r.vyvoz_cz_index }));
    indexChart(el, [
      { name: "Výroba Německo", values: de, color: C.grey, dots: false, label: label("Výroba Německo", de) },
      { name: "Vývoz do Německa", values: vyvoz, color: C.text, dots: false, label: ["Vývoz Česka do", label("Německa", vyvoz)] },
    ], { domain: [65, 155], ticks: [80, 100, 120, 140], right: 250 });
  };

  // Both in current prices from nama_10_a64 (mzdy_produktivita, deck S19).
  CHARTS["auta-prace"] = async (el) => {
    const d = (await sheet("mzdy_produktivita")).filter((r) => r.nace === "C29");
    const cost = d.map((r) => ({ year: +r.rok, v: +r.naklady_prace }));
    const out = d.map((r) => ({ year: +r.rok, v: +r.hph_na_prac }));
    const top = Math.ceil(d3.max(cost, (p) => p.v) / 20) * 20;
    indexChart(el, [
      { name: "Náklady práce na zaměstnance", values: cost, color: C.text, dots: false, label: ["Náklady práce na", label("zaměstnance", cost)] },
      { name: "Přidaná hodnota na pracujícího", values: out, color: C.grey, dots: false, label: ["Přidaná hodnota", label("na pracujícího", out)] },
    ], { domain: [95, top], ticks: d3.range(100, top + 1, 40), right: 230 });
  };
  CHARTS["auta-cina"] = async (el) => {
    const data = (await sheet("dovoz_aut_cina")).map((d) => ({ year: +d.rok, v: +d.dovoz_mld_eur }));
    const { svg, W, H } = canvas(el);
    const m = { top: 30, right: 10, bottom: 52, left: 54 };
    const x = d3.scaleBand().domain(data.map((d) => d.year)).range([m.left, W - m.right]).padding(0.22);
    const y = d3.scaleLinear().domain([0, 16]).range([H - m.bottom, m.top]);
    yAxis(svg, y, m.left, W - m.left - m.right, { ticks: [0, 5, 10, 15] });
    xAxis(svg, x, H - m.bottom, { format: (v) => String(v).slice(2) });
    data.forEach((d) => {
      rect(svg, x(d.year), x(d.year) + x.bandwidth(), y(d.v), y(0) - y(d.v), C.grey)
        .call(hover, () => `<strong>${d.year}</strong><br>${fmt(d.v, 1)} mld. €`);
      if (d === data[0] || d === data[data.length - 1]) txt(svg, x(d.year) + x.bandwidth() / 2, y(d.v) - 16, fmt(d.v, 1), { anchor: "middle", size: FS.small });
    });
  };

  // 29 — appendix: energy mix. The copy (-2) colours the carriers by fuel
  // family and shows the intensity in grey on a linear axis.
  // Given: elektřina, uhlí, ropa, plyn, biomasa; the rest is a guess. Keyed by
  // the legend label, so the ?dev=1 pickers can name them.
  const ENERGY_2 = {
    "Elektřina": "#0994c4",
    "Zemní plyn": "#e57473",
    "Uhlí a koks": "#923255",
    "Koksárenský a vysokopecní plyn": "#b98a9b",
    "Ostatní ropné produkty": "#cb435c",
    "Teplo": "#997bb0",
    "Biomasa": "#d1ae7f",
    "Odpady": "#f3a65a",
    "Energetická náročnost": "#8a949c",
  };
  const energyMix = (plain) => async (el) => {
    const data = await energyRows();
    const { svg, W, H } = canvas(el);
    const lw = LW;
    const legendH = plain ? 150 : 90;
    const y = rows(data.length, 40, H - legendH, 0.22);
    const bw = y.bandwidth();
    const colors = CARRIERS.map(([name, color]) => (plain ? ENERGY_2[name] : color));
    // The copy is a wide slide: the mix keeps the 4/5 width of the others
    // (_slides.scss) and the intensity runs on to the right edge.
    const Wm = plain ? W * 0.8 : W;
    const xm = d3.scaleLinear().domain([0, 100]).range([lw + 10, lw + 0.66 * (Wm - lw)]);
    const xi = (plain ? d3.scaleLinear().domain([0, 70]) : d3.scaleLog().domain([0.5, 150])).range([lw + 0.74 * (Wm - lw), W - 50]);
    const x0 = xi.domain()[0];
    txt(svg, xm(0), 10, "Skladba užité energie (%)", { size: FS.small, color: C.grey });
    // The copy's unit goes under its axis: the header alone has to fit the
    // canvas, or the downloaded SVG cuts it off.
    txt(svg, xi(x0), 10, "Energetická náročnost" + (plain ? "" : " (TJ na mil. € HPH, log.)"), { size: FS.small, color: C.grey });
    if (plain) {
      const ay = y.range()[1];
      xAxis(svg, xi, ay, { ticks: d3.range(0, 71, 10), format: (v) => fmt(v), grid: ay - 30 });
      txt(svg, (xi.range()[0] + xi.range()[1]) / 2, ay + 56, "TJ na mil. € HPH", { anchor: "middle", size: FS.small, color: C.grey });
    }
    data.forEach((d, i) => {
      const cy = y(i) + bw / 2;
      txt(svg, lw - 14, cy, d.name, { anchor: "end", size: FS.small + 1 });
      let acc = 0;
      d.shares.forEach((s, k) => {
        const name = CARRIERS[k][0];
        const color = colors[k];
        rect(svg, xm(acc), xm(acc + s), y(i), bw, color)
          .call(hover, () => `<strong>${d.name}</strong><br>${name}: ${pct(s, 1)}`);
        // The copy's colours can be anything (?dev=1), so it reads lightness.
        const dark = plain ? d3.lab(color).l < 60 : DARK_CARRIERS.includes(color);
        if (s >= 14) txt(svg, xm(acc + s / 2), cy, fmt(s), { anchor: "middle", size: FS.small - 2, color: dark ? "white" : C.text });
        acc += s;
      });
      rect(svg, xi(x0), xi(d.tj), y(i), bw, plain ? ENERGY_2["Energetická náročnost"] : groupColor(d.nace));
      txt(svg, xi(d.tj) + 8, cy, fmtTJ(d.tj), { size: FS.small });
    });
    legend(svg, CARRIERS.map(([name], k) => ({ label: name, color: colors[k] })), 20, H - 62,
      { columns: 5, columnWidths: [270, 200, 200, 360], size: FS.small, lineHeight: 36 });
  };
  CHARTS["priloha-energie"] = energyMix(true); // dataviz fuel colours, as slide 13
  // Voronoi treemap of value added 2025 filling the chart's box, cells grouped by the
  // deck's three groups (thick white borders between groups): grey first,
  // then the same layout in the groups' colours. A fixed seed keeps the
  // layout the same on both slides and on every load.
  function seeded(seed) {
    return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  }
  const voronoiLayout = (() => {
    let layout;
    return async (W, H) => {
      if (layout && layout.W === W && layout.H === H) return layout.root;
      const data = (await sheet("obory_2025"))
        .map((d) => ({ nace: d.nace, name: d.obor, share: +d.podil_hph, emp: +d.pracujici_tis }));
      const groups = d3.groups(data, (d) => group(d.nace)).map(([key, children]) => ({ key, children }));
      const root = d3.hierarchy({ children: groups }).sum((d) => d.share || 0);
      // Marcel's sketch: export core across the top, the rest bottom left,
      // energy-intensive bottom right. The three meet at J; the borders run to
      // L on the left edge, R on the right edge and B on the bottom edge. J's
      // depth sets the energy's area, L's depth the rest's (both areas are
      // linear in them, so two probes solve each); every region stays convex.
      const share = (k) => root.children.find((g) => g.data.key === k).value / root.value;
      const JX = 0.68;  // J across: further right = energy narrower and J higher
      const BX = 0.70;  // B along the bottom edge
      const DR = 0.32;  // R sits this much higher than J
      const area = (pts) => Math.abs(d3.polygonArea(pts));
      const solve = (f, target) => 0.3 + ((target - f(0.3)) * 0.6) / (f(0.9) - f(0.3));
      const jy = solve((t) => area([[JX, t], [1, t - DR], [1, 1], [BX, 1]]), share("energy"));
      const ly = solve((t) => area([[0, t], [JX, jy], [BX, 1], [0, 1]]), share("other"));
      const [J, L, R, B] = [[JX * W, jy * H], [0, ly * H], [W, (jy - DR) * H], [BX * W, H]];
      const clips = {
        core: [[0, 0], [W, 0], R, J, L],
        other: [L, J, B, [0, H]],
        energy: [J, R, [W, H], B],
      };
      root.polygon = [[0, 0], [0, H], [W, H], [W, 0]];
      root.children.forEach((g) => d3.voronoiTreemap().clip(clips[g.data.key]).prng(seeded(7))
        .convergenceRatio(0.001).maxIterationCount(200)(g));
      layout = { W, H, root };
      return root;
    };
  })();

  // Slide 6: cells in the colours of the industrial emissions chart (ocel,
  // minerály, chemie, fosilní paliva, F-plyny, potraviny, papír) in a seeded
  // random order; a cell skips the colours of the cells it touches.
  const MOSAIC = ["#0175ab", "#0a3385", "#19ab9c", "#512b5c", "#ab4285", "#f89851", "#f8c552"];
  function mosaicColors(leaves) {
    const rnd = seeded(3);
    // A corner of one cell on an edge of the other (groups share no corners).
    const near = ([px, py], [ax, ay], [bx, by]) => {
      const t = Math.max(0, Math.min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2 || 1)));
      return Math.hypot(px - ax - t * (bx - ax), py - ay - t * (by - ay)) < 4;
    };
    const onEdge = (a, b) => a.polygon.some((pt) => b.polygon.some((q, k) => near(pt, q, b.polygon[(k + 1) % b.polygon.length])));
    const touch = (a, b) => onEdge(a, b) || onEdge(b, a);
    const out = [];
    leaves.forEach((leaf, i) => {
      const used = out.filter((c, j) => touch(leaf, leaves[j]));
      const free = d3.shuffler(rnd)(MOSAIC.slice()).filter((c) => !used.includes(c));
      out.push(free[0] || MOSAIC[i % MOSAIC.length]);
    });
    return out;
  }
  const voronoi = (coloured) => async (el) => {
    const { svg, W, H } = canvas(el);
    const root = await voronoiLayout(W, H);
    const path = (d) => "M" + d.polygon.join("L") + "Z";
    const mosaic = mosaicColors(root.leaves());
    const fillOf = (d, i) => (coloured ? groupColor(d.nace) : mosaic[i]);
    root.leaves().forEach((leaf, i) => {
      const d = leaf.data;
      const fill = fillOf(d, i);
      svg.append("path").attr("d", path(leaf)).attr("fill", fill)
        .attr("stroke", "white").attr("stroke-width", 2).attr("stroke-linejoin", "round")
        .call(hover, () => `<strong>${d.name}</strong><br>${pct(d.share, 1)} HPH průmyslu<br>${fmt(d.emp)} tis. pracujících`);
    });
    if (coloured) root.children.forEach((g) => svg.append("path").attr("d", path(g))
      .attr("fill", "none").attr("stroke", "white").attr("stroke-width", 7).attr("stroke-linejoin", "round"));
    const g = svg.append("g").attr("pointer-events", "none");
    root.leaves().forEach((leaf, i) => {
      const d = leaf.data;
      const fill = fillOf(d, i);
      let [cx, cy] = d3.polygonCentroid(leaf.polygon);
      const area = Math.abs(d3.polygonArea(leaf.polygon));
      const size = 20;
      const words = d.name.split(" ");
      const cellW = d3.max(leaf.polygon, (q) => q[0]) - d3.min(leaf.polygon, (q) => q[0]);
      const name = words.length > 1 && d.name.length * size * 0.55 > Math.min(Math.sqrt(area), cellW) * 0.9
        ? [words.slice(0, Math.ceil(words.length / 2)).join(" "), words.slice(Math.ceil(words.length / 2)).join(" ")]
        : [d.name];
      // Thin cells on the edge: keep the label inside the canvas (width estimated).
      const half = (d3.max(name, (t) => t.length) * size * 0.55) / 2 + 8;
      cx = Math.max(half, Math.min(W - half, cx));
      const list = name.map((t) => [t, { bold: true }]).concat(area > 5000 ? [[pct(d.share, 1)]] : []);
      lines(g, cx, cy, list.map(([t, o]) => [[t, o || {}]]), { anchor: "middle", size, color: "white" });
    });
  };
  CHARTS["treemap-sedy"] = voronoi(false);
  CHARTS["treemap-barevny"] = voronoi(true);

  // Slide 9: slide 8's rows with Germany's change next to Czechia's.
  CHARTS["cz-de"] = async (el) => {
    const data = (await sheet("hph_zmena_docasne"))
      .map((d) => ({ nace: d.nace, name: d.obor, v: +d.cz_2015_2024_pct, de: +d.de_2015_2024_pct }))
      .sort((a, b) => b.v - a.v);
    changeRows(el, data, { de: true });
  };

  // Energy mix of the four energy-intensive branches and the export core,
  // energie_mix_docasne (Ondráš, 2023); the other branches only a note (they
  // differ too much to average). Carriers in eight colour groups, each carrier
  // its own segment; key at the side (cardsKey).
  // Colours: the fuels of faktaoklimatu/dataviz (tokens/roles.yml).
  const MIX = [
    { name: "Uhlí, koks a koksárenské plyny", color: "#923255",
      parts: ["Černé uhlí (pro koksovny)", "Černé uhlí", "Hnědé uhlí", "Koks", "Koksárenský a vysokopecní plyn"] },
    { name: "Ropa a pohonné hmoty", color: "#cb435c", parts: ["Ropné suroviny", "LPG a rafinérský plyn", "Pohonné hmoty"] },
    { name: "Zemní plyn", color: "#e57473" },
    { name: "Elektřina", color: "#0994c4" },
    { name: "Teplo", color: "#997bb0" },
    { name: "Biomasa", color: "#d1ae7f" },
    { name: "Odpady", color: "#f3a65a" },
    { name: "Ostatní", color: "#eceef0", stroke: "#c4cad0" },
  ];
  const mixGroup = (zdroj) => MIX.findIndex((c) => (c.parts || []).concat(c.name).includes(zdroj));
  // A bold run of a note that names a fuel (or part of its name) in its colour.
  const fuelColor = (run) => {
    const r = run.toLowerCase();
    return MIX.slice(0, 5).find((c) => { const n = c.name.toLowerCase(); return r.includes(n) || n.includes(r); })?.color;
  };
  // Slides 13, 15A and 15B: the same five branches in two groups, each under
  // its heading, at the same heights on all three, so flipping between them
  // changes only the bars. Draws the headings and names, returns each row's top.
  const FUEL_ROWS = ["Hutě|a slévárny", "Chemie a|petrochemie", "Papír", "Cement, sklo|a keramika", "Automobily,|kovovýroba…"];
  const FUEL_GROUPS = { 0: "Energeticky náročné obory", 4: "Strojírenské exportní jádro" };
  const FUEL_BAR = 58;
  const FUEL_X = 214;
  const FUEL_KEY = MIX.slice(0, 5).map((c) => ({ label: c.name, color: c.color }));
  const groupHead = (svg, y, text) => txt(svg, 0, y, text.toUpperCase(), { size: FS.small }).attr("letter-spacing", 1);
  // 15A and 15B: the bars as thick as the height allows (two group heads, the
  // gap between the groups and four gaps between the five rows).
  const fullBar = (H) => (H - 2 * 54 - (OPT.mixGroupGap - OPT.mixGap) - 4 * OPT.mixGap) / 5;
  function fuelRows(svg, bar = FUEL_BAR) {
    let y = 0;
    return FUEL_ROWS.map((label, i) => {
      if (FUEL_GROUPS[i]) {
        if (i) y += OPT.mixGroupGap - OPT.mixGap;
        groupHead(svg, y + 14, FUEL_GROUPS[i]);
        y += 54;
      }
      lines(svg, 0, y + bar / 2, label.split("|"), { bold: true });
      y += bar + OPT.mixGap;
      return y - bar - OPT.mixGap;
    });
  }
  const MIX_ROWS = ["C24", "C19-20", "C17", "C23", "jadro"];
  CHARTS["mix-paliv"] = async (el) => {
    const raw = await sheet("energie_mix_docasne");
    const data = MIX_ROWS.map((radek) => raw.filter((r) => r.radek === radek)
      // In group order, within a group as the file lists them.
      .map((r) => ({ zdroj: r.zdroj, k: mixGroup(r.zdroj), v: +r.podil })).sort((a, b) => a.k - b.k));
    const { svg, W } = canvas(el);
    const tops = fuelRows(svg);
    const x = d3.scaleLinear().domain([0, 100]).range([FUEL_X, W - 160]);
    data.forEach((rows, i) => {
      const y = tops[i], cy = y + FUEL_BAR / 2;
      const name = FUEL_ROWS[i].replace("|", " ");
      // Coal, coke and coke-oven gases as one segment; the other carriers each their own.
      const parts = d3.groups(rows, (p) => (p.k === 0 ? "coal" : p.zdroj))
        .map(([, ps]) => ({ zdroj: ps.length > 1 ? MIX[0].name : ps[0].zdroj, k: ps[0].k, v: d3.sum(ps, (p) => p.v) }));
      let acc = 0;
      parts.forEach((p) => {
        const c = MIX[p.k];
        rect(svg, x(acc), x(acc + p.v), y, FUEL_BAR, c.color).attr("stroke", "white").attr("stroke-width", 2)
          .call(hover, () => `<strong>${name}</strong><br>${p.zdroj}: ${pct(p.v)}`);
        if (p.v >= 7) txt(svg, x(acc + p.v / 2), cy, pct(p.v), { anchor: "middle", size: FS.small, color: d3.lab(c.color).l < 60 ? "white" : C.text });
        acc += p.v;
      });
    });
    // The slide's notes (chart-notes): "jadro" under the export core, "ostatni"
    // below it under its own heading.
    const notes = chartNotes(el);
    const lh = FS.small * 1.3;
    const w = x(100) - x(0);
    const core = richWrap(svg, notes.jadro || "", w, FS.small, fuelColor);
    const jy = tops[4] + FUEL_BAR + 26;
    core.forEach((line, j) => txt(svg, x(0), jy + j * lh, line, { size: FS.small }));
    const other = richWrap(svg, notes.ostatni || "", w, FS.small, fuelColor);
    const oy = jy + core.length * lh + OPT.mixGroupGap;
    groupHead(svg, oy, "Ostatní obory");
    other.forEach((line, j) => txt(svg, x(0), oy + j * lh, line, { size: FS.small }));
    cardsKey(el, MIX.map((c) => ({ label: c.name, color: c.color, stroke: c.stroke, textColor: c.stroke ? C.grey : undefined })));
  };

  const FUEL = { coal: MIX[0].color, oil: MIX[1].color, gas: MIX[2].color, power: MIX[3].color, heat: MIX[4].color };

  const PRICE_COLOR = { "Černé uhlí": FUEL.coal, Ropa: FUEL.oil, "Zemní plyn v EU": FUEL.gas, "Zemní plyn v USA": FUEL.gas, "Elektřina v Česku": FUEL.power };
  // A square bracket after faktaoklimatu/dataviz (dataviz.bracket): the spine
  // at `at` from `from` to `to`, its ends turned `depth` back towards what it
  // groups; side "top" (a horizontal run) or "right" (a vertical one).
  function bracket(g, from, to, at, side, color, depth = 14) {
    const p = (along, across) => (side === "top" ? [along, across] : [across, along]);
    const back = side === "top" ? depth : -depth;
    g.append("path").attr("d", `M${p(from, at + back)}L${p(from, at)}L${p(to, at)}L${p(to, at + back)}`)
      .attr("fill", "none").attr("stroke", color).attr("stroke-width", 3);
  }
  // Texts of a chart's notes from the slide (slide.html, chart-notes), as in
  // faktaoklimatu/dataviz (frame.parseTexts): data-notes="id: text; id: text",
  // **bold** inside, | for a new line.
  const chartNotes = (el) => Object.fromEntries((el.dataset.notes ?? "").split(";")
    .map((item) => item.match(/^\s*([^:]+?)\s*:\s*(.*?)\s*$/s)).filter(Boolean).map(([, key, text]) => [key, text]));
  // A note's text wrapped to width w: lines of [string, { bold }] runs for txt().
  // Each line knows its whole text (src), so ?dev=1 edits the note, not the line.
  // colorOf(run): a colour for a bold run, if any.
  function richWrap(g, text, w, size, colorOf) {
    const src = text;
    text = edited(g, text) ?? text;
    const t = g.append("text").attr("font-size", size);
    const width = (line) => {
      t.selectAll("tspan").remove();
      line.forEach(([str, o]) => t.append("tspan").attr("font-weight", o.bold ? 700 : null).text(str));
      return t.node().getComputedTextLength();
    };
    const out = [];
    text.split("|").forEach((para) => {
      // Words with their weight and whether a space comes before them ("**nezměnila**." has none).
      const words = [];
      let gap = false; // the run before ended in a space
      para.split("**").forEach((run, k) => {
        const color = k % 2 === 1 && colorOf ? colorOf(run.trim()) : undefined;
        for (const [, space, word] of run.matchAll(/(\s*)(\S+)/g)) {
          words.push([word, { bold: k % 2 === 1, color }, !!space || gap || !words.length]);
          gap = false;
        }
        gap = gap || /\s$/.test(run);
      });
      let line = [];
      words.forEach(([word, o, space]) => {
        const next = line.concat([[(line.length && space ? " " : "") + word, o]]);
        if (line.length && space && width(next) > w) {
          // A one-letter preposition or conjunction (v, o, a …) goes down with the next word.
          const lone = line.length > 1 && /^\s?[aikosuvzAIKOSUVZ]$/.test(line[line.length - 1][0]) ? line.pop() : null;
          out.push(line);
          line = lone ? [[lone[0].trim(), lone[1]], [" " + word, o]] : [[word, o]];
        } else line = next;
      });
      out.push(line);
    });
    t.remove();
    out.forEach((line) => { line.src = src; });
    return out;
  }

  // Wholesale price of a MWh by fuel, 2025 (light) and 2026, each value above
  // its bar in the bar's colour; in electricity the allowance hatched white and
  // bracketed. The bars take the left three quarters, the notes the rest.
  // order: the fuels left to right (default as in the data). Electricity
  // first (14B) leaves a band after it for the allowance bracket and puts
  // its note in the right column.
  async function priceBars(el, order) {
    const raw = await sheet("ceny_energie_docasne");
    const fuels = order || [...new Set(raw.map((d) => d.palivo))];
    const years = [...new Set(raw.map((d) => d.rok))];
    const source = Object.fromEntries(raw.map((d) => [d.palivo, d.zdroj]));
    const { svg, W, H } = canvas(el);
    const base = H - 116;
    const plotW = Math.round(W * 0.74);
    const powerFirst = fuels[0] === "Elektřina v Česku";
    const x = d3.scaleBand().domain(powerFirst ? [fuels[0], "", ...fuels.slice(1)] : fuels).range([0, plotW]).paddingInner(0.25);
    const xy = d3.scaleBand().domain(years).range([0, x.bandwidth()]).paddingInner(0.1);
    const y = d3.scaleLinear().domain([0, d3.max(raw, (d) => +d.cena_eur_mwh)]).range([base, 50]);
    const light = (c) => d3.interpolateRgb(c, "white")(0.45);
    raw.forEach((d) => {
      const bx = x(d.palivo) + xy(d.rok);
      const bw = xy.bandwidth();
      const v = +d.cena_eur_mwh;
      const color = d.rok === years[0] ? light(PRICE_COLOR[d.palivo]) : PRICE_COLOR[d.palivo];
      const allow = num(d.z_toho_povolenka_eur_mwh);
      const tip = () => `<strong>${d.palivo} ${d.rok}</strong><br>${fmt(v)} €/MWh` + (allow ? `<br>z toho povolenka ${fmt(allow)} €/MWh` : "");
      rect(svg, bx, bx + bw, y(v), base - y(v), color).call(hover, tip);
      if (allow) rect(svg, bx, bx + bw, y(v), y(v - allow) - y(v), hatch(svg, "white", color)).call(hover, tip);
      // The unit once, at electricity's newer bar.
      const unit = d.rok === years[1] && d.palivo === "Elektřina v Česku";
      txt(svg, bx + (unit ? 0 : bw / 2), y(v) - 22, unit ? [[fmt(v)], [" €/MWh", { size: FS.small }]] : fmt(v),
        { anchor: unit ? "start" : "middle", size: FS.value + 4, bold: true, color });
      txt(svg, bx + bw / 2, base + 24, d.rok, { anchor: "middle", size: FS.small, color: C.grey });
    });
    fuels.forEach((f) => {
      txt(svg, x(f), base + 66, f, { bold: true });
      if (source[f]) txt(svg, x(f), base + 96, source[f], { size: FS.small, color: C.grey });
    });

    const size = FS.small + 4;
    const lh = size * 1.3;
    // The notes' texts are the slide's chart-notes: plyn, elektrina, povolenka.
    const notes = chartNotes(el);
    const note = (id, x0, top, w, color) => (notes[id] ? richWrap(svg, notes[id], w, size) : [])
      .forEach((line, i) => txt(svg, x0, top + i * lh, line, { size, color, dy: "0.8em" }));

    // Gas: a bracket over the EU and US pairs, the note above it.
    const gasColor = d3.color(FUEL.gas).darker(0.6).formatHex();
    const [g0, g1] = [x("Zemní plyn v EU"), x("Zemní plyn v USA") + x.bandwidth()];
    const gasTop = y(d3.max(raw.filter((d) => d.palivo.startsWith("Zemní plyn")), (d) => +d.cena_eur_mwh)) - 80;
    bracket(svg, g0, g1, gasTop, "top", gasColor);
    const gasLines = notes.plyn ? richWrap(svg, notes.plyn, g1 - g0, size).length : 0;
    note("plyn", g0, gasTop - 26 - gasLines * lh, g1 - g0, gasColor);

    // Electricity: the 2026 allowance bracketed on the right, the note below.
    const el26 = raw.find((d) => d.palivo === "Elektřina v Česku" && d.rok === years[1]);
    const [v, allow] = [+el26.cena_eur_mwh, num(el26.z_toho_povolenka_eur_mwh)];
    const powerColor = d3.color(FUEL.power).darker(0.4).formatHex();
    const bx = x("Elektřina v Česku") + xy(years[1]) + xy.bandwidth() + 24;
    bracket(svg, y(v), y(v - allow), bx, "right", FUEL.power);
    const nx = bx + 40;
    const pw = powerFirst ? x(fuels[1]) - nx - 12 : W - nx;
    const allowLines = notes.povolenka ? richWrap(svg, notes.povolenka, pw, size).length : 0;
    note("povolenka", nx, (y(v) + y(v - allow)) / 2 - (allowLines * lh) / 2, pw, FUEL.power);
    const ex = powerFirst ? plotW + 40 : nx;
    note("elektrina", ex, y(v - allow) + 100, W - ex, powerColor);
  }
  CHARTS["ceny-energie"] = (el) => priceBars(el);
  CHARTS["ceny-energie-b"] = (el) => priceBars(el, ["Elektřina v Česku", "Zemní plyn v EU", "Zemní plyn v USA", "Ropa", "Černé uhlí"]);

  // The same as a dumbbell (storage, after the appendix): 2025 a ring, 2026 a
  // dot in the fuel's colour, an arrow from one to the other.
  CHARTS["ceny-energie-dumbbell"] = async (el) => {
    const raw = await sheet("ceny_energie_docasne");
    const [y0, y1] = [...new Set(raw.map((d) => d.rok))];
    const data = d3.groups(raw, (d) => d.palivo).map(([name, v]) => ({
      name, color: PRICE_COLOR[name],
      a: +v.find((d) => d.rok === y0).cena_eur_mwh, b: +v.find((d) => d.rok === y1).cena_eur_mwh,
      allow: num(v.find((d) => d.rok === y1).z_toho_povolenka_eur_mwh),
    }));
    const { svg, W, H } = canvas(el);
    const lw = 280;
    const r = 13;
    legend(svg, [{ label: y0, color: C.grey, kind: "ring" }, { label: `${y1} (leden–listopad)`, color: C.grey, kind: "dot" }], 0, 14, { size: FS.small });
    const y = d3.scaleBand().domain(d3.range(data.length)).range([80, H - 60]);
    const x = d3.scaleLinear().domain([0, 150]).range([lw, W - 60]);
    hline(svg, H - 50, lw, x(150), { color: C.grey, width: 1.5 });
    d3.range(0, 151, 25).forEach((t) => {
      vline(svg, x(t), 80, H - 50, { color: C.grid, width: 1 });
      txt(svg, x(t), H - 26, String(t), { anchor: "middle", size: FS.tick, color: C.grey });
    });
    txt(svg, x(150), H - 2, "€/MWh", { anchor: "end", size: FS.tick, color: C.grey });
    data.forEach((d, i) => {
      const cy = y(i) + y.bandwidth() / 2;
      const [xa, xb] = [x(d.a), x(d.b)];
      const dir = Math.sign(xb - xa) || 1;
      txt(svg, 0, cy, d.name, { bold: true });
      if (Math.abs(xb - xa) > 2 * r + 12) axisArrow(svg, xa + dir * (r + 4), cy, xb - dir * (r + 6), cy, d.color);
      const tip = () => `<strong>${d.name}</strong><br>${y0}: ${fmt(d.a)} €/MWh<br>${y1}: ${fmt(d.b)} €/MWh`
        + (d.allow ? `<br>z toho povolenka ${fmt(d.allow)} €/MWh` : "");
      svg.append("circle").attr("cx", xa).attr("cy", cy).attr("r", r)
        .attr("fill", "white").attr("stroke", d.color).attr("stroke-width", 4).call(hover, tip);
      svg.append("circle").attr("cx", xb).attr("cy", cy).attr("r", r)
        .attr("fill", d.color).attr("stroke", d.color).attr("stroke-width", 4).call(hover, tip);
      // Each value outside its dot, away from the other one.
      txt(svg, xa - dir * (r + 10), cy, fmt(d.a), { anchor: dir > 0 ? "end" : "start", size: FS.value, color: C.grey });
      txt(svg, xb + dir * (r + 10), cy, fmt(d.b), { anchor: dir > 0 ? "start" : "end", size: FS.value + 4, bold: true });
    });
  };

  // Purchases of fuels and energy in bn CZK (intermediate consumption 2024),
  // the branches of slide 13 (fuelRows), stacked by fuel with the total.
  // BILL: the fuels as nakupy_paliv names them; the key and tips use MIX's names.
  const BILL = [["Uhlí a koks", FUEL.coal], ["Ropné produkty", FUEL.oil], ["Zemní plyn", FUEL.gas], ["Elektřina", FUEL.power], ["Teplo", FUEL.heat]];
  CHARTS["nakupy-paliv"] = async (el) => {
    const raw = await sheet("nakupy_paliv");
    const data = ["C24", "C20", "C17", "C23", "C-export"]
      .map((nace) => BILL.map(([fuel]) => +(raw.find((d) => d.nace === nace && d.palivo === fuel)?.mld_kc ?? 0)));
    const { svg, W, H } = canvas(el);
    const bar = fullBar(H);
    const tops = fuelRows(svg, bar);
    const x = d3.scaleLinear().domain([0, d3.max(data, (v) => d3.sum(v))]).range([FUEL_X, W - 230]);
    data.forEach((values, i) => {
      const cy = tops[i] + bar / 2;
      const name = FUEL_ROWS[i].replace("|", " ");
      let acc = 0;
      values.forEach((v, k) => {
        const color = BILL[k][1];
        rect(svg, x(acc), x(acc + v), tops[i], bar, color)
          .call(hover, () => `<strong>${name}</strong><br>${MIX[k].name}: ${fmt(v, 1)} mld. Kč`);
        if (v >= 2.5) txt(svg, x(acc + v / 2), cy, fmt(v), { anchor: "middle", size: FS.small, color: d3.lab(color).l < 60 ? "white" : C.text });
        acc += v;
      });
      // The unit once, at the first total.
      txt(svg, x(acc) + 12, cy, fmt(acc) + (i ? "" : " mld. Kč"), { size: FS.value + 4, bold: true });
    });
    cardsKey(el, FUEL_KEY);
  };

  // Deck S15B: each branch's bill of 2024 and an estimate at 2026 prices
  // (hatched) in the row of fuelRows, nakupy_paliv_odhad (Ondráš); fuels as in
  // BILL. aligned (15D): taller bars, each fuel in its own column as wide as its
  // largest value, so the growth of one fuel reads across the rows.
  const ODHAD_COLS = ["uhli_koks", "ropne_produkty", "zemni_plyn", "elektrina", "teplo"];
  async function billEstimate(el, aligned) {
    const raw = await sheet("nakupy_paliv_odhad");
    const obory = [...new Set(raw.map((d) => d.obor))];
    const notes = chartNotes(el);
    const { svg, W, H } = canvas(el);
    const bar = aligned ? 100 : fullBar(H);
    const tops = fuelRows(svg, bar);
    const hatched = BILL.map(([, color]) => hatch(svg, "white", color));
    const gap = 6;
    const bh = (bar - gap) / 2;
    const end = W - 300;
    // Where each fuel starts: after the bar's previous fuels, or (aligned) after
    // the widest of each previous fuel's column and a gap.
    const colGap = 16;
    const widest = ODHAD_COLS.map((c) => d3.max(raw, (d) => +d[c]));
    const unit = (end - FUEL_X - (aligned ? colGap * (ODHAD_COLS.length - 1) : 0)) / (aligned ? d3.sum(widest) : d3.max(raw, (d) => +d.celkem));
    const colX = d3.range(ODHAD_COLS.length).map((k) => FUEL_X + unit * d3.sum(widest.slice(0, k)) + colGap * k);
    raw.forEach((d, i) => {
      const est = d.rok !== "2024";
      const by = tops[obory.indexOf(d.obor)] + (est ? bh + gap : 0), cy = by + bh / 2;
      txt(svg, FUEL_X - 10, cy, est ? "2026" : "2024", { anchor: "end", size: FS.small, color: C.grey });
      let acc = FUEL_X;
      ODHAD_COLS.forEach((c, k) => {
        const v = +d[c];
        const x0 = aligned ? colX[k] : acc;
        const tip = () => `<strong>${d.obor} ${est ? "2026 (odhad)" : "2024"}</strong><br>${MIX[k].name}: ${fmt(v, 1)} mld. Kč`;
        rect(svg, x0, x0 + v * unit, by, bh, est ? hatched[k] : BILL[k][1]).call(hover, tip);
        acc = x0 + v * unit;
      });
      // 2024 in mld. Kč on every row, the estimate for 2026 only as its change;
      // the slide's note "papir" after paper's 2024 total.
      const tx = (aligned ? end : acc) + 12;
      if (est) return txt(svg, tx, cy, `+${d.zmena_pct} %`, { bold: true, color: C.grey });
      const total = txt(svg, tx, cy, fmt(+d.celkem) + " mld. Kč", { bold: true });
      if (obory.indexOf(d.obor) === 2 && notes.papir) txt(svg, tx + 10 + total.node().getComputedTextLength(), cy, notes.papir, { color: C.grey });
    });
    cardsKey(el, FUEL_KEY.concat([{ label: "Odhad pro ceny roku 2026", color: hatch(svg, "white", C.grey), textColor: C.grey }]));
  }
  CHARTS["nakupy-odhad"] = (el) => billEstimate(el, false);
  CHARTS["nakupy-odhad-palivo"] = (el) => billEstimate(el, true);

  // Slide 16: how much the branches' total costs grew 2024–2026 because of
  // dearer energy and because of higher wages, and what they paid for
  // allowances in 2025, as a table in three groups: the inputs in grey, each
  // group's result large. mzdy_energie_docasne (Ondráš's table of 2026-12).
  CHARTS["mzdy-energie"] = async (el) => {
    const data = await sheet("mzdy_energie_docasne");
    const { svg, W } = canvas(el);
    const energy = d3.color("#eda04d").darker(0.8).formatHex(); // .pcp-c-energie, dark enough for text
    const groups = [
      { at: 0.2, end: 0.525, title: "Kvůli dražší energii", color: energy },
      { at: 0.55, end: 0.835, title: "Kvůli vyšším mzdám", color: C.text },
      { at: 0.86, end: 1, title: "Povolenky", color: "#244b6d" },
    ];
    const cols = [
      { x: 0.2, head: ["Podíl energie", "na nákladech"], v: (d) => pct(+d.podil_energie, 1) },
      { x: 0.3, head: ["Zdražení", "energie"], v: (d) => `+${fmt(+d.zdrazeni_energie)} %` },
      { x: 0.39, head: ["Celkové náklady", "vzrostly o"], v: (d) => `+${pct(+d.narust_energie, 1)}`, g: 0, sub: (d) => `po zrušení POZE +${pct(+d.narust_energie_poze, 1)}` },
      { x: 0.55, head: ["Podíl mezd", "na nákladech"], v: (d) => pct(+d.podil_mezd, 1) },
      { x: 0.64, head: ["Růst", "mezd"], v: (d) => `+${pct(+d.rust_mezd, 1)}` },
      { x: 0.72, head: ["Celkové náklady", "vzrostly o"], v: (d) => `+${pct(+d.narust_mzdy, 1)}`, g: 1 },
      { x: 0.86, head: ["Přímé náklady", "na povolenky 2025"], v: (d) => pct(+d.povolenky_2025, 1), g: 2 },
    ];
    const head = 120;
    const rowH = 104;
    const big = 50;
    groups.forEach((g, k) => {
      txt(svg, W * g.at, 8, g.title.toUpperCase(), { size: FS.small + 2, bold: true, color: g.color, dy: "0.8em" }).attr("letter-spacing", 1.5);
      if (k) svg.append("line").attr("x1", W * g.at - 20).attr("x2", W * g.at - 20).attr("y1", 0).attr("y2", head + rowH * data.length)
        .attr("stroke", C.light).attr("stroke-width", 1.5);
    });
    cols.forEach((c) => lines(svg, W * c.x, 52, c.head, { size: FS.small, top: true, dy: "0.8em", bold: c.g != null, color: c.g != null ? C.text : C.grey }));
    hline(svg, head, 0, W, { color: C.grey, width: 1.5 });
    data.forEach((d, i) => {
      const cy = head + rowH * (i + 0.5);
      svg.append("circle").attr("cx", 9).attr("cy", cy).attr("r", 9).attr("fill", C[d.skupina]);
      lines(svg, 30, cy, richWrap(svg, d.obor, W * 0.2 - 50, FS.label + 2), { size: FS.label + 2, bold: true });
      cols.forEach((c) => {
        if (c.g == null) return txt(svg, W * c.x, cy, c.v(d), { size: FS.label, color: C.grey });
        const color = c.g === 2 ? C.grey : groups[c.g].color;
        txt(svg, W * c.x, cy - (c.sub ? 10 : 0), c.v(d), { size: big, bold: true, color });
        if (c.sub) txt(svg, W * c.x, cy + big * 0.5, c.sub(d), { size: FS.small - 2, color: C.grey });
      });
      hline(svg, head + rowH * (i + 1), 0, W, { color: C.light, width: 1 });
    });
  };

  // Industrial installations in the EU ETS, 2013–2025, in the look of the ETS
  // overview: Kuba's registry_installations (out/ of his pipeline, the input
  // of povolenky_zdarma) summed by year, for all of industry or one sector.
  async function etsYears(sektor) {
    const rows = (await sheet("registry_installations")).filter((d) => !sektor || d.sektor === sektor);
    return d3.rollups(rows, (v) => ({ e: d3.sum(v, (d) => num(d.verified_em)) / 1e6, a: d3.sum(v, (d) => num(d.free_alloc)) / 1e6 }), (d) => +d.year)
      .map(([year, t]) => ({ year, ...t })).sort((a, b) => a.year - b.year);
  }

  // Deck S15 and S16: the share of emissions covered by free allocation over
  // the last five years as one big number (sum of free allowances / sum of
  // verified emissions), beside (o.side) or above sparklines 2013–2025:
  // emissions as a line, free allocation as steps.
  function etsBig(svg, data, W, H) {
    const last5 = data.slice(-5);
    const share = (d3.sum(last5, (d) => d.a) / d3.sum(last5, (d) => d.e)) * 100;
    const big = 200;
    const [bx, by] = [0, H / 2 - 30];
    txt(svg, bx, by, pct(share), { size: big, bold: true });
    txt(svg, bx, by + big * 0.62, `emisí pokryly povolenky zdarma (${last5[0].year}–${last5[4].year})`, { size: FS.small, color: C.grey });
    const box = { x: W * 0.42, y: by - big * 0.36, w: W * 0.42, h: big * 0.72 };
    const first = data[0].year;
    const lastYear = data[data.length - 1].year;
    const x = d3.scaleLinear().domain([first, lastYear + 1]).range([box.x, box.x + box.w]);
    const y = d3.scaleLinear().domain([0, d3.max(data, (d) => Math.max(d.e, d.a))]).range([box.y + box.h, box.y]);
    hline(svg, y(0), box.x, box.x + box.w, { color: C.light, width: 1.5 });
    const steps = data.concat([{ ...data[data.length - 1], year: lastYear + 1 }]);
    svg.append("path").datum(steps).attr("d", d3.line().curve(d3.curveStepAfter).x((d) => x(d.year)).y((d) => y(d.a)))
      .attr("fill", "none").attr("stroke", ETS.hatch).attr("stroke-width", 4);
    svg.append("path").datum(data).attr("d", d3.line().x((d) => x(d.year + 0.5)).y((d) => y(d.e)))
      .attr("fill", "none").attr("stroke", ETS.emissions).attr("stroke-width", 4);
    const end = data[data.length - 1];
    const [ye, ya] = [y(end.e), y(end.a)];
    const apart = Math.abs(ye - ya) < 26 ? (ye < ya ? -13 : 13) : 0;
    txt(svg, x(lastYear + 1) + 10, ye + apart, "emise", { size: FS.small, color: ETS.emissions, bold: true });
    txt(svg, x(lastYear + 1) + 10, ya - apart, "povolenky zdarma", { size: FS.small, color: ETS.hatch, bold: true });
    [first, lastYear].forEach((yr) => txt(svg, x(yr + 0.5), y(0) + 22, String(yr), { anchor: "middle", size: FS.small - 2, color: C.grey }));
    svg.append("rect").attr("x", box.x).attr("y", box.y).attr("width", box.w).attr("height", box.h).attr("fill", "transparent")
      .call(hover, () => `Průměr ${last5[0].year}–${last5[4].year}: ${pct(share, 1)}<br>${lastYear}: emise ${fmt(end.e, 1)} Mt, zdarma ${fmt(end.a, 1)} Mt`);
  }

  // Deck S15: all industrial installations.
  CHARTS["zdarma-podil"] = async (el) => {
    const { svg, W, H } = canvas(el);
    etsBig(svg, await etsYears(), W, H);
  };

  // The share covered by free allocation as a square: emissions the whole
  // square, the covered part dark at its foot (full above 100 %), the rest
  // light above. Returns a group for its text, in Inter, and the dark part's top.
  function shareSquare(svg, x, y, side, share) {
    const top = y + side * (1 - Math.min(share, 100) / 100);
    rect(svg, x, x + side, y, top - y, ETS.uncovered);
    rect(svg, x, x + side, top, y + side - top, ETS.emissions);
    return { g: svg.append("g").attr("font-family", "Inter, system-ui, sans-serif"), top };
  }
  const lastShare = (data) => {
    const last5 = data.slice(-5);
    return { share: (d3.sum(last5, (d) => d.a) / d3.sum(last5, (d) => d.e)) * 100, from: last5[0].year, to: last5[4].year };
  };

  // Slide 17B: all industry's square, as tall as the text beside it; the
  // label from the slide (chart-notes "popisek").
  CHARTS["zdarma-ctverec"] = async (el) => {
    const slide = el.closest(".slide");
    const side = slide.querySelector(".slide__statement-body").offsetHeight;
    el.style.width = el.style.height = (100 * side) / slide.getBoundingClientRect().width + "cqw";
    const { share } = lastShare(await etsYears());
    const { svg, W } = canvas(el);
    const { g, top } = shareSquare(svg, 0, 0, W, share);
    richWrap(g, chartNotes(el).popisek || "", W - 48, FS.label)
      .forEach((line, i) => txt(g, 24, top + 24 + i * FS.label * 1.25, line, { size: FS.label, color: "white", dy: "0.8em" }));
  };

  // Deck S16: one panel per sector, each on its own scale.
  // EUA 2025: DEHSt auction average (Kuba's 00_setup.R); EUR/CZK: ECB 2025 average.
  const [EUA_LAST, EUR_CZK_LAST] = [73.86, 24.68];
  const ETS_SECTORS = { "zdarma-ocel": "Výroba oceli", "zdarma-cement": "Výroba cementu", "zdarma-sklo": "Sklo a keramika", "zdarma-chemie": "Chemikálie" };
  Object.keys(ETS_SECTORS).forEach((key) => {
    // Slide 18A: the sector's share (last five years) as a big number.
    // Under it the last year: its share and the net payment (emissions over
    // the free allowances) at that year's EUA price, in CZK.
    CHARTS[key] = async (el) => {
      const data = await etsYears(ETS_SECTORS[key]);
      const { share } = lastShare(data);
      const end = data[data.length - 1];
      const net = ((end.e - end.a) * 1e6 * EUA_LAST * EUR_CZK_LAST) / 1e9;
      const { svg, W } = canvas(el);
      txt(svg, 0, FS.etsBig * 0.36, pct(share), { size: FS.etsBig, bold: true, color: ETS.emissions })
        .attr("font-family", "Inter, system-ui, sans-serif");
      const labelY = FS.etsBig * 0.92 + FS.etsBigLabel * 0.5;
      txt(svg, 0, labelY, "povolenek zdarma", { size: FS.etsBigLabel, bold: true, color: ETS.emissions });
      const text = `V roce ${end.year} to bylo **${pct((100 * end.a) / end.e)}**, tzn. čisté platby za povolenky byly **${fmt(net, 1)} mld. Kč**.`;
      richWrap(svg, text, W, FS.small + 2)
        .forEach((line, i) => txt(svg, 0, labelY + FS.etsBigLabel + 16 + i * (FS.small + 2) * 1.3, line, { size: FS.small + 2, color: C.text }));
    };
    // Slide 18B: the sector's square (last five years), its share at the foot,
    // white on the dark part, dark where the dark part is too low for it.
    // Its area by the sector's emissions 2021–2025, the largest sector's
    // square the panel's size, all standing on the panel's foot.
    CHARTS[key + "-ctverec"] = async (el) => {
      const all = await Promise.all(Object.values(ETS_SECTORS).map(etsYears));
      const emissions = all.map((d) => d3.sum(d.slice(-5), (y) => y.e));
      const { share } = lastShare(all[Object.keys(ETS_SECTORS).indexOf(key)]);
      const own = emissions[Object.keys(ETS_SECTORS).indexOf(key)];
      const { svg, W, H } = canvas(el);
      const side = Math.min(W, H) * Math.sqrt(own / d3.max(emissions));
      const sq = shareSquare(svg, 0, H - side, side, share);
      // The share inside when the dark part has room for it, else above the square.
      const fits = H - sq.top >= FS.etsShare + 24 && side >= FS.etsShare * 2.6;
      txt(sq.g, fits ? 24 : 0, fits ? H - 24 : H - side - 16, pct(share), { size: FS.etsShare, bold: true, color: fits ? "white" : ETS.emissions, dy: 0 });
    };
  });

  // Cement plants and the area within 300 km of them: cement travels short.
  const CEMENT_PLANTS = [
    // label: [dx, dy, anchor] from the icon, so the names on the small map keep apart.
    { name: "Čížkovice", lon: 14.03, lat: 50.48, label: [-4, -14, "end"] },
    { name: "Radotín", lon: 14.33, lat: 49.99, label: [-12, 6, "end"] },
    { name: "Prachovice", lon: 15.62, lat: 49.90, label: [6, -14, "start"] },
    { name: "Mokrá", lon: 16.75, lat: 49.22, label: [0, 18, "middle"] },
    { name: "Hranice", lon: 17.73, lat: 49.54, label: [12, 0, "start"] },
  ];
  const NEIGHBOURS = [
    { name: "Německo", lon: 12.0, lat: 50.9 }, { name: "Polsko", lon: 17.3, lat: 51.0 },
    { name: "Rakousko", lon: 15.0, lat: 48.2 }, { name: "Slovensko", lon: 19.0, lat: 48.9 },
  ];
  // A square cut of central Europe with the countries' borders (evropa.json,
  // from platforma-testing's uhelny-phaseout-eu), the area within 300 km of
  // the plants as one shape with a dashed edge, each plant a factory icon.
  CHARTS["cement-mapa"] = async (el) => {
    const geo = await d3.json(DIR + "evropa.json");
    const { svg, W, H } = canvas(el);
    const circles = CEMENT_PLANTS.map((p) => d3.geoCircle().center([p.lon, p.lat]).radius(300 / 111.2)());
    const projection = d3.geoMercator().fitExtent([[4, 4], [W - 4, H - 4]], { type: "FeatureCollection", features: circles.map((c) => ({ type: "Feature", geometry: c })) });
    const path = d3.geoPath(projection);
    const clip = uid("mapa");
    const defs = svg.append("defs");
    defs.append("clipPath").attr("id", clip).append("rect").attr("width", W).attr("height", H);
    const map = svg.append("g").attr("clip-path", `url(#${clip})`);
    map.append("g").selectAll("path").data(geo.features).join("path")
      .attr("d", path).attr("fill", "none").attr("stroke", "#d6d9dc").attr("stroke-width", 1);
    // Czechia's border on top, darker.
    map.append("path").datum(geo.features.find((f) => f.properties.iso2 === "CZ"))
      .attr("d", path).attr("fill", "none").attr("stroke", C.grey).attr("stroke-width", 2);
    // One shape: the circles filled in a group with the opacity, so overlaps do
    // not darken; each circle's edge masked where another circle covers it.
    const area = map.append("g").attr("opacity", 0.14);
    circles.forEach((c) => area.append("path").attr("d", path(c)).attr("fill", C.energyLight));
    circles.forEach((c, i) => {
      const id = uid("kruh");
      const mask = defs.append("mask").attr("id", id).attr("maskUnits", "userSpaceOnUse").attr("width", W).attr("height", H);
      mask.append("rect").attr("width", W).attr("height", H).attr("fill", "white");
      circles.forEach((o, j) => j !== i && mask.append("path").attr("d", path(o)).attr("fill", "black"));
      map.append("path").attr("d", path(c)).attr("fill", "none").attr("stroke", C.energy).attr("stroke-width", 1.25)
        .attr("stroke-opacity", 0.6).attr("stroke-dasharray", "5 5").attr("mask", `url(#${id})`);
    });
    CEMENT_PLANTS.forEach((p) => {
      const [px, py] = projection([p.lon, p.lat]);
      icon(svg, INDUSTRY, px, py, 15, C.energy);
      const [dx, dy, anchor] = p.label;
      txt(svg, px + dx * 1.2, py + dy * 1.2, p.name, { anchor, size: FS.small - 3, color: C.grey });
    });
  };

  // S21: steel types by estimated EU consumption, a treemap in slide 7's style:
  // one colour, white borders, white text from the top left; the Czech maker
  // in bold, the others lighter. Text sizes are FS.steel* (the ?dev=1 panel).
  const STEEL = {
    color: "#0175ab", // made in Czechia
    other: "#7d929c",
    // The tiles as in the deck's draft: sheets on the left, rebar over two columns
    // of three; slice-and-dice keeps every area to its value.
    layout: ["Plechy a pásy", ["Betonářská ocel, drát, tyče", [
      ["Ušlechtilé tyče, drát", "Odlitky", "Nerez, nástrojová ocel"],
      ["Trubky", "Tlusté plechy", "Kolejnice a profily"]]]],
  };
  // Items joined by sep into lines no wider than w; an item never breaks.
  function pack(g, items, sep, w, attrs) {
    const t = g.append("text").attr("font-size", attrs.size).attr("font-weight", attrs.bold ? 700 : null);
    const width = (s) => t.text(s + sep.trim()).node().getComputedTextLength();
    const out = items.reduce((acc, it) => {
      const last = acc[acc.length - 1];
      if (last != null && width(last + sep + it) <= w) acc[acc.length - 1] = last + sep + it;
      else acc.push(it);
      return acc;
    }, []);
    t.remove();
    return out.map((s, i) => (i < out.length - 1 ? s + sep.trim() : s));
  }
  // Font Awesome Free 6.5.1 "industry" (CC BY 4.0), as in dataviz.icon:
  // [width, height, path], drawn centred on (x, y), size px high.
  const INDUSTRY = [576, 512, "M64 32C46.3 32 32 46.3 32 64V304v48 80c0 26.5 21.5 48 48 48H496c26.5 0 48-21.5 48-48V304 152.2c0-18.2-19.4-29.7-35.4-21.1L352 215.4V152.2c0-18.2-19.4-29.7-35.4-21.1L160 215.4V64c0-17.7-14.3-32-32-32H64z"];
  function icon(g, [w, h, d], x, y, size, color) {
    const k = size / h;
    return g.append("path").attr("d", d).attr("fill", color)
      .attr("transform", `translate(${x - (w * k) / 2},${y - (h * k) / 2}) scale(${k})`);
  }
  // The Czech flag in a circle of radius r centred on (x, y).
  function czFlag(g, x, y, r) {
    const id = uid("vlajka");
    g.append("clipPath").attr("id", id).append("circle").attr("cx", x).attr("cy", y).attr("r", r);
    const f = g.append("g").attr("clip-path", `url(#${id})`);
    rect(f, x - r, x + r, y - r, r, "white");
    rect(f, x - r, x + r, y, r, "#d7141a");
    f.append("path").attr("d", `M${x - r},${y - r}L${x},${y}L${x - r},${y + r}Z`).attr("fill", "#11457e");
  }
  CHARTS["ocel-typy"] = async (el) => {
    const data = await sheet("ocel_typy");
    const { svg, W, H } = canvas(el);
    const byType = new Map(data.map((d) => [d.typ, d]));
    const tree = (x) => (Array.isArray(x) ? { children: x.map(tree) } : byType.get(x));
    const root = d3.treemap().size([W, H]).round(true).tile(d3.treemapSliceDice)(
      d3.hierarchy(tree(STEEL.layout)).sum((d) => +d.hodnota_mil_t || 0));
    root.leaves().forEach(({ data: d, x0, y0, x1, y1 }) => {
      const w = x1 - x0, h = y1 - y0;
      const pad = 20;
      const tw = w - 2 * pad;
      const g = svg.append("g").attr("transform", `translate(${x0},${y0})`);
      g.append("rect").attr("width", w).attr("height", h).attr("fill", d.cesky_vyrobce ? STEEL.color : STEEL.other)
        .attr("stroke", "white").attr("stroke-width", 2);
      const list = FS.steelList;
      // [text, size, bold, opacity, space above, flag]
      const out = pack(g, d.typ.split(" "), " ", tw, { size: FS.steelTitle, bold: true }).map((s) => [s, FS.steelTitle, true, 1, 0]);
      if (d.cesky_vyrobce) out.push([d.cesky_vyrobce, FS.steelMaker, true, 1, 6, true]);
      // A maker and its countries never break apart.
      const makers = d.vyrobci.split(" · ");
      makers[0] = "Výrobci v EU: " + makers[0];
      pack(g, makers, ", ", tw, { size: list })
        .forEach((s, k) => out.push([s, list, false, 0.8, k ? 0 : 10]));
      if (d.dovoz_z) pack(g, ("Dovoz z " + d.dovoz_z).split(", "), ", ", tw, { size: list })
        .forEach((s, k) => out.push([s, list, false, 0.8, k ? 0 : 12]));
      let y = pad;
      out.forEach(([s, size, bold, opacity, above, flag]) => {
        y += above;
        if (flag) czFlag(g, pad + size * 0.55, y + size * 0.5, size * 0.55);
        txt(g, flag ? pad + size * 1.5 : pad, y, s, { size, bold, color: "white", dy: "0.8em" }).attr("fill-opacity", opacity);
        y += size * 1.25;
      });
    });
  };

  // ── Start ────────────────────────────────────────────────────────────────
  // Text widths are measured for legends and labels, so wait for the fonts.
  const fonts = Promise.all(["400 22px Roboto", "700 22px Roboto", "400 22px Inter", "700 22px Inter"].map((f) => document.fonts.load(f)));
  const draw = (el) => {
    const chart = CHARTS[el.dataset.chart];
    if (!chart) return console.warn("Neznámý graf:", el.dataset.chart);
    // Hidden (a variant not shown): no size yet; slideshown draws it.
    if (!el.getClientRects().length) return;
    Promise.resolve(chart(el)).catch((err) => console.error("Graf " + el.dataset.chart, err));
  };
  // A variant not shown has no size, so it is drawn when slides.js shows it.
  const drawAll = () => fonts.then(() => document.querySelectorAll(".slide:not([hidden]) .slide-chart[data-chart]").forEach(draw));
  document.addEventListener("slideshown", (event) => fonts.then(() => event.target.querySelectorAll(".slide-chart[data-chart]").forEach(draw)));
  drawAll();
  // ?dev=1: slides-dev.js changes the chart text sizes and group colours, and redraws.
  window.slideCharts = {
    fontSize: FS, colors: C, redraw: drawAll,
    options: OPT, optionNames: { zebra: "8A, 9A: podfarbiť každý druhý riadok", stemWidth: "8A, 9A: hrúbka čiar k bodkám", etsGap: "19: medzera medzi stĺpcami", groupGap: "8B, 9B: medzera medzi skupinami",
      mixGap: "13, 15: medzera medzi obormi", mixGroupGap: "13, 15: medzera medzi skupinami oborov" },
    notes: NOTES, texts: TEXTS, draw,
    place: ".pcp-collage > a",
    styles: [["8B, 9B: graf nad zdrojom", ".pcp-multiples > .slide__body", ["margin-bottom"]]],
    fontSizeNames: { steelTitle: "ocel: názov druhu",
      steelMaker: "ocel: český výrobca", steelList: "ocel: ostatní výrobcovia", etsShare: "18B: číslo v štvorci", etsBig: "18A: veľké číslo", etsBigLabel: "18A: povolenek zdarma (ako názov sektoru)", coverNote: "1: otázky pri šípkach", sector: "13, 15: názvy oborov" },
    colorNames: { ...Object.fromEntries(GROUP_KEYS.map((key, k) => [key, GROUPS[k].label])), zebra: "8A, 9A: podfarbenie riadkov" },
  };
})();
