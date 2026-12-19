// A slide as plain SVG for Illustrator (slides.js loads this for "SVG"): the
// slide rebuilt from what the browser laid out, in its 1920 × 1080 design px.
// Boxes with a background or border become rects, text becomes one <text> per
// line and style run, the charts' SVGs and images go in as they are. Fonts
// are named, not embedded: Roboto and Inter must be installed where it opens.
(function () {
    const NS = "http://www.w3.org/2000/svg";
    const WEIGHT = { 100: "Thin", 200: "ExtraLight", 300: "Light", 400: "Regular", 500: "Medium", 600: "SemiBold", 700: "Bold", 800: "ExtraBold", 900: "Black" };

    // rgb()/rgba() to a hex colour and its opacity; null when transparent.
    function paint(css) {
        const m = css.match(/[\d.]+/g);
        if (!m || (m.length > 3 && +m[3] === 0)) return null;
        return { color: "#" + m.slice(0, 3).map((v) => (+v).toString(16).padStart(2, "0")).join(""), opacity: m.length > 3 ? +m[3] : 1 };
    }

    // Illustrator finds a font by its PostScript name ("Roboto-Bold"), the family follows as a fallback.
    function font(cs) {
        const family = cs.fontFamily.split(",")[0].replace(/["']/g, "").trim();
        const style = (WEIGHT[cs.fontWeight] || "Regular") + (cs.fontStyle === "italic" ? "Italic" : "");
        return { "font-family": `${family}-${style.replace("RegularItalic", "Italic")}, ${family}`, "font-weight": cs.fontWeight, "font-style": cs.fontStyle === "italic" ? "italic" : null };
    }

    function el(parent, name, attrs) {
        const node = parent.appendChild(document.createElementNS(NS, name));
        for (const [k, v] of Object.entries(attrs)) if (v != null) node.setAttribute(k, v);
        return node;
    }

    // ::before and ::after (the slide number, numbered points) as real spans
    // while exporting, so they are laid out and read like any other text.
    function materializePseudo(slide) {
        const added = [];
        [slide, ...slide.querySelectorAll("*")].forEach((node) => ["::before", "::after"].forEach((pseudo) => {
            const cs = getComputedStyle(node, pseudo);
            if (!cs.content || cs.content === "none" || cs.content === "normal") return;
            const text = cs.content.replace(/"([^"]*)"|attr\(([\w-]+)\)|counter\([\w-]+\)/g, (all, str, attr) =>
                str ?? (attr ? node.getAttribute(attr) || "" : String([...node.parentNode.children].filter((c) => c.tagName === node.tagName).indexOf(node) + 1)));
            const span = document.createElement("span");
            for (const prop of cs) span.style.setProperty(prop, cs.getPropertyValue(prop));
            span.style.content = "none";
            span.textContent = text;
            span.dataset.pseudo = pseudo;
            if (pseudo === "::before") node.prepend(span); else node.append(span);
            added.push(span);
        }));
        const hide = document.head.appendChild(document.createElement("style"));
        hide.textContent = ".slide-svg-export *::before, .slide-svg-export *::after, .slide-svg-export::after { content: none !important; }";
        slide.classList.add("slide-svg-export");
        return () => { added.forEach((s) => s.remove()); hide.remove(); slide.classList.remove("slide-svg-export"); };
    }

    // One <text> per line of a text node: the characters grouped by the line box they sit in.
    function textLines(node, cs, out, at) {
        const range = document.createRange();
        const size = parseFloat(cs.fontSize);
        let line = null;
        const flush = () => {
            if (line && line.text.trim()) out.push(line);
            line = null;
        };
        const s = node.textContent;
        for (let i = 0; i < s.length; i++) {
            range.setStart(node, i);
            range.setEnd(node, i + 1);
            const r = range.getClientRects()[0];
            if (!r || !r.width) continue; // collapsed white space
            if (!line || Math.abs(r.top - line.top) > size / 2) {
                flush();
                // Baseline at about 0.79 of the content box (Roboto and Inter alike).
                line = { top: r.top, x: at.x(r.left), y: at.y(r.top + r.height * 0.79), text: "" };
            }
            line.text += /\s/.test(s[i]) ? " " : s[i];
        }
        flush();
    }

    async function slideToSvg(slide) {
        const restore = materializePseudo(slide);
        try {
            const box = slide.getBoundingClientRect();
            const k = 1920 / box.width;
            const at = { x: (v) => +((v - box.left) * k).toFixed(2), y: (v) => +((v - box.top) * k).toFixed(2) };
            const W = 1920;
            const H = Math.round(box.height * k);
            const root = document.createElementNS(NS, "svg");
            root.setAttribute("xmlns", NS);
            root.setAttribute("width", W);
            root.setAttribute("height", H);
            root.setAttribute("viewBox", `0 0 ${W} ${H}`);
            const images = [];

            const walk = (node) => {
                const cs = getComputedStyle(node);
                if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity === 0) return;
                const r = node.getBoundingClientRect();
                const pos = { x: at.x(r.left), y: at.y(r.top), width: +(r.width * k).toFixed(2), height: +(r.height * k).toFixed(2) };
                if (node instanceof SVGSVGElement) {
                    const copy = node.cloneNode(true);
                    // The charts' text by PostScript name too.
                    const src = node.querySelectorAll("text, tspan");
                    copy.querySelectorAll("text, tspan").forEach((t, i) => {
                        const f = font(getComputedStyle(src[i]));
                        t.setAttribute("font-family", f["font-family"]);
                    });
                    copy.removeAttribute("style");
                    copy.removeAttribute("class");
                    Object.entries(pos).forEach(([a, v]) => copy.setAttribute(a, v));
                    root.appendChild(copy);
                    return;
                }
                if (node.tagName === "IMG") {
                    images.push([el(root, "image", pos), node.currentSrc || node.src]);
                    return;
                }
                const bg = paint(cs.backgroundColor);
                if (bg && pos.width && pos.height) {
                    const radius = parseFloat(cs.borderTopLeftRadius) || 0;
                    el(root, "rect", { ...pos, rx: radius ? Math.min(radius * k, pos.width / 2) : null, fill: bg.color, "fill-opacity": bg.opacity < 1 ? bg.opacity : null });
                }
                if (node !== slide) {
                    [["Top", pos.x, pos.y, pos.x + pos.width, pos.y], ["Bottom", pos.x, pos.y + pos.height, pos.x + pos.width, pos.y + pos.height],
                        ["Left", pos.x, pos.y, pos.x, pos.y + pos.height], ["Right", pos.x + pos.width, pos.y, pos.x + pos.width, pos.y + pos.height]]
                        .forEach(([side, x1, y1, x2, y2]) => {
                            const w = parseFloat(cs[`border${side}Width`]);
                            const c = paint(cs[`border${side}Color`]);
                            if (w && c && cs[`border${side}Style`] !== "none") el(root, "line", { x1, y1, x2, y2, stroke: c.color, "stroke-opacity": c.opacity < 1 ? c.opacity : null, "stroke-width": +(w * k).toFixed(2) });
                        });
                }
                node.childNodes.forEach((child) => {
                    if (child.nodeType === Node.ELEMENT_NODE) return walk(child);
                    if (child.nodeType !== Node.TEXT_NODE || !child.textContent.trim()) return;
                    const lines = [];
                    textLines(child, cs, lines, at);
                    const fill = paint(cs.color) || { color: "#000000", opacity: 1 };
                    const transform = { uppercase: (t) => t.toUpperCase(), lowercase: (t) => t.toLowerCase() }[cs.textTransform] || ((t) => t);
                    lines.forEach((l) => el(root, "text", {
                        x: l.x, y: l.y, ...font(cs), "font-size": +(parseFloat(cs.fontSize) * k).toFixed(2),
                        "letter-spacing": cs.letterSpacing !== "normal" ? parseFloat(cs.letterSpacing) * k : null,
                        fill: fill.color, "fill-opacity": fill.opacity < 1 ? fill.opacity : null,
                    }).textContent = transform(l.text.replace(/\s+$/, "")));
                });
            };
            walk(slide);

            // Images inline, so the file stands alone.
            await Promise.all(images.map(async ([image, src]) => {
                const blob = await (await fetch(src)).blob();
                const url = await new Promise((resolve) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(reader.result);
                    reader.readAsDataURL(blob);
                });
                image.setAttribute("href", url);
            }));
            return new XMLSerializer().serializeToString(root);
        } finally {
            restore();
        }
    }

    window.slideToSvg = slideToSvg;
})();
