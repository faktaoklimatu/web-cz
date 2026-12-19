// Slides layout: numbers the slides (shown in their corner, #snimka-3 links),
// puts a line under each (download the slide as PNG or SVG, present from it,
// switch between its variants) and runs the fullscreen presentation mode. Scaling needs no script, see
// _slides.scss.
(function () {
    const deck = document.getElementById("slide-deck");
    if (!deck) return;

    // ?dev=1: the style panel (slides-dev.js) beside the deck; the edits it
    // keeps in this browser apply now, before the charts measure their slides.
    if (new URLSearchParams(location.search).get("dev") === "1") {
        const style = document.head.appendChild(document.createElement("style"));
        style.id = "slides-dev-css";
        try { style.textContent = localStorage.getItem("slides-dev-css") || ""; } catch (e) { /* private window */ }
        document.body.style.marginRight = "360px";
        document.body.appendChild(document.createElement("script")).src = "/assets-local/js/slides-dev.js";
    }

    // A slide with data-variant ("B", slide.html) is an alternative to the slide
    // before it: they share a number (8A, 8B) and one of them shows at a time,
    // the first until the reader switches. Presenting and printing take the
    // shown one; a newly shown slide fires "slideshown" for its charts.
    const slides = Array.from(deck.querySelectorAll(".slide"));
    const groups = [];
    slides.forEach((slide) => {
        if (slide.dataset.variant && groups.length) groups[groups.length - 1].push(slide);
        else groups.push([slide]);
    });
    const groupOf = new Map();
    groups.forEach((group, i) => group.forEach((slide, k) => {
        groupOf.set(slide, group);
        slide.dataset.letter = group.length > 1 ? slide.dataset.variant || "A" : "";
        slide.dataset.number = i + 1 + slide.dataset.letter;
        if (!slide.id) slide.id = "snimka-" + (i + 1) + (k ? slide.dataset.letter.toLowerCase() : "");
        slide.hidden = k > 0;
    }));
    // A slide with data-skip (slide.html skip) stays in the deck but not in the presentation.
    const shown = () => slides.filter((slide) => !slide.hidden && !slide.hasAttribute("data-skip"));
    // A contents list (.slide__toc) gets the numbers of the section slides, in order.
    const sections = slides.filter((slide) => slide.classList.contains("slide--section"));
    deck.querySelectorAll(".slide__toc > li").forEach((li, i) => {
        if (sections[i]) li.dataset.slide = sections[i].dataset.number;
    });

    function choose(slide) {
        if (!slide.hidden) return;
        groupOf.get(slide).forEach((other) => { other.hidden = other !== slide; });
        slide.dispatchEvent(new CustomEvent("slideshown", { bubbles: true }));
    }

    // The ids did not exist yet when the browser tried to follow the URL hash.
    if (location.hash) {
        const target = document.getElementById(location.hash.slice(1));
        if (target) {
            if (target.matches(".slide")) choose(target);
            target.scrollIntoView();
        }
    }

    let current = 0;

    // PNG: html-to-image copies the slide with its computed styles into an
    // SVG foreignObject and draws that onto a canvas. SVG: slides-svg.js
    // rebuilds the slide as plain vectors and text, which Illustrator reads.
    const scripts = {};
    function loadScript(src, global) {
        scripts[src] = scripts[src] || new Promise((resolve, reject) => {
            const script = document.createElement("script");
            script.src = src;
            script.onload = () => resolve(window[global]);
            script.onerror = reject;
            document.head.appendChild(script);
        });
        return scripts[src];
    }

    async function download(slide, format) {
        let url;
        if (format === "png") {
            const lib = await loadScript("https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js", "htmlToImage");
            url = await lib.toPng(slide, { pixelRatio: 1920 / slide.offsetWidth, backgroundColor: "white" });
        } else {
            const toSvg = await loadScript("/assets-local/js/slides-svg.js", "slideToSvg");
            url = URL.createObjectURL(new Blob([await toSvg(slide)], { type: "image/svg+xml" }));
        }
        const link = document.createElement("a");
        const slug = location.pathname.split("/").filter(Boolean).pop() || "snimek";
        link.download = `${slug.replace(/\.html$/, "")}-${slide.dataset.number}.${format}`;
        link.href = url;
        link.click();
    }

    slides.forEach((slide) => {
        const foot = document.createElement("div");
        foot.className = "slide-foot";
        const downloads = document.createElement("span");
        downloads.append((deck.dataset.labelDownload || "Download") + ": ");
        ["png", "svg"].forEach((format, k) => {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = format.toUpperCase();
            button.addEventListener("click", () => download(slide, format).catch((err) => console.error(err)));
            downloads.append(button);
            if (!k) downloads.append(", ");
        });
        const present = document.createElement("button");
        present.type = "button";
        present.textContent = "▶ " + (deck.dataset.labelPresentHere || "Present from here");
        present.addEventListener("click", () => start(slide));
        foot.append(downloads, present);
        // Each variant's own line: its letter pressed, the others' switch to them.
        const group = groupOf.get(slide);
        if (group.length > 1) {
            const variants = document.createElement("span");
            variants.append((deck.dataset.labelVariant || "Variant") + ": ");
            group.forEach((other) => {
                const button = document.createElement("button");
                button.type = "button";
                button.textContent = other.dataset.letter;
                button.setAttribute("aria-pressed", other === slide);
                button.addEventListener("click", () => choose(other));
                variants.append(button, " ");
            });
            foot.prepend(variants);
        }
        slide.after(foot);
    });

    const controls = document.createElement("div");
    controls.className = "slide-deck__controls";
    [["prev", "‹", -1], ["next", "›", 1], ["close", "×", 0]].forEach(([name, text, step]) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = text;
        button.title = deck.dataset["label" + name[0].toUpperCase() + name.slice(1)] || name;
        button.setAttribute("aria-label", button.title);
        button.addEventListener("click", (event) => {
            event.stopPropagation();
            if (step) show(current + step); else stop();
        });
        controls.appendChild(button);
    });
    deck.appendChild(controls);

    function show(index) {
        const list = shown();
        current = Math.max(0, Math.min(list.length - 1, index));
        slides.forEach((slide) => slide.classList.toggle("is-current", slide === list[current]));
    }

    function presenting() {
        return deck.classList.contains("is-presenting");
    }

    function start(from) {
        // Start from the given slide, or from the one the reader has scrolled to.
        const list = shown();
        const first = from ? list.indexOf(from)
            : list.findIndex((slide) => slide.getBoundingClientRect().bottom > window.innerHeight / 3);
        show(first < 0 ? 0 : first);
        deck.classList.add("is-presenting");
        document.documentElement.classList.add("slides-presenting");
        // Fullscreen is an extra; iPhones lack the API and get the same
        // stage drawn over the page instead.
        const root = document.documentElement;
        if (root.requestFullscreen) root.requestFullscreen().catch(() => {});
    }

    function stop() {
        if (!presenting()) return;
        deck.classList.remove("is-presenting");
        document.documentElement.classList.remove("slides-presenting");
        slides.forEach((slide) => slide.classList.remove("is-current"));
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        shown()[current].scrollIntoView();
    }

    // The PDF is the browser's own "Save as PDF": the print styles in
    // _slides.scss lay out one slide per 16:9 page.
    document.querySelectorAll("[data-slides-pdf]").forEach((button) => button.addEventListener("click", () => window.print()));

    document.querySelectorAll("[data-slides-present]").forEach((button) => button.addEventListener("click", () => start()));

    // Leaving fullscreen (Esc, the browser's own UI) ends the presentation.
    document.addEventListener("fullscreenchange", () => {
        if (!document.fullscreenElement) stop();
    });

    document.addEventListener("keydown", (event) => {
        if (!presenting() || event.altKey || event.ctrlKey || event.metaKey) return;
        const steps = {
            ArrowRight: 1, ArrowDown: 1, PageDown: 1, " ": 1, Enter: 1,
            ArrowLeft: -1, ArrowUp: -1, PageUp: -1, Backspace: -1,
        };
        if (event.key in steps) show(current + steps[event.key]);
        else if (event.key === "Home") show(0);
        else if (event.key === "End") show(shown().length - 1);
        else if (event.key === "Escape") stop();
        else return;
        event.preventDefault();
    });

    // Click or tap moves on; a swipe goes either way. Links keep working.
    let downX = null;
    deck.addEventListener("pointerdown", (event) => { downX = event.clientX; });
    deck.addEventListener("pointerup", (event) => {
        if (!presenting() || downX === null || event.target.closest("a, button, summary")) return;
        const dx = event.clientX - downX;
        downX = null;
        show(current + (dx > 50 ? -1 : 1));
    });
})();
