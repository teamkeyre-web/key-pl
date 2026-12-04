/* KEY P&L demo: front-end only. SAMPLE DATA. Not connected to the Expense Report, P&S files, KOS or any server yet. */
const F = { month: 0.08, quarter: 0.25, year: 1 };
const PN = { month: "Month", quarter: "Quarter", year: "Year 2026" };
const BASE = { inn: 712000, ay: 268400, bn: 143600 };
const S = {
  out: 299700, period: "year", cat: "Ylopo", latest: "Closed 71 Bay St: +$9,840 net",
  cats: [
    { n: "Ylopo (party IDs)", v: 84000, k: "Ylopo", items: [["Party ID Angel", "12/01/2026", 1250], ["Party ID James", "12/01/2026", 1250], ["Party ID Jordan", "11/01/2026", 1250], ["Party ID Cherry", "11/01/2026", 1250]] },
    { n: "VA payroll", v: 96500, k: "Payroll", items: [["Payroll period", "11/30/2026", 8040], ["Payroll period", "11/15/2026", 8040], ["Payroll period", "10/31/2026", 8040]] },
    { n: "Marketing and ads", v: 51200, k: "Marketing", items: [["Facebook ads", "11/28/2026", 2400], ["Mailers", "11/10/2026", 1800]] },
    { n: "Software and tools", v: 27300, k: "Software", items: [["Follow Up Boss", "12/01/2026", 900], ["Zapier", "11/18/2026", 250]] },
    { n: "Other", v: 40700, k: "Other", items: [["Office supplies", "11/22/2026", 210]] }
  ],
  deals: [
    { a: "71 Bay St, Narragansett RI", ag: "James", d: "12/04/2026", side: "Buy", gci: 15840, ay: 6400, bn: 4240, net: 9840, st: "soon" },
    { a: "14 Elm St, Cranston RI", ag: "Maria", d: "12/18/2026", side: "Buy", gci: 10260, ay: 4100, bn: 2900, net: 8100, st: "uc" },
    { a: "22 Pine Rd, Warwick RI", ag: "Daniel", d: "12/22/2026", side: "List", gci: 12300, ay: 4900, bn: 3100, net: 7250, st: "uc" },
    { a: "9 Oak Ave, Providence RI", ag: "Priya", d: "11/20/2026", side: "List", gci: 11697, ay: 4700, bn: 2800, net: 6900, st: "closed" },
    { a: "33 Lake Rd, Cranston RI", ag: "Tom", d: "11/12/2026", side: "Buy", gci: 13200, ay: 5300, bn: 3500, net: 8800, st: "closed" }
  ]
};
const pill = { soon: ["p-soon", "Closing soon"], uc: ["p-uc", "Under Contract"], closed: ["p-done", "Closed"] };
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const $$ = n => "$" + Math.round(n).toLocaleString("en-US");
const today = () => { const d = new Date(); return String(d.getMonth() + 1).padStart(2, "0") + "/" + String(d.getDate()).padStart(2, "0") + "/" + d.getFullYear(); };
const fac = () => F[S.period];

function toast(m) { const t = $("#toast"); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 3200); }
function go(h) {
  const o = document.createElement("div"); o.className = "opening"; o.textContent = "Opening…"; ($("#phone") || document.body).appendChild(o);
  setTimeout(() => { location.hash = h; o.remove(); window.scrollTo(0, 0); const a = $("#app"); if (a) a.scrollTop = 0; }, 150);
}
function header(title) { return `<div class="hdr"><div class="bar"><button aria-label="Back" onclick="go('#/')">‹</button><span>${title}</span><span class="k">KEY</span></div></div>`; }
function setP(p) { S.period = p; render(); }
function chips() { return `<div class="chips" style="margin-bottom:14px">${Object.keys(PN).map(p => `<button class="chip ${p === S.period ? "on" : ""}" onclick="setP('${p}')">${PN[p]}</button>`).join("")}</div>`; }

const views = {
  home() {
    const f = fac(), inn = BASE.inn * f, out = S.out * f * (S.out / 299700 > 1 ? 1 : 1);
    const net = inn - S.out * f;
    return `<div class="demo">DEMO · sample data · not connected yet</div>
    <div class="hdr home"><div class="brand">KEY<small>REAL ESTATE</small></div>
      <div class="greet"><div class="av">A</div><span>Good ${new Date().getHours() < 12 ? "morning" : new Date().getHours() < 17 ? "afternoon" : "evening"}, Alan</span></div></div>
    <div class="body">
      <button class="newbtn" onclick="openAdd()"><span class="mic">+</span><span><b>Add money out</b><span>Type or talk, saves right away</span></span></button>
      ${chips()}
      <div class="stat np"><div class="s">Net profit (after expenses)</div><div class="big" style="color:var(--teal)">${$$(net)}</div>
        <div class="s" style="margin-top:8px">Money in</div><div class="meter"><i style="width:100%"></i></div>
        <div class="s" style="margin-top:8px">Money out</div><div class="meter"><i style="width:${Math.round(S.out * f / inn * 100)}%;background:#9bb0b3"></i></div></div>
      <div class="grid">
        <button class="tile" onclick="go('#/in')"><span class="ico">↓</span>Money in<span class="s" style="margin:0;font-weight:400">${$$(inn)}</span></button>
        <button class="tile" onclick="go('#/out')"><span class="ico">↑</span>Money out<span class="s" style="margin:0;font-weight:400">${$$(S.out * f)}</span></button>
        <button class="tile" onclick="go('#/ay')"><span class="ico">$</span>Team payout<span class="s" style="margin:0;font-weight:400">${$$(BASE.ay * f)}</span></button>
        <button class="tile" onclick="go('#/bn')"><span class="ico">⌂</span>Brokerage net<span class="s" style="margin:0;font-weight:400">${$$(BASE.bn * f)}</span></button>
      </div>
      <div class="latest"><small>Latest update</small>${esc(S.latest)}</div>
    </div>`;
  },
  out() {
    const f = fac();
    return header("Money out") + `<div class="body"><div class="sub">${$$(S.out * f)} total · ${PN[S.period]} · sample · tap a category</div>` + chips() +
      S.cats.map((c, i) => `<button class="card" onclick="go('#/cat/${i}')"><div class="row"><div class="t">${esc(c.n)}</div><b>${$$(c.v * f)}</b></div>
        <div class="meter"><i style="width:${Math.round(c.v / 96500 * 100)}%"></i></div></button>`).join("") +
      `<p class="note">Real entries will come from the Expense Report.</p></div>`;
  },
  cat(i) {
    const c = S.cats[i]; if (!c) return views.out();
    return header(c.n) + `<div class="body"><div class="sub">Sample charges from the Expense Report</div><div class="grp">` +
      c.items.map((x, j) => `<div class="task"><span class="dotl"></span><div style="flex:1"><div class="tt">${esc(x[0])}${x[3] ? ' <span class="pill p-prog">New</span>' : ""}</div><div class="s">${x[1]}</div></div><b style="color:var(--red)">−${$$(x[2])}</b></div>`).join("") + `</div></div>`;
  },
  in() { return dealsView("Money in", "Closed and scheduled deals · sample", d => d.net); },
  ay() { return dealsView("Team payout", "Payout by deal · sample", d => d.ay); },
  bn() { return dealsView("Brokerage net", "Brokerage Net column by deal · sample", d => d.bn); }
};
function dealsView(title, sub, pick) {
  return header(title) + `<div class="body"><div class="sub">${sub} · will come from the P&amp;S files</div>` +
    S.deals.map((d, i) => `<button class="card" onclick="go('#/deal/${i}')"><div class="row"><div class="t">${esc(d.a)}</div><span class="pill ${pill[d.st][0]}">${pill[d.st][1]}</span></div>
      <div class="s" style="margin-top:6px">Agent: <b>${esc(d.ag)}</b></div><div class="s">${d.side} · ${d.d}</div>
      <div class="dealamt"><span>${title}</span><b>+${$$(pick(d))}</b></div></button>`).join("") + `</div>`;
}
views.deal = function (i) {
  const d = S.deals[i]; if (!d) return views.in();
  const exp = d.gci - d.net - 0, agent = d.gci - d.ay - d.bn;
  return header("Deal") + `<div class="body"><div class="card" style="cursor:default"><div class="row"><div class="t">${esc(d.a)}</div><span class="pill ${pill[d.st][0]}">${pill[d.st][1]}</span></div>
    <div class="kv"><span>Agent</span><b>${esc(d.ag)}</b></div><div class="kv"><span>Side</span><b>${d.side}</b></div><div class="kv"><span>Date</span><b>${d.d}</b></div></div>
    <div class="grp"><div class="gh">Mini P&amp;L</div>
      <div class="kv"><span>Gross commission</span><b>${$$(d.gci)}</b></div>
      <div class="kv"><span>Agent share</span><b>−${$$(Math.max(agent, 0))}</b></div>
      <div class="kv"><span>Team payout</span><b>${$$(d.ay)}</b></div>
      <div class="kv"><span>Brokerage net</span><b>${$$(d.bn)}</b></div>
      <div class="kv"><span>Net to team</span><b style="color:#2f855a">${$$(d.net)}</b></div></div>
    <p class="note">Sample numbers. The real version reads the P&amp;S file for each deal.</p></div>`;
};

function render() {
  const h = location.hash.replace(/^#\/?/, ""), [name, arg] = h.split("/");
  const v = views[name || "home"] || views.home;
  $("#app").innerHTML = v(arg);
}
window.addEventListener("hashchange", render);

/* ---- Add money out sheet ---- */
let rec = null, files = [], draft = { amt: "", who: "", date: "" };
const CATK = ["Ylopo", "Payroll", "Marketing", "Software", "Other"];
function sheetHTML() {
  return `<div class="panel"><h2>Add money out</h2>
    <div class="lbl" style="margin-top:0">Amount</div>
    <input id="amt" class="selbox" style="margin-top:0;font-size:26px;font-weight:700" type="number" inputmode="decimal" placeholder="$0" value="${esc(draft.amt)}">
    <div class="lbl">Category</div>
    <div class="chips">${CATK.map(k => `<button class="chip ${k === S.cat ? "on" : ""}" onclick="pickCat('${k}')">${k}</button>`).join("")}</div>
    <div class="lbl">Paid to</div>
    <textarea id="who" style="min-height:70px" placeholder="Ylopo, party ID Angel">${esc(draft.who)}</textarea>
    <div class="acts"><button class="btn" id="micb" onclick="toggleMic()">🎙 Talk</button>
      <label class="btn" style="text-align:center;display:flex;align-items:center;justify-content:center">📎 Receipt<input type="file" id="fi" multiple hidden onchange="addFiles(this)"></label></div>
    <div class="files" id="fl">${files.map(f => "📎 " + esc(f.name)).join("  ")}</div>
    <div class="lbl">Date</div>
    <input id="dt" class="dtin" style="margin-top:0" type="text" value="${esc(draft.date || today())}">
    <button class="btn pri" style="margin-top:16px" onclick="saveOut()">Save money out</button>
    <button class="link" style="width:100%;background:none;border:0" onclick="closeSheet()">Cancel</button>
    <div class="note" id="vn"></div></div>`;
}
function keep() { const a = $("#amt"); if (a) { draft.amt = a.value; draft.who = $("#who").value; draft.date = $("#dt").value; } }
function paint() { keep(); $("#sheet").innerHTML = sheetHTML(); }
function openAdd() { files = []; draft = { amt: "", who: "", date: "" }; $("#sheet").innerHTML = sheetHTML(); const s = $("#sheet"); s.hidden = false; s.onclick = e => { if (e.target === s) closeSheet(); }; }
function closeSheet() { stopMic(); $("#sheet").hidden = true; }
function pickCat(k) { S.cat = k; paint(); }
function addFiles(i) { files = files.concat([...i.files]); $("#fl").textContent = files.map(f => "📎 " + f.name).join("  "); }
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function toggleMic() {
  if (rec) return stopMic();
  if (!SR) { $("#vn").textContent = "Voice is not available on this phone or browser yet. Please type instead."; return; }
  rec = new SR(); rec.lang = "en-US"; rec.interimResults = true; rec.continuous = true;
  const base = $("#who").value ? $("#who").value + " " : "";
  rec.onresult = e => { let t = ""; for (const r of e.results) t += r[0].transcript; $("#who").value = base + t; };
  rec.onerror = () => { $("#vn").textContent = "Could not use the microphone. Please type instead."; stopMic(); };
  rec.onend = () => stopMic();
  rec.start(); $("#micb").textContent = "⏹ Stop"; $("#micb").classList.add("rec");
}
function stopMic() { if (rec) { try { rec.stop(); } catch (e) { } rec = null; } const b = $("#micb"); if (b) { b.textContent = "🎙 Talk"; b.classList.remove("rec"); } }
function saveOut() {
  keep();
  const a = parseFloat(draft.amt);
  if (!(a > 0)) { toast("Enter an amount first."); return; }
  stopMic();
  const w = draft.who.trim() || S.cat, d = draft.date.trim() || today();
  const c = S.cats.find(x => x.k === S.cat) || S.cats[S.cats.length - 1];
  c.items.unshift([w, d, a, true]); c.v += a; S.out += a;
  S.latest = "Added " + S.cat + ": −" + $$(a) + (draft.who.trim() ? " to " + draft.who.trim() : "");
  closeSheet(); toast("Saved. " + $$(a) + " added to money out"); render();
}
render();
