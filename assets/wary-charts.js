/* Wary Engine Progressive-Enhancement Benchmark Charts (generated from build_benchmark_charts.py)
 * Zero external dependencies. Upgrades [data-wary-chart] figures in place with instance-isolated
 * interactive SVGs while keeping static <img> fallbacks intact for no-JS, RSS, and @media print.
 */
(function () {
  "use strict";

  const DATA = {"smb":{"full_paired":{"n":322,"scenarios":234,"sessions":5092,"partial_fallback_models":["Muse Glimmer 1.5"],"union_gold":322,"union_n":322,"title":"Walking Wary's graph lifts all 5 models (up to +9.9 pts, 2.6x fewer calls)","footer":"Every probe solved by at least one low-effort model · 27/27 quiet controls silent","series":[{"id":"haiku","name":"Claude Haiku 5.5 (Low)","tier":"Budget cloud","local":false,"stats":[{"acc":34.8,"gold":112,"avg_calls":0.0,"p50_s":3.1,"avg_tok_k":1.9},{"acc":69.3,"gold":223,"avg_calls":8.9,"p50_s":15.9,"avg_tok_k":33.2},{"acc":34.5,"gold":111,"avg_calls":0.0,"p50_s":3.1,"avg_tok_k":1.4},{"acc":76.7,"gold":247,"avg_calls":5.52,"p50_s":15.7,"avg_tok_k":79.4}]},{"id":"gpt6l","name":"gpt-6-luna (Low)","tier":"Budget cloud","local":false,"stats":[{"acc":42.2,"gold":136,"avg_calls":0.0,"p50_s":1.4,"avg_tok_k":0.9},{"acc":71.1,"gold":229,"avg_calls":14.37,"p50_s":15.2,"avg_tok_k":41.4},{"acc":36.3,"gold":117,"avg_calls":0.0,"p50_s":2.0,"avg_tok_k":0.5},{"acc":79.8,"gold":257,"avg_calls":5.52,"p50_s":10.9,"avg_tok_k":60.0}]},{"id":"glimmer","name":"Muse Glimmer 1.5","tier":"Open model (local)","local":true,"stats":[{"acc":46.9,"gold":151,"avg_calls":0.0,"p50_s":12.8,"avg_tok_k":1.0},{"acc":78.9,"gold":254,"avg_calls":11.1,"p50_s":103.9,"avg_tok_k":25.7},{"acc":41.6,"gold":134,"avg_calls":0.0,"p50_s":12.6,"avg_tok_k":1.1},{"acc":88.8,"gold":286,"avg_calls":5.02,"p50_s":140.3,"avg_tok_k":51.8}]},{"id":"helium","name":"Gemini 4 Helium (Low)","tier":"Mid cloud","local":false,"stats":[{"acc":45.0,"gold":145,"avg_calls":0.0,"p50_s":6.2,"avg_tok_k":6.4},{"acc":95.3,"gold":307,"avg_calls":7.03,"p50_s":129.0,"avg_tok_k":37.7},{"acc":36.0,"gold":116,"avg_calls":0.0,"p50_s":8.1,"avg_tok_k":6.7},{"acc":95.7,"gold":308,"avg_calls":2.95,"p50_s":62.8,"avg_tok_k":46.3}]},{"id":"sonnet56","name":"Claude Sonnet 5.6 (Low)","tier":"Frontier coding","local":false,"stats":[{"acc":45.7,"gold":147,"avg_calls":0.0,"p50_s":4.9,"avg_tok_k":1.9},{"acc":95.3,"gold":307,"avg_calls":6.56,"p50_s":21.0,"avg_tok_k":48.3},{"acc":44.7,"gold":144,"avg_calls":0.0,"p50_s":4.1,"avg_tok_k":1.3},{"acc":96.0,"gold":309,"avg_calls":6.51,"p50_s":20.2,"avg_tok_k":107.8}]}],"escalation":{"google":[{"id":"helium-low","parent":null,"name":"Helium (Low)","full":"Gemini 4 Helium (Low)","scope":"Full 322","full_run":true,"acc":95.7,"gold":308,"p50_s":62.8,"avg_calls":2.95,"avg_tok_k":46.3},{"id":"helium-med","parent":"helium-low","name":"Helium (Med)","full":"Gemini 4 Helium (Medium)","scope":"14 unsolved misses (n=14)","full_run":false,"acc":98.8,"gold":318,"p50_s":159.7,"avg_calls":8.29,"avg_tok_k":232.8,"tested":14,"rescued":"10/14"},{"id":"neon-med","parent":null,"name":"Neon (Med)","full":"Gemini 4 Neon (Medium)","scope":"4 unsolved misses (n=4)","full_run":false,"acc":99.7,"gold":321,"p50_s":308.7,"avg_calls":11.5,"avg_tok_k":424.5,"tested":4,"rescued":"3/4"},{"id":"neon-high","parent":"neon-med","name":"Neon (High)","full":"Gemini 4 Neon (High)","scope":"1 unsolved miss (b30:F7, n=1)","full_run":false,"acc":99.7,"gold":321,"p50_s":537.3,"avg_calls":12.0,"avg_tok_k":663.8,"tested":1,"rescued":"0/1","lat_x":8.6,"tok_x":14.3}],"claude":[{"id":"sonnet-low","parent":null,"name":"Sonnet 5.6 (Low)","full":"Claude Sonnet 5.6 (Low)","scope":"Full 322","full_run":true,"acc":96.0,"gold":309,"p50_s":20.2,"avg_calls":6.51,"avg_tok_k":107.8},{"id":"sonnet-med","parent":"sonnet-low","name":"Sonnet 5.6 (Med)","full":"Claude Sonnet 5.6 (Medium)","scope":"13 Sonnet misses","full_run":false,"acc":97.2,"gold":313,"p50_s":26.6,"avg_calls":7.77,"avg_tok_k":138.1,"tested":13,"rescued":"4/13"},{"id":"opus-low","parent":null,"name":"Opus 5.6 (Low)","full":"Claude Opus 5.6 (Low)","scope":"13 Sonnet misses","full_run":false,"acc":99.4,"gold":320,"p50_s":25.0,"avg_calls":11.0,"avg_tok_k":145.3,"tested":13,"rescued":"11/13"},{"id":"opus-med","parent":"opus-low","name":"Opus 5.6 (Med)","full":"Claude Opus 5.6 (Medium)","scope":"2 unsolved misses (n=2)","full_run":false,"acc":99.7,"gold":321,"p50_s":28.4,"avg_calls":14.0,"avg_tok_k":207.3,"tested":2,"rescued":"1/2"},{"id":"opus-high","parent":"opus-med","name":"Opus 5.6 (High)","full":"Claude Opus 5.6 (High)","scope":"1 unsolved miss (b07:F1, n=1)","full_run":false,"acc":100.0,"gold":322,"p50_s":44.1,"avg_calls":13.0,"avg_tok_k":250.7,"tested":1,"rescued":"1/1"}],"openai":[{"id":"sol-low","parent":null,"name":"gpt-6.2-sol (Low)","full":"gpt-6.2-sol (Low)","scope":"Full 322","full_run":true,"acc":88.5,"gold":285,"p50_s":12.0,"avg_calls":5.07,"avg_tok_k":56.5},{"id":"sol-med","parent":"sol-low","name":"gpt-6.2-sol (Med)","full":"gpt-6.2-sol (Medium)","scope":"37 Sol misses","full_run":false,"acc":92.9,"gold":299,"p50_s":22.8,"avg_calls":12.7,"avg_tok_k":113.8,"tested":37,"rescued":"14/37"},{"id":"sol-high","parent":"sol-med","name":"gpt-6.2-sol (High)","full":"gpt-6.2-sol (High)","scope":"23 Sol misses","full_run":false,"acc":94.7,"gold":305,"p50_s":29.7,"avg_calls":16.26,"avg_tok_k":152.0,"tested":23,"rescued":"6/23"},{"id":"astra-low","parent":null,"name":"gpt-6.3-astra (Low)","full":"gpt-6.3-astra (Low)","scope":"17 Sol misses","full_run":false,"acc":98.8,"gold":318,"p50_s":14.8,"avg_calls":3.59,"avg_tok_k":26.3,"tested":17,"rescued":"13/17"},{"id":"astra-med","parent":"astra-low","name":"gpt-6.3-astra (Med)","full":"gpt-6.3-astra (Medium)","scope":"4 unsolved misses (n=4)","full_run":false,"acc":99.7,"gold":321,"p50_s":18.0,"avg_calls":6.75,"avg_tok_k":43.4,"tested":4,"rescued":"3/4"},{"id":"astra-high","parent":"astra-med","name":"gpt-6.3-astra (High)","full":"gpt-6.3-astra (High)","scope":"1 unsolved miss (a051:F2, n=1)","full_run":false,"acc":100.0,"gold":322,"p50_s":36.8,"avg_calls":18.0,"avg_tok_k":107.7,"tested":1,"rescued":"1/1"}],"local_anchor":{"id":"glimmer-full","parent":null,"name":"Glimmer 30B (open)","full":"Muse Glimmer 1.5 (open model, local)","scope":"Full 322","full_run":true,"acc":88.8,"gold":286,"p50_s":140.3,"avg_calls":5.02,"avg_tok_k":51.8}}}}};
  const SVG_NS = "http://www.w3.org/2000/svg";
  let instanceCounter = 0;

  function nextUid() {
    instanceCounter += 1;
    return "wc-" + instanceCounter;
  }

  function el(tag, attrs, text) {
    const n = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v !== null && v !== undefined) n.setAttribute(k, String(v));
      }
    }
    if (text !== null && text !== undefined) n.textContent = text;
    return n;
  }

  function cssVar(root, name) {
    return getComputedStyle(root).getPropertyValue(name).trim();
  }

  function escHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function drawYBreak(parent, x, y, col) {
    parent.appendChild(el("path", {
      d: `M ${x - 5} ${y + 3} L ${x + 5} ${y - 1} M ${x - 5} ${y - 1} L ${x + 5} ${y - 5}`,
      fill: "none",
      stroke: col,
      "stroke-width": 1.3,
      "stroke-linecap": "round"
    }));
  }

  function showPopover(stageEl, popEl, svgEl, svgX, svgY, htmlStr) {
    popEl.innerHTML = htmlStr;
    popEl.classList.add("show");
    const sRect = stageEl.getBoundingClientRect();
    const gRect = svgEl.getBoundingClientRect();
    const vb = svgEl.viewBox.baseVal;
    const px = (gRect.left - sRect.left) + (svgX / vb.width) * gRect.width;
    const py = (gRect.top - sRect.top) + (svgY / vb.height) * gRect.height;
    const pw = popEl.offsetWidth || 240;
    const ph = popEl.offsetHeight || 120;
    let left = px + 16;
    if (left + pw > sRect.width - 8) left = px - pw - 16;
    left = Math.max(6, Math.min(Math.max(6, sRect.width - pw - 6), left));
    const maxTop = Math.max(6, sRect.height - ph - 6);
    const top = Math.max(6, Math.min(maxTop, py - ph / 2));
    popEl.style.left = `${left}px`;
    popEl.style.top = `${top}px`;
  }

  function hidePopover(popEl) {
    popEl.classList.remove("show");
  }

  function wireScopedDrawers(root) {
    root.querySelectorAll(".util-btn[data-drawer-role]").forEach(btn => {
      btn.addEventListener("click", () => {
        const role = btn.getAttribute("data-drawer-role");
        const target = root.querySelector(`[data-role="${role}"]`);
        if (!target) return;
        const open = target.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(open));
      });
    });
  }

  function mountSMB(root, uid, initialView) {
    const fp = DATA.smb.full_paired;
    const view = initialView === "curve" ? "curve" : "calls";
    let pinnedKey = null;

    root.innerHTML =
      `<div class="fig-wrap">` +
        `<div class="fig-title" data-role="title"></div>` +
        `<div class="fig-sub" data-role="sub"></div>` +
        `<div class="fig-controls">` +
          `<div class="legend-inline" data-role="legend"></div>` +
        `</div>` +
        `<div class="stage" data-role="stage">` +
          `<div class="svg-scroll">` +
            `<svg class="viz" data-role="svg" viewBox="0 0 760 404" role="img" aria-label="StateMemBench benchmark chart"></svg>` +
          `</div>` +
          `<div class="popover" data-role="pop" role="status" aria-live="polite"></div>` +
        `</div>` +
        `<div class="fig-util">` +
          `<span class="util-note" data-role="note"></span>` +
          `<div class="util-actions">` +
            `<button type="button" class="util-btn" data-drawer-role="table" aria-controls="${uid}-table" aria-expanded="false">Data</button>` +
          `</div>` +
        `</div>` +
        `<div id="${uid}-table" class="drawer" data-role="table"></div>` +
      `</div>`;

    const titleEl = root.querySelector('[data-role="title"]');
    const subEl = root.querySelector('[data-role="sub"]');
    const legEl = root.querySelector('[data-role="legend"]');
    const stage = root.querySelector('[data-role="stage"]');
    const svg = root.querySelector('[data-role="svg"]');
    const pop = root.querySelector('[data-role="pop"]');
    const noteEl = root.querySelector('[data-role="note"]');
    const tblEl = root.querySelector('[data-role="table"]');

    wireScopedDrawers(root);

    function applyDim(activeKey, attrName) {
      svg.querySelectorAll(`[${attrName}]`).forEach(node => {
        const match = !activeKey || node.getAttribute(attrName) === activeKey;
        node.classList.toggle("dim", !match);
      });
    }

    function clearPin() {
      pinnedKey = null;
      hidePopover(pop);
      if (view === "calls") applyDim(null, "data-model");
    }

    root.addEventListener("keydown", ev => {
      if (ev.key === "Escape") clearPin();
    });

    function render() {
      svg.innerHTML = "";
      hidePopover(pop);
      pinnedKey = null;

      const bgClear = el("rect", { x: 0, y: 0, width: 760, height: 404, fill: "transparent" });
      bgClear.addEventListener("click", clearPin);
      svg.appendChild(bgClear);

      if (view === "calls") {
        titleEl.textContent = fp.title;
        subEl.textContent = `${fp.n} probes · ${fp.scenarios} scenarios · ${fp.sessions.toLocaleString()} sessions · Raw-log loop -> Wary graph walk`;
        legEl.innerHTML =
          `<span class="leg-item" style="color:var(--wc-parrot-cerulean);font-weight:600;"><span class="swatch-dot" style="background:transparent;border:1.8px solid var(--wc-parrot-cerulean);opacity:0.84;"></span> Raw-log loop (SQLite+FTS5)</span>` +
          `<span class="leg-item" style="color:var(--wc-navy);font-weight:600;"><span class="swatch-dot" style="background:var(--wc-navy);border:1.4px solid var(--wc-gold);"></span> Wary graph walk (Hook + MCP)</span>` +
          `<span style="color:var(--wc-rule);">|</span>` +
          `<span class="leg-item"><span class="swatch-dot" style="background:var(--wc-ink-faint);"></span> Cloud</span>` +
          `<span class="leg-item"><span class="swatch-sq" style="background:var(--wc-ink-faint);"></span> Open model</span>`;

        const M = { left: 48, right: 28, top: 42, bottom: 58, w: 760, h: 404 };
        const PW = M.w - M.left - M.right;
        const PH = M.h - M.top - M.bottom;
        const botY = M.top + PH;
        const scatterSeries = fp.series;
        const maxCalls = Math.max(...scatterSeries.flatMap(s => [s.stats[1].avg_calls, s.stats[3].avg_calls]), 12);
        const topX = maxCalls <= 12 ? 12 : Math.ceil((maxCalls + 0.6) / 2) * 2;
        const xMaxVal = topX + 0.5;
        const xTicks = Array.from({ length: topX / 2 + 1 }, (_, i) => i * 2);
        const minAcc = Math.min(...scatterSeries.flatMap(s => [s.stats[1].acc, s.stats[3].acc]));
        const yMin = minAcc < 67 ? 44 : 67;
        const yMax = minAcc < 67 ? 102 : 101.5;
        const yTicks = minAcc < 67 ? [50, 60, 70, 80, 90, 100] : [70, 75, 80, 85, 90, 95, 100];
        const xC = v => M.left + (v / xMaxVal) * PW;
        const yV = v => M.top + (1 - (v - yMin) / (yMax - yMin)) * (PH - 24);

        const navyId = `${uid}-arr-navy`;
        const parrotId = `${uid}-arr-parrot`;
        const defs = el("defs");
        [[navyId, cssVar(root, "--wc-navy"), 0.72], [parrotId, cssVar(root, "--wc-parrot-cerulean"), 0.48]].forEach(([id, col, op]) => {
          const mk = el("marker", { id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 6.5, markerHeight: 6.5, orient: "auto-start-reverse" });
          mk.appendChild(el("path", { d: "M 1 1.5 L 8.8 5 L 1 8.5 z", fill: col, "fill-opacity": op }));
          defs.appendChild(mk);
        });
        svg.appendChild(defs);

        svg.appendChild(el("text", { x: M.left, y: 18, class: "svg-unit" }, "Current-rule accuracy (%)"));
        svg.appendChild(el("text", { x: M.left + PW, y: 18, "text-anchor": "end", class: "svg-italic", style: `fill:${cssVar(root, "--wc-ink-faint")};` }, "Top-left: higher accuracy, fewer calls"));
        yTicks.forEach(yt => {
          const y = yV(yt);
          svg.appendChild(el("line", {
            x1: M.left, x2: M.left + PW, y1: y, y2: y,
            stroke: yt === 100 ? cssVar(root, "--wc-gold") : cssVar(root, "--wc-grid"),
            "stroke-width": 0.75,
            "stroke-dasharray": yt === 100 ? "4 4" : null,
            "stroke-opacity": 0.48
          }));
          svg.appendChild(el("text", { x: M.left - 10, y: y + 4, "text-anchor": "end", class: "svg-tick" }, `${yt}%`));
        });
        svg.appendChild(el("line", { x1: M.left, x2: M.left + PW, y1: botY, y2: botY, stroke: cssVar(root, "--wc-crosshair"), "stroke-width": 0.95 }));
        svg.appendChild(el("line", { x1: M.left, x2: M.left, y1: M.top, y2: botY, stroke: cssVar(root, "--wc-rule"), "stroke-width": 0.85 }));
        drawYBreak(svg, M.left, botY - 12, cssVar(root, "--wc-crosshair"));
        svg.appendChild(el("text", { x: M.left - 10, y: botY + 4, "text-anchor": "end", class: "svg-tick", style: `fill:${cssVar(root, "--wc-ink-faint")};` }, "0%"));

        xTicks.forEach(xt => {
          const x = xC(xt);
          svg.appendChild(el("line", { x1: x, x2: x, y1: botY, y2: botY + 5, stroke: cssVar(root, "--wc-crosshair"), "stroke-width": 0.85 }));
          svg.appendChild(el("text", { x, y: botY + 20, "text-anchor": "middle", class: "svg-tick" }, String(xt)));
        });
        svg.appendChild(el("text", { x: M.left + PW / 2, y: M.h - 10, "text-anchor": "middle", class: "svg-axis-title" }, "Mean tool calls per question (lower is fewer steps)"));

        const labelCfg = {
          glimmer:  { dx: 15,  dy: -8,  anchor: "start" },
          helium:   { dx: 0,   dy: -16, anchor: "middle" },
          sonnet56: { dx: -6,  dy: -16, anchor: "start" },
          haiku:    { dx: -16, dy: 5,   anchor: "end" },
          gpt6l:    { dx: -16, dy: 1,   anchor: "end" }
        };
        const popOpeners = {};

        scatterSeries.forEach(s => {
          const stRaw = s.stats[1];
          const stWalk = s.stats[3];
          const rx = xC(stRaw.avg_calls), ry = yV(stRaw.acc);
          const wx = xC(stWalk.avg_calls), wy = yV(stWalk.acc);
          const dx = wx - rx, dy = wy - ry, dist = Math.hypot(dx, dy);
          const dom = stWalk.gold >= stRaw.gold && stWalk.avg_calls <= stRaw.avg_calls;
          const g = el("g", { class: "interactive-group", "data-model": s.id });

          if (dist > 16) {
            const x1 = rx + (dx / dist) * 8.5, y1 = ry + (dy / dist) * 8.5;
            const x2 = wx - (dx / dist) * 11.5, y2 = wy - (dy / dist) * 11.5;
            g.appendChild(el("line", {
              x1, y1, x2, y2,
              stroke: dom ? cssVar(root, "--wc-navy") : cssVar(root, "--wc-parrot-cerulean"),
              "stroke-width": dom ? 2.2 : 1.6,
              "stroke-opacity": dom ? 0.72 : 0.48,
              "stroke-linecap": "round",
              "marker-end": dom ? `url(#${navyId})` : `url(#${parrotId})`
            }));
          }
          if (s.local) {
            g.appendChild(el("rect", { x: rx - 4.8, y: ry - 4.8, width: 9.6, height: 9.6, rx: 1.6, fill: cssVar(root, "--wc-bg"), stroke: cssVar(root, "--wc-parrot-cerulean"), "stroke-width": 1.8, "stroke-opacity": 0.84 }));
            g.appendChild(el("rect", { x: wx - 9.5, y: wy - 9.5, width: 19, height: 19, rx: 3.2, fill: "none", stroke: cssVar(root, "--wc-gold"), "stroke-width": 1.8 }));
            g.appendChild(el("rect", { x: wx - 5.5, y: wy - 5.5, width: 11, height: 11, rx: 2, fill: cssVar(root, "--wc-navy"), stroke: cssVar(root, "--wc-bg"), "stroke-width": 1.5 }));
          } else {
            g.appendChild(el("circle", { cx: rx, cy: ry, r: 5.0, fill: cssVar(root, "--wc-bg"), stroke: cssVar(root, "--wc-parrot-cerulean"), "stroke-width": 1.8, "stroke-opacity": 0.84 }));
            if (dom) g.appendChild(el("circle", { cx: wx, cy: wy, r: 9.8, fill: "none", stroke: cssVar(root, "--wc-gold"), "stroke-width": 1.8 }));
            g.appendChild(el("circle", { cx: wx, cy: wy, r: 5.8, fill: cssVar(root, "--wc-navy"), stroke: cssVar(root, "--wc-bg"), "stroke-width": 1.5 }));
          }
          const cfg = labelCfg[s.id] || { dx: 14, dy: 4, anchor: "start" };
          g.appendChild(el("text", { x: wx + cfg.dx, y: wy + cfg.dy, "text-anchor": cfg.anchor, class: "svg-lbl", style: "font-weight:700;" }, s.name));

          const popHtml =
            `<div class="pop-head"><span class="pop-title">${escHtml(s.name)}</span><span class="pop-tag">${escHtml(s.tier)}</span></div>` +
            `<div class="pop-grid">` +
              `<span class="pop-k">Accuracy</span><span class="pop-v">${stRaw.acc.toFixed(1)}% &rarr; ${stWalk.acc.toFixed(1)}%</span>` +
              `<span class="pop-k">Tool calls</span><span class="pop-v">${stRaw.avg_calls.toFixed(1)} &rarr; ${stWalk.avg_calls.toFixed(1)}</span>` +
            `</div>`;

          const openPop = () => {
            applyDim(s.id, "data-model");
            showPopover(stage, pop, svg, (rx + wx) / 2, Math.min(ry, wy), popHtml);
          };
          popOpeners[s.id] = openPop;

          const hitLine = el("line", { x1: rx, y1: ry, x2: wx, y2: wy, stroke: "transparent", "stroke-width": 22 });
          const hitW = el("circle", { cx: wx, cy: wy, r: 18, fill: "transparent" });
          const hitR = el("circle", { cx: rx, cy: ry, r: 18, fill: "transparent" });
          [hitLine, hitW, hitR].forEach(h => {
            h.addEventListener("mouseenter", openPop);
            h.addEventListener("mouseleave", () => {
              if (pinnedKey && popOpeners[pinnedKey]) {
                popOpeners[pinnedKey]();
              } else {
                applyDim(null, "data-model");
                hidePopover(pop);
              }
            });
            h.addEventListener("click", ev => {
              ev.stopPropagation();
              if (pinnedKey === s.id) {
                clearPin();
              } else {
                pinnedKey = s.id;
                openPop();
              }
            });
            g.appendChild(h);
          });
          svg.appendChild(g);
        });

        noteEl.textContent = fp.footer;
        const fbFoot = (fp.partial_fallback_models && fp.partial_fallback_models.length > 0)
          ? ` ${fp.partial_fallback_models.join(", ")}'s full run used Wary's verbose MCP responses prior to response-size trimming.`
          : "";
        tblEl.innerHTML =
          `<div class="drawer-title">Full StateMemBench Table (${fp.n} probes &middot; 0 missing &middot; 4 arms &middot; R&rarr;W = Raw-log to Wary Walk)</div>` +
          `<table class="data-tbl"><thead><tr><th>Model</th><th class="num">Flat</th><th class="num">Raw</th><th class="num">Hook</th><th class="num">Wary</th><th class="num">Calls (R&rarr;W)</th><th class="num">p50 (R&rarr;W)</th><th class="num">Tok (R&rarr;W)</th></tr></thead><tbody>` +
          fp.series.map(s => {
            const [stF, stR, stH, stW] = s.stats;
            return `<tr><td class="hi" style="white-space:nowrap;">${escHtml(s.name)}</td><td class="num">${stF.acc.toFixed(1)}%</td><td class="num">${stR.acc.toFixed(1)}%</td><td class="num">${stH.acc.toFixed(1)}%</td><td class="num hi">${stW.acc.toFixed(1)}%</td><td class="num hi">${stR.avg_calls.toFixed(1)} &rarr; ${stW.avg_calls.toFixed(1)}</td><td class="num">${stR.p50_s.toFixed(1)} &rarr; ${stW.p50_s.toFixed(1)}s</td><td class="num">${Math.round(stR.avg_tok_k)} &rarr; ${Math.round(stW.avg_tok_k)}K</td></tr>`;
          }).join("") +
          `</tbody></table><div class="drawer-footnote">Note: Shared graphs built once offline on Gemini 4 Helium (Low) with the opt-in state lens (~9 calls/session). Raw-log rounds: Helium and gpt-6-luna capped at 15; Haiku and Sonnet uncapped; Glimmer used a 6-round parallel-tool baseline.${escHtml(fbFoot)}</div>`;
        return;
      }

      if (view === "curve") {
        const escData = fp.escalation;
        const google = escData.google;
        const claude = escData.claude;
        const openai = escData.openai || [];
        const loc = escData.local_anchor;
        const deltaPts = google.length >= 2 ? (google[google.length - 1].acc - google[0].acc) : 4.0;
        const lastInt = Math.round(deltaPts);

        titleEl.textContent = `What you pay for the last ${lastInt}%: diminishing returns on StateMemBench`;
        subEl.textContent = `Solid = full run (${fp.n} probes) · Hollow = miss-only rerun · Dashed = effort steps within model`;
        legEl.innerHTML =
          `<span class="leg-item" style="color:var(--wc-ink);"><span class="swatch-dot" style="background:var(--wc-ink);"></span> Full run</span>` +
          `<span class="leg-item"><span class="swatch-dot" style="background:transparent;border:1.8px solid var(--wc-ink-muted);"></span> Miss-only rerun</span>` +
          `<span style="color:var(--wc-rule);">|</span>` +
          `<span class="leg-item" style="color:var(--wc-parrot-cerulean);font-weight:600;"><span class="swatch-dot" style="background:var(--wc-parrot-cerulean);"></span> Google</span>` +
          `<span class="leg-item" style="color:var(--wc-gules);font-weight:600;"><span class="swatch-dot" style="background:var(--wc-gules);"></span> Anthropic</span>` +
          (openai.length ? `<span class="leg-item" style="color:var(--wc-parrot-ochre);font-weight:600;"><span class="swatch-dot" style="background:var(--wc-parrot-ochre);"></span> OpenAI</span>` : "") +
          `<span class="leg-item" style="color:var(--wc-navy);font-weight:600;"><span class="swatch-sq" style="background:var(--wc-navy);"></span> Open model</span>`;

        const M = { left: 48, right: 28, top: 42, bottom: 58, w: 760, h: 404 };
        const PW = M.w - M.left - M.right;
        const PH = M.h - M.top - M.bottom;
        const botY = M.top + PH;
        const xL = s => M.left + ((Math.log10(Math.max(8.0, s)) - Math.log10(8.0)) / (Math.log10(700) - Math.log10(8.0))) * PW;
        const yV = v => M.top + (1 - (v - 87) / (102.2 - 87)) * (PH - 24);

        svg.appendChild(el("text", { x: M.left, y: 18, class: "svg-unit" }, "Current-rule accuracy (%)"));
        [88, 90, 92, 94, 96, 98, 100].forEach(yt => {
          const y = yV(yt);
          svg.appendChild(el("line", {
            x1: M.left, x2: M.left + PW, y1: y, y2: y,
            stroke: yt === 100 ? cssVar(root, "--wc-gold") : cssVar(root, "--wc-grid"),
            "stroke-width": 0.75,
            "stroke-dasharray": yt === 100 ? "4 4" : null,
            "stroke-opacity": 0.45
          }));
          svg.appendChild(el("text", { x: M.left - 10, y: y + 4, "text-anchor": "end", class: "svg-tick" }, `${yt}%`));
        });
        svg.appendChild(el("line", { x1: M.left, x2: M.left + PW, y1: botY, y2: botY, stroke: cssVar(root, "--wc-crosshair"), "stroke-width": 0.95 }));
        svg.appendChild(el("line", { x1: M.left, x2: M.left, y1: M.top, y2: botY, stroke: cssVar(root, "--wc-rule"), "stroke-width": 0.85 }));
        drawYBreak(svg, M.left, botY - 12, cssVar(root, "--wc-crosshair"));
        svg.appendChild(el("text", { x: M.left - 10, y: botY + 4, "text-anchor": "end", class: "svg-tick", style: `fill:${cssVar(root, "--wc-ink-faint")};` }, "0%"));

        [[10, "10s"], [15, "15s"], [30, "30s"], [60, "1m"], [120, "2m"], [300, "5m"], [600, "10m"]].forEach(([sec, lbl]) => {
          const x = xL(sec);
          svg.appendChild(el("line", { x1: x, x2: x, y1: botY, y2: botY + 5, stroke: cssVar(root, "--wc-crosshair"), "stroke-width": 0.85 }));
          svg.appendChild(el("text", { x, y: botY + 20, "text-anchor": "middle", class: "svg-tick" }, lbl));
        });
        svg.appendChild(el("text", { x: M.left + PW / 2, y: M.h - 10, "text-anchor": "middle", class: "svg-axis-title" }, "Median wall-clock latency per question (log scale; lower is faster)"));

        [
          [google, cssVar(root, "--wc-parrot-cerulean"), 0.80],
          [claude, cssVar(root, "--wc-gules"), 0.80],
          [openai, cssVar(root, "--wc-parrot-ochre"), 0.82]
        ].forEach(([ladder, col, op]) => {
          const byId = Object.fromEntries(ladder.map(p => [p.id, p]));
          ladder.forEach(p => {
            if (p.parent && byId[p.parent]) {
              const src = byId[p.parent];
              svg.appendChild(el("line", {
                x1: xL(src.p50_s), y1: yV(src.acc),
                x2: xL(p.p50_s), y2: yV(p.acc),
                stroke: col,
                "stroke-width": 2.0,
                "stroke-dasharray": "5 4",
                "stroke-opacity": op
              }));
            }
          });
        });

        const shortNames = {
          "glimmer-full": "Glimmer (open)",
          "helium-low": "Helium (Low)",
          "helium-med": "Med",
          "neon-med": "Neon (Med)",
          "neon-high": "High (n=1)",
          "sonnet-low": "Sonnet (Low)",
          "sonnet-med": "Med",
          "opus-low": "Opus (Low)",
          "opus-med": "Med",
          "opus-high": "High (n=1)",
          "sol-low": "gpt-6.2-sol (Low)",
          "sol-med": "Med",
          "sol-high": "High",
          "astra-low": "gpt-6.3-astra (Low)",
          "astra-med": "Med",
          "astra-high": "High (n=1)"
        };
        const nodeOpeners = {};

        const drawNode = (p, col, isLocal, dx, dy, anc, ldr) => {
          const px = xL(p.p50_s), py = yV(p.acc);
          const g = el("g", { class: "interactive-group" });
          if (ldr) {
            const tx = px + ldr[0], ty = py + ldr[1], vx = tx - px, vy = ty - py, d = Math.hypot(vx, vy);
            if (d > 8) {
              g.appendChild(el("line", {
                x1: px + (vx / d) * 6.8, y1: py + (vy / d) * 6.8,
                x2: tx, y2: ty,
                stroke: col, "stroke-width": 1.0, "stroke-opacity": 0.58, "stroke-linecap": "round"
              }));
            }
          }
          if (isLocal) {
            g.appendChild(el("rect", { x: px - 5.5, y: py - 5.5, width: 11, height: 11, rx: 2, fill: col, stroke: cssVar(root, "--wc-bg"), "stroke-width": 1.5 }));
          } else if (p.full_run) {
            g.appendChild(el("circle", { cx: px, cy: py, r: 5.8, fill: col, stroke: cssVar(root, "--wc-bg"), "stroke-width": 1.5 }));
          } else {
            g.appendChild(el("circle", { cx: px, cy: py, r: 5.4, fill: cssVar(root, "--wc-bg"), stroke: col, "stroke-width": 2.0 }));
          }
          const accStr = p.full_run ? `${p.acc.toFixed(1)}%` : `~${p.acc.toFixed(1)}%`;
          const rawLat = p.p50_s >= 120 ? `${(p.p50_s / 60).toFixed(1)}m` : `${p.p50_s.toFixed(1)}s`;
          const latKey = (!p.full_run && p.tested === 1) ? "Latency (n=1)" : "p50 latency";
          const scopeTag = p.full_run ? `Full ${fp.n}` : (p.tested === 1 ? "Miss-only (n=1)" : `Miss-only (${p.tested})`);
          const accKey = p.full_run ? "Accuracy" : "Ceiling";
          const rescuedRow = (!p.full_run && p.rescued) ? `<span class="pop-k">Rescued</span><span class="pop-v">${escHtml(p.rescued)}</span>` : "";
          const isStep = Boolean(p.parent);
          const lblStyle = `font-size:${isStep ? "11.5px" : "12.5px"};font-weight:${p.full_run ? 700 : 600};fill:${col};`;
          g.appendChild(el("text", { x: px + dx, y: py + dy, "text-anchor": anc, class: "svg-lbl", style: lblStyle }, shortNames[p.id] || p.name));

          const popHtml =
            `<div class="pop-head"><span class="pop-title">${escHtml(p.full)}</span><span class="pop-tag">${escHtml(scopeTag)}</span></div>` +
            `<div class="pop-grid">` +
              `<span class="pop-k">${accKey}</span><span class="pop-v">${accStr} (${p.gold}/${fp.n})</span>` +
              `<span class="pop-k">${latKey}</span><span class="pop-v">${rawLat}</span>` +
              rescuedRow +
            `</div>`;

          const openPop = () => {
            showPopover(stage, pop, svg, px, py, popHtml);
          };
          nodeOpeners[p.id] = openPop;

          const hit = el("circle", { cx: px, cy: py, r: 18, fill: "transparent" });
          hit.addEventListener("mouseenter", openPop);
          hit.addEventListener("mouseleave", () => {
            if (pinnedKey && nodeOpeners[pinnedKey]) nodeOpeners[pinnedKey]();
            else hidePopover(pop);
          });
          hit.addEventListener("click", ev => {
            ev.stopPropagation();
            if (pinnedKey === p.id) {
              clearPin();
            } else {
              pinnedKey = p.id;
              openPop();
            }
          });
          g.appendChild(hit);
          svg.appendChild(g);
        };

        drawNode(loc, cssVar(root, "--wc-navy"), true, 12, 4.5, "start", null);
        const gPos = { "helium-low": [10, 16, "start", null], "helium-med": [10, 15, "start", null], "neon-med": [-6, -13, "end", null], "neon-high": [-2, -13, "middle", null] };
        google.forEach(p => {
          const [dx, dy, anc, ldr] = gPos[p.id] || [12, 4, "start", null];
          drawNode(p, cssVar(root, "--wc-parrot-cerulean"), false, dx, dy, anc, ldr);
        });
        const cPos = { "sonnet-low": [-11, 4, "end", null], "sonnet-med": [11, 4, "start", null], "opus-low": [-2, -31, "end", [-3, -24]], "opus-med": [0, -12, "middle", null], "opus-high": [11, 4, "start", null] };
        claude.forEach(p => {
          const [dx, dy, anc, ldr] = cPos[p.id] || [12, 4, "start", null];
          drawNode(p, cssVar(root, "--wc-gules"), false, dx, dy, anc, ldr);
        });
        const oPos = { "sol-low": [12, 4, "start", null], "sol-med": [11, 11, "start", null], "sol-high": [11, 5, "start", null], "astra-low": [-68, 18, "start", null], "astra-med": [-9, -10, "end", null], "astra-high": [4, -18, "middle", [4, -14]] };
        openai.forEach(p => {
          const [dx, dy, anc, ldr] = oPos[p.id] || [12, 4, "start", null];
          drawNode(p, cssVar(root, "--wc-parrot-ochre"), false, dx, dy, anc, ldr);
        });

        noteEl.textContent = "Final tail misses were three different probes (b30:F7, b07:F1, a051:F2) · Stepping up a tier beat higher effort";
        const allRows = [loc, ...google, ...claude, ...openai];
        tblEl.innerHTML =
          `<div class="drawer-title">Escalation &amp; Diminishing-Returns Cost Table (StateMemBench, ${fp.n} probes)</div>` +
          `<table class="data-tbl"><thead><tr><th>Model</th><th>Scope</th><th class="num">Acc / Ceiling</th><th class="num">p50 Latency</th><th class="num">Avg Tools</th><th class="num">Avg Tokens</th></tr></thead><tbody>` +
          allRows.map(p => `<tr><td class="hi">${escHtml(p.full)}</td><td>${escHtml(p.scope)}</td><td class="num hi">${p.full_run ? "" : "~"}${p.acc.toFixed(1)}% (${p.gold}/${fp.n})</td><td class="num">${p.p50_s >= 120 ? (p.p50_s / 60).toFixed(1) + "m" : p.p50_s.toFixed(1) + "s"}</td><td class="num">${p.avg_calls.toFixed(1)}</td><td class="num">${Math.round(p.avg_tok_k)}K</td></tr>`).join("") +
          `</tbody></table>`;
        return;
      }
    }

    render();
  }

  function mount(host) {
    if (!host || host.dataset.waryMounted === "1") return false;
    const kind = (host.getAttribute("data-wary-chart") || "").trim();
    if (!["smb-rungs", "smb-diminishing"].includes(kind)) return false;

    const uid = nextUid();
    const root = document.createElement("div");
    root.className = "wary-embed";
    root.setAttribute("data-wary-kind", kind);
    root.setAttribute("data-wary-uid", uid);

    const hasFallback = Array.from(host.children).some(ch => ch.tagName === "IMG" || ch.tagName === "PICTURE");
    const caption = Array.from(host.children).find(ch => ch.tagName === "FIGCAPTION") || null;

    if (caption) host.insertBefore(root, caption);
    else host.appendChild(root);

    try {
      if (kind === "smb-rungs") mountSMB(root, uid, "calls");
      else if (kind === "smb-diminishing") mountSMB(root, uid, "curve");
      host.dataset.waryMounted = "1";
      host.classList.add("wary-enhanced");
      if (hasFallback) host.classList.add("wary-has-fallback");
      return true;
    } catch (err) {
      if (root.parentNode) root.parentNode.removeChild(root);
      if (typeof console !== "undefined" && console.error) {
        console.error("[wary-charts] failed to mount", kind, err);
      }
      return false;
    }
  }

  function mountAll(scope) {
    const container = scope && scope.querySelectorAll ? scope : document;
    container.querySelectorAll("[data-wary-chart]").forEach(host => {
      mount(host);
    });
  }

  window.WaryCharts = { mountAll, mount };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => mountAll(document));
  } else {
    mountAll(document);
  }
})();
