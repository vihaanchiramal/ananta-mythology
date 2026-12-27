import { SEED as CORE, DID_YOU_KNOW } from "./content.js";
import { DEVAS } from "./content-devas.js";
import { RAMAYANA } from "./content-ramayana.js";
import { MAHABHARATA } from "./content-mahabharata.js";
import { HINDU_GODS2 } from "./content-hindu-gods2.js";
import { HINDU_EPICS2 } from "./content-hindu-epics2.js";
import { RAMAYANA2 } from "./content-ramayana2.js";
import { RAMAYANA3 } from "./content-ramayana3.js";
import { MAHABHARATA2 } from "./content-mahabharata2.js";
import { MAHABHARATA3 } from "./content-mahabharata3.js";
import { MAHABHARATA4 } from "./content-mahabharata4.js";
import { KRISHNA } from "./content-krishna.js";
import { KRISHNA2 } from "./content-krishna2.js";
import { PURANAS } from "./content-puranas.js";
import { PURANAS2 } from "./content-puranas2.js";
import { PURANAS3 } from "./content-puranas3.js";
import { EVENTS } from "./content-events.js";
import { OBJECTS } from "./content-objects.js";
import { PLACES } from "./content-places.js";
import { TEXTS } from "./content-texts.js";
import { EVENTS2 } from "./content-events2.js";
import { OBJECTS2 } from "./content-objects2.js";
import { PLACES2 } from "./content-places2.js";
import { TEXTS2 } from "./content-texts2.js";
import { FESTIVALS } from "./content-festivals.js";
import { CHARS_A } from "./content-chars-a.js";
import { CHARS_B } from "./content-chars-b.js";
import { CHARS_C } from "./content-chars-c.js";
import { EVENTS3 } from "./content-events3.js";
import { OBJECTS3 } from "./content-objects3.js";
import { PLACES3 } from "./content-places3.js";
import { TEXTS3 } from "./content-texts3.js";
import { FESTIVALS2 } from "./content-festivals2.js";
import { TEXTS4 } from "./content-texts4.js";
import { TEXTS5 } from "./content-texts5.js";
// Greek pages are kept in content-greek-*.js but not loaded while Ananta Mythology is Hindu-only.
// To bring them back: import them here, add them to SEED, and add "greek" to MYTH_ORDER in myths.js.
const SEED = [...CORE, ...DEVAS, ...RAMAYANA, ...MAHABHARATA, ...HINDU_GODS2, ...HINDU_EPICS2, ...RAMAYANA2, ...RAMAYANA3, ...MAHABHARATA2, ...MAHABHARATA3, ...MAHABHARATA4, ...KRISHNA, ...KRISHNA2, ...PURANAS, ...PURANAS2, ...PURANAS3, ...EVENTS, ...OBJECTS, ...PLACES, ...TEXTS, ...EVENTS2, ...OBJECTS2, ...PLACES2, ...TEXTS2, ...FESTIVALS, ...CHARS_A, ...CHARS_B, ...CHARS_C, ...EVENTS3, ...OBJECTS3, ...PLACES3, ...TEXTS3, ...FESTIVALS2, ...TEXTS4, ...TEXTS5];
import { BAKED } from "./baked.js";
import { SITE, MYTHS, MYTH_ORDER, LOGO_SVG, FULL_LOGO, HEADER_LOGO } from "./myths.js";
import { CATS, CAT_ORDER, TYPES, TYPE_ORDER, TYPE_OF } from "./categories.js";
import { firebaseConfig } from "./firebase-config.js";
import { makeExplore } from "./explore.js";

const FB_VER = "10.12.2";
const configured = firebaseConfig && firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith("PASTE");
const SECTIONS = ["browse", "contact", "recent", "admin", "random"];

/* ================= Helpers ================= */
const $ = id => document.getElementById(id);
function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") e.className = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (k === "text") e.textContent = v;
    else e.setAttribute(k, v === true ? "" : v);
  }
  for (const k of kids.flat()) if (k != null && k !== false) e.append(k instanceof Node ? k : document.createTextNode(String(k)));
  return e;
}
const svgEl = markup => { const s = document.createElement("span"); s.className = "glyph"; s.innerHTML = markup; return s; }; // trusted static markup only
const slugify = s => String(s).toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
const rid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
const fmtDate = at => { try { return new Date(at).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }); } catch (e) { return ""; } };
const fmtTime = at => { try { return new Date(at).toLocaleString(undefined, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }); } catch (e) { return ""; } };
const commonsImg = (file, w = 440) => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(file.replace(/ /g, "_")) + "?width=" + w;
const commonsPage = file => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(file.replace(/ /g, "_"));
const tradOf = t => { const k = String(t || "hindu").toLowerCase(); return MYTHS[k] ? k : "hindu"; };
const ACTIVE = new Set(MYTH_ORDER);
const isActive = t => ACTIVE.has(tradOf(t));
const parseTypes = v => (Array.isArray(v) ? v : String(v || "").split(/[\s,]+/)).filter(t => TYPES[t]);
const catKey = c => CATS[c] ? c : "character";
const plain = t => String(t)
  .replace(/\*\*([^*]+)\*\*/g, "$1")
  .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2")
  .replace(/\[\[([^\]]+)\]\]/g, (m, a) => a.includes("/") ? a.split("/").slice(1).join("/") : a)
  .replace(/\[\d{1,3}\]/g, "").replace(/\s+/g, " ").trim();
const clip = (t, n) => t.length <= n ? t : t.slice(0, n - 1).replace(/\s+\S*$/, "") + "…";
const kv = t => { const i = t.indexOf(":"); return i < 0 ? null : [t.slice(0, i).trim(), t.slice(i + 1).trim()]; };

/* ================= State ================= */
const S = {
  pages: new Map(), base: new Map(), remote: new Set(),
  fb: null, user: null, role: "",
  showEdits: false, attr: { slug: null, edits: {} }, dirty: false
};
try { S.showEdits = localStorage.getItem("mp-show-edits") === "1"; } catch (e) {}

function seedPage(c) {
  const lines = c.body.split("\n").map(s => s.trim()).filter(Boolean).map((t, i) => ({ id: c.slug + "-" + i, t }));
  const category = catKey(c.category);
  return { slug: c.slug, name: c.name, devanagari: c.devanagari || "", translit: c.translit || "", tagline: c.tagline || "", seoTitle: c.seoTitle || "", seoDesc: c.description || "", tradition: tradOf(c.tradition),
    category, types: category === "character" ? parseTypes(c.types || TYPE_OF[c.slug]) : [], lines };
}
function catAndTypes(d, slug) {
  const b = S.base.get(slug);
  const category = CATS[d.category] ? d.category : b ? b.category : "character";
  let types = parseTypes(d.types);
  if (!types.length) types = b && b.category === category ? b.types : parseTypes(TYPE_OF[slug]);
  return { category, types: category === "character" ? types : [] };
}
function normPage(d, slug) {
  return {
    slug, name: String(d.name || slug), devanagari: d.devanagari || "", translit: d.translit || "", tagline: d.tagline || "",
    tradition: tradOf(d.tradition), ...catAndTypes(d, slug),
    lines: (Array.isArray(d.lines) ? d.lines : []).filter(l => l && typeof l.t === "string").map(l => ({ id: String(l.id || rid()), t: l.t })),
    updatedAt: d.updatedAt || 0
  };
}
SEED.filter(c => isActive(c.tradition)).forEach(c => { const p = seedPage(c); S.base.set(p.slug, p); });
(BAKED || []).forEach(d => { if (d && d.slug && d.name && Array.isArray(d.lines) && isActive(d.tradition)) S.base.set(d.slug, normPage(d, d.slug)); });
S.base.forEach((p, k) => S.pages.set(k, p));

const isEditor = () => S.role === "editor" || S.role === "admin";
const isAdmin = () => S.role === "admin";
const pageUrl = p => "/" + p.tradition + "/" + p.slug + "/";
const sorted = () => [...S.pages.values()].sort((a, b) => a.name.localeCompare(b.name));
const inCat = k => sorted().filter(p => p.category === k);
const inType = t => sorted().filter(p => p.category === "character" && p.types.includes(t));
const catUrl = k => "/" + CATS[k].path + "/";
const typeUrl = t => "/characters/" + TYPES[t].path + "/";
/* The colour of a page: its main character type, or its category. */
const paint = p => p.category === "character" && p.types[0] ? TYPES[p.types[0]] : CATS[p.category];
const colorVars = c => `--c:${c.color};--c-ink:${c.ink}`;
const kindLabel = p => p.category === "character" && p.types[0] ? TYPES[p.types[0]].one : CATS[p.category].one;
const HIDDEN_LINK = t => { const i = t.indexOf("/"); return i > 0 && MYTHS[t.slice(0, i).toLowerCase()] && !ACTIVE.has(t.slice(0, i).toLowerCase()); };

/* ================= Links & inline markup ================= */
let CUR_TRAD = "hindu";
function resolveLink(target, label) {
  let trad = null, name = target.trim();
  const sl = name.indexOf("/");
  if (sl > 0 && MYTHS[name.slice(0, sl).toLowerCase()]) { trad = name.slice(0, sl).toLowerCase(); name = name.slice(sl + 1).trim(); }
  if (trad && !ACTIVE.has(trad)) return { hidden: true, label: label || name };
  const slug = slugify(name), p = S.pages.get(slug);
  if (p && (!trad || p.tradition === trad)) return { href: pageUrl(p), exists: true, label: label || name, trad: p.tradition, title: p.name };
  const t = trad || CUR_TRAD;
  return { href: "/" + t + "/" + slug + "/", exists: false, label: label || name, trad: t, title: (label || name) + " (page does not exist yet)" };
}
function inline(text) {
  const frag = document.createDocumentFragment();
  const re = /\*\*([^*]+)\*\*|\[\[([^\]|]+)(?:\|([^\]]+))?\]\]|\[(\d{1,3})\]/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) frag.append(text.slice(last, m.index));
    if (m[1] != null) frag.append(h("b", null, m[1]));
    else if (m[2] != null) {
      const r = resolveLink(m[2], m[3]);
      if (r.hidden) frag.append(r.label); else frag.append(h("a", { href: r.href, class: r.exists ? null : "new", title: r.title, "data-trad": r.trad }, r.label));
    } else if (m[4] != null) {
      const n = m[4];
      frag.append(h("sup", null, h("a", { href: "#cite-" + n, class: "cite", onclick: e => { e.preventDefault(); const t = document.getElementById("cite-" + n); if (t) t.scrollIntoView({ behavior: "smooth", block: "center" }); } }, "[" + n + "]")));
    }
    last = re.lastIndex;
  }
  if (last < text.length) frag.append(text.slice(last));
  return frag;
}

/* Edited-line marker: only for signed-in users with the switch on, and only for lines changed after the original text. */
function mark(el, key) {
  if (!S.user || !S.showEdits) return el;
  const a = S.attr.edits[key];
  if (!a) return el;
  el.classList.add("edited");
  el.append(h("span", { class: "ebadge", title: "Edited by " + (a.name || "an editor") + " on " + fmtTime(a.at) }, "edited by " + (a.name || "an editor") + " · " + fmtDate(a.at)));
  return el;
}

/* ================= Head (title, description, link previews) ================= */
function setHead(o) {
  const url = SITE.url + (o.path || location.pathname);
  document.title = o.title;
  const set = (id, attr, val) => { const el = document.getElementById(id); if (el) el.setAttribute(attr, val || ""); };
  set("metaDesc", "content", o.desc); set("canonical", "href", url);
  set("ogTitle", "content", o.title); set("ogDesc", "content", o.desc); set("ogUrl", "content", url);
  set("ogImage", "content", o.image || ""); set("ogType", "content", o.type || "website");
  set("metaRobots", "content", o.noindex ? "noindex,follow" : "index,follow");
  const ld = $("jsonld"); if (ld) ld.textContent = JSON.stringify(o.jsonld || { "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url });
}

/* ================= Article structure ================= */
function structure(page) {
  const out = { lead: [], sections: [] }; let cur = null;
  for (const l of page.lines) {
    if (l.t.startsWith("## ")) { cur = { title: l.t.slice(3).trim(), line: l, items: [] }; out.sections.push(cur); continue; }
    (cur ? cur.items : out.lead).push(l);
  }
  return out;
}
const SPECIAL = ["infobox", "family tree", "references", "similar figures"];
const special = t => SPECIAL.includes(t.toLowerCase()) ? t.toLowerCase() : null;
const infoValue = (page, key) => { const sec = structure(page).sections.find(s => special(s.title) === "infobox"); const l = sec && sec.items.map(x => kv(x.t)).find(p => p && p[0].toLowerCase() === key); return l ? l[1] : ""; };

function renderBlocks(items, container) {
  let list = null, listType = "";
  for (const l of items) {
    const t = l.t;
    let type = "p";
    if (t.startsWith("### ")) type = "h3";
    else if (t.startsWith("* ")) type = "ul";
    else if (/^\d+\.\s/.test(t)) type = "ol";
    if (type === "ul" || type === "ol") {
      if (!list || listType !== type) { list = h(type); listType = type; container.append(list); }
      list.append(mark(h("li", null, inline(type === "ul" ? t.slice(2) : t.replace(/^\d+\.\s/, ""))), l.id));
      continue;
    }
    list = null; listType = "";
    if (type === "h3") { const txt = t.slice(4).trim(); container.append(mark(h("h3", { id: "s-" + slugify(txt) }, txt), l.id)); }
    else container.append(mark(h("p", null, inline(t)), l.id));
  }
}

function renderInfobox(page, sec) {
  const rows = [], img = {};
  for (const l of sec.items) {
    const p = kv(l.t); if (!p) continue;
    const [k, v] = p, kl = k.toLowerCase();
    if (kl === "image") img.file = v, img.id = l.id;
    else if (kl === "caption") img.caption = v, img.capId = l.id;
    else if (kl === "image credit") img.credit = v, img.creditId = l.id;
    else rows.push({ k, v, id: l.id });
  }
  const tb = h("table", { class: "infobox" });
  tb.append(h("caption", null, page.name));
  const body = h("tbody");
  if (page.devanagari || page.translit) body.append(h("tr", null, h("td", { colspan: 2, class: "sub" }, h("span", { lang: MYTHS[page.tradition].lang || null }, page.devanagari), page.devanagari && page.translit ? " · " : "", page.translit)));
  if (img.file) {
    const cell = h("td", { colspan: 2, class: "imgcell" });
    cell.append(h("a", { href: commonsPage(img.file), target: "_blank", rel: "noopener", title: "View image source and licence on Wikimedia Commons" },
      h("img", { src: commonsImg(img.file), alt: img.caption ? plain(img.caption) : page.name, loading: "lazy" })));
    if (img.caption) cell.append(mark(h("div", { class: "imgcap" }, inline(img.caption)), img.capId));
    cell.append(mark(h("div", { class: "imgcredit" }, (img.credit ? img.credit + " / " : "") + "Wikimedia Commons"), img.creditId || img.id));
    body.append(h("tr", null, cell));
  }
  for (const r of rows) {
    const td = h("td", null, inline(r.v));
    body.append(h("tr", null, h("th", { scope: "row" }, r.k), td)); mark(td, r.id);
  }
  tb.append(body);
  return tb;
}

function renderFamily(page, sec) {
  const g = { parents: [], divine: [], spouse: [], siblings: [], children: [], notes: [] };
  const map = { "parents": "parents", "parent": "parents", "divine father": "divine", "divine mother": "divine", "spouse": "spouse", "spouses": "spouse", "consort": "spouse", "siblings": "siblings", "sibling": "siblings", "children": "children", "child": "children", "note": "notes" };
  for (const l of sec.items) {
    const p = kv(l.t); const key = p && map[p[0].toLowerCase()];
    if (!key) { g.notes.push({ v: l.t, id: l.id }); continue; }
    if (key === "notes") { g.notes.push({ v: p[1], id: l.id }); continue; }
    p[1].split(";").map(s => s.trim()).filter(Boolean).forEach(v => g[key].push({ v, id: l.id }));
  }
  const node = (item, label, self) => {
    const m = item.v.match(/^(.*?)\s*\(([^)]*)\)\s*$/);
    const n = h("div", { class: "fnode" + (self ? " self" : "") }, inline(m ? m[1] : item.v));
    if (m) n.append(h("small", null, inline(m[2]))); else if (label) n.append(h("small", null, label));
    return self ? n : mark(n, item.id);
  };
  const wrap = h("div", { class: "ftree", role: "figure", "aria-label": "Family tree of " + page.name });
  const upper = [...g.parents.map(x => node(x)), ...g.divine.map(x => node(x, "divine parent"))];
  if (upper.length) wrap.append(h("div", { class: "fcol-label" }, "Parents"), h("div", { class: "frow" }, upper), h("div", { class: "fline" }));
  const mid = h("div", { class: "frow" });
  const selfNode = node({ v: page.name }, null, true);
  if (g.spouse.length) mid.append(h("div", { class: "fmarr" }, selfNode, h("span", { class: "eq", "aria-hidden": "true" }), h("div", { class: "fgroup" }, h("div", { class: "fcol-label" }, g.spouse.length > 1 ? "Spouses" : "Spouse"), h("div", { class: "frow" }, g.spouse.map(s => node(s))))));
  else mid.append(selfNode);
  if (g.siblings.length) mid.append(h("div", { class: "fgroup" }, h("div", { class: "fcol-label" }, "Siblings"), h("div", { class: "frow" }, g.siblings.map(x => node(x)))));
  wrap.append(mid);
  if (g.children.length) wrap.append(h("div", { class: "fline" }), h("div", { class: "fcol-label" }, "Children"), h("div", { class: "frow" }, g.children.map(x => node(x))));
  g.notes.forEach(n => wrap.append(mark(h("div", { class: "fnote" }, inline(n.v)), n.id)));
  if (page.category === "character") wrap.append(h("a", { href: "/family-tree/?p=" + encodeURIComponent(page.slug), class: "ftree-more" }, "Explore " + page.name + "'s whole family tree"));
  return wrap;
}

function renderSimilar(sec) {
  const box = h("div", { class: "similar", role: "note" });
  box.append(h("div", { class: "similar-head" }, "Figures with similar roles in other mythologies"));
  const dl = h("dl");
  for (const l of sec.items) {
    const p = kv(l.t);
    const dd = h("dd", null, inline(p ? p[1] : l.t));
    dd.querySelectorAll("a[data-trad]").forEach(a => {
      const m = MYTHS[a.dataset.trad];
      if (!m) return;
      a.before(h("span", { class: "mdot", style: "background:" + m.color, title: m.label, "aria-hidden": "true" }));
      a.after(h("span", { class: "mtag" }, " (" + m.name + ")"));
    });
    const row = h("div", { class: "similar-row" }, p ? h("dt", null, p[0]) : null, dd);
    dl.append(mark(row, l.id));
  }
  box.append(dl, h("div", { class: "similar-foot" }, "A similar role does not mean they are the same figure. Red links are pages not written yet."));
  return box;
}

function renderReferences(sec) {
  const ol = h("ol", { class: "references" });
  for (const l of sec.items) {
    const m = l.t.match(/^(\d+)\.\s(.*)$/);
    const n = m ? m[1] : String(ol.children.length + 1);
    ol.append(mark(h("li", { id: "cite-" + n, value: n }, inline(m ? m[2] : l.t)), l.id));
  }
  return ol;
}

function renderArticleBody(page) {
  CUR_TRAD = page.tradition;
  const st = structure(page);
  const art = h("div", { class: "article" });
  const info = st.sections.find(s => special(s.title) === "infobox");
  if (info) art.append(renderInfobox(page, info));
  renderBlocks(st.lead, art);
  const linksActive = sec => sec.items.some(l => [...l.t.matchAll(/\[\[([^\]|]+)/g)].some(m => !HIDDEN_LINK(m[1])));
  const visible = st.sections.filter(s => special(s.title) !== "infobox" && !(special(s.title) === "similar figures" && !linksActive(s)));
  const goTo = id => e => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };
  if (visible.length >= 3) {
    const ol = h("ol");
    visible.forEach(s => {
      const id = "s-" + slugify(s.title);
      const li = h("li", null, h("a", { href: "#" + id, onclick: goTo(id) }, s.title));
      const subs = s.items.filter(l => l.t.startsWith("### "));
      if (subs.length) li.append(h("ol", null, subs.map(x => { const t = x.t.slice(4).trim(), sid = "s-" + slugify(t); return h("li", null, h("a", { href: "#" + sid, onclick: goTo(sid) }, t)); })));
      ol.append(li);
    });
    art.append(h("nav", { class: "toc", "aria-label": "Contents" }, h("div", { class: "toc-title" }, "Contents"), ol));
  }
  for (const s of visible) {
    art.append(mark(h("h2", { id: "s-" + slugify(s.title) }, s.title), s.line.id));
    const sp = special(s.title);
    if (sp === "family tree") art.append(renderFamily(page, s));
    else if (sp === "references") art.append(renderReferences(s));
    else if (sp === "similar figures") art.append(renderSimilar(s));
    else renderBlocks(s.items, art);
  }
  art.append(h("div", { style: "clear:both" }));
  return art;
}

/* ================= Views ================= */
function crumbs(...items) {
  const c = h("nav", { class: "crumbs", "aria-label": "Breadcrumbs" });
  items.forEach((it, i) => { if (i) c.append(h("span", { class: "sep", "aria-hidden": "true" }, "/")); c.append(it.href ? h("a", { href: it.href }, it.label) : h("span", null, it.label)); });
  return c;
}
const pathCrumbs = p => {
  const out = [{ href: "/", label: "Home" }, { href: catUrl(p.category), label: CATS[p.category].name }];
  if (p.category === "character" && p.types[0]) out.push({ href: typeUrl(p.types[0]), label: TYPES[p.types[0]].name });
  return out;
};
function pills(p) {
  const box = h("div", { class: "pills" });
  if (p.category !== "character") box.append(h("a", { class: "pill", href: catUrl(p.category), style: colorVars(CATS[p.category]) }, CATS[p.category].one));
  p.types.forEach(t => box.append(h("a", { class: "pill", href: typeUrl(t), style: colorVars(TYPES[t]) }, TYPES[t].one)));
  if (p.category === "character" && !p.types.length) box.append(h("a", { class: "pill", href: catUrl("character"), style: colorVars(CATS.character) }, "Character"));
  return box;
}

function pageHeader(trad, slug, active, page) {
  const base = "/" + trad + "/" + slug + "/";
  const tabs = h("div", { class: "tabs" }, h("a", { href: base, class: active === "read" ? "active" : null }, "Article"));
  if (isEditor()) tabs.append(h("a", { href: base + "?action=edit", class: active === "edit" ? "active" : null, rel: "nofollow" }, page ? "Edit" : "Create"));
  if (S.user && page) tabs.append(h("a", { href: base + "?action=history", class: active === "history" ? "active" : null, rel: "nofollow" }, "History"));
  const tools = h("div", { class: "page-tools" });
  if (S.user && active === "read" && page) {
    const cb = h("input", { type: "checkbox", id: "showEdits" }); cb.checked = S.showEdits;
    cb.addEventListener("change", async () => {
      S.showEdits = cb.checked; try { localStorage.setItem("mp-show-edits", cb.checked ? "1" : "0"); } catch (e) {}
      if (S.showEdits) await loadAttr(slug, true);
      render();
    });
    tools.append(h("label", { class: "switch", for: "showEdits", title: "Highlight lines that were edited after the original text, and show who edited them" }, cb, h("span", { class: "track", "aria-hidden": "true" }), "Show edits"));
  }
  if (!isEditor() && !S.user) return null;
  return h("div", { class: "page-tabs" }, tabs, tools);
}

/* A picture card, framed like a miniature painting. Pages without a picture show their name in Devanagari. */
function frame(p, w) {
  const img = infoValue(p, "image");
  const f = h("span", { class: "frame" + (img ? "" : " empty") });
  if (img) f.append(h("img", { src: commonsImg(img, w || 360), alt: "", loading: "lazy", decoding: "async" }));
  else f.append(h("span", { class: "frame-name", lang: "sa" }, p.devanagari || p.name));
  return f;
}
function card(p) {
  return h("a", { href: pageUrl(p), class: "card", style: colorVars(paint(p)) }, frame(p),
    h("span", { class: "card-name" }, p.name), p.tagline ? h("span", { class: "card-tag" }, p.tagline) : null,
    h("span", { class: "card-kind" }, kindLabel(p)));
}
const cardGrid = list => h("div", { class: "cards" }, list.map(card));

function viewArticle(main, trad, slug) {
  const page = S.pages.get(slug);
  if (page && page.tradition !== trad) { history.replaceState(null, "", pageUrl(page) + location.search); return viewArticle(main, page.tradition, slug); }
  const m = MYTHS[trad];
  if (!page) {
    const name = new URLSearchParams(location.search).get("name") || slug.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
    main.append(crumbs({ href: "/", label: "Home" }, { label: name }),
      pageHeader(trad, slug, "read", null) || "", h("h1", { class: "firstHeading" }, name),
      h("div", { class: "notice" }, "Ananta Mythology doesn't have a page on " + name + " yet. ",
        isEditor() ? h("a", { href: "/" + trad + "/" + slug + "/?action=edit&name=" + encodeURIComponent(name), rel: "nofollow" }, "Create this page") : "Editors can create it.",
        " You can also ", h("a", { href: "/browse/" }, "see every page from A to Z"), "."));
    setHead({ title: name + " – Ananta Mythology", desc: "This page has not been written yet.", noindex: true });
    return;
  }
  const look = paint(page);
  main.setAttribute("style", colorVars(look));
  const lead = structure(page).lead.find(l => !l.t.startsWith("### ") && !l.t.startsWith("* "));
  const seoBase = S.base.get(page.slug) || {};
  const seoDesc = page.seoDesc || seoBase.seoDesc || "", seoTitle = page.seoTitle || seoBase.seoTitle || "";
  const desc = seoDesc || clip(plain(lead ? lead.t : page.tagline), 158);
  const imgFile = infoValue(page, "image");
  const url = SITE.url + pageUrl(page);
  setHead({
    title: seoTitle ? seoTitle + " | Ananta Mythology" : page.name + " – " + m.label + " – Ananta Mythology", desc, path: pageUrl(page), type: "article",
    image: imgFile ? commonsImg(imgFile, 800) : "",
    jsonld: { "@context": "https://schema.org", "@type": "Article", headline: page.name, alternativeHeadline: page.tagline || undefined, description: desc, url, image: imgFile ? commonsImg(imgFile, 800) : undefined, inLanguage: "en", about: { "@type": "Thing", name: page.name }, isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url }, publisher: { "@type": "Organization", name: SITE.name } }
  });
  main.append(crumbs(...pathCrumbs(page), { label: page.name }));
  const tabs = pageHeader(trad, slug, "read", page); if (tabs) main.append(tabs);
  const head = h("header", { class: "art-head" }, pills(page));
  head.append(mark(h("h1", { class: "firstHeading" }, page.name), "meta.name"));
  if (page.devanagari || page.translit) head.append(mark(h("div", { class: "native" },
    page.devanagari ? h("span", { class: "deva", lang: m.lang || null }, page.devanagari) : null,
    page.translit ? h("span", { class: "translit" }, page.translit) : null), "meta.devanagari"));
  if (page.tagline) head.append(mark(h("p", { class: "tagline" }, page.tagline), "meta.tagline"));
  main.append(head);
  const tools = [];
  if (page.slug === "ramayana" || page.slug === "mahabharata") tools.push(h("a", { href: "/timelines/" + page.slug + "/", class: "art-tool", style: colorVars({ color: "#D62839", ink: "#fff" }) }, "Follow the " + page.name + " timeline"));
  if (ex().GROUP_OF[page.slug]) tools.push(h("a", { href: "/map/?p=" + page.slug, class: "art-tool", style: colorVars({ color: "#2A8C55", ink: "#fff" }) }, "Find it on the myth map"));
  if (tools.length) main.append(h("div", { class: "art-tools" }, tools));
  if (S.user && S.showEdits && S.attr.slug === slug && !Object.keys(S.attr.edits).length) main.append(h("div", { class: "notice" }, "No lines on this page have been edited yet. Everything is the original text."));
  main.append(renderArticleBody(page));
  // More pages of the same kind, so readers can keep exploring.
  const same = page.category === "character" && page.types[0] ? inType(page.types[0]) : inCat(page.category);
  const i = same.findIndex(p => p.slug === slug), more = [];
  for (let k = 1; more.length < 4 && k < same.length; k++) more.push(same[(i + k) % same.length]);
  if (more.length) {
    const kind = page.category === "character" && page.types[0] ? TYPES[page.types[0]] : CATS[page.category];
    main.append(h("section", { class: "more", "aria-label": "More " + kind.name.toLowerCase() },
      h("h2", { class: "more-h" }, h("a", { href: page.category === "character" && page.types[0] ? typeUrl(page.types[0]) : catUrl(page.category) }, "More " + kind.name.toLowerCase())),
      cardGrid(more)));
  }
  if (S.user && S.showEdits && S.attr.slug !== slug) loadAttr(slug).then(render);
}

// "Did you know" facts and the featured page rotate once a day.
const today = () => Math.floor(Date.now() / 864e5);
function pickDyk(list, n) {
  const d = today();
  return list.length ? list.map((_, i) => list[(i + d) % list.length]).slice(0, n) : [];
}
function featured(list) {
  const pics = list.filter(p => infoValue(p, "image"));
  const feat = pics[today() % (pics.length || 1)];
  if (!feat) return null;
  const first = structure(feat).lead[0];
  return h("section", { class: "feature", style: colorVars(paint(feat)), "aria-label": "Featured page" },
    h("a", { href: pageUrl(feat), class: "feature-pic" }, frame(feat, 520)),
    h("div", { class: "feature-text" },
      h("h2", { class: "feature-h" }, "Today's featured page"),
      h("h3", { class: "feature-name" }, h("a", { href: pageUrl(feat) }, feat.name)),
      first ? h("p", null, inline(first.t)) : null,
      h("a", { class: "btn primary", href: pageUrl(feat) }, "Read about " + feat.name)));
}
function dykBox(items) {
  return h("section", { class: "dyk", "aria-label": "Did you know" }, h("h2", null, "Did you know…"),
    h("ul", null, items.map(d => h("li", null, "… ", inline(d.text)))));
}
const DYK = () => DID_YOU_KNOW.filter(d => isActive(d.tradition));
const START = ["rama", "sita", "krishna", "shiva", "hanuman", "durga", "ganesha", "arjuna", "draupadi", "ravana", "lakshmi", "vishnu"];

function viewHome(main) {
  const all = sorted();
  setHead({ title: "Ananta Mythology: Hindu mythology, from gods and heroes to weapons and worlds", path: "/",
    desc: "Ananta Mythology is an encyclopedia of Hindu mythology: " + all.length + " pages on gods, heroes, demons, events, divine weapons, places and texts, with family trees, stories and sources." });
  main.classList.add("wide");
  const hero = h("section", { class: "hero" },
    (() => { const t = h("h1", { class: "hero-title hero-logo" }); t.innerHTML = FULL_LOGO; return t; })(),
    h("p", { class: "hero-sub" }, "An encyclopedia of Hindu mythology. Read about ", h("b", null, String(inCat("character").length)), " gods, heroes, sages and demons, and the battles, weapons, places and books of their stories."),
    searchBox("heroSearch", "Search for a god, hero, weapon or place"));
  main.append(hero);
  const tiles = h("div", { class: "cat-tiles" });
  CAT_ORDER.forEach(k => {
    const c = CATS[k], n = inCat(k).length;
    const pics = (k === "character" ? START.map(x => S.pages.get(x)).filter(Boolean) : inCat(k)).filter(p => infoValue(p, "image")).slice(0, k === "character" ? 6 : k === "festival" ? 7 : 3);
    const t = h("a", { href: catUrl(k), class: "cat-tile cat-" + k, style: colorVars(c) },
      pics.length ? h("span", { class: "type-pics", "aria-hidden": "true" }, pics.map(p => frame(p, 160))) : null,
      h("span", { class: "cat-name" }, c.name), h("span", { class: "cat-blurb" }, c.blurb),
      h("span", { class: "cat-count" }, n ? n + " page" + (n === 1 ? "" : "s") : "Coming soon"));
    tiles.append(t);
  });
  main.append(h("h2", { class: "sec-h" }, "Explore"), tiles);
  main.append(h("div", { class: "type-strip", role: "list", "aria-label": "Characters by type" }, TYPE_ORDER.map(t =>
    h("a", { href: typeUrl(t), class: "type-chip", role: "listitem", style: colorVars(TYPES[t]) }, TYPES[t].name, h("small", null, String(inType(t).length)))))); 
  const linkedPeople = inCat("character").filter(p => structure(p).sections.some(x => x.title.toLowerCase() === "family tree")).length;
  const tool = (href, name, blurb, look, motif) => h("a", { href, class: "tool-tile", style: colorVars(look) }, svgEl(motif), h("span", { class: "tool-name" }, name), h("span", { class: "tool-blurb" }, blurb));
  main.append(h("h2", { class: "sec-h" }, "Explore the stories"), h("div", { class: "tool-tiles" },
    tool("/timelines/", "Story timelines", "Follow the Ramayana and the Mahabharata from beginning to end, one moment at a time.", { color: "#D62839", ink: "#fff" }, MOTIF.timeline),
    tool("/map/", "Myth map", "See where the stories happened, and trace Rama's journey from Ayodhya to Lanka.", { color: "#2A8C55", ink: "#fff" }, MOTIF.map),
    tool("/family-tree/", "Family trees", "Explore the families of " + linkedPeople + " characters, from the Kurus to the children of the gods.", { color: "#7E3A9C", ink: "#fff" }, MOTIF.tree)));
  const two = h("div", { class: "home-two" }); const f = featured(inCat("character")); if (f) two.append(f);
  two.append(dykBox(pickDyk(DYK(), 5))); main.append(two);
  const start = START.map(s => S.pages.get(s)).filter(Boolean);
  if (start.length) main.append(h("h2", { class: "sec-h" }, "Good places to start"), cardGrid(start));
}

const MOTIF = {
  timeline: '<svg viewBox="0 0 180 64" aria-hidden="true" focusable="false"><path d="M10 32H170" stroke="#fff" stroke-width="3" stroke-opacity=".55"/><circle cx="22" cy="32" r="10" fill="#F2A900"/><circle cx="62" cy="32" r="10" fill="#fff"/><circle cx="102" cy="32" r="10" fill="#231942"/><circle cx="142" cy="32" r="10" fill="#F2A900"/><circle cx="170" cy="32" r="5" fill="#fff"/></svg>',
  map: '<svg viewBox="0 0 180 64" aria-hidden="true" focusable="false"><path d="M18 50C46 6 78 58 104 30S152 8 164 20" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/><circle cx="18" cy="50" r="9" fill="#F2A900"/><circle cx="104" cy="30" r="7" fill="#fff"/><path d="M164 6c-7 0-12 5-12 11 0 9 12 21 12 21s12-12 12-21c0-6-5-11-12-11z" fill="#D62839"/><circle cx="164" cy="17" r="4" fill="#fff"/></svg>',
  tree: '<svg viewBox="0 0 180 64" aria-hidden="true" focusable="false"><path d="M90 14V30M40 30H140M40 30V48M90 30V48M140 30V48" fill="none" stroke="#fff" stroke-width="3" stroke-opacity=".6"/><circle cx="90" cy="12" r="10" fill="#F2A900"/><circle cx="40" cy="50" r="9" fill="#fff"/><circle cx="90" cy="50" r="9" fill="#D62839"/><circle cx="140" cy="50" r="9" fill="#2A8C55"/></svg>'
};
function band(look, title, blurb, extra) {
  return h("header", { class: "band", style: colorVars(look) }, h("h1", { class: "band-title" }, title), h("p", { class: "band-blurb" }, blurb), extra || null);
}
function azList(list) {
  const groups = new Map();
  list.forEach(p => { const L = (p.name[0] || "#").toUpperCase(); if (!groups.has(L)) groups.set(L, []); groups.get(L).push(p); });
  const jump = h("nav", { class: "az-jump", "aria-label": "Jump to letter" });
  const body = h("div", { class: "az" });
  groups.forEach((ps, L) => {
    jump.append(h("a", { href: "#az-" + L, onclick: e => { e.preventDefault(); document.getElementById("az-" + L)?.scrollIntoView({ behavior: "smooth" }); } }, L));
    body.append(h("section", { class: "az-group", id: "az-" + L }, h("h3", null, L), h("ul", null, ps.map(p =>
      h("li", null, h("span", { class: "dot", style: "background:" + paint(p).color, title: kindLabel(p), "aria-hidden": "true" }), h("a", { href: pageUrl(p) }, p.name))))));
  });
  return [jump, body];
}

function viewCategory(main, k) {
  const c = CATS[k], list = inCat(k);
  main.classList.add("wide");
  setHead({ title: c.name + " in Hindu mythology – Ananta Mythology", path: catUrl(k), desc: c.name + " in Hindu mythology on Ananta Mythology. " + c.blurb + (list.length ? " Read about " + list.slice(0, 5).map(p => p.name).join(", ") + " and more." : "") });
  main.append(crumbs({ href: "/", label: "Home" }, { label: c.name }));
  main.append(band(c, c.name, c.blurb, h("p", { class: "band-count" }, list.length + " page" + (list.length === 1 ? "" : "s"))));
  if (k === "character") {
    main.append(h("div", { class: "type-tiles" }, TYPE_ORDER.map(t => {
      const T = TYPES[t], n = inType(t);
      const sample = n.filter(p => infoValue(p, "image")).slice(0, 3);
      return h("a", { href: typeUrl(t), class: "type-tile", style: colorVars(T) },
        h("span", { class: "type-pics", "aria-hidden": "true" }, sample.map(p => frame(p, 160))),
        h("span", { class: "type-name" }, T.name), h("span", { class: "type-blurb" }, T.blurb), h("span", { class: "type-count" }, n.length + " characters"));
    })));
    main.append(h("h2", { class: "sec-h" }, "Every character from A to Z"), ...azList(list));
    return;
  }
  if (!list.length) { main.append(h("div", { class: "notice" }, "No pages here yet. They're being written now.")); return; }
  main.append(cardGrid(list));
}

function viewType(main, t) {
  const T = TYPES[t], list = inType(t);
  main.classList.add("wide");
  setHead({ title: T.name + " in Hindu mythology – Ananta Mythology", path: typeUrl(t), desc: T.name + " in Hindu mythology on Ananta Mythology. " + T.blurb });
  main.append(crumbs({ href: "/", label: "Home" }, { href: catUrl("character"), label: "Characters" }, { label: T.name }));
  main.append(band(T, T.name, T.blurb, h("p", { class: "band-count" }, list.length + " character" + (list.length === 1 ? "" : "s"))));
  main.append(h("nav", { class: "type-strip small", "aria-label": "Other types" }, TYPE_ORDER.filter(x => x !== t).map(x =>
    h("a", { href: typeUrl(x), class: "type-chip", style: colorVars(TYPES[x]) }, TYPES[x].name))));
  main.append(cardGrid(list));
}

function viewHidden(main, k) {
  setHead({ title: MYTHS[k].label + " – Ananta Mythology", desc: "Ananta Mythology covers Hindu mythology for now.", noindex: true });
  main.append(h("h1", { class: "firstHeading" }, MYTHS[k].label),
    h("div", { class: "notice" }, "Ananta Mythology covers Hindu mythology for now, so " + MYTHS[k].label + " pages are switched off. ",
      h("a", { href: "/" }, "Go to the home page"), " or ", h("a", { href: "/browse/" }, "see every page from A to Z"), "."));
}

function viewBrowse(main, params) {
  const filter = CATS[params.get("c")] ? params.get("c") : "";
  main.classList.add("wide");
  setHead({ title: "Every page from A to Z – Ananta Mythology", path: "/browse/", desc: "Every page on Ananta Mythology, the encyclopedia of Hindu mythology, in alphabetical order: characters, events, objects and weapons, places and texts." });
  main.append(h("h1", { class: "firstHeading" }, "Every page from A to Z"), h("p", null, "All " + S.pages.size + " pages on Ananta Mythology, in alphabetical order."));
  const chips = h("div", { class: "chips", role: "group", "aria-label": "Show one category" },
    h("a", { href: "/browse/", class: "chip" + (filter ? "" : " on") }, "Everything"),
    CAT_ORDER.map(k => h("a", { href: "/browse/?c=" + k, class: "chip" + (filter === k ? " on" : ""), style: colorVars(CATS[k]), rel: "nofollow" }, CATS[k].name)));
  main.append(chips);
  if (isEditor()) {
    const inp = h("input", { placeholder: "Name of the new page", "aria-label": "Name of the new page", required: true });
    const sel = h("select", { "aria-label": "Category" }, CAT_ORDER.map(k => h("option", { value: k }, CATS[k].one)));
    if (filter) sel.value = filter;
    main.append(h("form", { class: "form createform", onsubmit: e => {
      e.preventDefault(); const s = slugify(inp.value); if (!s) return;
      go("/hindu/" + s + "/?action=edit&cat=" + sel.value + "&name=" + encodeURIComponent(inp.value.trim()));
    } }, inp, sel, h("button", { class: "btn primary", type: "submit" }, "Create page")));
  }
  const list = sorted().filter(p => !filter || p.category === filter);
  const tb = h("tbody");
  list.forEach(p => tb.append(h("tr", null, h("td", null, h("a", { href: pageUrl(p) }, p.name)),
    h("td", null, h("span", { class: "dot", style: "background:" + paint(p).color, "aria-hidden": "true" }), kindLabel(p)),
    h("td", { lang: "sa" }, p.devanagari || ""), h("td", null, p.tagline || ""))));
  if (!list.length) tb.append(h("tr", null, h("td", { colspan: 4, class: "muted" }, "No pages here yet.")));
  main.append(h("div", { class: "table-wrap" }, h("table", { class: "wikitable" }, h("thead", null, h("tr", null, h("th", null, "Page"), h("th", null, "Kind"), h("th", null, "Original name"), h("th", null, "Description"))), tb)));
}

function viewContact(main) {
  setHead({ title: "Contact us – Ananta Mythology", path: "/contact/", desc: "Contact the Ananta Mythology team: report a mistake, suggest a character, or ask to become an editor." });
  main.append(h("h1", { class: "firstHeading" }, "Contact us"), h("p", null, "Found a mistake, want to suggest a character, or want to become an editor? Send us a message."));
  if (!S.fb) { main.append(h("div", { class: "notice" }, "The contact form is loading. If it does not appear, please try again later.")); return; }
  const name = h("input", { id: "cName", maxlength: 80, required: true, autocomplete: "name" });
  const email = h("input", { id: "cEmail", type: "email", maxlength: 120, required: true, autocomplete: "email" });
  const topic = h("select", { id: "cTopic" }, ["Correction", "Suggest a character", "Become an editor", "Other"].map(o => h("option", null, o)));
  const msg = h("textarea", { id: "cMsg", class: "plain", maxlength: 3000, required: true });
  const out = h("div"), btn = h("button", { class: "btn primary", type: "submit" }, "Send message");
  const f = h("form", { class: "form", style: "max-width:560px", onsubmit: async e => {
    e.preventDefault(); out.replaceChildren(); btn.disabled = true; btn.textContent = "Sending…";
    try {
      await S.fb.fs.addDoc(S.fb.fs.collection(S.fb.db, "messages"), { name: name.value.trim().slice(0, 80), email: email.value.trim().slice(0, 120), topic: topic.value, message: msg.value.trim().slice(0, 3000), at: Date.now() });
      f.reset(); out.append(h("div", { class: "notice ok" }, "Thank you! Your message has been sent."));
    } catch (err) { out.append(h("div", { class: "notice err" }, "Sorry, your message could not be sent. Please try again.")); }
    btn.disabled = false; btn.textContent = "Send message";
  } },
    h("label", { for: "cName" }, "Your name"), name, h("label", { for: "cEmail" }, "Your email"), email,
    h("label", { for: "cTopic" }, "Topic"), topic, h("label", { for: "cMsg" }, "Message"), msg,
    h("div", { class: "actions" }, btn), out);
  main.append(f);
}

/* ---------- Editing ---------- */
const toText = lines => lines.map((l, i) => (l.t.startsWith("## ") && i ? "\n" : "") + l.t).join("\n");
const fromText = txt => txt.split("\n").map(s => s.trim()).filter(Boolean);

function viewEdit(main, trad, slug, params) {
  setHead({ title: "Editing – Ananta Mythology", desc: "Editing a Ananta Mythology page.", noindex: true });
  if (!isEditor()) {
    main.append(h("h1", { class: "firstHeading" }, "Permission needed"), h("div", { class: "notice" },
      S.user ? "Your account does not have editing permission. Ask an admin to make you an editor via the " : "Please log in to edit. Only approved editors can make changes. To request access, use the ",
      h("a", { href: "/contact/" }, "contact page"), "."));
    return;
  }
  const page = S.pages.get(slug);
  const newName = params.get("name") || slug.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
  document.title = (page ? "Editing " + page.name : "Creating " + newName) + " – Ananta Mythology";
  main.append(pageHeader(trad, slug, "edit", page) || "", h("h1", { class: "firstHeading" }, (page ? "Editing " : "Creating ") + (page ? page.name : newName)));
  const fName = h("input", { id: "fName", maxlength: 80, value: page ? page.name : newName });
  const fCat = h("select", { id: "fCat" }, CAT_ORDER.map(k => h("option", { value: k }, CATS[k].one))); fCat.value = page ? page.category : catKey(params.get("cat"));
  const curTypes = page ? page.types : [];
  const typeBoxes = TYPE_ORDER.map(t => { const cb = h("input", { type: "checkbox", value: t, id: "ft-" + t }); cb.checked = curTypes.includes(t); return cb; });
  const typesField = h("fieldset", { class: "typepick" }, h("legend", null, "Character type (tick the main one first; you can tick more than one)"),
    typeBoxes.map((cb, i) => h("label", { for: cb.id, class: "typeopt", style: colorVars(TYPES[TYPE_ORDER[i]]) }, cb, TYPES[TYPE_ORDER[i]].name)));
  const order = [...curTypes];
  typeBoxes.forEach(cb => cb.addEventListener("change", () => { const t = cb.value, i = order.indexOf(t); if (cb.checked && i < 0) order.push(t); if (!cb.checked && i >= 0) order.splice(i, 1); }));
  const showTypes = () => typesField.hidden = fCat.value !== "character";
  fCat.addEventListener("change", showTypes); showTypes();
  const fDeva = h("input", { id: "fDeva", maxlength: 80, value: page ? page.devanagari : "" });
  const fTr = h("input", { id: "fTr", maxlength: 80, value: page ? page.translit : "" });
  const fTag = h("input", { id: "fTag", maxlength: 160, value: page ? page.tagline : "" });
  const pic = "## Infobox\nImage: File_name_from_Wikimedia_Commons.jpg\nCaption: \nImage credit: \n";
  const TEMPLATES = {
    character: pic + "Other names: \nAffiliation: \nAbode: \nWeapon: \nTexts: \n\n## Family tree\nParents: \nSpouse: \nChildren: \n\n## Legends\n### Story title\nTell the story here.\n\n## Stories appeared in\n* Text name\n\n## History of worship\nWrite here.\n\n## Related characters\n* [[Name]], relationship",
    event: pic + "Also called: \nWhere: \nWho: \nTexts: \n\n## What happened\n### Part of the story\nTell the story here.\n\n## Stories appeared in\n* Text name\n\n## Related pages\n* [[Name]], how they are linked",
    object: pic + "Kind: \nOwner: \nMade by: \nPowers: \nTexts: \n\n## Legends\n### Story title\nTell the story here.\n\n## Stories appeared in\n* Text name\n\n## Related pages\n* [[Name]], how they are linked",
    place: pic + "Kind: \nWhere: \nRuler: \nTexts: \n\n## In the stories\n### Story title\nTell the story here.\n\n## The place today\nWrite here.\n\n## Related pages\n* [[Name]], how they are linked",
    text: pic + "Language: \nComposed by: \nDate: \nLength: \n\n## What it tells\nWrite here.\n\n## Parts\n* Part name\n\n## Related pages\n* [[Name]], how they are linked",
    festival: pic + "Also called: \nWhen: \nHonours: \nCustoms: \n\n## The stories behind it\n### Story title\nTell the story here.\n\n## Customs\nWrite here.\n\n## Related pages\n* [[Name]], how they are linked"
  };
  const makeTemplate = () => "**" + (fName.value.trim() || newName) + "** is ... (write a one-paragraph introduction here).[1]\n\n" + TEMPLATES[fCat.value] + "\n\n## References\n1. Source";
  const template = makeTemplate();
  const body = h("textarea", { id: "fBody", spellcheck: "true" }); body.value = page ? toText(page.lines) : template;
  const summary = h("input", { id: "fSum", maxlength: 200, placeholder: "Briefly describe your changes" });
  const msg = h("div"), preview = h("div"), save = h("button", { class: "btn primary", type: "submit" }, "Save changes");
  body.addEventListener("input", () => S.dirty = true);
  if (!page) fCat.addEventListener("change", () => { if (!S.dirty) body.value = makeTemplate(); });
  const form = h("form", { class: "form", onsubmit: async e => {
    e.preventDefault(); msg.replaceChildren(); save.disabled = true; save.textContent = "Saving…";
    try {
      if (fCat.value === "character" && !order.length) throw Object.assign(new Error(), { userMessage: "Tick at least one character type." });
      const p = await savePage(slug, { name: fName.value.trim(), tradition: page ? page.tradition : "hindu", category: fCat.value, types: fCat.value === "character" ? order : [], devanagari: fDeva.value.trim(), translit: fTr.value.trim(), tagline: fTag.value.trim(), text: body.value, summary: summary.value.trim() });
      S.dirty = false; go(pageUrl(p));
    } catch (err) { msg.append(h("div", { class: "notice err" }, err.userMessage || "Could not save. Please check your connection and try again.")); save.disabled = false; save.textContent = "Save changes"; }
  } },
    h("div", { class: "help" }, h("b", null, "How to write: "), "one line = one paragraph. ",
      h("code", null, "## Heading"), " ", h("code", null, "### Sub-heading"), " ", h("code", null, "* bullet"), " ", h("code", null, "**bold**"), " ",
      h("code", null, "[[Rama]]"), " links to a page; ", h("code", null, "[[Rama|the prince]]"), " links with different words; ", h("code", null, "[1]"), " adds a citation to reference 1. ",
      "Under ", h("code", null, "## Infobox"), " and ", h("code", null, "## Family tree"), " write ", h("code", null, "Label: value"), " lines (separate several people with ", h("code", null, ";"), "). ",
      "For the picture, use a file name from ", h("a", { href: "https://commons.wikimedia.org", target: "_blank", rel: "noopener" }, "Wikimedia Commons"), " (the part after “File:”)."),
    h("div", { class: "row" }, h("div", null, h("label", { for: "fName" }, "Page title"), fName), h("div", null, h("label", { for: "fCat" }, "Category"), fCat), h("div", null, h("label", { for: "fTag" }, "Short description"), fTag)),
    typesField,
    h("div", { class: "row2" }, h("div", null, h("label", { for: "fDeva" }, "Name in original script (e.g. Devanagari, Greek)"), fDeva), h("div", null, h("label", { for: "fTr" }, "Transliteration"), fTr)),
    h("label", { for: "fBody" }, "Page text"), body,
    h("label", { for: "fSum" }, "Edit summary"), summary,
    h("div", { class: "actions" }, save,
      h("button", { class: "btn", type: "button", onclick: () => {
        const tmp = { slug, name: fName.value.trim() || newName, tradition: page ? page.tradition : "hindu", category: fCat.value, types: [...order], devanagari: fDeva.value.trim(), translit: fTr.value.trim(), tagline: fTag.value.trim(), lines: fromText(body.value).map((t, i) => ({ id: "p" + i, t })) };
        preview.replaceChildren(h("div", { class: "preview" }, h("p", { class: "muted" }, "Preview (not saved yet)"), h("h1", { class: "firstHeading" }, tmp.name), renderArticleBody(tmp)));
        preview.scrollIntoView({ behavior: "smooth" });
      } }, "Show preview"),
      h("a", { href: page ? pageUrl(page) : "/browse/", onclick: () => { S.dirty = false; } }, "Cancel")),
    msg);
  main.append(form, preview);
}

async function savePage(slug, f) {
  const fail = m => Object.assign(new Error(), { userMessage: m });
  if (!S.fb || !S.user || !isEditor()) throw fail("You need to be logged in as an editor to save.");
  if (!f.name) throw fail("The page needs a title.");
  const texts = fromText(f.text);
  if (!texts.length) throw fail("The page text is empty.");
  const { doc, getDoc, collection, writeBatch } = S.fb.fs, db = S.fb.db;
  const old = S.pages.get(slug);
  const pool = (old ? old.lines : []).map(l => ({ ...l, used: false }));
  const now = Date.now(), newIds = [];
  const lines = texts.map(t => {
    const m = pool.find(o => !o.used && o.t === t);
    if (m) { m.used = true; return { id: m.id, t }; }
    const id = rid(); newIds.push(id); return { id, t };
  });
  const removedIds = pool.filter(o => !o.used).map(o => o.id);
  f.types = f.category === "character" ? parseTypes(f.types) : [];
  const metaChanged = ["name", "tradition", "devanagari", "translit", "tagline", "category"].filter(k => !old || (old[k] || "") !== f[k]);
  if (old && old.types.join(" ") !== f.types.join(" ")) metaChanged.push("types");
  if (old && !newIds.length && !removedIds.length && !metaChanged.length) throw fail("You haven't changed anything.");
  const attrRef = doc(db, "attributions", slug);
  let edits = {};
  try { const snap = await getDoc(attrRef); if (snap.exists()) edits = { ...(snap.data().edits || {}) }; } catch (e) {}
  const me = { uid: S.user.uid, name: S.user.displayName || S.user.email || "Editor", at: now };
  removedIds.forEach(id => delete edits[id]);
  if (old) { newIds.forEach(id => edits[id] = me); metaChanged.filter(k => !["tradition", "category", "types"].includes(k)).forEach(k => edits["meta." + k] = me); }
  const pageDoc = { slug, name: f.name, devanagari: f.devanagari, translit: f.translit, tagline: f.tagline, tradition: tradOf(f.tradition), category: catKey(f.category), types: f.types, lines, updatedAt: now };
  const batch = writeBatch(db);
  batch.set(doc(db, "pages", slug), pageDoc);
  batch.set(attrRef, { edits });
  batch.set(doc(collection(db, "revisions")), { slug, uid: S.user.uid, name: me.name, at: now, added: newIds.length, removed: removedIds.length, summary: (f.summary || "").slice(0, 200), created: !old });
  try { await batch.commit(); }
  catch (e) { throw fail(e && e.code === "permission-denied" ? "Permission denied: your account is not an editor." : "Could not save (" + ((e && e.code) || "error") + "). Please try again."); }
  const p = normPage(pageDoc, slug);
  S.pages.set(slug, p); S.remote.add(slug); S.attr = { slug, edits };
  return p;
}

async function loadAttr(slug, force) {
  if (!S.fb || !S.user) return;
  if (!force && S.attr.slug === slug) return;
  try { const snap = await S.fb.fs.getDoc(S.fb.fs.doc(S.fb.db, "attributions", slug)); S.attr = { slug, edits: snap.exists() ? (snap.data().edits || {}) : {} }; }
  catch (e) { S.attr = { slug, edits: {} }; }
}

/* ---------- History, recent changes, admin ---------- */
function revItem(r, showPage) {
  const p = S.pages.get(r.slug);
  return h("li", null,
    h("span", { class: "muted" }, fmtTime(r.at)), " · ",
    showPage ? [h("a", { href: p ? pageUrl(p) : "/browse/" }, p ? p.name : r.slug), " · "] : null,
    h("b", null, r.name || "Editor"), " ", r.created ? "created the page " : "", r.restored ? "restored the built-in version " : "",
    h("span", { class: "diffstat" }, h("span", { class: "add" }, "+" + (r.added || 0)), " / ", h("span", { class: "del" }, "−" + (r.removed || 0)), " lines"),
    r.summary ? [" ", h("span", { class: "summary" }, "(" + r.summary + ")")] : null);
}

async function viewHistory(main, trad, slug) {
  const page = S.pages.get(slug);
  setHead({ title: "History – Ananta Mythology", desc: "Edit history.", noindex: true });
  main.append(pageHeader(trad, slug, "history", page) || "", h("h1", { class: "firstHeading" }, (page ? page.name : slug) + ": revision history"));
  if (!S.user) { main.append(h("div", { class: "notice" }, "Please log in to see the edit history.")); return; }
  if (isAdmin() && S.base.has(slug) && S.remote.has(slug)) {
    const out = h("span", { class: "muted" });
    main.append(h("div", { class: "notice" }, h("b", null, "Admin: "), "this page has been edited on the site. You can throw away all on-site edits and go back to the built-in version from the site files. ",
      h("button", { class: "btn danger", onclick: async () => {
        if (!confirm("Restore the built-in version of " + (page ? page.name : slug) + "? All edits made on the site to this page will be removed.")) return;
        try {
          const { doc, deleteDoc, collection, addDoc } = S.fb.fs;
          await deleteDoc(doc(S.fb.db, "pages", slug));
          await deleteDoc(doc(S.fb.db, "attributions", slug)).catch(() => {});
          await addDoc(collection(S.fb.db, "revisions"), { slug, uid: S.user.uid, name: S.user.displayName || S.user.email || "Admin", at: Date.now(), added: 0, removed: 0, summary: "Restored built-in version", restored: true, created: false });
          S.pages.set(slug, S.base.get(slug)); S.remote.delete(slug); S.attr = { slug: null, edits: {} };
          go(pageUrl(S.base.get(slug)));
        } catch (e) { out.textContent = " Could not restore (" + ((e && e.code) || "error") + ")."; }
      } }, "Restore built-in version"), out));
  }
  const box = h("div", null, h("p", { class: "muted" }, "Loading…")); main.append(box);
  try {
    const { collection, query, where, getDocs } = S.fb.fs;
    const snap = await getDocs(query(collection(S.fb.db, "revisions"), where("slug", "==", slug)));
    const revs = snap.docs.map(d => d.data()).sort((a, b) => b.at - a.at);
    box.replaceChildren(revs.length ? h("ul", { class: "hist-list" }, revs.map(r => revItem(r))) : h("p", null, "No edits yet. This page is still the original text."));
  } catch (e) { box.replaceChildren(h("div", { class: "notice err" }, "Could not load the history.")); }
}

async function viewRecent(main) {
  setHead({ title: "Recent changes – Ananta Mythology", desc: "Recent changes.", noindex: true });
  main.append(h("h1", { class: "firstHeading" }, "Recent changes"));
  if (!S.user) { main.append(h("div", { class: "notice" }, S.fb ? "Please log in to see recent changes." : "Loading…")); return; }
  const box = h("div", null, h("p", { class: "muted" }, "Loading…")); main.append(box);
  try {
    const { collection, query, orderBy, limit, getDocs } = S.fb.fs;
    const snap = await getDocs(query(collection(S.fb.db, "revisions"), orderBy("at", "desc"), limit(100)));
    const revs = snap.docs.map(d => d.data());
    box.replaceChildren(revs.length ? h("ul", { class: "hist-list" }, revs.map(r => revItem(r, true))) : h("p", null, "No edits yet."));
  } catch (e) { box.replaceChildren(h("div", { class: "notice err" }, "Could not load recent changes.")); }
}

async function viewAdmin(main) {
  setHead({ title: "Admin panel – Ananta Mythology", desc: "Admin panel.", noindex: true });
  main.append(h("h1", { class: "firstHeading" }, "Admin panel"));
  if (!isAdmin()) { main.append(h("div", { class: "notice" }, S.fb ? "Only admins can see this page." : "Loading…")); return; }
  const { collection, getDocs, doc, setDoc, deleteDoc, query, orderBy, limit } = S.fb.fs;
  const db = S.fb.db;
  const h2 = t => h("h2", { class: "admin-h2" }, t);

  main.append(h2("Editors and admins"), h("p", null, "Only people listed here can edit. They log in with their Google account using the email below. Editors can edit pages in every mythology; admins can also manage people, read messages and export pages."));
  const peopleBox = h("div"); main.append(peopleBox);
  const loadPeople = async () => {
    peopleBox.replaceChildren(h("p", { class: "muted" }, "Loading…"));
    try {
      const snap = await getDocs(collection(db, "roles"));
      const tb = h("tbody");
      snap.docs.sort((a, b) => a.id.localeCompare(b.id)).forEach(d => {
        const self = S.user.email && d.id === S.user.email.toLowerCase();
        tb.append(h("tr", null, h("td", null, d.id), h("td", null, d.data().role), h("td", null, self ? h("span", { class: "muted" }, "you") :
          h("button", { class: "linkbtn", onclick: async () => { if (confirm("Remove " + d.id + "? They will no longer be able to edit.")) { await deleteDoc(doc(db, "roles", d.id)); loadPeople(); } } }, "Remove"))));
      });
      peopleBox.replaceChildren(h("table", { class: "wikitable", style: "max-width:640px" }, h("thead", null, h("tr", null, h("th", null, "Email"), h("th", null, "Role"), h("th", null, ""))), tb));
    } catch (e) { peopleBox.replaceChildren(h("div", { class: "notice err" }, "Could not load people.")); }
  };
  const em = h("input", { type: "email", placeholder: "person@gmail.com", "aria-label": "Email", required: true });
  const rl = h("select", { "aria-label": "Role" }, h("option", { value: "editor" }, "Editor"), h("option", { value: "admin" }, "Admin"));
  const addMsg = h("span", { class: "muted" });
  main.append(h("form", { class: "form createform", onsubmit: async e => {
    e.preventDefault(); const v = em.value.trim().toLowerCase(); if (!v) return;
    try { await setDoc(doc(db, "roles", v), { role: rl.value, addedBy: S.user.email || "", at: Date.now() }); em.value = ""; addMsg.textContent = "Added."; loadPeople(); }
    catch (err) { addMsg.textContent = "Could not add."; }
  } }, em, rl, h("button", { class: "btn primary", type: "submit" }, "Add"), addMsg));
  loadPeople();

  main.append(h2("Export pages"), h("p", null, "Downloads every page that has been created or edited on the site as one file. Send this file to Claude to “bake” the pages into the site files, so Google can read them as well as possible."));
  const exMsg = h("span", { class: "muted" });
  main.append(h("p", null, h("button", { class: "btn primary", onclick: async () => {
    exMsg.textContent = " Preparing…";
    try {
      const snap = await getDocs(collection(db, "pages"));
      const pages = snap.docs.map(d => ({ ...d.data(), slug: d.id }));
      const blob = new Blob([JSON.stringify({ site: SITE.name, exportedAt: new Date().toISOString(), count: pages.length, pages }, null, 2)], { type: "application/json" });
      const a = h("a", { href: URL.createObjectURL(blob), download: "mythopolis-export-" + new Date().toISOString().slice(0, 10) + ".json" });
      document.body.append(a); a.click(); a.remove();
      exMsg.textContent = " Downloaded " + pages.length + " page" + (pages.length === 1 ? "" : "s") + ".";
    } catch (e) { exMsg.textContent = " Could not export (" + ((e && e.code) || "error") + ")."; }
  } }, "Export all pages"), exMsg));

  main.append(h2("Messages from the contact form"));
  const msgBox = h("div"); main.append(msgBox);
  const loadMsgs = async () => {
    try {
      const snap = await getDocs(query(collection(db, "messages"), orderBy("at", "desc"), limit(100)));
      if (snap.empty) { msgBox.replaceChildren(h("p", null, "No messages yet.")); return; }
      msgBox.replaceChildren(h("ul", { class: "hist-list" }, snap.docs.map(d => { const m = d.data(); return h("li", null,
        h("span", { class: "muted" }, fmtTime(m.at)), " · ", h("b", null, m.name || "Someone"), " (", m.email || "no email", ") · ", h("i", null, m.topic || ""),
        h("div", { style: "white-space:pre-wrap;margin:4px 0" }, m.message || ""),
        h("button", { class: "linkbtn", onclick: async () => { await deleteDoc(doc(db, "messages", d.id)); loadMsgs(); } }, "Delete")); })));
    } catch (e) { msgBox.replaceChildren(h("div", { class: "notice err" }, "Could not load messages.")); }
  };
  loadMsgs();
}

function viewNotFound(main) {
  setHead({ title: "Page not found – Ananta Mythology", desc: "Page not found.", noindex: true });
  main.append(h("h1", { class: "firstHeading" }, "Page not found"), h("div", { class: "notice" }, "We couldn't find that page. Try the ", h("a", { href: "/" }, "home page"), " or ", h("a", { href: "/browse/" }, "browse all pages"), "."));
}

/* ================= Chrome: category bar, account ================= */
function renderChrome(r) {
  const on = r.name === "article" ? (S.pages.get(r.slug) || {}).category : r.name === "cat" ? r.cat : r.name === "type" ? "character" : r.name === "timeline" ? "timelines" : r.name;
  document.querySelectorAll("#catnav a[data-nav]").forEach(a => { const act = a.dataset.nav === on; a.classList.toggle("active", act); if (act) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  renderAccount();
}
function renderAccount() {
  const box = $("account"); box.replaceChildren();
  $("navTools").hidden = !S.user; $("navAdmin").hidden = !isAdmin();
  if (!S.fb) return;
  if (!S.user) { box.append(h("button", { class: "linkbtn", onclick: login }, "Log in")); return; }
  box.append(h("span", { class: "who" }, S.user.displayName || S.user.email), h("span", { class: "role" }, isAdmin() ? "admin" : isEditor() ? "editor" : "reader"),
    h("a", { href: "/recent/" }, "Recent changes"), isAdmin() ? h("a", { href: "/admin/" }, "Admin") : null,
    h("button", { class: "linkbtn", onclick: () => S.fb.auth.signOut() }, "Log out"));
}
async function login() {
  try { await S.fb.authMod.signInWithPopup(S.fb.auth, new S.fb.authMod.GoogleAuthProvider()); }
  catch (e) { if (e && e.code !== "auth/popup-closed-by-user" && e.code !== "auth/cancelled-popup-request") $("content").prepend(h("div", { class: "notice err" }, "Could not log in (" + (e.code || "error") + ").")); }
}

/* ================= Router ================= */
const CAT_BY_PATH = Object.fromEntries(CAT_ORDER.map(k => [CATS[k].path, k]));
const TYPE_BY_PATH = Object.fromEntries(TYPE_ORDER.map(t => [TYPES[t].path, t]));
function parseRoute() {
  const parts = location.pathname.replace(/\/index\.html$/, "").split("/").filter(Boolean).map(s => { try { return decodeURIComponent(s); } catch (e) { return s; } });
  const params = new URLSearchParams(location.search);
  if (!parts.length || parts[0] === "app-shell.html") return { name: "home", params };
  if (SECTIONS.includes(parts[0]) && parts.length === 1) return { name: parts[0], params };
  const k = parts[0].toLowerCase();
  if (k === "timelines" && parts.length <= 2) return parts.length === 1 ? { name: "timelines", params } : { name: "timeline", key: parts[1].toLowerCase(), params };
  if (k === "map" && parts.length === 1) return { name: "map", params };
  if (k === "family-tree" && parts.length === 1) return { name: "family", params };
  if (k === "search" && parts.length === 1) return { name: "search", params };
  if (CAT_BY_PATH[k] && parts.length === 1) return { name: "cat", cat: CAT_BY_PATH[k], params };
  if (k === "characters" && parts.length === 2 && TYPE_BY_PATH[parts[1].toLowerCase()]) return { name: "type", type: TYPE_BY_PATH[parts[1].toLowerCase()], params };
  if (MYTHS[k] && !ACTIVE.has(k)) return { name: "hidden", myth: k, params };
  if (MYTHS[k]) {
    if (parts.length === 1) return { name: "home", params, redirect: "/" };
    if (parts.length === 2) return { name: "article", myth: k, slug: slugify(parts[1]), action: params.get("action") || "", params };
  }
  return { name: "notfound", params };
}

async function render() {
  const r = parseRoute();
  if (r.name === "random") { const all = sorted(); return go(pageUrl(all[Math.floor(Math.random() * all.length)]), true); }
  if (r.redirect) history.replaceState(null, "", r.redirect);
  const main = $("content"); main.replaceChildren(); main.removeAttribute("style"); main.className = "content";
  renderChrome(r);
  if (r.name === "article") {
    if (r.action === "edit") viewEdit(main, r.myth, r.slug, r.params);
    else if (r.action === "history") await viewHistory(main, r.myth, r.slug);
    else viewArticle(main, r.myth, r.slug);
  }
  else if (r.name === "cat") viewCategory(main, r.cat);
  else if (r.name === "type") viewType(main, r.type);
  else if (r.name === "hidden") viewHidden(main, r.myth);
  else if (r.name === "browse") viewBrowse(main, r.params);
  else if (r.name === "timelines") ex().viewTimelines(main);
  else if (r.name === "timeline") ex().viewTimeline(main, r.key);
  else if (r.name === "map") ex().viewMap(main, r.params);
  else if (r.name === "family") ex().viewFamily(main, r.params);
  else if (r.name === "search") ex().viewSearch(main, r.params);
  else if (r.name === "contact") viewContact(main);
  else if (r.name === "recent") await viewRecent(main);
  else if (r.name === "admin") await viewAdmin(main);
  else if (r.name === "notfound") viewNotFound(main);
  else viewHome(main);
}

function go(url, replace) {
  if (S.dirty && !replace && !confirm("You have unsaved changes. Leave without saving?")) return;
  S.dirty = false;
  if (replace) history.replaceState(null, "", url); else history.pushState(null, "", url);
  render(); window.scrollTo(0, 0);
}
document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest("a");
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if ((a.target && a.target !== "_self") || a.hasAttribute("download")) return;
  const href = a.getAttribute("href");
  if (!href || !href.startsWith("/") || href.startsWith("//")) return;
  e.preventDefault(); go(href);
});
window.addEventListener("popstate", () => { S.dirty = false; render(); });
window.addEventListener("beforeunload", e => { if (S.dirty) { e.preventDefault(); e.returnValue = ""; } });

/* Old links like /#/wiki/shiva forward to the new addresses. */
function migrateHash() {
  if (!location.hash.startsWith("#/")) return;
  const [path, qs] = location.hash.slice(2).split("?");
  const parts = path.split("/").filter(Boolean);
  const target = s => { const sl = slugify(s), p = S.pages.get(sl); return p ? pageUrl(p) : "/hindu/" + sl + "/"; };
  let url = "/";
  if ((parts[0] === "wiki" || parts[0] === "edit" || parts[0] === "history") && parts[1]) url = target(parts[1]) + (parts[0] === "wiki" ? "" : "?action=" + parts[0]);
  else if (SECTIONS.includes(parts[0])) url = "/" + parts[0] + "/" + (parts[0] === "browse" && qs ? "" : "");
  history.replaceState(null, "", url);
}

/* ================= Search ================= */
/* Rank results: the page named exactly what you typed comes first, then names that start with it,
   then names containing a word that starts with it, then other name matches, then pages that only mention it. */
const norm = s => (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const score = (p, q) => {
  const full = norm(p.name), base = full.replace(/\s*\(.*?\)\s*/g, " ").trim(), word = new RegExp("(^|[^a-z0-9])" + esc(q));
  if (base === q || full === q) return 0;
  if (base.startsWith(q)) return 1;
  if (word.test(base)) return 2;
  if (full.includes(q) || norm(p.translit).includes(q) || (p.devanagari || "").includes(q)) return 3;
  const tag = norm(p.tagline);
  if (new RegExp("(^|[^a-z0-9])" + esc(q) + "($|[^a-z0-9])").test(tag)) return 4;
  if (tag.includes(q) || norm(kindLabel(p)).includes(q)) return 5;
  return -1;
};
const matchesAll = q => {
  q = norm(q.trim()); if (!q) return [];
  return sorted().map(p => [p, score(p, q)]).filter(x => x[1] >= 0)
    .sort((a, b) => a[1] - b[1] || a[0].name.length - b[0].name.length || a[0].name.localeCompare(b[0].name))
    .map(x => x[0]);
};
const matches = (q, cat) => matchesAll(q).filter(p => !cat || p.category === cat).slice(0, 8);
function attachSearch(form, inp, list) {
  let sel = -1, items = [], fcat = "";
  const close = () => { inp.value = ""; list.hidden = true; };
  const show = () => {
    const q = inp.value.trim(), all = q ? matchesAll(q) : [];
    if (!q) fcat = "";
    const cats = CAT_ORDER.filter(k => all.some(p => p.category === k));
    if (fcat && !cats.includes(fcat)) fcat = "";
    items = all.filter(p => !fcat || p.category === fcat).slice(0, 8); sel = -1; list.replaceChildren();
    if (!items.length) { list.hidden = true; inp.setAttribute("aria-expanded", "false"); return; }
    if (cats.length > 1) list.append(h("li", { class: "sugg-filters", role: "presentation" },
      [["", "All", { color: "#231942", ink: "#fff" }], ...cats.map(k => [k, CATS[k].name, CATS[k]])].map(([k, label, look]) =>
        h("button", { type: "button", class: "sugg-chip" + (fcat === k ? " on" : ""), style: colorVars(look), "aria-pressed": fcat === k ? "true" : "false",
          onmousedown: e => e.preventDefault(), onclick: () => { fcat = k; show(); inp.focus(); } }, label))));
    items.forEach(p => list.append(h("li", null, h("a", { href: pageUrl(p), style: colorVars(paint(p)), onmousedown: e => e.preventDefault(), onclick: close },
      h("span", { class: "sugg-dot", "aria-hidden": "true" }), h("span", { class: "sugg-text" }, h("span", { class: "sugg-name" }, p.name), h("small", null, kindLabel(p) + (p.tagline ? ": " + p.tagline : "")))))));
    const total = all.filter(p => !fcat || p.category === fcat).length;
    list.append(h("li", { class: "sugg-all" }, h("a", { href: "/search/?q=" + encodeURIComponent(q) + (fcat ? "&c=" + fcat : ""), onmousedown: e => e.preventDefault(), onclick: close },
      total > items.length ? "See all " + total + " results" : "Open the search page")));
    list.hidden = false; inp.setAttribute("aria-expanded", "true");
  };
  inp.addEventListener("input", show);
  inp.addEventListener("blur", () => setTimeout(() => list.hidden = true, 120));
  inp.addEventListener("keydown", e => {
    if (list.hidden) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); const links = [...list.querySelectorAll("a")]; sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length; links.forEach((a, i) => a.classList.toggle("sel", i === sel)); }
    if (e.key === "Escape") list.hidden = true;
  });
  form.addEventListener("submit", e => {
    e.preventDefault(); const q = inp.value.trim(); if (!q) return;
    const links = [...list.querySelectorAll("a")], picked = !list.hidden && sel >= 0 && links[sel];
    const exact = S.pages.get(slugify(q)) || matchesAll(q).find(p => norm(p.name) === norm(q));
    inp.value = ""; list.hidden = true; inp.blur();
    go(picked ? picked.getAttribute("href") : exact ? pageUrl(exact) : "/search/?q=" + encodeURIComponent(q));
  });
}
function searchBox(id, placeholder) {
  const inp = h("input", { id, type: "search", placeholder, "aria-label": placeholder, autocomplete: "off", "aria-expanded": "false" });
  const list = h("ul", { class: "suggest", hidden: true });
  const form = h("form", { class: "search big", role: "search" }, inp, h("button", { type: "submit" }, "Search"), list);
  attachSearch(form, inp, list);
  return form;
}
attachSearch($("searchForm"), $("searchInput"), $("suggest"));
$("logoMark").innerHTML = HEADER_LOGO;

/* For the build tool: every public page address. */
window.__mythopolisRoutes = () => ["/", ...CAT_ORDER.map(catUrl), ...TYPE_ORDER.map(typeUrl), "/timelines/", "/timelines/ramayana/", "/timelines/mahabharata/", "/map/", "/family-tree/", "/browse/", "/contact/", ...sorted().map(pageUrl)];

/* The explore tools live in explore.js; they are set up on first use. */
let EX = null;
const ex = () => EX || (EX = makeExplore({ h, S, pageUrl, paint, colorVars, frame, structure, kv, slugify, setHead, crumbs, band, go, CATS, CAT_ORDER, plain, kindLabel, matchesAll, isEditor, card }));

/* ================= Boot ================= */
$("modeNote").textContent = "";
migrateHash();
render();
if (!configured) { $("modeNote").textContent = " Read-only mode."; }
else (async () => {
  try {
    const base = "https://www.gstatic.com/firebasejs/" + FB_VER + "/";
    const [appMod, authMod, fs] = await Promise.all([import(base + "firebase-app.js"), import(base + "firebase-auth.js"), import(base + "firebase-firestore.js")]);
    const app = appMod.initializeApp(firebaseConfig);
    const auth = authMod.getAuth(app), db = fs.getFirestore(app);
    S.fb = { app, auth, authMod, db, fs };
    renderAccount();
    const p = parseRoute(); if (p.name === "contact") render();
    fs.onSnapshot(fs.collection(db, "pages"), snap => {
      snap.docChanges().forEach(ch => {
        const id = ch.doc.id;
        if (ch.type === "removed") { S.remote.delete(id); if (S.base.has(id)) S.pages.set(id, S.base.get(id)); else S.pages.delete(id); return; }
        const d = ch.doc.data(); if (!d || !d.name || !Array.isArray(d.lines)) return;
        if (!isActive(d.tradition)) { if (!S.base.has(id)) S.pages.delete(id); return; }
        S.pages.set(id, normPage(d, id)); S.remote.add(id);
      });
      const r = parseRoute();
      if (!(r.name === "article" && r.action === "edit") && r.name !== "admin") render();
    }, () => {});
    authMod.onAuthStateChanged(auth, async user => {
      S.user = user; S.role = ""; S.attr = { slug: null, edits: {} };
      if (user && user.email && user.emailVerified) {
        try { const r = await fs.getDoc(fs.doc(db, "roles", user.email.toLowerCase())); if (r.exists()) S.role = r.data().role || ""; } catch (e) {}
      }
      render();
    });
  } catch (e) {
    console.error("Firebase failed to load", e);
    $("modeNote").textContent = " Read-only mode.";
  }
})();
