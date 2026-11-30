// Cross-browser check. Serve dist/ on 127.0.0.1:8850 first (python3 -m http.server 8850 --bind 127.0.0.1 --directory dist).
// Needs playwright-core with chromium, firefox and webkit. PW_ROOT is the folder that holds node_modules/playwright-core.
// Opens the chooser and every section of every world (deep links #world/section) at nine sizes and prints findings:
// script errors, failed requests, page overflow, off-screen controls, small touch targets, clipped text, broken images.
// node matrix.mjs <engine> <outdir> [shots: "all"|"none"] [sizes csv]
import { createRequire } from "node:module"; import fs from "node:fs";
const require = createRequire((process.env.PW_ROOT || process.cwd()) + "/node_modules/");
const pw = require("playwright-core");
const [eng, out, shots = "none", only] = process.argv.slice(2);
const SIZES = { se: [320, 568], s: [360, 640], m: [390, 780], xl: [430, 880], land: [740, 360], tab: [768, 1000], tabl: [1024, 700], lap: [1280, 700], hd: [1920, 1040] };
const WORLDS = ["maison", "smoulder", "ch969", "reduced", "soho"], KEYS = ["home", "team", "org", "services", "agent", "lastyear"];
fs.mkdirSync(out, { recursive: true });
const b = await pw[eng].launch(eng === "chromium" ? { args: ["--no-sandbox", "--disable-gpu"] } : {});
const rows = [];
for (const [tag, [W, H]] of Object.entries(SIZES)) {
  if (only && !only.split(",").includes(tag)) continue;
  const touch = W < 1000;
  const ctx = await b.newContext({ viewport: { width: W, height: H }, hasTouch: touch, ...(eng !== "firefox" && W < 700 ? { isMobile: true } : {}) });
  const p = await ctx.newPage(); let errs = [];
  p.on("pageerror", (e) => errs.push("ERR " + e.message.slice(0, 160)));
  p.on("console", (m) => { if (m.type() === "error") errs.push("CON " + m.text().slice(0, 160)); });
  p.on("response", (r) => { if (r.status() >= 400) errs.push(r.status() + " " + r.url().slice(-40)); });
  // homepage chooser
  await p.goto("http://127.0.0.1:8850/"); await p.waitForTimeout(1500);
  const hp = await p.evaluate(() => { const r = document.querySelector("#rail"), cards = [...r.children].map(c => c.getBoundingClientRect()); const go = [...document.querySelectorAll("#rail .go")].map(g => g.getBoundingClientRect()); return { ov: document.documentElement.scrollWidth > innerWidth + 1, cardH: Math.round(cards[0].height), goVisible: go.filter(g => g.bottom <= innerHeight && g.height > 20).length, lucky: document.querySelector("#lucky").getBoundingClientRect().bottom <= innerHeight }; });
  if (hp.ov || hp.goVisible < 5 || !hp.lucky) rows.push([eng, tag, "chooser", "home", JSON.stringify(hp)]);
  const shoot = shots === "all" || shots.split(",").includes(tag); if (shoot) await p.screenshot({ path: `${out}/${eng}-${tag}-0chooser.png` });
  for (const w of WORLDS) for (const k of KEYS) {
    errs = [];
    await p.goto("about:blank"); await p.goto(`http://127.0.0.1:8850/#${w}/${k}`); await p.waitForTimeout(k === "home" ? 1500 : 1900);
    const m = await p.evaluate(() => {
      const host = document.querySelector(".dir-host"); if (!host) return { fatal: "no host" };
      const root = host.shadowRoot, hr = host.getBoundingClientRect(), out = { off: [], small: [], clip: [] };
      const par = (e) => e.parentElement || (e.getRootNode() instanceof ShadowRoot ? null : null);
      const scrollerX = (e) => { for (let a = e.parentElement; a; a = a.parentElement) { const cs = getComputedStyle(a); if (/(auto|scroll|hidden|clip)/.test(cs.overflowX)) return a; } return null; };
      const vis = (e) => { const cs = getComputedStyle(e); if (cs.visibility === "hidden" || cs.display === "none" || +cs.opacity === 0) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
      const onScreen = (r) => r.right > hr.left && r.left < hr.right && r.bottom > hr.top && r.top < hr.bottom;
      const top = (e, r) => { const x = Math.min(hr.right - 1, Math.max(hr.left + 1, r.left + r.width / 2)), y = Math.min(hr.bottom - 1, Math.max(hr.top + 1, r.top + r.height / 2)); const t = root.elementFromPoint(x, y); return t && (t === e || e.contains(t) || t.contains(e)); };
      for (const e of root.querySelectorAll("button,a,input,textarea,select")) {
        if (!vis(e) || e.disabled) continue; const r = e.getBoundingClientRect(); if (!onScreen(r)) continue;
        const label = (e.getAttribute("aria-label") || e.textContent || e.placeholder || e.className || "").trim().replace(/\s+/g, " ").slice(0, 28);
        if (!top(e, r)) continue; // covered or scrolled under something
        if ((r.right > hr.right + 3 || r.left < hr.left - 3 || r.bottom > hr.bottom + 3) && !scrollerX(e)) out.off.push(label + ` [${Math.round(r.left)},${Math.round(r.right)},b${Math.round(r.bottom)}]`);
        if ((r.width < 28 || r.height < 28) && !e.closest("p,li,label")) out.small.push(label + ` ${Math.round(r.width)}x${Math.round(r.height)}`);
      }
      for (const e of root.querySelectorAll(".app *")) {
        if (e.children.length || !e.textContent.trim() || !vis(e)) continue; const cs = getComputedStyle(e);
        if (e.clientWidth > 8 && e.scrollWidth > e.clientWidth + 2 && /(hidden|clip)/.test(cs.overflowX) && cs.textOverflow !== "ellipsis" && cs.whiteSpace === "nowrap") { const r = e.getBoundingClientRect(); if (onScreen(r)) out.clip.push(e.textContent.trim().slice(0, 24) + ` ${e.clientWidth}<${e.scrollWidth}`); }
      }
      const app = root.querySelector(".app"), ar = app.getBoundingClientRect();
      return { ov: document.documentElement.scrollWidth > innerWidth + 1 || document.documentElement.scrollHeight > innerHeight + 1, app: Math.abs(ar.width - hr.width) > 2 || Math.abs(ar.height - hr.height) > 2 ? `${Math.round(ar.width)}x${Math.round(ar.height)} vs ${Math.round(hr.width)}x${Math.round(hr.height)}` : "", off: out.off.slice(0, 4), small: out.small.slice(0, 4), clip: out.clip.slice(0, 4), imgs: [...root.querySelectorAll("img")].filter(i => i.complete && !i.naturalWidth && vis(i)).length };
    });
    const bad = [];
    if (m.fatal) bad.push(m.fatal); if (m.ov) bad.push("PAGE-OVERFLOW"); if (m.app) bad.push("APP-SIZE " + m.app);
    if (m.off && m.off.length) bad.push("OFF " + m.off.join(" | ")); if (m.small && m.small.length && touch) bad.push("SMALL " + m.small.join(" | "));
    if (m.clip && m.clip.length) bad.push("CLIP " + m.clip.join(" | ")); if (m.imgs) bad.push("BROKEN-IMG " + m.imgs);
    if (errs.length) bad.push([...new Set(errs)].slice(0, 3).join(" | "));
    if (bad.length) rows.push([eng, tag, w, k, bad.join("  ;; ")]);
    if (shoot) await p.screenshot({ path: `${out}/${eng}-${tag}-${w}-${k}.png` });
  }
  await ctx.close();
}
await b.close();
fs.writeFileSync(`${out}/${eng}${only ? "-" + only.replace(/,/g, "_") : ""}.tsv`, rows.map(r => r.join("\t")).join("\n"));
console.log(eng, "findings:", rows.length); for (const r of rows) console.log(r.join("  "));
