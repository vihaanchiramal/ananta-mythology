// Explore tools: story timelines, the myth map, the family-tree explorer and the full search page.
import { TIMELINES, TIMELINE_ORDER } from "./timelines.js";
import { MAP } from "./mapdata.js";

export function makeExplore(X) {
  const { h, S, pageUrl, paint, colorVars, frame, structure, kv, slugify, setHead, crumbs, band, go, CATS, CAT_ORDER, plain, kindLabel, matchesAll, isEditor } = X;
  const NS = "http://www.w3.org/2000/svg";
  const s = (tag, attrs, ...kids) => {
    const e = document.createElementNS(NS, tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v);
    }
    for (const k of kids.flat()) if (k != null && k !== false) e.append(k instanceof Node ? k : document.createTextNode(String(k)));
    return e;
  };
  const page = sl => S.pages.get(sl);
  const home = { href: "/", label: "Home" };
  const calm = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scrollToId = id => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" }); };

  /* ================= Timelines ================= */
  const tlUrl = k => "/timelines/" + k + "/";
  const partCounts = t => t.books.map((_, i) => t.moments.filter(m => m.b === i).length);
  function bookStrip(t, live) {
    const counts = partCounts(t);
    if (!live) return h("span", { class: "tl-strip", "aria-hidden": "true" }, t.books.map((b, i) => h("span", { class: "tl-seg", style: colorVars(b) + ";flex-grow:" + counts[i] })));
    return h("nav", { class: "tl-strip live", "aria-label": "Parts of the " + t.name },
      t.books.map((b, i) => h("a", { href: "#part-" + (i + 1), class: "tl-seg", style: colorVars(b) + ";flex-grow:" + counts[i], title: b.name + " (" + b.sub + ")",
        onclick: e => { e.preventDefault(); scrollToId("part-" + (i + 1)); } }, h("span", null, b.name))));
  }
  function tlTabs(active) {
    return h("nav", { class: "tl-tabs", "aria-label": "Choose a timeline" }, TIMELINE_ORDER.map(k => {
      const t = TIMELINES[k];
      return h("a", { href: tlUrl(k), class: "tl-tab" + (k === active ? " on" : ""), style: colorVars(t), "aria-current": k === active ? "page" : null }, t.name);
    }));
  }
  function viewTimelines(main) {
    setHead({ title: "Story timelines of the Ramayana and Mahabharata – Ananta Mythology", path: "/timelines/",
      desc: "Follow the Ramayana and the Mahabharata from beginning to end, moment by moment, with a page for every part of the story." });
    main.classList.add("wide");
    main.append(crumbs(home, { label: "Timelines" }),
      band({ color: "#D62839", ink: "#fff" }, "Story timelines", "Follow the two great epics from beginning to end, one moment at a time. Every moment opens the page that tells it in full."));
    main.append(h("div", { class: "tl-hub" }, TIMELINE_ORDER.map(k => {
      const t = TIMELINES[k];
      return h("a", { href: tlUrl(k), class: "tl-hub-card", style: colorVars(t) },
        h("span", { class: "tl-hub-name" }, t.name), h("span", { class: "tl-hub-blurb" }, t.blurb), bookStrip(t, false),
        h("span", { class: "tl-hub-count" }, t.moments.length + " moments in " + t.books.length + " parts"));
    })));
  }
  function viewTimeline(main, key) {
    const t = TIMELINES[key];
    if (!t) return viewTimelines(main);
    const first = t.moments[0], last = t.moments[t.moments.length - 1];
    setHead({ title: t.name + " timeline: the whole story in " + t.moments.length + " moments – Ananta Mythology", path: tlUrl(key),
      desc: "The " + t.name + " from \"" + first.t + "\" to \"" + last.t + "\", in " + t.moments.length + " moments, with a page for each part of the story." });
    main.classList.add("wide");
    const about = page(t.slug);
    main.append(crumbs(home, { href: "/timelines/", label: "Timelines" }, { label: t.name }), tlTabs(key),
      band(t, t.name + " timeline", t.blurb, h("div", { class: "band-links" },
        h("span", { class: "band-chip" }, t.moments.length + " moments"), h("span", { class: "band-chip" }, t.books.length + " parts"),
        about ? h("a", { href: pageUrl(about), class: "band-chip link" }, "About the " + t.name) : null)));
    main.append(bookStrip(t, true));
    const ol = h("ol", { class: "tl" });
    let n = 0;
    t.books.forEach((b, i) => {
      const ms = t.moments.filter(m => m.b === i);
      if (!ms.length) return;
      ol.append(h("li", { class: "tl-part", id: "part-" + (i + 1), style: colorVars(b) },
        h("span", { class: "tl-part-chip" }, h("span", { class: "tl-part-name" }, b.name), h("span", { class: "tl-part-sub" }, b.sub))));
      ms.forEach(m => {
        n++;
        const p = page(m.s);
        ol.append(h("li", { class: "tl-item " + (n % 2 ? "tl-l" : "tl-r"), style: colorVars(b) },
          h("span", { class: "tl-bead", "aria-hidden": "true" }, String(n)),
          h(p ? "a" : "div", { class: "tl-card", href: p ? pageUrl(p) : null },
            p ? frame(p, 200) : null,
            h("span", { class: "tl-text" },
              h("span", { class: "tl-title" }, h("span", { class: "sr-only" }, n + ". "), m.t),
              h("span", { class: "tl-desc" }, m.d),
              p ? h("span", { class: "tl-go", style: colorVars(paint(p)) }, p.name) : null))));
      });
    });
    main.append(ol);
    const other = TIMELINE_ORDER.find(k => k !== key);
    if (other) main.append(h("p", { class: "tl-next" }, h("a", { href: tlUrl(other), class: "big-btn", style: colorVars(TIMELINES[other]) }, "Now follow the " + TIMELINES[other].name)));
  }

  /* ================= Myth map ================= */
  const GROUPS = {
    ramayana: { name: "Ramayana", color: "#D62839", ink: "#fff", places: ["ayodhya", "nandigram", "mithila", "chitrakuta", "dandaka-forest", "panchavati", "pampa-lake", "rishyamuka", "kishkindha", "rama-setu", "lanka"] },
    mahabharata: { name: "Mahabharata", color: "#C46A00", ink: "#fff", places: ["hastinapura", "indraprastha", "kurukshetra", "panchala", "magadha", "anga", "gandhara"] },
    krishna: { name: "Krishna's land", color: "#1F5FBF", ink: "#fff", places: ["mathura", "vrindavan", "gokula", "govardhana", "dvaraka"] },
    holy: { name: "Holy places", color: "#7E3A9C", ink: "#fff", places: ["kashi", "prayag", "haridwar", "badrinath", "kedarnath", "mount-kailash", "naimisharanya", "gaya", "ujjain", "prabhasa", "puri", "tirumala", "kanchipuram", "madurai", "rameswaram", "kanyakumari", "vindhya-mountains"] }
  };
  const GROUP_OF = {}; Object.entries(GROUPS).forEach(([g, G]) => G.places.forEach(p => GROUP_OF[p] = g));
  const WORLDS = ["svarga", "vaikuntha", "mount-meru", "kshira-sagara", "patala"];
  // Where each label sits next to its pin: [dx, dy, anchor].
  const LABEL = {
    ayodhya: [10, -8, "start"], mithila: [10, 4, "start"], chitrakuta: [-11, 15, "end"], kishkindha: [11, 5, "start"], "rama-setu": [-8, 17, "end"],
    lanka: [12, 5, "start"], dvaraka: [-4, 22, "middle"], kashi: [10, 14, "start"], naimisharanya: [10, -9, "start"], "mount-kailash": [11, -4, "start"],
    hastinapura: [10, 4, "start"], indraprastha: [-10, 5, "end"], kurukshetra: [-10, 4, "end"], mathura: [-4, 21, "end"], vrindavan: [9, -6, "start"], gokula: [9, 14, "start"],
    govardhana: [-10, -6, "end"], prayag: [6, -12, "start"], gaya: [10, 4, "start"], kedarnath: [-10, 4, "end"], badrinath: [10, 4, "start"],
    tirumala: [-10, 4, "end"], madurai: [-10, 4, "end"], kanyakumari: [-10, 5, "end"], prabhasa: [10, 5, "start"]
  };
  // Two shrines that sit almost on top of each other are nudged apart a little so both can be seen.
  const NUDGE = { kedarnath: [-5, 0], badrinath: [5, 0] };
  const ROUTE = { color: "#D62839" };
  const crPath = pts => {
    let d = "M" + pts[0];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6].map(v => v.toFixed(1));
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6].map(v => v.toFixed(1));
      d += " C" + c1 + " " + c2 + " " + p2;
    }
    return d;
  };
  const label = (x, y, text, cls, anchor) => s("text", { x, y, class: cls || "mm-label", "text-anchor": anchor || "start" }, text);
  function pin(slug, xy, small, onHot) {
    const p = page(slug), g = GROUP_OF[slug];
    if (!p || !g) return null;
    if (!small && NUDGE[slug]) xy = [xy[0] + NUDGE[slug][0], xy[1] + NUDGE[slug][1]];
    const G = GROUPS[g], L = LABEL[slug] || [10, 4, "start"];
    const a = s("a", { href: pageUrl(p), class: "mm-pin", "data-g": g, "data-slug": slug, style: colorVars(G), "aria-label": p.name + " (" + G.name + ")" },
      s("circle", { cx: xy[0], cy: xy[1], r: small ? 4 : 7.5, class: "mm-dot" }),
      small ? null : label(xy[0] + L[0], xy[1] + L[1], p.name, "mm-label", L[2]));
    a.addEventListener("mouseenter", () => onHot(slug)); a.addEventListener("focus", () => onHot(slug));
    return a;
  }
  function viewMap(main, params) {
    setHead({ title: "Myth map: where the stories happened – Ananta Mythology", path: "/map/",
      desc: "A map of India and Sri Lanka with the places of the Ramayana, the Mahabharata and Krishna's life, and the route of Rama's journey from Ayodhya to Lanka." });
    main.classList.add("wide");
    main.append(crumbs(home, { label: "Myth map" }),
      band({ color: "#2A8C55", ink: "#fff" }, "Myth map", "Where the stories happened, from Ayodhya to Lanka and from Dvaraka to Mount Kailash. Point at a place to learn about it, or click to read its page."));
    const M = MAP, I = M.inset;
    const stage = h("div", { class: "mm" });
    const info = h("div", { class: "mm-info", "aria-live": "polite" });
    const svg = s("svg", { viewBox: "0 0 " + M.W + " " + M.H, class: "mm-svg", role: "group", "aria-label": "Map of India and Sri Lanka with places from the myths" });
    const hot = slug => {
      stage.querySelectorAll(".mm-pin.hot, .mm-place.hot").forEach(e => e.classList.remove("hot"));
      stage.querySelectorAll('[data-slug="' + slug + '"]').forEach(e => e.classList.add("hot"));
      const p = page(slug), G = GROUPS[GROUP_OF[slug]];
      if (!p) return;
      info.replaceChildren(h("a", { href: pageUrl(p), class: "mm-card", style: colorVars(G) }, frame(p, 240),
        h("span", { class: "mm-card-text" }, h("span", { class: "mm-card-group" }, G.name), h("span", { class: "mm-card-name" }, p.name),
          p.tagline ? h("span", { class: "mm-card-tag" }, p.tagline) : null, h("span", { class: "mm-card-go" }, "Read the page"))));
    };
    // Sea, land, forest, rivers and mountains
    svg.append(s("defs", null,
      s("pattern", { id: "mm-waves", width: 34, height: 16, patternUnits: "userSpaceOnUse" }, s("path", { d: "M0 11 Q8.5 4 17 11 T34 11", class: "mm-wave" }))));
    svg.append(s("rect", { width: M.W, height: M.H, class: "mm-sea" }), s("rect", { width: M.W, height: M.H, fill: "url(#mm-waves)" }));
    svg.append(s("path", { d: M.land, class: "mm-land" }));
    const dk = M.places["dandaka-forest"].xy;
    svg.append(s("ellipse", { cx: dk[0] - 26, cy: dk[1] + 4, rx: 118, ry: 58, class: "mm-forest" }));
    [[-96, 8], [-70, -22], [-44, 26], [-14, -14], [18, 22], [44, -6], [70, 18], [-120, -8]].forEach(([dx, dy]) => {
      const x = dk[0] - 26 + dx, y = dk[1] + 4 + dy;
      svg.append(s("path", { d: "M" + x + "," + (y - 10) + " l7,12 h-14 z", class: "mm-tree" }));
    });
    Object.values(M.rivers).forEach(d => svg.append(s("path", { d, class: "mm-river" })));
    M.peaks.forEach(([x, y]) => svg.append(s("path", { d: "M" + (x - 9) + "," + (y + 7) + " L" + x + "," + (y - 8) + " L" + (x + 9) + "," + (y + 7) + "Z", class: "mm-peak" }),
      s("path", { d: "M" + (x - 3.4) + "," + (y - 2.3) + " L" + x + "," + (y - 8) + " L" + (x + 3.4) + "," + (y - 2.3) + "Z", class: "mm-snow" })));
    const Lb = M.labels;
    svg.append(label(Lb.sea1[0], Lb.sea1[1], "Bay of Bengal", "mm-sea-label", "middle"), label(Lb.sea2[0], Lb.sea2[1], "Arabian Sea", "mm-sea-label", "middle"),
      label(Lb.ocean[0], Lb.ocean[1], "Indian Ocean", "mm-sea-label", "middle"), label(Lb.himalaya[0], Lb.himalaya[1], "Himalaya", "mm-range-label", "middle"),
      label(Lb.ganga[0], Lb.ganga[1], "Ganga", "mm-river-label", "middle"), label(Lb.yamuna[0], Lb.yamuna[1], "Yamuna", "mm-river-label", "middle"),
      label(Lb.godavari[0], Lb.godavari[1], "Godavari", "mm-river-label", "middle"));
    // The close-up box
    const f = I.frame;
    svg.append(s("rect", { x: f[0], y: f[1], width: f[2], height: f[3], class: "mm-box" }), label(f[0] + f[2] / 2, f[1] - 5, "Close-up below", "mm-box-label", "middle"));
    // Rama's journey
    const stops = M.stops, ayo = stops[0].xy, lan = stops[stops.length - 1].xy;
    const route = s("g", { class: "mm-route", style: colorVars(ROUTE) },
      s("path", { d: "M" + lan + " Q" + ((lan[0] + ayo[0]) / 2 + 190) + "," + ((lan[1] + ayo[1]) / 2 + 40) + " " + ayo, class: "mm-flight" }),
      s("path", { d: crPath(stops.map(x => x.xy)), class: "mm-trail" + (calm() ? "" : " draw"), pathLength: 1 }),
      label((lan[0] + ayo[0]) / 2 + 98, (lan[1] + ayo[1]) / 2 + 70, "Flight home in the Pushpaka", "mm-flight-label", "middle"));
    const BEAD = [[-17, 2], [-17, -8], [12, 12], [-13, -13], [-13, -13], [-13, -13], [-13, -13], [-13, -13]];
    stops.forEach((st, i) => {
      const [x, y] = st.xy, off = BEAD[i] || [-13, -13], bx = x + off[0], by = y + off[1];
      route.append(s("g", { class: "mm-stop" }, s("circle", { cx: bx, cy: by, r: 8.5 }), s("text", { x: bx, y: by + 3.6, "text-anchor": "middle" }, String(i + 1))));
    });
    svg.append(route);
    // Pins (the crowded north gets small dots here and a close-up below)
    const dkLabel = page("dandaka-forest");
    if (dkLabel) svg.append(s("a", { href: pageUrl(dkLabel), class: "mm-pin mm-region", "data-g": "ramayana", "data-slug": "dandaka-forest", style: colorVars(GROUPS.ramayana), "aria-label": "Dandaka forest (Ramayana)",
      onmouseenter: () => hot("dandaka-forest"), onfocus: () => hot("dandaka-forest") }, label(Lb.dandaka[0], Lb.dandaka[1], "Dandaka forest", "mm-forest-label", "middle")));
    Object.entries(M.places).forEach(([slug, pl]) => { if (slug === "dandaka-forest") return; const a = pin(slug, pl.xy, !!pl.inset, hot); if (a) svg.append(a); });
    // Kingdoms and mountain ranges: names over the land
    Object.entries(M.regions || {}).forEach(([slug, xy]) => {
      const p = page(slug), g = GROUP_OF[slug];
      if (!p || !g) return;
      svg.append(s("a", { href: pageUrl(p), class: "mm-pin mm-kingdom", "data-g": g, "data-slug": slug, style: colorVars(GROUPS[g]), "aria-label": p.name + " (" + GROUPS[g].name + ")",
        onmouseenter: () => hot(slug), onfocus: () => hot(slug) }, label(xy[0], xy[1], p.name, "mm-kingdom-label", "middle")));
    });
    // The close-up map
    const inset = s("svg", { viewBox: "0 0 " + I.W + " " + I.H, class: "mm-inset", role: "group", "aria-label": "Close-up of the land around Delhi and Mathura" },
      s("rect", { width: I.W, height: I.H, class: "mm-land" }), Object.values(I.rivers).map(d => s("path", { d, class: "mm-river" })));
    Object.entries(M.places).forEach(([slug, pl]) => { if (pl.inset) { const a = pin(slug, pl.inset, false, hot); if (a) inset.append(a); } });
    // Side panel: what's shown, and every place by group
    const side = h("aside", { class: "mm-side", "aria-label": "Map key" });
    const routeToggle = h("input", { type: "checkbox", checked: true, onchange: e => stage.classList.toggle("no-route", !e.target.checked) });
    side.append(h("label", { class: "mm-toggle", style: colorVars(ROUTE) }, routeToggle, h("span", { class: "mm-key-line", "aria-hidden": "true" }), "Rama's journey"));
    Object.entries(GROUPS).forEach(([g, G]) => {
      const list = G.places.map(page).filter(Boolean);
      side.append(h("div", { class: "mm-group", style: colorVars(G) },
        h("label", { class: "mm-toggle" }, h("input", { type: "checkbox", checked: true, onchange: e => stage.classList.toggle("no-" + g, !e.target.checked) }), h("span", { class: "mm-key-dot", "aria-hidden": "true" }), G.name),
        h("div", { class: "mm-places" }, list.map(p => h("a", { href: pageUrl(p), class: "mm-place", "data-slug": p.slug, onmouseenter: () => hot(p.slug), onfocus: () => hot(p.slug) }, p.name)))));
    });
    side.prepend(info);
    side.append(h("figure", { class: "mm-inset-fig" }, inset, h("figcaption", null, "Close-up: the land of the Kurus and of Krishna's childhood, around Delhi and Mathura")));
    stage.append(h("div", { class: "mm-maps" }, svg), side);
    main.append(stage);
    // Rama's route, step by step
    main.append(h("section", { class: "mm-steps", style: colorVars(ROUTE) }, h("h2", { class: "sec-h" }, "Rama's journey"),
      h("ol", null, stops.map((st, i) => { const p = st.s && page(st.s); return h("li", null, h("span", { class: "mm-step-n", "aria-hidden": "true" }, String(i + 1)), p ? h("a", { href: pageUrl(p) }, st.n) : h("span", null, st.n)); })),
      h("p", { class: "mm-note" }, "The route follows Rama's journey as Valmiki tells it, through the places traditionally linked with each stage. Where these places really were is a matter of tradition, and scholars debate many of them, especially Kishkindha and Lanka.")));
    const worlds = WORLDS.map(page).filter(Boolean);
    if (worlds.length) main.append(h("section", { class: "mm-worlds" }, h("h2", { class: "sec-h" }, "Worlds beyond the map"),
      h("p", { class: "mm-worlds-blurb" }, "Some places in the stories are not on any map of the earth: the heavens of the gods, the worlds below, and the mountain at the centre of everything."),
      h("div", { class: "cards" }, worlds.map(X.card))));
    main.append(h("p", { class: "mm-credit" }, "Coastlines from Natural Earth (public domain). Rivers and mountains are drawn roughly."));
    const pre = params.get("p");
    hot(pre && GROUP_OF[pre] ? pre : "ayodhya");
  }

  /* ================= Family trees ================= */
  const REL = { parents: "parents", parent: "parents", "divine father": "parents", "divine mother": "parents", spouse: "spouses", spouses: "spouses", consort: "spouses",
    siblings: "siblings", sibling: "siblings", children: "children", child: "children" };
  const BACK = { parents: "children", children: "parents", spouses: "spouses", siblings: "siblings" };
  const famUrl = id => "/family-tree/?p=" + encodeURIComponent(id);
  function parseItem(raw) {
    let main = raw, note = "";
    const m = raw.match(/^(.*?)\s*\(((?:[^()]|\([^()]*\))*)\)\s*$/);
    if (m && m[1]) { main = m[1]; note = plain(m[2]); }
    const links = [...main.matchAll(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g)];
    if (links.length) {
      const rest = plain(main.replace(/\[\[[^\]]*\]\]/g, " ")).replace(/\s+/g, " ").replace(/^[\s,]+|[\s,]+$/g, "").trim();
      const extra = /^the$/i.test(rest) || /^and$/i.test(rest) ? "" : rest;
      return links.map(L => {
        const target = L[1].trim().replace(/^hindu\//i, ""), pg = S.pages.get(slugify(target));
        const n = links.length === 1 ? [extra, note].filter(Boolean).join(", ") : note;
        if (pg) return { id: pg.slug, slug: pg.slug, name: pg.name, note: n };
        const nm = plain(L[2] || target);
        return { id: "~" + slugify(nm), slug: null, name: nm, note: n };
      });
    }
    let name = plain(main).replace(/^the\s+/i, "").trim();
    if (!name || name.length > 48) return [];
    let extra = "";
    const c = name.indexOf(",");
    if (c > 0) { extra = name.slice(c + 1).trim(); name = name.slice(0, c).trim(); }
    return [{ id: "~" + slugify(plain(main)), slug: null, name, note: [extra, note].filter(Boolean).join(", ") }];
  }
  function buildFamily() {
    const G = new Map();
    const node = (id, name, slug) => {
      let n = G.get(id);
      if (!n) { n = { id, slug, name, parents: new Set(), children: new Set(), spouses: new Set(), siblings: new Set(), notes: new Map() }; G.set(id, n); }
      return n;
    };
    for (const p of S.pages.values()) {
      if (p.category !== "character") continue;
      const sec = structure(p).sections.find(x => x.title.toLowerCase() === "family tree");
      const me = node(p.slug, p.name, p.slug);
      if (!sec) continue;
      for (const l of sec.items) {
        const pair = kv(l.t), rel = pair && REL[pair[0].toLowerCase()];
        if (!rel) continue;
        const divine = /^divine/i.test(pair[0]);
        for (const raw of pair[1].split(/;|(?<=\)),\s*(?=\[\[|[A-Z])/).map(x => x.trim()).filter(Boolean)) for (const t of parseItem(raw)) {
          if (t.id === me.id) continue;
          const o = node(t.id, t.name, t.slug);
          me[rel].add(o.id); o[BACK[rel]].add(me.id);
          const note = [divine ? "divine parent" : "", t.note].filter(Boolean).join(", ");
          if (note && !me.notes.has(o.id)) me.notes.set(o.id, note);
        }
      }
    }
    return G;
  }
  const FAMOUS = [
    ["pandu", "The Kurus"], ["dasharatha", "Rama's family"], ["shiva", "Shiva's family"], ["vasudeva", "Krishna's family"],
    ["surya", "The Sun's family"], ["kashyapa", "Kashyapa's children"], ["brahma", "Brahma's family"], ["hiranyakashipu", "Prahlada's family"], ["ravana", "Ravana's family"]
  ];
  const ROW_LOOK = {
    grand: { color: "#7E3A9C", ink: "#fff" }, parents: { color: "#1F5FBF", ink: "#fff" }, siblings: { color: "#2A8C55", ink: "#fff" },
    spouses: { color: "#D62839", ink: "#fff" }, children: { color: "#C46A00", ink: "#fff" }, grandkids: { color: "#B8336A", ink: "#fff" }
  };
  function viewFamily(main, params) {
    const G = buildFamily();
    const linked = [...G.values()].filter(n => n.parents.size + n.children.size + n.spouses.size + n.siblings.size > 0);
    const ties = linked.reduce((a, n) => a + n.parents.size + n.spouses.size / 2 + n.siblings.size / 2, 0);
    const asked = params.get("p");
    const id = asked && G.has(asked) ? asked : asked && G.has(slugify(asked)) ? slugify(asked) : "arjuna";
    const me = G.get(id);
    const mp = me && me.slug && page(me.slug);
    setHead({ title: (asked && me ? me.name + "'s family tree" : "Family trees of Hindu mythology") + " – Ananta Mythology", path: "/family-tree/",
      desc: "Explore the family of every character in Hindu mythology: parents, husbands and wives, brothers and sisters, and children, from the Kurus to the children of Kashyapa." });
    main.classList.add("wide");
    main.append(crumbs(home, ...(me && asked ? [{ href: "/family-tree/", label: "Family trees" }, { label: me.name }] : [{ label: "Family trees" }])),
      band({ color: "#7E3A9C", ink: "#fff" }, "Family trees", "Every character's family in one great tree: " + linked.length + " people joined by " + Math.round(ties) + " family ties. Click anyone to see their own parents, partners, brothers, sisters and children."));
    // Find anyone
    const dl = h("datalist", { id: "fam-names" }, linked.filter(n => n.slug).sort((a, b) => a.name.localeCompare(b.name)).map(n => h("option", { value: n.name })));
    const inp = h("input", { type: "search", list: "fam-names", placeholder: "Type a name, like Arjuna or Parvati", "aria-label": "Find a character's family", autocomplete: "off" });
    const find = h("form", { class: "search big fam-find", role: "search", onsubmit: e => {
      e.preventDefault();
      const q = inp.value.trim().toLowerCase(); if (!q) return;
      const hit = linked.find(n => n.name.toLowerCase() === q) || linked.find(n => n.slug && n.name.toLowerCase().startsWith(q)) || linked.find(n => n.slug && n.name.toLowerCase().includes(q));
      if (hit) go(famUrl(hit.id));
    } }, inp, h("button", { type: "submit" }, "Show family"), dl);
    const famous = h("div", { class: "fam-famous", role: "list", "aria-label": "Famous families" }, h("span", { class: "fam-famous-label" }, "Famous families"),
      FAMOUS.filter(([sl]) => G.has(sl)).map(([sl, label], i) => h("a", { href: famUrl(sl), role: "listitem", class: "fam-chip" + (sl === id ? " on" : ""), style: colorVars(Object.values(ROW_LOOK)[i % 6]) }, label)),
      h("a", { href: famUrl(linked[Math.floor(Math.random() * linked.length)].id), role: "listitem", class: "fam-chip plain", onclick: e => { e.preventDefault(); const pool = linked.filter(n => n.slug); go(famUrl(pool[Math.floor(Math.random() * pool.length)].id)); } }, "Surprise me"));
    main.append(h("div", { class: "fam-tools" }, find, famous));
    if (!me) return;
    // Work out the rows
    const ids = set => [...set].filter(x => G.has(x));
    const parents = ids(me.parents);
    const isGroup = x => { const n = G.get(x), p = n && n.slug && page(n.slug); return !!(p && p.types && p.types[0] === "group"); };
    const sib = new Set(me.siblings), via = new Map();
    parents.forEach(p => G.get(p).children.forEach(c => { if (c === id || isGroup(c)) return; sib.add(c); if (!via.has(c)) via.set(c, []); via.get(c).push(p); }));
    sib.delete(id);
    const spouses = ids(me.spouses), children = ids(me.children), siblings = ids(sib).filter(x => !spouses.includes(x) && !parents.includes(x) && !children.includes(x));
    const grand = []; parents.forEach(p => G.get(p).parents.forEach(g => { if (!grand.includes(g) && g !== id && !parents.includes(g)) grand.push(g); }));
    const grandkids = []; children.forEach(c => G.get(c).children.forEach(g => { if (!grandkids.includes(g) && g !== id && !children.includes(g)) grandkids.push(g); }));
    const order = list => list.sort((a, b) => (G.get(a).slug ? 0 : 1) - (G.get(b).slug ? 0 : 1) || G.get(a).name.localeCompare(G.get(b).name));
    const person = (pid, size) => {
      const n = G.get(pid), p = n.slug && page(n.slug), look = p ? paint(p) : { color: "#D9D2E6", ink: "#231942" };
      const shared = via.get(pid);
      const human = parents.filter(x => !/divine/.test(me.notes.get(x) || ""));
      const half = shared && !me.siblings.has(pid) && shared.filter(x => human.includes(x)).length < human.length;
      const note = me.notes.get(pid) || (half ? "child of " + shared.map(x => G.get(x).name).join(" and ") : "");
      const count = n.parents.size + n.children.size + n.spouses.size + n.siblings.size;
      return h("a", { href: famUrl(pid), class: "fp fp-" + size + (p ? "" : " fp-plain"), style: colorVars(look), title: "Show " + n.name + "'s family" + (count ? "" : " (none recorded)") },
        p ? frame(p, size === "s" ? 120 : 180) : h("span", { class: "frame empty" }, h("span", { class: "frame-name" }, n.name.slice(0, 1))),
        h("span", { class: "fp-name" }, n.name), note ? h("small", { class: "fp-note" }, note) : null);
    };
    const MAX = 16;
    const row = (key, title, list, size) => {
      if (!list.length) return null;
      order(list);
      const box = h("div", { class: "fam-people" });
      const fill = all => box.replaceChildren(...(all ? list : list.slice(0, MAX)).map(x => person(x, size)),
        !all && list.length > MAX ? h("button", { type: "button", class: "fam-more", onclick: () => fill(true) }, "Show all " + list.length) : "");
      fill(false);
      return h("section", { class: "fam-row fam-" + key, style: colorVars(ROW_LOOK[key]), "aria-label": title }, h("h2", { class: "fam-label" }, title, h("small", null, String(list.length))), box);
    };
    const centre = h("div", { class: "fam-me", style: colorVars(mp ? paint(mp) : { color: "#D9D2E6", ink: "#231942" }) },
      mp ? frame(mp, 320) : h("span", { class: "frame empty" }, h("span", { class: "frame-name" }, me.name.slice(0, 1))),
      h("div", { class: "fam-me-text" },
        mp ? h("span", { class: "fam-me-kind" }, kindLabel(mp)) : h("span", { class: "fam-me-kind" }, "No page yet"),
        h("h2", { class: "fam-me-name" }, me.name),
        mp && mp.tagline ? h("p", { class: "fam-me-tag" }, mp.tagline) : null,
        mp ? h("a", { href: pageUrl(mp), class: "big-btn" }, "Read about " + me.name) : null));
    const parts = [row("grand", "Grandparents", grand, "s"), row("parents", "Parents", parents, "m"),
      h("div", { class: "fam-mid" }, row("siblings", "Brothers and sisters", siblings, "m") || h("div", { class: "fam-gap" }), centre, row("spouses", spouses.length === 1 ? "Husband or wife" : "Husbands and wives", spouses, "m") || h("div", { class: "fam-gap" })),
      row("children", "Children", children, "m"), row("grandkids", "Grandchildren", grandkids, "s")].filter(Boolean);
    const tree = h("div", { class: "fam" }, parts.flatMap((x, i) => i ? [h("div", { class: "fam-link", "aria-hidden": "true" }), x] : [x]));
    if (!parents.length && !spouses.length && !children.length && !siblings.length) tree.append(h("p", { class: "notice" }, "No family is recorded for " + me.name + " yet. Try one of the famous families above."));
    main.append(tree);
  }

  /* ================= Search page ================= */
  function viewSearch(main, params) {
    const q = (params.get("q") || "").trim(), c = CATS[params.get("c")] ? params.get("c") : "";
    setHead({ title: (q ? "Search: " + q : "Search") + " – Ananta Mythology", desc: "Search Ananta Mythology.", path: "/search/", noindex: true });
    main.classList.add("wide");
    const all = q ? matchesAll(q) : [];
    const shown = c ? all.filter(p => p.category === c) : all;
    const url = (qq, cc) => "/search/?q=" + encodeURIComponent(qq) + (cc ? "&c=" + cc : "");
    const inp = h("input", { type: "search", value: q, "aria-label": "Search Ananta Mythology", placeholder: "Search for a god, hero, weapon, place or festival", autocomplete: "off" });
    main.append(crumbs(home, { label: "Search" }), h("h1", { class: "firstHeading" }, q ? "Results for “" + q + "”" : "Search"),
      h("form", { class: "search big", role: "search", onsubmit: e => { e.preventDefault(); const v = inp.value.trim(); if (v) go(url(v, c)); } }, inp, h("button", { type: "submit" }, "Search")));
    if (!q) return;
    const count = k => all.filter(p => p.category === k).length;
    main.append(h("nav", { class: "chips sr-chips", "aria-label": "Filter by kind" },
      h("a", { href: url(q, ""), class: "chip" + (c ? "" : " on"), style: colorVars({ color: "#231942", ink: "#fff" }), rel: "nofollow" }, "Everything", h("small", null, String(all.length))),
      CAT_ORDER.filter(k => count(k)).map(k => h("a", { href: url(q, k), class: "chip" + (c === k ? " on" : ""), style: colorVars(CATS[k]), rel: "nofollow" }, CATS[k].name, h("small", null, String(count(k)))))));
    if (!shown.length) {
      main.append(h("div", { class: "notice" }, "No pages match “" + q + "”" + (c ? " in " + CATS[c].name.toLowerCase() : "") + ". Try a shorter word, or ", h("a", { href: "/browse/" }, "see every page from A to Z"), ".",
        isEditor() ? h("span", null, " You can also ", h("a", { href: "/hindu/" + slugify(q) + "/?action=edit&name=" + encodeURIComponent(q), rel: "nofollow" }, "create a page called " + q), ".") : null));
      return;
    }
    main.append(h("ol", { class: "sresults" }, shown.slice(0, 120).map(p => h("li", null, h("a", { href: pageUrl(p), class: "sr-row", style: colorVars(paint(p)) }, frame(p, 120),
      h("span", { class: "sr-text" }, h("span", { class: "sr-name" }, p.name), h("span", { class: "sr-kind" }, kindLabel(p)), p.tagline ? h("span", { class: "sr-tag" }, p.tagline) : null))))));
    if (shown.length > 120) main.append(h("p", { class: "mm-note" }, "Showing the first 120 of " + shown.length + " results. Type more of the name to narrow them down."));
  }

  return { viewTimelines, viewTimeline, viewMap, viewFamily, viewSearch, famUrl, buildFamily, tlUrl, GROUP_OF };
}
