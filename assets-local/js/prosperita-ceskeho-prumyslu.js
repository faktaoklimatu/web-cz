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
// one to one. The older sk-/s##- files are sheets of the deck's workbook
// (CZ_ETS_prumysl_data_v13.xlsx): a few lines describing the table, an empty
// line, the table.
(function () {
  "use strict";

  const DIR = "/assets-local/files/prosperita-ceskeho-prumyslu/";
  const DEV = new URLSearchParams(location.search).get("dev") === "1";

  // ── Look ─────────────────────────────────────────────────────────────────
  // FoK chart style (assets-local/charts/fok-theme.js) at slide scale: the
  // canvas is shown at roughly 0.6× on a laptop, so 22 design px reads like
  // the theme's 12–13 px.
  const FS = { tick: 22, label: 23, value: 22, legend: 22, small: 20 };
  // Every bar chart: bar thickness at most, and the label column of charts
  // listing the branches, so bars line up from slide to slide.
  const BAR = 28;
  const ROW_MAX = 64;
  const LW = 360;
  const TH = {
    ...FoKTheme,
    fontSize: { ...FoKTheme.fontSize, axisLabel: FS.tick, annotation: FS.small },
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
  };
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
    { label: "Energeticky náročné obory", color: C.energy },
    { label: "Strojírenské exportní jádro", color: C.core },
    { label: "Ostatní obory", color: C.other },
  ];
  const GROUP_KEYS = ["energy", "core", "other"]; // order of GROUPS
  const byGroup = (data) => GROUP_KEYS.map((key, k) => ({ ...GROUPS[k], items: data.filter((d) => group(d.nace) === key) }));

  const COUNTRY = {
    CZ: "Česko", DE: "Německo", AT: "Rakousko", PL: "Polsko", SK: "Slovensko", HU: "Maďarsko",
    SI: "Slovinsko", RO: "Rumunsko", IT: "Itálie", NL: "Nizozemsko", ES: "Španělsko", FR: "Francie",
    SE: "Švédsko", FI: "Finsko", EU27: "EU27", EU27_2020: "EU27",
  };

  // ── Data judgments ───────────────────────────────────────────────────────
  // Slide 7 leaves out small branches outside the energy-intensive group, as
  // the deck does, so the labelled bubbles stay readable.
  const EXPOZICE_SKIP = ["C13-15", "C16", "C18", "C19", "C20", "C21"];
  // Slide 18 outlook: the CBAM phase-out cuts the free allocation of the
  // steelworks itself, not of its power plant. 2024 allocation of Třinecké
  // železárny (Union Registry, installation 114), kt; the rest of the site's
  // allocation (Energetika Třinec, 51 kt) stays.
  const TRINEC_STEEL_ALLOC_2024 = 3325.7;
  const CBAM_FACTOR = { 2030: 0.515, 2034: 0 };
  // Slide 11 keeps the deck's y range; the three points outside it sit on the
  // edge as triangles (they still count in the trend).
  const EMISNI_Y = [-45, 125];
  // Slides 16–20 share one output scale (index 2015 = 100), so the branches
  // compare across slides: from Czech steel's 71 to Czech cars' 150.
  const OUTPUT_Y = { domain: [65, 155], ticks: d3.range(70, 151, 10) };

  // ── Loading ──────────────────────────────────────────────────────────────
  // Branch names on the slides where they differ from Kuba's files.
  const RENAME = { Auta: "Automobily", "Ostatní doprava": "Ostatní dopravní prostředky", Chemie: "Chemikálie" };
  const files = new Map();
  function sheet(name) {
    if (!files.has(name)) {
      files.set(name, d3.text(DIR + name + ".csv").then((text) => {
        const lines = text.trimEnd().split(/\r?\n/);
        const blank = lines.findIndex((line) => !line.replace(/[",\s]/g, ""));
        return d3.csvParse(lines.slice(blank + 1).join("\n"), (d) => (d.obor in RENAME ? { ...d, obor: RENAME[d.obor] } : d));
      }));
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
    const k = 1920 / el.closest(".slide").getBoundingClientRect().width;
    const W = Math.round(el.clientWidth * k);
    const H = Math.round(el.clientHeight * k);
    // The id is what a chart-download.js button names (data-svg).
    const svg = d3.select(el).append("svg")
      .attr("id", "svg-" + el.dataset.chart)
      .attr("viewBox", `0 0 ${W} ${H}`)
      .attr("font-family", FoKTheme.font)
      .attr("font-size", FS.label)
      .attr("fill", C.text);
    return { svg, W, H };
  }

  // Text; `parts` is a string or a list of [string, options] runs.
  function txt(g, x, y, parts, o = {}) {
    const t = g.append("text")
      .attr("x", x).attr("y", y).attr("dy", o.dy ?? "0.35em")
      .attr("text-anchor", o.anchor || "start")
      .attr("font-size", o.size || FS.label)
      .attr("font-weight", o.bold ? 700 : null)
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
  // Greedy word wrap to at most n characters per line.
  const wrap = (text, n) => text.split(" ").reduce((out, w) => {
    const last = out[out.length - 1];
    if (last && (last + " " + w).length <= n) out[out.length - 1] = last + " " + w;
    else out.push(w);
    return out;
  }, []);

  function lines(g, x, y, list, o = {}) {
    const lh = (o.size || FS.label) * 1.2;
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
  function axisArrow(g, x1, y1, x2, y2) {
    const sw = 2.5;
    const len = Math.hypot(x2 - x1, y2 - y1);
    const [ux, uy] = [(x2 - x1) / len, (y2 - y1) / len];
    const hs = 6 * sw;
    const [c, s] = [Math.cos((35 * Math.PI) / 180), Math.sin((35 * Math.PI) / 180)];
    const head = [[-ux * c + uy * s, -uy * c - ux * s], [-ux * c - uy * s, -uy * c + ux * s]];
    g.append("line").attr("x1", x1).attr("y1", y1).attr("x2", x2).attr("y2", y2).attr("stroke", C.text).attr("stroke-width", sw);
    g.append("path").attr("d", `M${x2 + head[0][0] * hs},${y2 + head[0][1] * hs}L${x2},${y2}L${x2 + head[1][0] * hs},${y2 + head[1][1] * hs}`)
      .attr("fill", "none").attr("stroke", C.text).attr("stroke-width", sw).attr("stroke-linejoin", "miter");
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

  // Slides 17–20: labour, energy and ETS costs per 100 € of turnover.
  async function costBars(el, nace) {
    const r = (await sheet("s16-20-naklady")).find((d) => d.NACE === nace);
    const prace = +r.prace_na_100EUR;
    const energie = +r.energie_na_100EUR;
    const etsEl = +r.ETS_v_elektrine_na_100EUR;
    const etsDirect = +r.ETS_primo_na_100EUR;
    const { svg, W, H } = canvas(el);
    const lw = 150;
    // One scale for all four branches, so the slides compare.
    const x = d3.scaleLinear().domain([0, 20]).range([lw, W - 110]);
    const band = d3.scaleBand().domain([0, 1, 2]).range([10, H - 20]).paddingInner(0.55).paddingOuter(0.15);
    const bw = Math.min(band.bandwidth(), BAR);
    const y = (i) => band(i) + (band.bandwidth() - bw) / 2;
    const row = (i, name) => txt(svg, lw - 14, y(i) + bw / 2, name, { anchor: "end" });
    row(0, "Práce");
    rect(svg, x(0), x(prace), y(0), bw, C.other);
    txt(svg, x(prace) + 10, y(0) + bw / 2, fmt(prace, 1) + " €", { size: FS.value });
    row(1, "Energie");
    rect(svg, x(0), x(energie), y(1), bw, "#dfe2e5");
    rect(svg, x(0), x(etsEl), y(1), bw, C.energy);
    txt(svg, x(energie) + 10, y(1) + bw / 2, fmt(energie, 1) + " €", { size: FS.value });
    txt(svg, x(0), y(1) + bw + 24, `z toho ETS v elektřině ${fmt(etsEl, 1)} €`, { size: FS.small, color: C.energy });
    row(2, "ETS přímo");
    rect(svg, x(0), x(Math.max(etsDirect, 0)), y(2), bw, C.energy);
    vline(svg, x(0), y(2), y(2) + bw, { color: C.energy, width: 3 });
    txt(svg, x(Math.max(etsDirect, 0)) + 12, y(2) + bw / 2, fmt(Math.max(etsDirect, 0), etsDirect > 0 && etsDirect < 0.2 ? 2 : 1) + " €", { size: FS.value, bold: true });
  }

  // Emissions against free allocation in the look of the ETS overview: one
  // bar of verified emissions per year, the part free allocation does not
  // cover in grey-blue, over-allocation hatched, the allocation as a black
  // staircase. `data`: [{year, e, a}] in Mt; consecutive years share a staircase.
  function etsBars(svg, g, data, x, y, o = {}) {
    const bw = x.bandwidth();
    const gap = x.step() - bw;
    const surplus = hatch(svg);
    const y0 = y(0);
    data.forEach((d) => {
      rect(g, x(d.year), x(d.year) + bw, y(d.e), y0 - y(d.e), ETS.emissions);
      if (d.e > d.a) rect(g, x(d.year), x(d.year) + bw, y(d.e), y(d.a) - y(d.e), ETS.uncovered);
      if (d.a > d.e) rect(g, x(d.year), x(d.year) + bw, y(d.a), y(d.e) - y(d.a), surplus);
    });
    // Staircase over runs of consecutive years; a lone bar gets a flat marker.
    const runs = [];
    data.forEach((d, i) => {
      if (i && d.year === data[i - 1].year + 1) runs[runs.length - 1].push(d);
      else runs.push([d]);
    });
    runs.forEach((run) => {
      let path = "";
      run.forEach((d, i) => {
        const lvl = y(d.a);
        path += (i === 0 ? `M${x(d.year) - gap / 2},${lvl}` : `V${lvl}`) + `H${x(d.year) + bw + gap / 2}`;
      });
      [[ETS.halo, ETS.lineWidth + ETS.haloWidth * 2], [ETS.line, ETS.lineWidth]].forEach(([stroke, width]) => {
        g.append("path").attr("d", path).attr("fill", "none")
          .attr("stroke", stroke).attr("stroke-width", width).attr("stroke-linejoin", "miter");
      });
    });
    g.append("g").selectAll("rect").data(data).join("rect")
      .attr("x", (d) => x(d.year) - gap / 2).attr("width", x.step())
      .attr("y", y.range()[1]).attr("height", y0 - y.range()[1])
      .attr("fill", "transparent")
      .call(hover, (d) => `<strong>${o.title ? o.title + " " : ""}${d.year}${d.outlook ? " (výhled)" : ""}</strong><br>` +
        `Ověřené emise: <strong>${fmt(d.e, 2)} mil. t</strong><br>` +
        `Povolenky zdarma: <strong>${fmt(d.a, 2)} mil. t</strong><br>` +
        `Pokrytí emisí povolenkami zdarma: <strong>${d.e > 0 ? Math.round((d.a / d.e) * 100) + " %" : "—"}</strong>`);
  }

  const ETS_LEGEND = [
    { label: "Emise pokryté povolenkami zdarma", color: ETS.emissions },
    { label: "Emise nepokryté povolenkami zdarma", color: ETS.uncovered },
    { label: "Povolenky zdarma", kind: "ets-line" },
    { label: "Povolenky zdarma alokované navíc", kind: "fill" },
  ];

  // Narrow panels get the same four items under shorter names, two per row.
  const ETS_LEGEND_SHORT = [
    { label: "Emise kryté povolenkami", color: ETS.emissions },
    { label: "Povolenky zdarma", kind: "ets-line" },
    { label: "Emise nekryté povolenkami", color: ETS.uncovered },
    { label: "Povolenky navíc", kind: "fill" },
  ];

  function etsLegend(svg, g, x, y, o = {}) {
    const items = (o.short ? ETS_LEGEND_SHORT : ETS_LEGEND)
      .map((it) => (it.kind === "fill" ? { ...it, color: hatch(svg), stroke: "#e0b8a0" } : it));
    legend(g, items, x, y, o);
  }

  // Years 2013–2025 of a branch's emissions and free allocation (tonnes).
  async function branchEts(el, name) {
    const data = (await sheet(name)).map((d) => ({ year: +d.rok, e: +d.emise_t / 1e6, a: +d.povolenky_zdarma_t / 1e6 }));
    const { svg, W, H } = canvas(el);
    const m = { top: 110, right: 10, bottom: 50, left: 44 };
    const x = d3.scaleBand().domain(data.map((d) => d.year)).range([m.left, W - m.right]).padding(0.26);
    const y = d3.scaleLinear().domain([0, 6]).range([H - m.bottom, m.top]);
    yAxis(svg, y, m.left, W - m.left - m.right, { ticks: [0, 1, 2, 3, 4, 5, 6] });
    xAxis(svg, x, H - m.bottom, { ticks: [2013, 2017, 2021, 2025], format: d3.format("d") });
    etsBars(svg, svg.append("g"), data, x, y);
    etsLegend(svg, svg.append("g"), m.left, 14, { short: true, columns: 2, columnWidths: [(W - m.left) * 0.58], size: FS.small, lineHeight: 34 });
  }

  // ── Slide charts ─────────────────────────────────────────────────────────
  const CHARTS = {};

  // Shares are of all manufacturing (C, refineries included), while only the
  // 18 branches are listed. The sheet's share columns are rounded to two
  // decimals, and rounding those again to one misplaces values like 1,65, so
  // the total of C is recovered from the largest share, which pins it best.
  async function sizeRows() {
    const raw = await sheet("s03-velikost");
    const total = (value, share) => {
      const top = raw.reduce((a, b) => (+b[share] > +a[share] ? b : a));
      return +top[value] / (+top[share] / 100);
    };
    const hph = total("HPH_2025_mil_EUR", "podil_HPH_prumyslu_%");
    const emp = total("zamestnanost_2025_tis", "podil_zamestnanosti_prumyslu_%");
    return raw.map((d) => ({
      nace: d.NACE, name: d.obor,
      share: (+d.HPH_2025_mil_EUR / hph) * 100, hphAbs: +d.HPH_2025_mil_EUR / 1000,
      emp: +d.zamestnanost_2025_tis, empShare: (+d.zamestnanost_2025_tis / emp) * 100,
      sales: +d.trzby_2024_mil_EUR / 1000,
    })).sort((a, b) => b.share - a.share);
  }

  // 3 — size of branches
  CHARTS.velikost = async (el) => {
    const data = await sizeRows();
    const { svg, W, H } = canvas(el);
    const lw = LW;
    const y = rows(data.length, 0, H);
    const x = d3.scaleLinear().domain([0, d3.max(data, (d) => d.share)]).range([lw, lw + (W - lw) * 0.5]);
    data.forEach((d, i) => {
      const cy = y(i) + y.bandwidth() / 2;
      const strong = group(d.nace) === "energy";
      txt(svg, lw - 14, cy, d.name, { anchor: "end", bold: strong, color: strong ? C.energy : C.text });
      rect(svg, x(0), x(d.share), y(i), y.bandwidth(), groupColor(d.nace));
      txt(svg, x(d.share) + 10, cy, [[pct(d.share, 1)], [` (${fmt(d.emp)} tis. zaměstnanců)`, { color: C.grey }]], { size: FS.value });
    });
    legend(svg, GROUPS, W - 600, H - 120, { vertical: true });
  };

  // 4 — change of output, the three groups under each other
  // Change per branch, rows by group: a line from 0 to the circle; with o.de
  // (slide 9) a second circle and line for Germany.
  // Small, mixed branches named in the slide's source line instead.
  const FOOTNOTED = ["C18", "C33", "C31_32"];
  // Slide 9: the countries, from the deck's emissions-chart colours.
  const CZ_DE = { cz: "#0a3385", de: "#f89851" };
  function changeRows(el, data, o = {}) {
    const { svg, W, H } = canvas(el);
    const lw = LW;
    const head = 40;
    const gap = 40;
    const r = 10;
    const blocks = byGroup(data.filter((d) => !FOOTNOTED.includes(d.nace)));
    // A fixed row height, not one from the canvas: slide 9's two-line source
    // leaves it a shorter canvas, and its Czech circles must sit where slide 8's do.
    const step = 30;
    // One scale for slides 8 and 9 (Czech steel's −67 % included), so they overlay.
    // A fixed range, not one from W: the chart keeps its size on a full-width slide,
    // and slide 8's notes take the room to the right of it.
    const x = d3.scaleLinear().domain([-70, 85]).range([lw + 100, lw + 826]);
    const stem = (v, cy, color) => svg.append("line").attr("x1", x(0)).attr("x2", x(v)).attr("y1", cy).attr("y2", cy)
      .attr("stroke", color).attr("stroke-width", 3);
    let top = 0;
    blocks.forEach((b) => {
      const grey = b.color === C.other; // the other branches recede, all in grey
      txt(svg, 0, top + head / 2 - 4, b.label, { bold: true, size: FS.label + 3, color: grey ? C.grey : o.de ? C.text : b.color });
      const y0 = top + head;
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
        // Slide 8: a note beside the row, top-aligned with it.
        if (o.notes?.[d.nace]) lines(svg, x(85) + 60, cy, wrap(o.notes[d.nace], 52), { top: true, size: FS.small, color: C.text });
        // The circle further right is labelled to its right, the other to its left.
        const right = d3.max(dots, (p) => p.v);
        dots.slice().reverse().forEach((p) => {
          svg.append("circle").attr("cx", x(p.v)).attr("cy", cy).attr("r", p.ring ? r - 1.5 : r)
            .attr("fill", p.ring ? "white" : p.color).attr("stroke", p.ring ? p.color : null).attr("stroke-width", 3);
          const out = dots.length === 1 ? (p.v < 0 || +Math.abs(p.v).toFixed(0) === 0 ? -1 : 1) : (p.v === right && p !== dots.find((q) => q.v === right && q !== p) ? 1 : -1);
          const lab = txt(svg, x(p.v) + out * (r + 8), cy, p.label, { anchor: out < 0 ? "end" : "start", size: FS.value, bold: p.bold, color: p.text || (p.bold && !grey ? C.text : C.grey) });
          // White behind the label: the shorter line's label sits on the lines.
          const bb = lab.node().getBBox();
          svg.insert("rect", () => lab.node()).attr("x", bb.x - 4).attr("y", bb.y).attr("width", bb.width + 8).attr("height", bb.height).attr("fill", "white");
          // Slide 9: the country named over its circle in the top row, instead of a legend.
          if (p.name && top === 0 && i === 0) txt(svg, x(p.v), cy - r - 16, p.name, { anchor: "middle", size: FS.value, bold: true, color: p.color });
        });
        if (o.de) svg.append("rect").attr("x", 0).attr("y", cy - step / 2).attr("width", W).attr("height", step).attr("fill", "transparent")
          .call(hover, () => `<strong>${d.name}</strong><br>Česko: ${sgn(d.v, 1)} %<br>Německo: ${sgn(d.de, 1)} %`);
      });
      top = y0 + b.items.length * step + gap;
    });
  }

  CHARTS.vyvoj = async (el) => {
    const data = (await sheet("hph_zmena_docasne"))
      .map((d) => ({ nace: d.nace, name: d.obor, v: +d.cz_2015_2025_pct }))
      .sort((a, b) => b.v - a.v);
    changeRows(el, data, { notes: {
      C24: "Konec 2023: Liberty Ostrava zastavila většinu výroby. Dlužila dodavateli energií, majitel (skupina GFG) byl ve finančních potížích. V roce 2024 skončila v úpadku.",
      C17: "Roste, přestože patří k energeticky nejnáročnějším – skoro polovinu energie má z biomasy.",
    } });
  };

  // Appendix: the same rows over the last two years (2024Q3 → 2026Q3), slide 8's scale.
  CHARTS["vyvoj-ctvrtleti"] = async (el) => {
    const data = (await sheet("vyroba_zmena_ctvrtleti")).filter((d) => d.nace !== "C")
      .map((d) => ({ nace: d.nace, name: d.obor, v: +d.zmena_pct }))
      .sort((a, b) => b.v - a.v);
    changeRows(el, data);
  };

  // Energy vs. labour share of costs, ČSÚ supply and use tables 2024–25
  // (deck S11). Bubble = value added.
  CHARTS.naklady = async (el) => {
    const data = (await sheet("naklady_energie_prace")).filter((d) => d.nace !== "C").map((d) => ({
      nace: d.nace, name: d.obor, hph: +d.hph_mld_kc, prace: +d.prace_pct, energie: +d.energie_pct,
    }));
    const { svg, W, H } = canvas(el);
    const m = { top: 60, right: 20, bottom: 90, left: 70 };
    const x = d3.scaleLinear().domain([8, 31]).range([m.left, W - m.right]);
    const y = d3.scaleLinear().domain([-0.5, 17]).range([H - m.bottom, m.top]);
    const r = d3.scaleSqrt().domain([0, d3.max(data, (d) => d.hph)]).range([0, 58]);
    yAxis(svg, y, m.left, W - m.left - m.right, { ticks: [0, 5, 10, 15] });
    xAxis(svg, x, H - m.bottom, { ticks: [10, 15, 20, 25, 30], grid: H - m.bottom - m.top });
    // Both axes as dark lines with an open arrowhead, titled at their ends.
    axisArrow(svg, m.left, H - m.bottom, W - m.right + 10, H - m.bottom);
    axisArrow(svg, m.left, H - m.bottom, m.left, m.top - 30);
    txt(svg, W - m.right, H - 16, "Mzdy (náhrady zaměstnancům), % celkových nákladů", { anchor: "end", size: FS.label, bold: true });
    const yTitle = txt(svg, m.left - 50, 18, "Nákupy energie, % celkových nákladů", { size: FS.label, bold: true });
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
      const t = bubbleLabel(svg, x(d.prace), y(d.energie), r(d.hph), d.name, pos[d.nace] || "t", { leader: false, size: FS.small, bold: strong, color: strong ? groupColor(d.nace) : C.grey });
      // Two lines where one would run into the neighbouring bubbles.
      if (d.nace === "C27") {
        t.text(null);
        ["Elektrická", "zařízení"].forEach((w, i) => t.append("tspan").attr("x", t.attr("x")).attr("dy", i ? "1.2em" : 0).text(w));
      }
    });
    legend(svg, GROUPS, m.left - 50 + yTitle.node().getComputedTextLength() + 48, 18, { size: FS.small });
  };

  // 6 — energy intensity and main energy carrier
  // Carriers as named in energie_skladba.csv (palivo), in stacking order.
  const CARRIERS = [
    ["Elektřina", "#0d80d8"],
    ["Zemní plyn", "#fab519"],
    ["Uhlí a koks", "#3a3a45"],
    ["Koksárenský a vysokopecní plyn", "#8a949c"],
    ["Ostatní ropné produkty", "#9a7350"],
    ["Teplo", "#8546af"],
    ["Biomasa", "#00aa95"],
    ["Odpady", "#d3d7db"],
  ];
  const DARK_CARRIERS = ["#0d80d8", "#3a3a45", "#9a7350", "#8546af", "#00aa95"];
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

  CHARTS.energie = async (el) => {
    const data = await energyRows();
    const { svg, W, H } = canvas(el);
    const lw = LW;
    const y = rows(data.length, 0, H);
    const x = d3.scaleLinear().domain([0, 70]).range([lw, lw + (W - lw) * 0.62]);
    data.forEach((d, i) => {
      const cy = y(i) + y.bandwidth() / 2;
      txt(svg, 0, cy, d.name);
      rect(svg, x(0), x(d.tj), y(i), y.bandwidth(), groupColor(d.nace));
      txt(svg, x(d.tj) + 10, cy, fmtTJ(d.tj) + (i ? "" : " TJ na mil. € HPH"), { size: FS.value });
    });
    legend(svg, GROUPS, W - 330, H - 120, { vertical: true });
  };

  // 7 — energy intensity vs. import penetration, 2015 → 2024
  CHARTS.expozice = async (el) => {
    const pen = (d, y) => (+d["dovoz_" + y] / (+d["produkce_" + y] - +d["vyvoz_" + y] + +d["dovoz_" + y])) * 100;
    const data = (await sheet("s07-expozice")).filter((d) => !EXPOZICE_SKIP.includes(d.NACE)).map((d) => ({
      nace: d.NACE, name: d.obor,
      p15: pen(d, 2015), p24: pen(d, 2024),
      e15: +d.energie_2015_TJ / +d.HPH_2015, e23: +d.energie_2023_TJ / +d.HPH_2023,
      h15: +d.HPH_2015, h24: +d.HPH_2024,
    }));
    const { svg, W, H } = canvas(el);
    const m = { top: 40, right: 30, bottom: 90, left: 76 };
    const x = d3.scaleLinear().domain([0, 100]).range([m.left, W - m.right]);
    const y = d3.scaleLog().domain([0.4, 200]).range([H - m.bottom, m.top]);
    const r = d3.scaleSqrt().domain([0, d3.max(data, (d) => Math.max(d.h15, d.h24))]).range([0, 62]);
    rect(svg, x(50), x(100), y(200), y(10) - y(200), C.tint);
    yAxis(svg, y, m.left, W - m.left - m.right, { ticks: [0.5, 1, 2, 5, 10, 20, 50, 100], format: (v) => fmt(v, v < 1 ? 1 : 0) });
    xAxis(svg, x, H - m.bottom, { ticks: [0, 20, 40, 60, 80, 100], format: (v) => (v === 100 ? "100 %" : v), grid: H - m.bottom - m.top });
    vline(svg, x(50), m.top, H - m.bottom, { color: C.grey, dashed: true });
    hline(svg, y(10), m.left, W - m.right, { color: C.grey, dashed: true });
    txt(svg, (m.left + W - m.right) / 2, H - 16, "Dovozní penetrace: dovoz / zdánlivá domácí spotřeba", { anchor: "middle", size: FS.tick, color: C.grey });
    const yTitle = txt(svg, m.left - 56, 12, "TJ energie na mil. € HPH (log. škála)", { size: FS.tick, color: C.grey });
    lines(svg, W - m.right - 14, m.top + 22, ["Vysoká náročnost + silná konkurence dovozu", "→ nejtěžší přenést náklad ETS do cen"], { anchor: "end", bold: true, color: C.energy, top: true });
    lines(svg, m.left + 14, m.top + 22, ["Náročné, ale chráněné", "(regionální trh)"], { size: FS.small, color: C.grey, top: true });
    txt(svg, W - m.right - 14, y(10) + 26, "Obchodovatelné, energeticky nenáročné", { anchor: "end", size: FS.small, color: C.grey });
    const arrow = uid("arrow");
    svg.append("defs").append("marker").attr("id", arrow)
      .attr("viewBox", "0 0 10 10").attr("refX", 8).attr("refY", 5)
      .attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto")
      .append("path").attr("d", "M0,0L10,5L0,10z").attr("fill", C.grey);
    const g = svg.append("g");
    const byHph = data.slice().sort((a, b) => b.h24 - a.h24);
    byHph.forEach((d) => g.append("circle").attr("cx", x(d.p15)).attr("cy", y(d.e15)).attr("r", r(d.h15))
      .attr("fill", groupColor(d.nace)).attr("fill-opacity", 0.3));
    byHph.forEach((d) => {
      const x1 = x(d.p15), y1 = y(d.e15), x2 = x(d.p24), y2 = y(d.e23);
      const len = Math.hypot(x2 - x1, y2 - y1);
      if (len < 8) return;
      const ux = (x2 - x1) / len, uy = (y2 - y1) / len;
      g.append("line").attr("x1", x1).attr("y1", y1)
        .attr("x2", x2 - ux * Math.min(len / 2, r(d.h24) * 0.6)).attr("y2", y2 - uy * Math.min(len / 2, r(d.h24) * 0.6))
        .attr("stroke", C.grey).attr("stroke-width", 2.5).attr("marker-end", `url(#${arrow})`);
    });
    byHph.forEach((d) => g.append("circle").datum(d).attr("cx", x(d.p24)).attr("cy", y(d.e23)).attr("r", r(d.h24))
      .attr("fill", groupColor(d.nace)).attr("fill-opacity", 0.9).attr("stroke", "white").attr("stroke-width", 2)
      .call(hover, (d) => `<strong>${d.name}</strong><br>Dovozní penetrace: ${pct(d.p15)} → ${pct(d.p24)}<br>Energetická náročnost: ${fmtTJ(d.e15)} → ${fmtTJ(d.e23)} TJ/mil. €`));
    const pos = {
      "C19-20": [-36, 30, "end"], C24: [120, -12, "start"], C17: [150, 0, "start"], C23: [-60, -40, "end"],
      "C10-12": [-40, -60, "end"], C25: [-110, -16, "end"], C30: [-130, 50, "end"], C33: [10, 50, "start"],
      C29: [-70, 70, "end"], C22: [-24, -62, "end"], C28: [150, -50, "start"], C31_32: [120, 10, "start"],
      C27: [20, 70, "start"], C26: [60, 40, "start"],
    };
    data.forEach((d) => {
      const strong = group(d.nace) === "energy";
      bubbleLabel(svg, x(d.p24), y(d.e23), r(d.h24), d.name, pos[d.nace] || "t", { bold: strong, color: strong ? C.energy : C.text });
    });
    legend(svg, GROUPS, m.left - 56 + yTitle.node().getComputedTextLength() + 48, 12, { size: FS.small });
  };

  // 8 — import penetration, EU vs. outside
  const CBAM_MARK = { C24: " (CBAM)", C20: " (CBAM*)", C23: " (CBAM*)" };
  CHARTS.obchod = async (el) => {
    const data = (await sheet("s08-obchod"))
      .map((d) => ({ nace: d.NACE, name: d.obor + (CBAM_MARK[d.NACE] || ""), eu: +d["dovoz_z_EU_%"], out: +d["dovoz_mimo_EU_%"] }))
      .sort((a, b) => b.eu + b.out - (a.eu + a.out));
    const { svg, W, H } = canvas(el);
    const lw = LW;
    const y = rows(data.length, 0, H);
    const x = d3.scaleLinear().domain([0, 90]).range([lw, W - 330]);
    data.forEach((d, i) => {
      const cy = y(i) + y.bandwidth() / 2;
      txt(svg, lw - 14, cy, d.name, { anchor: "end" });
      rect(svg, x(0), x(d.eu), y(i), y.bandwidth(), C.cz);
      rect(svg, x(d.eu), x(d.eu + d.out), y(i), y.bandwidth(), C.energy);
      txt(svg, x(d.eu + d.out) + 10, cy, pct(d.eu + d.out), { size: FS.value });
    });
    legend(svg, [{ label: "dovoz z EU", color: C.cz }, { label: "dovoz z mimo EU", color: C.energy }], W - 280, H - 70, { vertical: true });
  };

  // Energy and ETS costs as % of total costs (deck S17), three columns on one
  // scale: direct allowances (net, steel at the best estimate), allowances in
  // the price of grid electricity (the compensation hatched: paid, refunded
  // by the state), the rest of energy purchases.
  CHARTS["naklady-ets"] = async (el) => {
    const raw = await sheet("naklady_ets");
    const data = raw.map((d) => ({
      nace: d.nace, name: d.nace === "C" ? "Průmysl celkem" : d.obor,
      indirect: +d.nepr_ets, gross: +d.nepr_ets_pred_kompenzaci, rest: +d.energie - +d.nepr_ets_pred_kompenzaci,
      direct: num(d.nace === "C24" ? d.prime_ets_nejlepsi : d.prime_ets),
    })).sort((a, b) => (a.nace === "C") - (b.nace === "C") || b.rest + b.gross - (a.rest + a.gross));
    const { svg, W, H } = canvas(el);
    const lw = LW;
    const head = 100;
    const y = rows(data.length, head + 6, H, 0.22);
    const bw = y.bandwidth();
    const marks = { C24: "²", C20: "¹" };
    const comp = hatch(svg, C.grey, "white");
    const cols = [
      { key: "direct", title: ["Povolenky přímo"], color: ETS.emissions, domain: [-0.5, 2] },
      { key: "indirect", title: ["Povolenky v ceně", "elektřiny", "šrafy: kompenzace"], color: C.grey, domain: [0, 2] },
      { key: "rest", title: ["Ostatní náklady", "na energie"], color: "#dfe2e5", domain: [0, 15] },
    ];
    // One scale for all three: a percentage point is equally long everywhere.
    const gap = 110;
    const unit = (W - lw - 20 - gap * cols.length) / d3.sum(cols, (c) => c.domain[1] - c.domain[0]);
    let x0 = lw + 10;
    cols.forEach((c) => {
      const x = d3.scaleLinear().domain(c.domain).range([x0, x0 + unit * (c.domain[1] - c.domain[0])]);
      x0 += unit * (c.domain[1] - c.domain[0]) + gap;
      lines(svg, x(0), 8, c.title, { size: FS.small, color: C.grey, top: true });
      vline(svg, x(0), head, H);
      data.forEach((d, i) => {
        const v = d[c.key];
        const cy = y(i) + bw / 2;
        if (v == null) return txt(svg, x(0) + 10, cy, "—", { size: FS.value, color: C.light });
        const tip = c.key === "indirect"
          ? () => `<strong>${d.name}</strong><br>Povolenky v ceně elektřiny: ${pct(d.gross, 1)} nákladů<br>po kompenzaci: ${pct(v, 1)}`
          : () => `<strong>${d.name}</strong><br>${c.title.join(" ")}: ${pct(v, 1)} nákladů`;
        rect(svg, x(0), x(v), y(i), bw, c.color).call(hover, tip);
        let end = Math.max(0, v);
        if (c.key === "indirect" && d.gross > v) {
          rect(svg, x(v), x(d.gross), y(i), bw, comp).attr("stroke", C.grey).attr("stroke-width", 1.5).call(hover, tip);
          end = d.gross;
        }
        const s = (c.key === "direct" ? sgn(v, 1) : fmt(v, 1)) + " %" + (c.key === "direct" ? marks[d.nace] || "" : "");
        txt(svg, x(end) + 10, cy, s, { size: FS.value, bold: d.nace === "C" });
      });
    });
    data.forEach((d, i) => {
      if (d.nace === "C") hline(svg, y(i) - 8, 0, W - 20, { color: C.light, width: 1.5 });
      txt(svg, 0, y(i) + bw / 2, d.name, { bold: d.nace === "C" });
    });
  };

  // 11 — change of output vs. emission intensity, six countries
  CHARTS.emisni = async (el) => {
    const [pts, size] = await Promise.all([sheet("s11-emisni"), sheet("s03-velikost")]);
    const names = new Map(size.map((d) => [d.NACE, d.obor]));
    const data = pts.map((d) => ({
      country: d.zeme, nace: d.obor, x: +d.emisni_narocnost_2015_2019_t_mil_EUR, y: +d["zmena_vyroby_2015_2025_%"],
    }));
    const { svg, W, H } = canvas(el);
    const m = { top: 24, right: 24, bottom: 92, left: 96 };
    const x = d3.scaleLog().domain([2.5, 7000]).range([m.left, W - m.right]);
    const y = d3.scaleLinear().domain(EMISNI_Y).range([H - m.bottom, m.top]);
    rect(svg, x(300), x(7000), y(0), y(EMISNI_Y[0]) - y(0), C.tint);
    yAxis(svg, y, m.left, W - m.left - m.right, {
      ticks: [-40, -20, 0, 20, 40, 60, 80, 100, 120],
      format: (v) => (v === 120 ? "+120 %" : sgn(v)),
    });
    xAxis(svg, x, H - m.bottom, { ticks: [3, 10, 30, 100, 300, 1000, 3000], format: (v) => fmt(v), grid: H - m.bottom - m.top });
    vline(svg, x(300), m.top, H - m.bottom, { color: C.grey, dashed: true });
    hline(svg, y(0), m.left, W - m.right, { color: C.grey, dashed: true });
    txt(svg, (m.left + W - m.right) / 2, H - 16, "Emisní náročnost, průměr 2015–2019 (t CO₂e na mil. € HPH, log. škála)", { anchor: "middle", size: FS.tick, color: C.grey });
    const q = { size: FS.small, color: C.grey };
    txt(svg, m.left + 12, m.top + 14, "Čisté a rostoucí", q);
    txt(svg, W - m.right - 12, m.top + 14, "Emisně náročné, ale rostoucí", { ...q, anchor: "end" });
    txt(svg, m.left + 12, H - m.bottom - 16, "Čisté, ale klesající", q);
    txt(svg, W - m.right - 12, H - m.bottom - 16, "Emisně náročné a klesající", { anchor: "end", bold: true, color: C.energy });
    // Trend across all points: change of output against log10 of intensity.
    const lx = data.map((d) => Math.log10(d.x));
    const ly = data.map((d) => d.y);
    const mx = d3.mean(lx);
    const my = d3.mean(ly);
    const sxy = d3.sum(lx, (v, i) => (v - mx) * (ly[i] - my));
    const sxx = d3.sum(lx, (v) => (v - mx) ** 2);
    const syy = d3.sum(ly, (v) => (v - my) ** 2);
    const slope = sxy / sxx;
    const corr = sxy / Math.sqrt(sxx * syy);
    const fit = (v) => my + slope * (Math.log10(v) - mx);
    svg.append("line").attr("x1", x(6)).attr("y1", y(fit(6))).attr("x2", x(5000)).attr("y2", y(fit(5000)))
      .attr("stroke", C.grey).attr("stroke-width", 3).attr("stroke-dasharray", "10 7");
    lines(svg, x(3.2), y(106), [
      `Trend: 10× vyšší náročnost = růst v průměru o ${fmt(-slope)} p. b. nižší`,
      `(korelace ${sgn(corr, 2)} – slabá vazba)`,
    ], { top: true, size: FS.small });
    const g = svg.append("g");
    const clamp = (v) => Math.max(EMISNI_Y[0], Math.min(EMISNI_Y[1], v));
    const tipHtml = (d) => `<strong>${COUNTRY[d.country]}: ${names.get(d.nace) || d.nace}</strong><br>Emisní náročnost: ${fmt(d.x)} t CO₂e/mil. €<br>Změna výroby: ${sgn(d.y)} %`;
    data.filter((d) => d.country !== "CZ").forEach((d) => {
      const cy = y(clamp(d.y));
      const shape = d.y === clamp(d.y)
        ? g.append("circle").attr("cx", x(d.x)).attr("cy", cy).attr("r", 6)
        : g.append("path").attr("d", d.y > 0 ? "M-8,6L0,-8L8,6z" : "M-8,-6L0,8L8,-6z").attr("transform", `translate(${x(d.x)},${cy})`);
      shape.datum(d).attr("fill", "#c6ccd2").call(hover, tipHtml);
      if (d.nace === "C24") txt(g, x(d.x) + 10, cy, d.country, { size: FS.small, color: C.light });
    });
    const pos = {
      C21: [60, -36, "start"], C30: [-30, -50, "end"], C29: [-40, -10, "end"], C27: [60, -36, "start"],
      C25: [-90, -28, "end"], C26: [-60, 40, "end"], C31_32: [-80, 40, "end"], C33: [120, -40, "start"],
      C22: [110, 30, "start"], C28: [-50, 34, "end"], C18: [0, 46, "middle"], "C13-15": [40, 54, "start"],
      C16: [70, 40, "start"], "C10-12": [30, 46, "start"], C17: [30, -36, "start"], C20: [40, -60, "start"],
      C23: [-50, 40, "end"], C24: [-30, -2, "end"],
    };
    data.filter((d) => d.country === "CZ").forEach((d) => {
      const strong = group(d.nace) === "energy";
      const color = strong ? C.energy : C.cz;
      g.append("circle").datum(d).attr("cx", x(d.x)).attr("cy", y(d.y)).attr("r", 11)
        .attr("fill", color).attr("stroke", "white").attr("stroke-width", 2).call(hover, tipHtml);
      bubbleLabel(svg, x(d.x), y(d.y), 11, names.get(d.nace), pos[d.nace] || "t", { bold: strong, color });
    });
  };

  // 12 — electricity price for large industrial consumers: a dot per
  // period, arrows 2019 → 2025 → 1st half of 2026, values in columns
  CHARTS.elektrina = async (el) => {
    const data = (await sheet("s12-elektrina")).map((d) => ({
      code: d.zeme, name: COUNTRY[d.zeme] || d.zeme,
      v19: +d.IF_2019_EUR_MWh, v25: +d.IF_2025_EUR_MWh, v26: num(d.IF_2026_EUR_MWh),
    }));
    const { svg, W, H } = canvas(el);
    const lw = 220;
    const top = 56;
    const m = { bottom: 44 };
    const y = rows(data.length, top, H - m.bottom, 0.25);
    const x = d3.scaleLinear().domain([40, 190]).range([lw + 10, W - 500]);
    const periods = [
      { key: "v19", label: "2019", color: C.other, col: W - 430 },
      { key: "v25", label: "2025", color: "#8b8bc4", col: W - 280 },
      { key: "v26", label: "1. pol. 2026", color: C.cz, col: W - 130 },
    ];
    const r = 11;
    xAxis(svg, x, H - m.bottom, { ticks: [50, 75, 100, 125, 150, 175], format: (v) => fmt(v), grid: H - m.bottom - top + 10 });
    const arrow = uid("arrow");
    svg.append("defs").append("marker").attr("id", arrow)
      .attr("viewBox", "0 0 10 10").attr("refX", 9).attr("refY", 5)
      .attr("markerWidth", 5).attr("markerHeight", 5).attr("orient", "auto")
      .append("path").attr("d", "M0,0L10,5L0,10z").attr("fill", C.light);
    // Header: the three periods as a legend over the dots, and over their columns.
    let lx = lw + 10;
    periods.forEach((p, i) => {
      svg.append("circle").attr("cx", lx + r).attr("cy", 16).attr("r", r).attr("fill", p.color);
      const t = txt(svg, lx + 2 * r + 8, 16, p.label, { size: FS.small });
      lx += 2 * r + 8 + t.node().getComputedTextLength() + 16;
      if (i < periods.length - 1) {
        txt(svg, lx, 16, "→", { size: FS.small, color: C.light });
        lx += 40;
      }
      txt(svg, p.col, 16, p.label, { size: FS.small, color: C.grey });
    });
    const trend = (now, before) => {
      if (before == null || now == null || Math.round(now) === Math.round(before)) return [];
      return now > before ? [["\u2009↑", { color: FoKTheme.colors.negative, bold: true }]] : [["\u2009↓", { color: FoKTheme.colors.positive, bold: true }]];
    };
    data.forEach((d, i) => {
      const cy = y(i) + y.bandwidth() / 2;
      const cz = d.code === "CZ";
      txt(svg, lw - 14, cy, d.name, { anchor: "end", bold: cz, color: cz ? C.cz : C.text });
      const shown = periods.filter((p) => d[p.key] != null);
      shown.slice(1).forEach((p, k) => {
        const x0 = x(d[shown[k].key]);
        const x1 = x(d[p.key]);
        if (Math.abs(x1 - x0) < 2 * r + 6) return;
        const dir = Math.sign(x1 - x0);
        const path = k === 0
          ? `M${x0 + dir * r},${cy}H${x1 - dir * (r + 2)}`
          // The later step arcs over the row, so a price falling back does
          // not run along the first arrow.
          : `M${x0 + dir * r * 0.5},${cy - r}Q${(x0 + x1) / 2},${cy - 2.6 * r} ${x1 - dir * r * 0.5},${cy - r - 2}`;
        svg.append("path").attr("d", path).attr("fill", "none")
          .attr("stroke", C.light).attr("stroke-width", 3).attr("marker-end", `url(#${arrow})`);
      });
      shown.forEach((p) => svg.append("circle").attr("cx", x(d[p.key])).attr("cy", cy).attr("r", r)
        .attr("fill", p.color).attr("stroke", "white").attr("stroke-width", 2));
      periods.forEach((p, k) => {
        if (d[p.key] == null) return;
        const before = k ? d[periods[k - 1].key] : null;
        txt(svg, p.col, cy, [[fmt(d[p.key]) + "\u00a0€"], ...trend(d[p.key], before)], { size: FS.value, bold: cz, color: cz ? C.cz : C.text });
      });
      svg.append("rect").attr("x", lw - 200).attr("width", W - lw + 200).attr("y", y(i)).attr("height", y.step())
        .attr("fill", "transparent")
        .call(hover, () => `<strong>${d.name}</strong>` + periods.filter((p) => d[p.key] != null)
          .map((p) => `<br>${p.label}: ${fmt(d[p.key])} €/MWh`).join(""));
    });
  };

  // 13 — productivity vs. labour costs
  CHARTS["produktivita-index"] = async (el) => {
    const d = await sheet("s13-produktivita");
    const s = (key) => d.map((r) => ({ year: +r.rok, v: +r[key] }));
    const cost = s("naklady_prace_na_zam_2015=100");
    const ulc = s("jednotkove_naklady_prace_2015=100");
    const prod = s("produktivita_2015=100");
    const ch = (v) => sgn(change(v.map((p) => p.v))) + " %";
    indexChart(el, [
      { name: "Náklady práce na zaměstnance", values: cost, color: C.energy, label: ["Náklady práce", "na zaměstnance " + ch(cost)] },
      { name: "Náklady práce na jednotku výkonu", values: ulc, color: C.cz, label: ["Náklady práce na", "jednotku výkonu " + ch(ulc)] },
      { name: "Produktivita", values: prod, color: C.core, label: ["Produktivita (HPH", "na pracovníka) " + ch(prod)] },
    ], { domain: [95, 210], ticks: [100, 125, 150, 175, 200], right: 250 });
  };

  CHARTS["produktivita-ulc"] = async (el) => {
    const data = (await sheet("s13-srovnani"))
      .map((d) => ({ code: d.zeme, name: COUNTRY[d.zeme] + (d.posledni_rok !== "2025" ? "*" : ""), v: +d["zmena_jednotkovych_nakladu_prace_od_2015_%"] }))
      .sort((a, b) => b.v - a.v);
    const { svg, W, H } = canvas(el);
    const lw = 170;
    const y = rows(data.length, 0, H, 0.35);
    const x = d3.scaleLinear().domain([0, 100]).range([lw, W - 100]);
    data.forEach((d, i) => {
      const cy = y(i) + y.bandwidth() / 2;
      const cz = d.code === "CZ";
      txt(svg, lw - 14, cy, d.name, { anchor: "end", bold: cz, color: cz ? C.cz : C.text });
      rect(svg, x(0), x(d.v), y(i), y.bandwidth(), cz ? C.cz : C.other);
      txt(svg, x(d.v) + 10, cy, sgn(d.v) + " %", { size: FS.value, bold: cz });
    });
  };

  CHARTS["produktivita-prace"] = async (el) => {
    const raw = await sheet("s05-naklady");
    const share = (r) => (+r.osobni_naklady_mil_EUR / +r.trzby_mil_EUR) * 100;
    const top = raw.map((r) => ({ nace: r.NACE, name: r.obor, v: share(r) })).sort((a, b) => b.v - a.v).slice(0, 10);
    const total = (d3.sum(raw, (r) => +r.osobni_naklady_mil_EUR) / d3.sum(raw, (r) => +r.trzby_mil_EUR)) * 100;
    const data = [...top, { nace: "C", name: "Průmysl celkem", v: total }];
    const { svg, W, H } = canvas(el);
    const lw = 300;
    const y = rows(data.length, 0, H, 0.3);
    const x = d3.scaleLinear().domain([0, 24]).range([lw, W - 100]);
    const strong = ["C28", "C25", "C"];
    data.forEach((d, i) => {
      const cy = y(i) + y.bandwidth() / 2;
      const s = strong.includes(d.nace);
      txt(svg, lw - 14, cy, d.name, { anchor: "end", bold: s, size: FS.small + 1 });
      rect(svg, x(0), x(d.v), y(i), y.bandwidth(), d.nace === "C" ? C.dark : s ? C.cz : C.other);
      txt(svg, x(d.v) + 10, cy, pct(d.v, 1), { size: FS.value, bold: s });
    });
  };

  // 14 — manual occupations
  CHARTS.manualni = async (el) => {
    const data = (await sheet("s14-manualni")).map((d) => ({
      code: d.zeme, name: COUNTRY[d.zeme] || d.zeme,
      i7: +d["ISCO7_%"], i8: +d["ISCO8_%"], i9: +d["ISCO9_%"],
      total: +d["manualni_2025_%"], t22: +d["manualni_2022_%"], people: +d.manualni_2025_tis,
    })).sort((a, b) => b.total - a.total);
    const { svg, W, H } = canvas(el);
    const lw = 220;
    const y = rows(data.length, 0, H, 0.32);
    const bw = y.bandwidth();
    // 66 % (the widest value) ends at ~60 % of the width, leaving room for labels.
    const x = d3.scaleLinear().domain([0, 106]).range([lw, W]);
    const colors = [C.cz, C.core, "#9ecdf2"];
    data.forEach((d, i) => {
      const cy = y(i) + bw / 2;
      const cz = d.code === "CZ";
      txt(svg, lw - 14, cy, d.name, { anchor: "end", bold: cz, color: cz ? C.cz : C.text });
      let acc = 0;
      [d.i7, d.i8, d.i9].forEach((v, k) => { rect(svg, x(acc), x(acc + v), y(i), bw, colors[k]); acc += v; });
      const end = Math.max(x(acc), x(d.t22));
      svg.append("circle").attr("cx", x(d.t22)).attr("cy", cy).attr("r", 9)
        .attr("fill", "white").attr("stroke", C.text).attr("stroke-width", 3);
      const people = d.people >= 10000 ? fmt(d.people / 1000, 1) + " mil." : fmt(d.people) + " tis.";
      txt(svg, end + 22, cy, [[pct(d.total), { bold: true }], [` (${people})`, { color: C.grey }]], { size: FS.value, color: cz ? C.cz : C.text });
    });
    legend(svg, [
      { label: "celkem 2022", kind: "ring", color: C.text },
      { label: "Řemeslníci a opraváři (ISCO 7)", color: colors[0] },
      { label: "Obsluha strojů a montážní dělníci (ISCO 8)", color: colors[1] },
      { label: "Pomocní pracovníci (ISCO 9)", color: colors[2] },
    ], W - 560, H - 4 * 34 - 4, { vertical: true, size: FS.small, lineHeight: 34 });
  };

  // 16–20 — branch stories
  async function outputSeries(key, extra = []) {
    const d = await sheet("s16-20-vyroba");
    return d.map((r) => ({ year: +r.rok, v: +r[key] })).concat(extra);
  }
  const label = (name, values) => `${name} ${sgn(change(values.map((p) => p.v)))} %`;

  CHARTS["auta-vyroba"] = async (el) => {
    const d = (await sheet("vyroba_index")).filter((r) => r.nace === "C29");
    const of = (zeme) => d.filter((r) => r.zeme === zeme).map((r) => ({ year: +r.rok, v: +r.index }));
    const [cz, de] = [of("CZ"), of("DE")];
    // Vývoz aut a dílů (HS 87) z Česka do Německa ve stálých cenách (data-analysis 16_vyvoz_nemecko.R).
    const vyvoz = (await sheet("nemecko_vyvoz_rocne")).filter((r) => r.skupina_zbozi === "Auta a díly")
      .map((r) => ({ year: +r.rok, v: +r.vyvoz_cz_index }));
    indexChart(el, [
      { name: "Výroba Česko", values: cz, color: C.cz, label: label("Výroba Česko", cz) },
      { name: "Výroba Německo", values: de, color: C.other, dots: false, width: 4, label: label("Výroba Německo", de) },
      { name: "Vývoz do Německa", values: vyvoz, color: C.core, dots: false, dashed: true, label: ["Vývoz do", label("Německa", vyvoz)] },
    ], { ...OUTPUT_Y, right: 250 });
  };

  function laborChart(el, d) {
    const cost = d.map((r) => ({ year: +r.rok, v: +r["naklady_prace_na_zam_2015=100"] }));
    const out = d.map((r) => ({ year: +r.rok, v: +r["vyroba_na_pracujiciho_2015=100"] }));
    const top = Math.ceil(d3.max(cost, (p) => p.v) / 20) * 20;
    indexChart(el, [
      { name: "Náklady práce na zaměstnance", values: cost, color: C.energy, label: ["Náklady práce na", label("zaměstnance", cost)] },
      { name: "Výroba na pracujícího", values: out, color: C.core, label: ["Výroba na", label("pracujícího", out)] },
    ], { domain: [95, top], ticks: d3.range(100, top + 1, 20), right: 230 });
  }
  // Both in current prices from nama_10_a64 (mzdy_produktivita, deck S19).
  CHARTS["auta-prace"] = async (el) => {
    const d = (await sheet("mzdy_produktivita")).filter((r) => r.nace === "C29");
    const cost = d.map((r) => ({ year: +r.rok, v: +r.naklady_prace }));
    const out = d.map((r) => ({ year: +r.rok, v: +r.hph_na_prac }));
    const top = Math.ceil(d3.max(cost, (p) => p.v) / 20) * 20;
    indexChart(el, [
      { name: "Náklady práce na zaměstnance", values: cost, color: C.energy, label: ["Náklady práce na", label("zaměstnance", cost)] },
      { name: "Přidaná hodnota na pracujícího", values: out, color: C.core, label: ["Přidaná hodnota", label("na pracujícího", out)] },
    ], { domain: [95, top], ticks: d3.range(100, top + 1, 20), right: 230 });
  };
  CHARTS["stroje-prace"] = async (el) => laborChart(el, await sheet("s17-stroje"));

  CHARTS["auta-cina"] = async (el) => {
    const data = (await sheet("dovoz_aut_cina")).map((d) => ({ year: +d.rok, v: +d.dovoz_mld_eur }));
    const { svg, W, H } = canvas(el);
    const m = { top: 30, right: 10, bottom: 52, left: 54 };
    const x = d3.scaleBand().domain(data.map((d) => d.year)).range([m.left, W - m.right]).padding(0.22);
    const y = d3.scaleLinear().domain([0, 16]).range([H - m.bottom, m.top]);
    yAxis(svg, y, m.left, W - m.left - m.right, { ticks: [0, 5, 10, 15] });
    xAxis(svg, x, H - m.bottom, { format: (v) => String(v).slice(2) });
    data.forEach((d) => {
      rect(svg, x(d.year), x(d.year) + x.bandwidth(), y(d.v), y(0) - y(d.v), d.year >= 2022 ? C.energy : C.energyLight)
        .call(hover, () => `<strong>${d.year}</strong><br>${fmt(d.v, 1)} mld. €`);
      txt(svg, x(d.year) + x.bandwidth() / 2, y(d.v) - 16, fmt(d.v, 1), { anchor: "middle", size: FS.small });
    });
  };

  CHARTS["stroje-vyroba"] = async (el) => {
    const d = await sheet("s17-stroje");
    const cz = d.map((r) => ({ year: +r.rok, v: +r["vyroba_CZ_2015=100"] }));
    const de = await outputSeries("C28_DE");
    indexChart(el, [
      { name: "Česko", values: cz, color: C.cz, label: label("Česko", cz) },
      { name: "Německo", values: de, color: C.other, dots: false, width: 4, label: label("Německo", de) },
    ], { ...OUTPUT_Y, right: 190 });
  };

  CHARTS["hute-vyroba"] = async (el) => {
    const [cz, de, pl, sk] = await Promise.all([
      outputSeries("C24_CZ"), outputSeries("C24_DE"), outputSeries("C24_PL"),
      // ŠÚ SR publishes base metals only together with metal products
      // (C24 + C25), with 2021 = 100; rebased here to 2015.
      d3.csv(DIR + "sk-vyroba.csv").then((table) => {
        const r = table.find((d) => d.nace === "24-25");
        return d3.range(2015, 2026).map((y) => ({ year: y, v: (+r[y] / +r[2015]) * 100 }));
      }),
    ]);
    indexChart(el, [
      { name: "Polsko", values: pl, color: C.core, dots: false, width: 4, label: label("Polsko", pl) },
      { name: "Slovensko*", values: sk, color: C.other, dots: false, width: 4, dashed: true, label: label("Slovensko*", sk) },
      { name: "Německo", values: de, color: C.other, dots: false, width: 4, label: label("Německo", de) },
      { name: "Česko", values: cz, color: C.cz, label: label("Česko", cz) },
    ], { ...OUTPUT_Y, right: 220 });
  };

  CHARTS["chemie-vyroba"] = async (el) => {
    const [cz, de] = await Promise.all([outputSeries("C20_CZ"), outputSeries("C20_DE")]);
    indexChart(el, [
      { name: "Česko", values: cz, color: C.cz, label: label("Česko", cz) },
      { name: "Německo", values: de, color: C.other, dots: false, width: 4, label: label("Německo", de) },
    ], { ...OUTPUT_Y, right: 190 });
  };

  CHARTS["cement-vyroba"] = async (el) => {
    const [cz, de] = await Promise.all([outputSeries("C23_CZ"), outputSeries("C23_DE")]);
    indexChart(el, [
      { name: "Česko", values: cz, color: C.cz, label: label("Česko", cz) },
      { name: "Německo", values: de, color: C.other, dots: false, width: 4, label: label("Německo", de) },
    ], { ...OUTPUT_Y, right: 190 });
  };

  CHARTS["stroje-naklady"] = (el) => costBars(el, "C28");
  CHARTS["hute-naklady"] = (el) => costBars(el, "C24");
  CHARTS["chemie-naklady"] = (el) => costBars(el, "C20");
  CHARTS["cement-naklady"] = (el) => costBars(el, "C23");
  CHARTS["chemie-ets"] = (el) => branchEts(el, "s19-chemie");
  CHARTS["cement-ets"] = (el) => branchEts(el, "s20-cement");

  // 18 — steel sites: Třinec and Ostrava, with Třinec's CBAM outlook
  CHARTS["hute-ets"] = async (el) => {
    const raw = await sheet("s18-hute");
    const site = (name) => raw.filter((d) => d.lokalita === name)
      .map((d) => ({ year: +d.rok, e: +d.emise_kt / 1000, a: +d.povolenky_zdarma_kt / 1000 }));
    const trinec = site("Třinec");
    const ostrava = site("Ostrava");
    const now = trinec.find((d) => d.year === 2024);
    const other = now.a - TRINEC_STEEL_ALLOC_2024 / 1000;
    const outlook = Object.entries(CBAM_FACTOR).map(([year, f]) => ({
      year: +year, e: now.e, a: other + (TRINEC_STEEL_ALLOC_2024 / 1000) * f, outlook: true,
    }));
    const { svg, W, H } = canvas(el);
    const m = { top: 92, right: 8, bottom: 50, left: 44 };
    // Empty slots set the outlook apart and give its year labels room.
    const years = [...d3.range(2013, 2026), "gap1", 2030, "gap2", 2034];
    const x = d3.scaleBand().domain(years).range([m.left, W - m.right]).padding(0.26);
    const panelGap = 34;
    const ph = (H - m.top - m.bottom - panelGap) / 2;
    [[trinec.concat(outlook), "Třinec", m.top], [ostrava, "Ostrava", m.top + ph + panelGap]].forEach(([data, name, top]) => {
      const y = d3.scaleLinear().domain([0, 6]).range([top + ph, top]);
      yAxis(svg, y, m.left, W - m.left - m.right, { ticks: [0, 2, 4, 6] });
      etsBars(svg, svg.append("g"), data, x, y, { title: name });
      txt(svg, m.left + 10, top + 10, name, { bold: true });
    });
    xAxis(svg, x, H - m.bottom, { ticks: [2013, 2017, 2021, 2025, 2030, 2034], format: d3.format("d") });
    const yT = d3.scaleLinear().domain([0, 6]).range([m.top + ph, m.top]);
    outlook.forEach((d) => txt(svg, x(d.year) + x.bandwidth() / 2, yT(d.e) - 20, fmt(d.e - d.a, 1), { anchor: "middle", bold: true, size: FS.small }));
    txt(svg, (x(2030) + x(2034) + x.bandwidth()) / 2, yT(d3.max(outlook, (d) => d.e)) - 50, "výhled (CBAM)", { anchor: "middle", size: FS.small, color: C.grey });
    etsLegend(svg, svg.append("g"), m.left, 12, { short: true, columns: 2, columnWidths: [(W - m.left) * 0.58], size: FS.small, lineHeight: 34 });
  };

  // 22 — all industrial installations in the EU ETS
  async function allowances() {
    return (await sheet("s22-povolenky")).map((d) => ({
      year: +d.rok, price: +d.cena_EUR_t,
      eProc: +d.emise_procesni_t / 1e6, aProc: +d.povolenky_zdarma_procesni_t / 1e6,
      e: (+d.emise_procesni_t + +d.emise_spalovaci_prum_t) / 1e6,
      a: (+d.povolenky_zdarma_procesni_t + +d.povolenky_zdarma_spalovaci_prum_t) / 1e6,
    }));
  }

  CHARTS.povolenky = async (el) => {
    const data = await allowances();
    const { svg, W, H } = canvas(el);
    const m = { top: 14, right: 8, bottom: 120, left: 56 };
    const x = d3.scaleBand().domain(data.map((d) => d.year)).range([m.left, W - m.right]).padding(0.26);
    const y = d3.scaleLinear().domain([0, 25]).range([H - m.bottom, m.top]);
    yAxis(svg, y, m.left, W - m.left - m.right, { ticks: [0, 5, 10, 15, 20, 25] });
    xAxis(svg, x, H - m.bottom, { format: d3.format("d") });
    etsBars(svg, svg.append("g"), data, x, y, { title: "Průmysl" });
    txt(svg, m.left, H - 52, "Cena povolenky (€/t):", { size: FS.small, color: C.grey });
    data.forEach((d) => txt(svg, x(d.year) + x.bandwidth() / 2, H - 16, fmt(d.price), { anchor: "middle", size: FS.small, color: C.grey }));
  };

  CHARTS["povolenky-procesni"] = async (el) => {
    const all = await allowances();
    const data = all.map((d) => ({ year: d.year, e: d.eProc, a: d.aProc }));
    const deficit = d3.sum(all, (d) => d.e - d.a);
    const cost = d3.sum(all, (d) => (d.e - d.a) * d.price) / 1000;
    const { svg, W, H } = canvas(el);
    const m = { top: 14, right: 8, bottom: 120, left: 56 };
    const x = d3.scaleBand().domain(data.map((d) => d.year)).range([m.left, W - m.right]).padding(0.26);
    const y = d3.scaleLinear().domain([0, 25]).range([H - m.bottom, m.top]);
    yAxis(svg, y, m.left, W - m.left - m.right, { ticks: [0, 5, 10, 15, 20, 25] });
    xAxis(svg, x, H - m.bottom, { ticks: [2013, 2017, 2021, 2025], format: d3.format("d") });
    etsBars(svg, svg.append("g"), data, x, y, { title: "Procesní činnosti" });
    etsLegend(svg, svg.append("g"), m.left + 14, 30, { vertical: true, size: FS.small, lineHeight: 34 });
    lines(svg, m.left + 14, 200, [
      "Průmysl dostává většinu povolenek zdarma",
      "(obvykle 75–85 % emisí), ne všechny.",
      [["Souhrn 2013–2025: ", {}], [`emise o ${fmt(deficit)} mil. t vyšší`, { bold: true }]],
      `než bezplatné povolenky (≈ ${fmt(cost, 1)} mld. € v cenách`,
      "daného roku), hlavně chemie (≈ 1,1 mld. €)",
      "a hutě (≈ 0,4 mld. €).",
    ], { size: FS.small, top: true });
  };

  // 23 — exports outside the EU ETS area
  const DOWNSTREAM = ["C25", "C27", "C28", "C29", "C30"];
  CHARTS["cbam-vyvoz"] = async (el) => {
    const data = (await sheet("s23-cbam-vyvoz")).map((d) => {
      const prod = +d.produkce_2024;
      const outEts = +d.vyvoz_mimo_EU - +d.Norsko - +d.Svycarsko; // vč. Spojeného království
      const uk = +d.Spojene_kralovstvi;
      const color = d.NACE === "C24" ? C.energy : ["C20", "C23"].includes(d.NACE) ? C.energyLight : DOWNSTREAM.includes(d.NACE) ? C.core : C.other;
      return { nace: d.NACE, name: d.obor, share: ((outEts - uk) / prod) * 100, uk: (uk / prod) * 100, volume: outEts / 1000, color };
    }).sort((a, b) => b.share + b.uk - (a.share + a.uk));
    const { svg, W, H } = canvas(el);
    const lw = LW;
    const y = rows(data.length, 0, H, 0.28);
    const x = d3.scaleLinear().domain([0, 30]).range([lw, lw + (W - lw) * 0.52]);
    data.forEach((d, i) => {
      const cy = y(i) + y.bandwidth() / 2;
      txt(svg, lw - 14, cy, d.name, { anchor: "end" });
      rect(svg, x(0), x(d.share), y(i), y.bandwidth(), d.color);
      rect(svg, x(d.share), x(d.share + d.uk), y(i), y.bandwidth(), hatch(svg, d.color, "white"))
        .attr("stroke", d.color).attr("stroke-width", 1.5);
      txt(svg, x(d.share + d.uk) + 12, cy, [[`${pct(d.share)} + UK ${pct(d.uk)}`], [` (${fmt(d.volume, 1)} mld. €)`, { color: C.grey }]], { size: FS.value });
    });
    legend(svg, [
      { label: "CBAM – celý obor (ocel)", color: C.energy },
      { label: "CBAM – část oboru (cement; hnojiva, vodík)", color: C.energyLight },
      { label: "Odběratelé oceli a hliníku (downstream)", color: C.core },
      { label: "Ostatní", color: C.other },
      { label: "z toho Spojené království (vlastní ETS, CBAM od 2027)", kind: "fill", color: hatch(svg, C.grey, "white"), stroke: C.grey },
    ], W - 600, H - 5 * 36 + 10, { vertical: true, size: FS.small, lineHeight: 36 });
  };

  // 24 — regions: map of emissions and energy-intensive jobs
  CHARTS["kraje-mapa"] = async (el) => {
    const [geo, kraje, jobs] = await Promise.all([d3.json(DIR + "kraje.json"), sheet("s24-kraje"), sheet("s24-prac-mista")]);
    const share = new Map(jobs.map((d) => [d.NUTS2, +d["podil_%"]]));
    const emis = new Map(kraje.map((d) => [d.NUTS3, +d.prum_emise_ETS_2015_2019_kt]));
    const { svg, W, H } = canvas(el);
    const legendH = 100;
    const projection = d3.geoMercator().fitExtent([[10, 10], [W - 10, H - legendH]], geo);
    const path = d3.geoPath(projection);
    const color = d3.scaleLinear().domain([7, 22]).range(["#fde8ea", C.energy]).clamp(true);
    svg.append("g").selectAll("path").data(geo.features).join("path")
      .attr("d", path).attr("fill", (f) => color(share.get(f.properties.nuts3.slice(0, 4))))
      .attr("stroke", "white").attr("stroke-width", 2.5)
      .call(hover, (f) => `<strong>${f.properties.kraj}</strong><br>Průmyslové emise EU ETS: ${fmt(emis.get(f.properties.nuts3) / 1000, 1)} Mt ročně<br>Místa v energeticky náročných oborech (region NUTS 2): ${pct(share.get(f.properties.nuts3.slice(0, 4)), 1)}`);
    const r = d3.scaleSqrt().domain([0, d3.max(emis.values())]).range([0, 66]);
    // Středočeský kraj surrounds Prague; its centroid would land in the city.
    const shift = { CZ020: [0, 46] };
    const g = svg.append("g").attr("pointer-events", "none");
    geo.features.forEach((f) => {
      const code = f.properties.nuts3;
      const [cx0, cy0] = path.centroid(f);
      const [dx, dy] = shift[code] || [0, 0];
      const cx = cx0 + dx;
      const cy = cy0 + dy;
      const v = emis.get(code);
      g.append("circle").attr("cx", cx).attr("cy", cy).attr("r", Math.max(r(v), 5))
        .attr("fill", "white").attr("fill-opacity", 0.25).attr("stroke", C.text).attr("stroke-width", 3);
      if (v >= 400) txt(g, cx, cy + Math.max(r(v), 5) + 18, fmt(v / 1000, 1) + " Mt", { anchor: "middle", bold: true, size: FS.small });
    });
    legend(svg, [
      { label: "~8 %", color: color(8) },
      { label: "~12 %", color: color(12) },
      { label: "17 % Moravskoslezsko", color: color(17.3) },
      { label: "22 % Severozápad", color: color(21.8) },
    ], 20, H - 70, { columns: 2, columnWidth: 300, size: FS.small, lineHeight: 36 });
  };

  CHARTS["kraje-zamestnanost"] = async (el) => {
    const data = (await sheet("s24-kraje")).map((d) => ({
      name: d.kraj,
      x: +d.prum_emise_ETS_2015_2019_kt / +d.zamestnani_prumer_2015_2019_tis,
      y: (+d.zamestnani_C_2023_tis / +d.zamestnani_C_2015_tis - 1) * 100,
      c15: +d.zamestnani_C_2015_tis, c23: +d.zamestnani_C_2023_tis,
    }));
    const avg = (d3.sum(data, (d) => d.c23) / d3.sum(data, (d) => d.c15) - 1) * 100;
    const corr = (list) => {
      const lx = list.map((d) => Math.log10(d.x));
      const ly = list.map((d) => d.y);
      const mx = d3.mean(lx);
      const my = d3.mean(ly);
      return d3.sum(lx, (v, i) => (v - mx) * (ly[i] - my)) / Math.sqrt(d3.sum(lx, (v) => (v - mx) ** 2) * d3.sum(ly, (v) => (v - my) ** 2));
    };
    const { svg, W, H } = canvas(el);
    const m = { top: 20, right: 20, bottom: 92, left: 76 };
    const x = d3.scaleLog().domain([0.15, 40]).range([m.left, W - m.right]);
    const y = d3.scaleLinear().domain([-19, 8]).range([H - m.bottom, m.top]);
    const r = d3.scaleSqrt().domain([0, d3.max(data, (d) => d.c15)]).range([0, 34]);
    rect(svg, x(1), x(40), y(avg), y(-19) - y(avg), C.tint);
    yAxis(svg, y, m.left, W - m.left - m.right, { ticks: [-15, -10, -5, 0, 5], format: (v) => (v === 5 ? "+5 %" : sgn(v)) });
    xAxis(svg, x, H - m.bottom, { ticks: [0.3, 1, 3, 10, 30], format: (v) => fmt(v, v < 1 ? 1 : 0), grid: H - m.bottom - m.top });
    vline(svg, x(1), m.top, H - m.bottom, { color: C.grey, dashed: true });
    hline(svg, y(avg), m.left, W - m.right, { color: C.grey, dashed: true });
    txt(svg, (m.left + W - m.right) / 2, H - 16, "Emise EU ETS na zaměstnaného, 2015–2019 (t CO₂, log. škála)", { anchor: "middle", size: FS.tick, color: C.grey });
    txt(svg, W - m.right - 12, H - m.bottom - 20, "Hodně emisí, místa ubývají", { anchor: "end", bold: true, color: C.energy });
    const noPrague = data.filter((d) => d.name !== "Praha");
    lines(svg, W - m.right - 12, m.top + 14, [
      [[`korelace ${fmt(corr(data), 2)} (bez Prahy ${fmt(corr(noPrague), 2)}; n = ${data.length})`, { bold: true }]],
      `čárkovaně průměr ČR ${sgn(avg, 1)} %`,
    ], { anchor: "end", size: FS.small, top: true });
    const pos = {
      Praha: [-28, 0, "end"], "Královéhradecký": "r", "Moravskoslezský": [-20, -70, "end"], "Středočeský": "t",
      "Ústecký": "t", "Zlínský": [-30, -50, "end"], Vysočina: "l", "Plzeňský": [-40, 30, "end"],
      "Jihočeský": [10, 70, "start"], "Jihomoravský": [40, 100, "start"], "Olomoucký": "br",
      "Pardubický": "r", "Liberecký": "b", "Karlovarský": "r",
    };
    const g = svg.append("g");
    data.forEach((d) => {
      const hot = d.x > 10;
      const color = hot ? C.energy : C.cz;
      g.append("circle").datum(d).attr("cx", x(d.x)).attr("cy", y(d.y)).attr("r", r(d.c15))
        .attr("fill", color).attr("fill-opacity", 0.9).attr("stroke", "white").attr("stroke-width", 2)
        .call(hover, (d) => `<strong>${d.name}</strong><br>Emise na zaměstnaného: ${fmt(d.x, 1)} t<br>Zaměstnanost v průmyslu 2015 → 2023: ${sgn(d.y, 1)} %`);
      bubbleLabel(svg, x(d.x), y(d.y), r(d.c15), `${d.name} ${sgn(d.y)} %`, pos[d.name] || "t", { size: FS.small, bold: hot, color: hot ? C.energy : C.text });
    });
  };

  // 27 — appendix: three measures of size
  CHARTS["priloha-velikost"] = async (el) => {
    const data = await sizeRows();
    const { svg, W, H } = canvas(el);
    const lw = LW;
    const head = 40;
    const y = rows(data.length, head + 10, H - 60, 0.25);
    const cols = [
      { title: "Podíl na HPH 2025", x0: lw + 10, w: 0.19 * (W - lw), max: 21, v: (d) => d.share, label: (d) => [[pct(d.share, 1)], [` (${fmt(d.hphAbs, 1)} mld. €)`, { color: C.grey }]] },
      { title: "Podíl na zaměstnanosti 2025", x0: lw + 10 + 0.415 * (W - lw), w: 0.165 * (W - lw), max: 16, v: (d) => d.empShare, label: (d) => [[pct(d.empShare, 1)], [` (${fmt(d.emp)} tis.)`, { color: C.grey }]] },
      { title: "Tržby 2024", x0: lw + 10 + 0.77 * (W - lw), w: 0.105 * (W - lw), max: 72, v: (d) => d.sales, label: (d) => [[`${fmt(d.sales, 1)} mld. €`]] },
    ];
    cols.forEach((c) => {
      const x = d3.scaleLinear().domain([0, c.max]).range([c.x0, c.x0 + c.w]);
      txt(svg, c.x0, 14, c.title, { size: FS.small, color: C.grey });
      data.forEach((d, i) => {
        rect(svg, x(0), x(c.v(d)), y(i), y.bandwidth(), groupColor(d.nace));
        txt(svg, x(c.v(d)) + 8, y(i) + y.bandwidth() / 2, c.label(d), { size: FS.small });
      });
    });
    data.forEach((d, i) => txt(svg, lw - 14, y(i) + y.bandwidth() / 2, d.name, { anchor: "end", size: FS.small + 1 }));
    legend(svg, GROUPS, W - 900, H - 20, { size: FS.small });
  };

  // 28 — appendix: contributions to growth
  CHARTS["priloha-prispevky"] = async (el) => {
    const data = (await sheet("s04-vyvoj")).map((d) => ({
      nace: d.NACE, name: d.obor, w: +d.vaha_HPH_2015 * 100, ch: +d.zmena_vyroby_2015_2025 * 100, c: +d.prispevek_pb,
    })).sort((a, b) => b.c - a.c);
    const { svg, W, H } = canvas(el);
    const lw = LW;
    const y = rows(data.length, 60, H - 60, 0.25);
    const bw = y.bandwidth();
    const xw = d3.scaleLinear().domain([0, 20]).range([lw + 10, lw + 0.3 * (W - lw)]);
    const xc = d3.scaleLinear().domain([-30, 80]).range([lw + 0.45 * (W - lw), W - 130]);
    const hs = { size: FS.small, color: C.grey, top: true };
    lines(svg, xw(0), 4, ["Váha: podíl na HPH", "zpracovatelského průmyslu 2015"], hs);
    lines(svg, xc(-30), 4, ["Změna objemu výroby 2015 → 2025"], hs);
    lines(svg, W - 20, 4, ["Příspěvek", "(p. b.)"], { ...hs, anchor: "end" });
    vline(svg, xc(0), 50, H - 60, { color: C.grey });
    data.forEach((d, i) => {
      const cy = y(i) + bw / 2;
      txt(svg, lw - 14, cy, d.name, { anchor: "end", size: FS.small + 1 });
      rect(svg, xw(0), xw(d.w), y(i), bw, C.cz);
      txt(svg, xw(d.w) + 8, cy, pct(d.w, 1), { size: FS.small });
      rect(svg, xc(0), xc(d.ch), y(i), bw, groupColor(d.nace));
      const neg = d.ch < 0 || +Math.abs(d.ch).toFixed(0) === 0;
      txt(svg, xc(d.ch) + (neg ? -8 : 8), cy, (d.ch < 0 && +Math.abs(d.ch).toFixed(0) === 0 ? "−0" : sgn(d.ch)) + " %", { anchor: neg ? "end" : "start", size: FS.small });
      txt(svg, W - 20, cy, sgn(d.c, 2), { anchor: "end", size: FS.small + 1, bold: Math.abs(d.c) >= 0.5 });
    });
    legend(svg, GROUPS, xc(-30), H - 20, { size: FS.small });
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
    "Teplo": "#f3a65a",
    "Biomasa": "#d1ae7f",
    "Odpady": "#d3d7db",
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
  CHARTS["priloha-energie-2"] = async (el) => {
    await energyMix(true)(el);
    if (DEV) devColors(el, ENERGY_2, energyMix(true));
  };

  // Households vs. energy-intensive industry by country, values read off a
  // chart image; Czechia highlighted, the rest grey. Same country order in
  // both groups, sorted by industry; a country without values goes last.
  CHARTS["domacnosti-prumysl"] = async (el) => {
    const data = (await sheet("domacnosti-prumysl")).map((d) => ({
      code: d.zeme, name: COUNTRY[d.zeme] || d.zeme, h: num(d.domacnosti), i: num(d.energeticky_narocny_prumysl),
    })).sort((a, b) => (b.i ?? -1) - (a.i ?? -1));
    const CZ_BAR = "#004c6b";
    const groups = [
      { key: "h", label: "Domácnosti" },
      { key: "i", label: "Energeticky náročný průmysl" },
    ];
    const { svg, W, H } = canvas(el);
    const m = { top: 40, right: 20, bottom: 100, left: 64 };
    const y = d3.scaleLinear().domain([0, 14]).range([H - m.bottom, m.top]);
    const xg = d3.scaleBand().domain(groups.map((g) => g.key)).range([m.left + 20, W - m.right]).paddingInner(0.12);
    const xc = d3.scaleBand().domain(data.map((d) => d.name)).range([0, xg.bandwidth()]).padding(0.3);
    yAxis(svg, y, m.left, W - m.left - m.right, { ticks: d3.range(0, 15, 2), format: (v) => pct(v) });
    groups.forEach((g) => {
      const gx = xg(g.key);
      data.forEach((d) => {
        const bx = gx + xc(d.name);
        const cx = bx + xc.bandwidth() / 2;
        const cz = d.code === "CZ";
        const v = d[g.key];
        txt(svg, cx, y(0) + 26, d.name, { anchor: "middle", size: FS.small, bold: cz, color: cz ? CZ_BAR : C.text });
        if (v == null) {
          txt(svg, cx, y(0) - 16, "DOPLNIT", { anchor: "middle", size: FS.small, color: C.grey });
          return;
        }
        rect(svg, bx, bx + xc.bandwidth(), y(v), y(0) - y(v), cz ? CZ_BAR : C.other)
          .call(hover, () => `<strong>${d.name}</strong><br>${g.label}: ${pct(v, 1)}`);
        txt(svg, cx, y(v) - 16, pct(v, 1), { anchor: "middle", size: FS.value, bold: cz, color: cz ? CZ_BAR : C.text });
      });
      txt(svg, gx + xg.bandwidth() / 2, y(0) + 72, g.label, { anchor: "middle", bold: true });
    });
  };

  // ?dev=1: a native colour picker per palette entry under the slide, redrawing
  // the chart on each change. ponytail: the edits live until a reload; paste
  // the printed palette back into the source to keep them.
  function devColors(el, palette, draw) {
    const box = document.createElement("div");
    box.style.cssText = "display:flex;flex-wrap:wrap;gap:6px 18px;margin:12px 0;font-size:14px";
    const out = document.createElement("pre");
    out.style.cssText = "font-size:12px;user-select:all";
    const show = () => { out.textContent = JSON.stringify(palette, null, 2); };
    Object.keys(palette).forEach((name) => {
      const input = document.createElement("input");
      input.type = "color";
      input.value = palette[name];
      input.addEventListener("input", () => {
        palette[name] = input.value;
        show();
        el.replaceChildren();
        draw(el);
      });
      const label = document.createElement("label");
      label.append(input, " " + name);
      box.append(label);
    });
    show();
    el.closest(".slide").after(box, out);
  }

  // 30 — appendix: imports and exports
  CHARTS["priloha-obchod"] = async (el) => {
    const marks = { C24: "  [CBAM]", C20: "  [CBAM*]", C23: "  [CBAM*]" };
    const data = (await sheet("s08-obchod")).map((d) => ({
      nace: d.NACE, name: d.obor + (marks[d.NACE] || ""),
      ie: +d["dovoz_z_EU_%"], io: +d["dovoz_mimo_EU_%"],
      ee: +d["vyvoz_do_EU_%_produkce"], eo: +d["vyvoz_mimo_oblast_ETS_%_produkce"],
    })).sort((a, b) => b.ie + b.io - (a.ie + a.io));
    const { svg, W, H } = canvas(el);
    const lw = LW;
    const y = rows(data.length, 50, H - 60, 0.25);
    const bw = y.bandwidth();
    const xi = d3.scaleLinear().domain([0, 100]).range([lw + 10, lw + 0.48 * (W - lw)]);
    const xe = d3.scaleLinear().domain([0, 100]).range([lw + 0.56 * (W - lw), W - 50]);
    txt(svg, xi(0), 14, "Dovozní penetrace 2024: dovoz z EU / z mimo EU", { size: FS.small, color: C.grey });
    txt(svg, xe(0), 14, "Vývoz 2024 (% produkce): do EU / mimo oblast EU ETS", { size: FS.small, color: C.grey });
    data.forEach((d, i) => {
      const cy = y(i) + bw / 2;
      txt(svg, lw - 14, cy, d.name, { anchor: "end", size: FS.small + 1 });
      rect(svg, xi(0), xi(d.ie), y(i), bw, C.cz);
      rect(svg, xi(d.ie), xi(d.ie + d.io), y(i), bw, C.energy);
      txt(svg, xi(d.ie + d.io) + 8, cy, pct(d.ie + d.io), { size: FS.small });
      rect(svg, xe(0), xe(d.ee), y(i), bw, "#9d9dc9");
      rect(svg, xe(d.ee), xe(d.ee + d.eo), y(i), bw, C.energyLight);
      txt(svg, xe(d.ee + d.eo) + 8, cy, pct(d.ee + d.eo), { size: FS.small });
    });
    legend(svg, [
      { label: "EU", color: C.cz },
      { label: "mimo EU (u vývozu: mimo EU, Norsko a Švýcarsko)", color: C.energy },
    ], xe(0), H - 20, { size: FS.small });
  };

  // 31 — appendix: summary table, shaded by rank among the 18 branches
  CHARTS.souhrn = async (el) => {
    const [table, size] = await Promise.all([sheet("s31-souhrn"), sizeRows()]);
    const share = new Map(size.map((d) => [d.nace, d.share]));
    // The sheet's share column is rounded to two decimals; see sizeRows().
    const data = table.map((d) => ({ ...d, "podil_HPH_%": share.get(d.NACE) }));
    const cols = [
      { key: "podil_HPH_%", head: ["Podíl na HPH", "průmyslu 2025"], f: (v) => pct(v, 1), shade: "flat" },
      { key: "zmena_vyroby_2015_2025_%", head: ["Výroba", "2015 → 2025"], f: (v) => sgn(v) + " %", shade: "diverging" },
      { key: "TJ_mil_EUR_HPH", head: ["Energie", "TJ/mil. € HPH"], f: fmtTJ },
      { key: "energie_%_nakladu", head: ["Energie", "% nákladů"], f: (v) => pct(v, 1) },
      { key: "prace_%_nakladu", head: ["Práce", "% nákladů"], f: (v) => pct(v) },
      { key: "dovozni_penetrace_%", head: ["Dovozní", "penetrace"], f: (v) => pct(v) },
      { key: "dovoz_mimo_EU_%", head: ["z toho", "mimo EU"], f: (v) => pct(v) },
      { key: "vyvoz_mimo_oblast_ETS_%", head: ["Vývoz mimo", "oblast ETS"], f: (v) => pct(v) },
      { key: "prime_ETS_%HPH", head: ["Přímý náklad", "ETS, % HPH"], f: (v) => (Math.abs(v) < 0.05 ? "≈ 0" : sgn(v, 1) + " %"), shade: "value" },
    ];
    const { svg, W, H } = canvas(el);
    const lw = LW;
    const head = 70;
    const cw = (W - lw - 10) / cols.length;
    const y = rows(data.length, head, H, 0.1, Infinity);
    const red = d3.interpolateRgb("#fff3f5", C.energy);
    const blue = d3.interpolateRgb("#f0f7fd", C.core);
    cols.forEach((c, j) => {
      const cx = lw + 10 + j * cw + cw / 2;
      lines(svg, cx, 8, c.head, { anchor: "middle", size: FS.small, bold: true, color: C.grey, top: true });
      const vals = data.map((d) => +d[c.key]);
      const sorted = vals.slice().sort((a, b) => b - a);
      data.forEach((d, i) => {
        const v = +d[c.key];
        let t = 0;
        let fill;
        if (c.shade === "flat") fill = "#eef3f8";
        else if (c.shade === "diverging") fill = v >= 0 ? blue(Math.min(v / 76, 1)) : red(Math.min(-v / 30, 1));
        else if (c.shade === "value") { t = Math.max(v, 0) / d3.max(vals); fill = v > 0.05 ? red(t) : "white"; }
        else { t = 1 - sorted.indexOf(v) / (vals.length - 1); fill = red(t * 0.9); }
        if (c.shade === "diverging") t = Math.abs(v) / (v >= 0 ? 76 : 30);
        svg.append("rect").attr("x", lw + 10 + j * cw + 3).attr("y", y(i)).attr("width", cw - 6).attr("height", y.bandwidth()).attr("fill", fill);
        txt(svg, cx, y(i) + y.bandwidth() / 2, c.f(v), { anchor: "middle", size: FS.small, color: t > 0.6 ? "white" : C.text });
      });
    });
    data.forEach((d, i) => {
      const strong = group(d.NACE) === "energy";
      txt(svg, lw - 6, y(i) + y.bandwidth() / 2, d.obor, { anchor: "end", size: FS.small + 1, bold: strong, color: strong ? C.energy : C.text });
    });
  };

  // ── Deck v2 (Ohrožují ceny energií a povolenek český průmysl?) ─────────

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
      .map((d) => ({ nace: d.nace, name: d.obor, v: +d.cz_2015_2025_pct, de: +d.de_2015_2024_pct }))
      .sort((a, b) => b.v - a.v);
    changeRows(el, data, { de: true });
  };

  // Energy mix of the six most energy-intensive branches and the other twelve
  // as one row (energie_skladba_6, deck S13), carriers as the file names them.
  // Colours: the fuels of faktaoklimatu/dataviz (tokens/roles.yml).
  const MIX = [
    { name: "Uhlí, koks a koksárenské plyny", color: "#923255" },
    { name: "Ropa a ropné produkty", color: "#cb435c" },
    { name: "Zemní plyn", color: "#e57473" },
    { name: "Elektřina", color: "#0994c4" },
    { name: "Teplo", color: "#f3a65a" },
    { name: "Biomasa", color: "#d1ae7f" },
    { name: "Odpady", color: "#d3d7db" },
    { name: "Ostatní", color: "#eceef0" },
  ];
  const MIX_TOP = ["C24", "C20", "C17", "C23", "C16", "C10-12"];
  CHARTS["mix-paliv"] = async (el) => {
    const raw = await sheet("energie_skladba_6");
    const rowOf = (radek, name) => ({
      name, nace: radek === "ostatni" ? null : radek,
      shares: MIX.map((c) => +(raw.find((r) => r.radek === radek && r.zdroj === c.name)?.podil ?? 0)),
    });
    const data = MIX_TOP.map((n) => rowOf(n, raw.find((r) => r.radek === n).obor))
      .concat([rowOf("ostatni", "Ostatních 12 oborů")]);
    const { svg, W, H } = canvas(el);
    const lw = LW;
    // Seven rows only: they fill the height rather than keep the deck's bar thickness.
    const y = d3.scaleBand().domain(d3.range(data.length)).range([100, H]).paddingInner(0.35);
    const bw = y.bandwidth();
    const x = d3.scaleLinear().domain([0, 100]).range([lw, W - 10]);
    legend(svg, MIX.map((c) => ({ label: c.name, color: c.color })), 0, 14, { size: FS.small, columns: 4, columnWidth: W / 4, lineHeight: 36 });
    data.forEach((d, i) => {
      const cy = y(i) + bw / 2;
      if (!d.nace) hline(svg, y(i) - 14, 0, W, { color: C.light, width: 1.5 });
      txt(svg, 0, cy, d.name);
      let acc = 0;
      d.shares.forEach((v, k) => {
        rect(svg, x(acc), x(acc + v), y(i), bw, MIX[k].color)
          .call(hover, () => `<strong>${d.name}</strong><br>${MIX[k].name}: ${pct(v, 1)}`);
        if (v >= 7) txt(svg, x(acc + v / 2), cy, pct(v), { anchor: "middle", size: FS.small, color: d3.lab(MIX[k].color).l < 60 ? "white" : C.text });
        acc += v;
      });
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
  function etsBig(svg, data, W, H, o = {}) {
    const last5 = data.slice(-5);
    const share = (d3.sum(last5, (d) => d.a) / d3.sum(last5, (d) => d.e)) * 100;
    const big = o.side ? 200 : 96;
    const [bx, by] = o.side ? [0, H / 2 - 30] : [0, big * 0.4 + H * 0.2];
    txt(svg, bx, by, pct(share), { size: big, bold: true });
    txt(svg, bx, by + big * 0.62, o.side ? `emisí pokryly povolenky zdarma (${last5[0].year}–${last5[4].year})` : "povolenek zdarma", { size: o.side ? FS.small : FS.label, color: C.grey });
    const box = o.side ? { x: W * 0.42, y: by - big * 0.36, w: W * 0.42, h: big * 0.72 } : { x: 0, y: by + big * 0.6 + 80, w: W - 220, h: Math.min(170, H - by - big * 0.6 - 130) };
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
    etsBig(svg, await etsYears(), W, H, { side: true });
  };

  // Deck S16: one panel per sector, each on its own scale.
  const ETS_SECTORS = { "zdarma-ocel": "Výroba oceli", "zdarma-cement": "Výroba cementu", "zdarma-sklo": "Sklo a keramika", "zdarma-chemie": "Chemikálie" };
  Object.keys(ETS_SECTORS).forEach((key) => {
    CHARTS[key] = async (el) => {
      const { svg, W, H } = canvas(el);
      etsBig(svg, await etsYears(ETS_SECTORS[key]), W, H);
    };
  });

  // Cement plants and the area within 300 km of them: cement travels short.
  const CEMENT_PLANTS = [
    { name: "Čížkovice", lon: 14.03, lat: 50.48 },
    { name: "Radotín", lon: 14.33, lat: 49.99 },
    { name: "Prachovice", lon: 15.62, lat: 49.90 },
    { name: "Mokrá", lon: 16.75, lat: 49.22 },
    { name: "Hranice", lon: 17.73, lat: 49.54 },
  ];
  const NEIGHBOURS = [
    { name: "Německo", lon: 12.0, lat: 50.9 }, { name: "Polsko", lon: 17.3, lat: 51.0 },
    { name: "Rakousko", lon: 15.0, lat: 48.2 }, { name: "Slovensko", lon: 19.0, lat: 48.9 },
  ];
  CHARTS["cement-mapa"] = async (el) => {
    const geo = await d3.json(DIR + "kraje.json");
    const { svg, W, H } = canvas(el);
    const circles = CEMENT_PLANTS.map((p) => d3.geoCircle().center([p.lon, p.lat]).radius(300 / 111.2)());
    const projection = d3.geoMercator().fitExtent([[10, 10], [W - 10, H - 50]], { type: "FeatureCollection", features: circles.map((c) => ({ type: "Feature", geometry: c })) });
    const path = d3.geoPath(projection);
    circles.forEach((c) => svg.append("path").attr("d", path(c)).attr("fill", C.energyLight).attr("fill-opacity", 0.22).attr("stroke", "none"));
    svg.append("g").selectAll("path").data(geo.features).join("path")
      .attr("d", path).attr("fill", "#dfe2e5").attr("fill-opacity", 0.8).attr("stroke", "white").attr("stroke-width", 1.5);
    NEIGHBOURS.forEach((n) => {
      const [nx, ny] = projection([n.lon, n.lat]);
      txt(svg, nx, ny, n.name, { anchor: "middle", size: FS.small, color: C.grey });
    });
    CEMENT_PLANTS.forEach((p) => {
      const [px, py] = projection([p.lon, p.lat]);
      svg.append("circle").attr("cx", px).attr("cy", py).attr("r", 10).attr("fill", C.energy).attr("stroke", "white").attr("stroke-width", 3);
      txt(svg, px, py - 24, p.name, { anchor: "middle", size: FS.small, bold: true });
    });
    legend(svg, [{ label: "do 300 km od cementárny", color: C.energyLight }, { label: "cementárna", color: C.energy, kind: "dot" }], 10, H - 20, { size: FS.small });
  };

  // ── Start ────────────────────────────────────────────────────────────────
  // Text widths are measured for legends and labels, so wait for the fonts.
  Promise.all(["400 22px Roboto", "700 22px Roboto"].map((f) => document.fonts.load(f))).then(() => {
    document.querySelectorAll(".slide-chart[data-chart]").forEach((el) => {
      const draw = CHARTS[el.dataset.chart];
      if (!draw) return console.warn("Neznámý graf:", el.dataset.chart);
      Promise.resolve(draw(el)).catch((err) => console.error("Graf " + el.dataset.chart, err));
    });
  });
})();
