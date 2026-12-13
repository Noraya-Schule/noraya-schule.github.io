(function(){
"use strict";
const MODE = document.currentScript.dataset.mode;  // "x" oder "y", aus dem script-Tag
const g = 9.81, H = 1.00, R = 0.022;
const XMIN = -0.48, XMAX = 1.78, YMIN = MODE === "x" ? -0.25 : -0.14, YMAX = H + 0.12;
const XWALL = 1.62;                // senkrechte Wand (Modus y)
const C = { ball:"#1f6feb", ghost:"rgba(31,111,235,0.30)", ghostEdge:"#1f6feb",
            shadow:"#39414d", cmp:"#e07a10", cmpGhost:"rgba(224,122,16,0.28)",
            grid:"#e6eaf0", grid5:"#cfd6e0", label:"#5b6575", table:"#b98a5a", tableDark:"#8c6239",
            floor:"#9aa3b0", meas:"#c2185b" };

const $ = id => document.getElementById(id);
const cv = $("cv"), ctx = cv.getContext("2d");
const fmt = (v, d) => v.toFixed(d).replace(".", ",");

const state = {
  t: 0, playing: false, v0: 2.0, dt: 0.1, speed: 0.25,
  showGrid: true, hideBall: false, showProj: true, showCmp: false,
  meas: null, log: []
};
const tEnd = () => Math.sqrt(2 * H / g);

// ---------- Geometrie ----------
let W = 0, Hpx = 0, s = 1, ox = 0, oy = 0, dpr = 1;
function resize(){
  dpr = window.devicePixelRatio || 1;
  const cssW = cv.clientWidth;
  const ratio = (YMAX - YMIN) / (XMAX - XMIN);
  let cssH = cssW * ratio;
  const maxH = Math.max(260, window.innerHeight * 0.62);
  if (cssH > maxH) cssH = maxH;
  cv.style.height = cssH + "px";
  cv.width = Math.round(cssW * dpr); cv.height = Math.round(cssH * dpr);
  W = cssW; Hpx = cssH;
  s = Math.min(W / (XMAX - XMIN), Hpx / (YMAX - YMIN));
  ox = (W - s * (XMAX - XMIN)) / 2 - XMIN * s;
  oy = (Hpx - s * (YMAX - YMIN)) / 2 - YMIN * s;
  draw();
}
const X = x => ox + x * s, Y = y => oy + y * s;
const invX = px => (px - ox) / s, invY = py => (py - oy) / s;

// ---------- Physik ----------
function posThrow(t){ return { x: state.v0 * t, y: 0.5 * g * t * t }; }
function posCmp(t){
  if (MODE === "x") return { x: state.v0 * t, y: 0 };      // Kugel auf Glasplatte
  return { x: -0.0, y: 0.5 * g * t * t };                   // senkrecht fallende Kugel
}
function strobeTimes(){
  const out = [], te = tEnd();
  for (let k = 0; k * state.dt <= Math.min(state.t, te) + 1e-9; k++) out.push(k * state.dt);
  return out;
}

// Punkte, an denen das Messwerkzeug einrastet
function snapTargets(){
  const pts = [];
  for (const [i, t] of strobeTimes().entries()){
    const p = posThrow(t);
    if (!state.hideBall) pts.push({x:p.x, y:p.y, k:i});
    if (state.showProj){
      if (MODE === "x") pts.push({x:p.x, y:H + R, k:i});
      else pts.push({x:XWALL, y:p.y, k:i});
    }
    if (state.showCmp){ const q = posCmp(t); pts.push({x:q.x, y:q.y, k:i}); }
  }
  return pts;
}

// ---------- Zeichnen ----------
function circle(x, y, r, fill, stroke, lw){
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill){ ctx.fillStyle = fill; ctx.fill(); }
  if (stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke(); }
}
function label(txt, x, y, color, align, base, size){
  ctx.fillStyle = color || C.label; ctx.textAlign = align || "center"; ctx.textBaseline = base || "middle";
  ctx.font = (size || 12) + "px system-ui, sans-serif"; ctx.fillText(txt, x, y);
}

function drawGrid(){
  if (!state.showGrid) return;
  for (let i = 0; i <= Math.round((XMAX) / 0.1); i++){
    const x = i * 0.1; if (x > XMAX) break;
    ctx.strokeStyle = (i % 5 === 0) ? C.grid5 : C.grid; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(X(x), Y(YMIN + 0.04)); ctx.lineTo(X(x), Y(H + R)); ctx.stroke();
    if (i % 2 === 0 && x < 1.5) label(Math.round(x * 100) + "", X(x), Y(YMIN + 0.02), C.label, "center", "middle", 11);
  }
  for (let j = 0; j <= 10; j++){
    const y = j * 0.1;
    ctx.strokeStyle = (j % 5 === 0) ? C.grid5 : C.grid; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(X(0), Y(y)); ctx.lineTo(X(XMAX - 0.04), Y(y)); ctx.stroke();
    if (j % 2 === 0 && j > 0) label(Math.round(y * 100) + "", X(XMAX - 0.02), Y(y), C.label, "center", "middle", 11);
  }
  label("x in cm →", X(XMAX), Y(YMIN + 0.02), C.label, "right", "middle", 11);
  label("y in cm", X(XMAX), Y(0.05), C.label, "right", "middle", 11);
  label("↓", X(XMAX - 0.02), Y(0.1) , C.label, "center", "middle", 11);
}

function drawScene(){
  // Boden
  ctx.fillStyle = "#eef0f3"; ctx.fillRect(X(XMIN), Y(H + R), X(XMAX) - X(XMIN), Y(YMAX) - Y(H + R));
  ctx.strokeStyle = C.floor; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(X(XMIN), Y(H + R)); ctx.lineTo(X(XMAX), Y(H + R)); ctx.stroke();
  // Tisch
  ctx.fillStyle = C.table; ctx.fillRect(X(XMIN), Y(R), X(0) - X(XMIN), Math.max(6, 0.035 * s));
  ctx.fillStyle = C.tableDark;
  ctx.fillRect(X(-0.07), Y(R) + 0.035 * s, Math.max(4, 0.04 * s), Y(H + R) - Y(R) - 0.035 * s);
  ctx.fillRect(X(XMIN + 0.03), Y(R) + 0.035 * s, Math.max(4, 0.04 * s), Y(H + R) - Y(R) - 0.035 * s);
  // Nulllinie
  ctx.setLineDash([5, 5]); ctx.strokeStyle = "#9aa3b0"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(0.12), Y(0)); ctx.stroke(); ctx.setLineDash([]);

  if (MODE === "x" && state.showCmp){
    ctx.fillStyle = "rgba(140,190,230,0.35)";
    ctx.fillRect(X(0), Y(R), X(XMAX - 0.05) - X(0), Math.max(3, 0.012 * s));
    label("Glasplatte", X(0.9), Y(R) + Math.max(3, 0.012 * s) + 9, "#4c7aa3", "center", "middle", 11);
  }
  if (MODE === "y" && state.showProj){
    ctx.fillStyle = "#e4e7ec"; ctx.fillRect(X(XWALL + 0.03), Y(-0.06), Math.max(6, 0.05 * s), Y(H + R) - Y(-0.06));
  }
  if (MODE === "x" && state.showProj){
    label("Schatten auf dem Boden (Licht von oben)", X(0.02), Y(H + R) + 30, "#6b7380", "left", "middle", 11);
  }
  if (MODE === "y" && state.showProj){
    label("Schatten an der Wand (Licht von links)", X(XWALL + 0.08), Y(H + R) + 30, "#6b7380", "right", "middle", 11);
  }
}

function drawStrobe(){
  const r = Math.max(6, R * s);
  const times = strobeTimes();
  times.forEach((t, k) => {
    const p = posThrow(t);
    if (state.showProj){
      if (MODE === "x"){
        ctx.beginPath(); ctx.ellipse(X(p.x), Y(H + R), r, r * 0.45, 0, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(57,65,77,0.55)"; ctx.fill();
        ctx.strokeStyle = C.shadow; ctx.lineWidth = 1; ctx.beginPath();
        ctx.moveTo(X(p.x), Y(H + R) - 4); ctx.lineTo(X(p.x), Y(H + R) + 4); ctx.stroke();
        label(String(k), X(p.x), Y(H + R) + 12 + (k % 2) * 0, C.shadow, "center", "middle", 10);
      } else {
        ctx.beginPath(); ctx.ellipse(X(XWALL), Y(p.y), r * 0.45, r, 0, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(57,65,77,0.55)"; ctx.fill();
        ctx.strokeStyle = C.shadow; ctx.lineWidth = 1; ctx.beginPath();
        ctx.moveTo(X(XWALL) - 5, Y(p.y)); ctx.lineTo(X(XWALL) + 5, Y(p.y)); ctx.stroke();
        label(String(k), X(XWALL) - r - 8, Y(p.y), C.shadow, "right", "middle", 10);
      }
    }
    if (state.showCmp){
      const q = posCmp(t);
      circle(X(q.x), Y(q.y), r, C.cmpGhost, C.cmp, 1);
    }
    if (!state.hideBall){
      circle(X(p.x), Y(p.y), r, C.ghost, C.ghostEdge, 1);
      label(String(k), X(p.x), Y(p.y) - r - 7, C.ghostEdge, "center", "middle", 10);
    }
  });
  // aktuelle Kugeln
  const tc = Math.min(state.t, tEnd());
  if (state.showCmp){ const q = posCmp(tc); circle(X(q.x), Y(q.y), r, C.cmp, "#9a4f00", 1.5); }
  if (!state.hideBall){ const p = posThrow(tc); circle(X(p.x), Y(p.y), r, C.ball, "#0b3d91", 1.5); }
}

function drawMeas(){
  const m = state.meas; if (!m) return;
  const a = m.a, b = m.b || m.a;
  // Messung nur in einer Richtung: x-Modus waagerecht, y-Modus senkrecht
  const e = MODE === "x" ? { x: b.x, y: a.y } : { x: a.x, y: b.y };
  ctx.strokeStyle = C.meas; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(X(b.x), Y(b.y)); ctx.lineTo(X(e.x), Y(e.y)); ctx.stroke();
  ctx.setLineDash([]); ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(X(a.x), Y(a.y)); ctx.lineTo(X(e.x), Y(e.y)); ctx.stroke();
  const tick = 7, vert = MODE === "x";
  [a, e].forEach(p => { ctx.beginPath();
    if (vert){ ctx.moveTo(X(p.x), Y(p.y) - tick); ctx.lineTo(X(p.x), Y(p.y) + tick); }
    else { ctx.moveTo(X(p.x) - tick, Y(p.y)); ctx.lineTo(X(p.x) + tick, Y(p.y)); }
    ctx.stroke(); });
  circle(X(a.x), Y(a.y), 4, C.meas); circle(X(b.x), Y(b.y), 4, C.meas);
  // Beschriftung der Messstrecke
  if (m.b){
    const dist = Math.abs(MODE === "x" ? b.x - a.x : b.y - a.y) * 100;
    if (dist > 0.2) tag("gemessen: " + fmt(dist, 1) + " cm", (X(a.x) + X(e.x)) / 2 + (MODE === "y" ? -10 : 0), (Y(a.y) + Y(e.y)) / 2 + (MODE === "x" ? -12 : 0), C.meas, MODE === "y" ? "right" : "center");
  }
  drawDims();
}
function tag(txt, x, y, color, align){
  ctx.font = "bold 13px system-ui, sans-serif";
  const w = ctx.measureText(txt).width + 10, h = 20;
  let x0 = align === "right" ? x - w : align === "left" ? x : x - w / 2;
  x0 = Math.max(2, Math.min(W - w - 2, x0));
  ctx.fillStyle = "rgba(255,255,255,0.92)"; ctx.strokeStyle = color; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x0, y - h / 2, w, h, 5) : ctx.rect(x0, y - h / 2, w, h); ctx.fill(); ctx.stroke();
  ctx.fillStyle = color; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(txt, x0 + 5, y + 1);
}
const C_POS = "#e07a10", C_DEL = "#2e8b57";
function dimLine(p1, p2, color, txt, side, labelAt){
  // Maßlinie mit Pfeilspitzen zwischen p1 und p2 (Pixel)
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 3; ctx.setLineDash([]);
  ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
  const ang = Math.atan2(p2[1] - p1[1], p2[0] - p1[0]), L = 8;
  [[p2, ang], [p1, ang + Math.PI]].forEach(([p, an]) => {
    ctx.beginPath(); ctx.moveTo(p[0], p[1]);
    ctx.lineTo(p[0] - L * Math.cos(an - 0.45), p[1] - L * Math.sin(an - 0.45));
    ctx.lineTo(p[0] - L * Math.cos(an + 0.45), p[1] - L * Math.sin(an + 0.45)); ctx.closePath(); ctx.fill();
  });
  const mx = (p1[0] + p2[0]) / 2, my = labelAt != null ? labelAt : (p1[1] + p2[1]) / 2;
  if (MODE === "x") tag(txt, mx, my - 13, color, "center"); else tag(txt, mx - 8, my, color, side || "right");
}
function guide(x1, y1, x2, y2, color){
  ctx.strokeStyle = color; ctx.globalAlpha = 0.55; ctx.lineWidth = 1; ctx.setLineDash([3, 4]);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
}
function drawDims(){
  const info = measInfo(); if (!info || info.j == null || info.i == null || info.j === 0) return;
  const j = info.j, V = MODE === "x" ? "x" : "y";
  const sub = n => String(n).split("").map(c => "₀₁₂₃₄₅₆₇₈₉"[+c]).join("");
  const p0 = posThrow(0), pj1 = posThrow((j - 1) * state.dt), pj = posThrow(j * state.dt);
  if (MODE === "x"){
    const yPos = Y(-0.15), yDel = Y(-0.06);
    [[p0.x, C_POS], [pj.x, C_POS], [pj1.x, C_DEL]].forEach(([x, c]) => guide(X(x), yPos - 6, X(x), Y(H + R), c));
    dimLine([X(p0.x), yPos], [X(pj.x), yPos], C_POS, V + sub(j) + " = " + fmt(info.pos, 1) + " cm");
    dimLine([X(pj1.x), yDel], [X(pj.x), yDel], C_DEL, "Δ" + V + sub(j) + " = " + fmt(info.delta, 1) + " cm");
  } else {
    const xPos = X(1.49), xDel = X(1.34);
    [[p0.y, C_POS], [pj.y, C_POS], [pj1.y, C_DEL]].forEach(([y, c]) => guide(X(0), Y(y), X(XWALL), Y(y), c));
    const lab = j > 1 ? (Y(p0.y) + Y(pj1.y)) / 2 : null;
    dimLine([xPos, Y(p0.y)], [xPos, Y(pj.y)], C_POS, V + sub(j) + " = " + fmt(info.pos, 1) + " cm", "right", lab);
    dimLine([xDel, Y(pj1.y)], [xDel, Y(pj.y)], C_DEL, "Δ" + V + sub(j) + " = " + fmt(info.delta, 1) + " cm", "right");
  }
}

function draw(){
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, Hpx);
  ctx.fillStyle = "#fbfcfd"; ctx.fillRect(0, 0, W, Hpx);
  drawScene(); drawGrid(); drawStrobe(); drawMeas();
  $("tOut").textContent = fmt(Math.min(state.t, tEnd()), 2) + " s";
}

// ---------- Animation ----------
let last = null, runId = 0;
function loop(ts, id){
  if (!state.playing || id !== runId){ return; }
  if (last !== null) state.t += (ts - last) / 1000 * state.speed;
  last = ts;
  if (state.t >= tEnd()){ state.t = tEnd(); stop(); draw(); return; }
  draw(); requestAnimationFrame(ts2 => loop(ts2, id));
}
function start(){
  if (state.t >= tEnd() - 1e-9) state.t = 0;
  state.playing = true; last = null; const id = ++runId;
  $("play").textContent = "⏸ Pause"; requestAnimationFrame(ts => loop(ts, id));
}
function stop(){ state.playing = false; $("play").textContent = "▶ Start"; }

$("play").onclick = () => state.playing ? stop() : start();
$("step").onclick = () => {
  stop();
  if (state.t >= tEnd() - 1e-9) state.t = 0;
  else {
    const next = (Math.floor(state.t / state.dt + 1e-6) + 1) * state.dt;
    state.t = Math.min(next, tEnd());
  }
  draw();
};
$("reset").onclick = () => { stop(); state.t = 0; state.meas = null; showMeas(); draw(); };
$("v0").oninput = e => { stop(); clearMarks(); state.t = 0; state.v0 = parseFloat(e.target.value); $("v0Out").textContent = fmt(state.v0, 1) + " m/s"; resetMeasurements("v<sub>0</sub>"); draw(); };
$("dt").onchange = e => { state.dt = parseFloat(e.target.value); updateT(); syncMirror(); if (typeof syncHeft === "function") syncHeft(); clearMarks(); $("dtOut").textContent = fmt(state.dt, 2) + " s"; resetMeasurements("der Zeitabstand Δt"); draw(); };
$("speed").onchange = e => { state.speed = parseFloat(e.target.value); };
const bind = (id, key) => { const el = $(id); if (!el) return; state[key] = el.checked; el.onchange = () => { state[key] = el.checked; state.meas = null; draw(); }; };
bind("cGrid", "showGrid"); bind("cHide", "hideBall"); bind("cProj", "showProj"); bind("cCmp", "showCmp");

// ---------- Messwerkzeug ----------
function snap(px, py){
  let best = null, bd = 22;
  for (const p of snapTargets()){
    const d = Math.hypot(X(p.x) - px, Y(p.y) - py);
    if (d < bd){ bd = d; best = {x:p.x, y:p.y, k:p.k}; }
  }
  return best || { x: invX(px), y: invY(py), k: null };
}
function evPos(e){ const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
let dragging = false;
cv.addEventListener("pointerdown", e => {
  const [px, py] = evPos(e); dragging = true; cv.setPointerCapture(e.pointerId);
  state.meas = { a: snap(px, py), b: null }; showMeas(); draw();
});
cv.addEventListener("pointermove", e => {
  if (!dragging) return; const [px, py] = evPos(e);
  state.meas.b = snap(px, py); showMeas(); draw();
});
const endDrag = () => {
  if (!dragging) return; dragging = false;
  const info = measInfo();
  if (info && info.dist > 0.2) { state.log.push(info); renderLog(); }
};
cv.addEventListener("pointerup", endDrag); cv.addEventListener("pointercancel", endDrag);

const V = MODE === "x" ? "x" : "y", DIR = MODE === "x" ? "waagerecht" : "senkrecht";
const coord = k => 100 * (MODE === "x" ? posThrow(k * state.dt).x : posThrow(k * state.dt).y);
function measInfo(){
  const m = state.meas; if (!m || !m.b) return null;
  const dist = Math.abs(MODE === "x" ? m.b.x - m.a.x : m.b.y - m.a.y) * 100;
  let i = m.a.k, j = m.b.k;
  if (i != null && j != null && i > j){ const h = i; i = j; j = h; }
  const out = { dist, i, j };
  if (i != null && j != null){
    out.pos = coord(j);
    out.delta = j > 0 ? coord(j) - coord(j - 1) : null;
  }
  return out;
}
const sub = k => "<sub>" + k + "</sub>";
function showMeas(){
  const info = measInfo(), d = $("measDetail");
  if (!info){ $("measOut").textContent = "Messen: auf einen Punkt tippen und zum nächsten ziehen."; d.innerHTML = '<p class="empty">Noch nichts gemessen.</p>'; return; }
  $("measOut").innerHTML = "Gemessener Abstand (" + DIR + "): <b>" + fmt(info.dist, 1) + " cm</b>";
  if (info.i == null || info.j == null){
    d.innerHTML = "<p>Gemessener Abstand " + DIR + ": <b>" + fmt(info.dist, 1) + " cm</b></p><p class=\"hint\">Tippe genau auf einen Punkt (Kugel oder Schatten), dann erkennt das Werkzeug die Bildnummer und erklärt die Messung.</p>";
    return;
  }
  const i = info.i, j = info.j, n = j - i;
  let what;
  if (n === 0) what = "Anfangs- und Endpunkt sind dasselbe Bild.";
  else if (i === 0 && n === 1) what = "Diese Strecke ist zugleich der <b>Ort " + V + sub(j) + "</b> (ab Bild 0) und <b>Δ" + V + sub(j) + "</b> (ein Zeitintervall).";
  else if (i === 0) what = "Weil du bei Bild 0 begonnen hast, ist das der <b>Ort " + V + sub(j) + "</b> der Kugel zur Zeit t = " + fmt(j * state.dt, 2) + " s.";
  else if (n === 1) what = "Weil die Bilder direkt aufeinander folgen, ist das <b>Δ" + V + sub(j) + "</b>: die Strecke in einem Zeitintervall Δt = " + fmt(state.dt, 2) + " s.";
  else what = "Das ist die Strecke über " + n + " Zeitintervalle (" + fmt(n * state.dt, 2) + " s). Für die Tabelle brauchst du entweder Bild 0 als Anfang (Ort " + V + ") oder zwei benachbarte Bilder (Δ" + V + ").";
  let h = "<p>Gemessen " + DIR + " von <b>Bild " + i + "</b> bis <b>Bild " + j + "</b>: <b>" + fmt(info.dist, 1) + " cm</b></p><p>" + what + "</p>";
  if (j > 0){
    h += '<table class="log"><thead><tr><th>Für Bild ' + j + '</th><th>Strecke</th><th>Wert</th></tr></thead><tbody>' +
      "<tr><td style=\"color:#e07a10;font-weight:600\">Ort " + V + sub(j) + "</td><td>Bild 0 → Bild " + j + "</td><td>" + fmt(info.pos, 1) + " cm</td></tr>" +
      "<tr><td style=\"color:#2e8b57;font-weight:600\">Δ" + V + sub(j) + "</td><td>Bild " + (j - 1) + " → Bild " + j + "</td><td>" + fmt(info.delta, 1) + " cm</td></tr></tbody></table>";
  }
  d.innerHTML = h;
}
function renderLog(){
  const w = $("logWrap");
  if (!state.log.length){ w.innerHTML = '<p class="empty">Noch keine Messung.</p>'; return; }
  let h = '<table class="log"><thead><tr><th>Nr.</th><th>gemessen</th><th>Abstand in cm</th><th>' + V + ' in cm</th><th>Δ' + V + ' in cm</th></tr></thead><tbody>';
  state.log.forEach((m, n) => {
    const known = m.i != null && m.j != null;
    h += "<tr><td>" + (n + 1) + "</td><td>" + (known ? "Bild " + m.i + " → " + m.j : "frei") + "</td><td>" + fmt(m.dist, 1) + "</td><td>" +
      (known && m.j > 0 ? fmt(m.pos, 1) : "–") + "</td><td>" + (known && m.j > 0 ? fmt(m.delta, 1) : "–") + "</td></tr>";
  });
  w.innerHTML = h + "</tbody></table>";
}
// Bei geänderter Einstellung passen alte Messungen nicht mehr zu den Bildern: alles löschen und kurz erklären.
function resetMeasurements(was){
  const hatte = state.log.length > 0 || state.meas;
  state.log = []; renderLog(); state.meas = null; showMeas();
  if (hatte) $("measDetail").innerHTML = '<p class="empty">Die bisherigen Messungen wurden gelöscht, weil ' + was + ' geändert wurde. Bitte neu messen.</p>';
}
$("clearLog").onclick = () => { state.log = []; renderLog(); state.meas = null; showMeas(); draw(); };


// ---------- Auswertungstabelle ----------
const COLS = MODE === "x"
  ? [ {k:"x",  h:"x in cm",       f:(k,dt)=>100*state.v0*k*dt,                       tol:0.3},
      {k:"d",  h:"Δx in cm",      f:(k,dt)=>100*state.v0*dt,                         tol:0.3},
      {k:"q",  h:"x / t in m/s",  f:(k,dt)=>state.v0,                                tol:0.06, si:true} ]
  : [ {k:"y",  h:"y in cm",       f:(k,dt)=>100*0.5*g*(k*dt)**2,                     tol:0.3},
      {k:"d",  h:"Δy in cm",      f:(k,dt)=>100*0.5*g*((k*dt)**2-((k-1)*dt)**2),      tol:0.3},
      {k:"v",  h:"v<sub>y</sub> = Δy/Δt in m/s", f:(k,dt)=>0.5*g*((k*dt)**2-((k-1)*dt)**2)/dt, tol:0.06, si:true},
      {k:"r",  h:"y / t in m/s",   f:(k,dt)=>0.5*g*k*dt,                             tol:0.06, si:true},
      {k:"s",  h:"t² in s²",       f:(k,dt)=>(k*dt)**2,                              tol:0.002, si:true, d:3},
      {k:"q",  h:"y / t² in m/s²", f:(k,dt)=>0.5*g,                                  tol:0.15, si:true} ];
const NROWS = 4;
function buildEval(){
  let h = "<tr><th>Bild</th><th>t in s</th>" + COLS.map(c => "<th>" + c.h + "</th>").join("") + "</tr>";
  for (let k = 1; k <= NROWS; k++){
    h += '<tr><td><input class="kin" type="number" min="1" step="1" value="' + k + '" data-r="' + k + '" aria-label="Bildnummer Zeile ' + k + '"></td><td class="tcell" data-k="' + k + '"></td>' +
      COLS.map(c => '<td data-k="' + k + '" data-c="' + c.k + '"><input inputmode="decimal" aria-label="' + c.k + ' Bild ' + k + '"><span class="fb"></span></td>').join("") + "</tr>";
  }
  $("evalTbl").innerHTML = h; updateT();
}
// Zeile r (1–4) zeigt Bild Nr. kOf(r); Lernende können die Bildnummer frei wählen.
const SUBS = "₀₁₂₃₄₅₆₇₈₉", subN = n => String(n).split("").map(d => SUBS[+d]).join("");
function maxK(){ return Math.max(1, Math.floor(tEnd() / state.dt + 1e-6)); }
function kInput(r){ return document.querySelector('#evalTbl input.kin[data-r="' + r + '"]'); }
function kOf(r){ const el = kInput(r); const v = el ? parseInt(el.value, 10) : NaN; return isFinite(v) && v >= 1 ? v : +r; }
function updateT(){
  const mk = maxK();
  const zuGross = [];
  document.querySelectorAll("#evalTbl input.kin").forEach(el => { el.max = mk; const k = kOf(el.dataset.r); el.classList.toggle("over", k > mk); if (k > mk) zuGross.push(k); });
  const w = $("kWarn");
  if (w) w.innerHTML = zuGross.length ? "⚠ Bild " + zuGross.join(" und ") + " gibt es bei Δt = " + fmt(state.dt, 2) + " s nicht, weil die Kugel vorher am Boden ist. Es gibt nur die Bilder 1 bis " + mk + (state.dt > 0.06 ? ". Für mehr Bilder stelle Δt = 0,05 s ein." : ".") : "";
  document.querySelectorAll("#evalTbl .tcell").forEach(td => td.textContent = fmt(kOf(td.dataset.k) * state.dt, 2));
  document.querySelectorAll("#evalTbl td[data-c] input").forEach(inp => {
    const td = inp.parentElement, k = kOf(td.dataset.k), c = td.dataset.c;
    inp.placeholder = c === V ? V + subN(k) : c === "d" ? "Δ" + V + subN(k) : c === "v" ? "v" + subN(k) : c === "s" ? "t" + subN(k) + "²" : c === "r" ? V + subN(k) + " / t" + subN(k) : c === "q" ? V + subN(k) + " / t" + subN(k) + (MODE === "y" ? "²" : "") : "";
  });
}
function parseNum(s){ s = (s || "").trim().replace(",", "."); if (s === "") return null; const v = Number(s); return isFinite(v) ? v : NaN; }
function checkEval(){
  let ok = 0, filled = 0;
  document.querySelectorAll("#evalTbl td[data-c]").forEach(td => {
    const c = COLS.find(c => c.k === td.dataset.c), k = kOf(td.dataset.k);
    const v = parseNum(td.querySelector("input").value), fb = td.querySelector(".fb");
    td.classList.remove("ok", "bad"); fb.textContent = "";
    if (v === null) return;
    filled++;
    const exp = c.f(k, state.dt);
    if (!isNaN(v) && Math.abs(v - exp) <= c.tol){ td.classList.add("ok"); ok++; return; }
    td.classList.add("bad");
    if (isNaN(v)) fb.textContent = "keine Zahl";
    else if (exp !== 0 && (Math.abs(v - exp * 100) <= c.tol * 100 || Math.abs(v * 100 - exp) <= c.tol)) fb.textContent = "Einheit prüfen";
    else if (c.si && exp !== 0 && Math.abs(v - exp * 10) <= c.tol * 10) fb.textContent = "Einheit prüfen";
    else fb.textContent = "noch nicht";
  });
  $("evalOut").textContent = filled ? (ok + " von " + filled + " eingetragenen Werten stimmen" + (ok === filled ? ". Sehr gut!" : ". Rote Felder noch einmal nachmessen oder nachrechnen.")) : "Noch keine Werte eingetragen.";
}
function clearMarks(){ document.querySelectorAll("#evalTbl td[data-c]").forEach(td => { td.classList.remove("ok","bad"); td.querySelector(".fb").textContent = ""; }); $("evalOut").textContent = ""; }
$("evalBtn").onclick = checkEval;
$("evalTbl").addEventListener("input", e => {
  if (!e.target.classList.contains("kin")) return;
  updateT(); clearMarks(); syncMirror(); syncHeft(); saveK();
});
$("evalTbl").addEventListener("change", e => {
  if (!e.target.classList.contains("kin")) return;
  e.target.value = kOf(e.target.dataset.r); updateT(); syncMirror(); syncHeft(); saveK();
});
$("evalClr").onclick = () => { document.querySelectorAll("#evalTbl td[data-c] input").forEach(i => i.value = ""); clearMarks(); syncMirror(); syncHeft(); };
buildEval();

function evalInput(c, k){ return document.querySelector('#evalTbl td[data-k="' + k + '"][data-c="' + c + '"] input'); }
function syncMirror(){
  document.querySelectorAll("[data-m]").forEach(el => {
    const [c, k] = el.dataset.m.split("-");
    if (c === "t"){ el.textContent = fmt(kOf(k) * state.dt, 2); return; }
    if (c === "b"){ el.textContent = kOf(k); return; }
    const inp = evalInput(c, k); if (!inp) return;
    if (el.tagName === "INPUT"){ if (el !== document.activeElement) el.value = inp.value; }
    else el.textContent = inp.value.trim().replace(".", ",");
  });
}
$("evalTbl").addEventListener("input", syncMirror);
document.addEventListener("input", e => {
  const el = e.target;
  if (el.classList && el.classList.contains("mirror")){
    const [c, k] = el.dataset.m.split("-"); const inp = evalInput(c, k);
    if (inp){ inp.value = el.value; clearMarks(); }
  }
  saveAll();
});

// ---------- Eingaben speichern (nur auf diesem Gerät) ----------
const KEY = "waagerechterWurf-" + MODE + "-v1";
const saveEls = () => Array.from(document.querySelectorAll(".save, #evalTbl td[data-c] input"));
function saveK(){ try { localStorage.setItem(KEY + "-bild", JSON.stringify([1,2,3,4].map(r => kInput(r).value))); } catch(e){} }
function loadK(){ try { const v = JSON.parse(localStorage.getItem(KEY + "-bild") || "null"); if (Array.isArray(v)) v.forEach((x, i) => { const el = kInput(i + 1); if (el && x) el.value = x; }); } catch(e){} updateT(); }
function saveAll(){
  try { localStorage.setItem(KEY, JSON.stringify(saveEls().map(el => el.value))); } catch(e){}
}
function loadAll(){
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "null");
    if (Array.isArray(v)) saveEls().forEach((el, i) => { if (typeof v[i] === "string") el.value = v[i]; });
  } catch(e){}
}
loadAll();
loadK();
syncMirror();
function syncHeft(){
  document.querySelectorAll(".sumtbl").forEach(box => {
    let h = '<table class="tpl"><tr><th>Bild</th><th>t in s</th>' + COLS.map(c => "<th>" + c.h + "</th>").join("") + "</tr>";
    for (let k = 1; k <= NROWS; k++){
      h += "<tr><td>" + kOf(k) + "</td><td>" + fmt(kOf(k) * state.dt, 2) + "</td>" +
        COLS.map(c => { const v = evalInput(c.k, k).value.trim().replace(".", ","); return "<td>" + (v || "&nbsp;") + "</td>"; }).join("") + "</tr>";
    }
    box.innerHTML = h + "</table>";
  });
  document.querySelectorAll(".hshow").forEach(sp => {
    const src = document.querySelector('[data-heft="' + sp.dataset.show + '"]');
    const v = src ? src.value.trim() : "";
    sp.textContent = v || "________ (noch offen)"; sp.classList.toggle("empty", !v);
  });
}
document.addEventListener("input", syncHeft);
syncHeft();
let wipeArmed = null;
$("wipeAll").onclick = () => {
  const b = $("wipeAll");
  if (!wipeArmed){
    b.textContent = "Wirklich alles löschen? Nochmal tippen"; b.classList.add("danger");
    wipeArmed = setTimeout(() => { wipeArmed = null; b.textContent = "Alle meine Eingaben löschen"; b.classList.remove("danger"); }, 4000);
    return;
  }
  clearTimeout(wipeArmed); wipeArmed = null; b.textContent = "Alle meine Eingaben löschen"; b.classList.remove("danger");
  saveEls().forEach(el => el.value = ""); [1,2,3,4].forEach(r => kInput(r).value = r); updateT(); saveK(); clearMarks(); syncMirror(); saveAll(); syncHeft();
  document.querySelectorAll("canvas.plot").forEach(cv => cv.getContext("2d").clearRect(0, 0, cv.width, cv.height));
};
$("printBtn").onclick = () => window.print();

// ---------- t-x-Diagramm aus den eigenen Werten ----------
function drawPlot(cvp){
  const c2 = cvp.getContext("2d"), Wp = cvp.width, Hp = cvp.height;
  const L = 52, Rm = 14, T = 14, B = 40;
  c2.clearRect(0, 0, Wp, Hp); c2.fillStyle = "#fff"; c2.fillRect(0, 0, Wp, Hp);
  const pts = [[0, 0]];
  let kMx = 1;
  for (let r = 1; r <= NROWS; r++){ const k = kOf(r); kMx = Math.max(kMx, k); const v = parseNum(evalInput(V, r).value); if (v != null && !isNaN(v)) pts.push([k * state.dt, v]); }
  const tMax = Math.max(0.1, kMx * state.dt) * 1.1;
  let yMax = Math.max(10, ...pts.map(p => p[1])); yMax = Math.ceil(yMax / 20) * 20;
  const px = t => L + t / tMax * (Wp - L - Rm), py = v => Hp - B - v / yMax * (Hp - B - T);
  c2.strokeStyle = "#e6eaf0"; c2.lineWidth = 1; c2.font = "12px system-ui, sans-serif"; c2.fillStyle = "#5b6575";
  const tStep = state.dt;
  for (let t = 0; t <= tMax + 1e-9; t += tStep){ c2.beginPath(); c2.moveTo(px(t), py(0)); c2.lineTo(px(t), T); c2.stroke(); c2.textAlign = "center"; c2.fillText(fmt(t, 2), px(t), Hp - B + 16); }
  for (let v = 0; v <= yMax; v += 20){ c2.beginPath(); c2.moveTo(L, py(v)); c2.lineTo(Wp - Rm, py(v)); c2.stroke(); c2.textAlign = "right"; c2.fillText(String(v), L - 6, py(v) + 4); }
  c2.strokeStyle = "#1d2430"; c2.lineWidth = 1.5; c2.beginPath(); c2.moveTo(L, T); c2.lineTo(L, py(0)); c2.lineTo(Wp - Rm, py(0)); c2.stroke();
  c2.fillStyle = "#1d2430"; c2.textAlign = "center"; c2.fillText("t in s", (L + Wp) / 2, Hp - 6);
  c2.save(); c2.translate(14, (T + Hp - B) / 2); c2.rotate(-Math.PI / 2); c2.fillText(V + " in cm", 0, 0); c2.restore();
  c2.fillStyle = "#1f6feb";
  pts.forEach(p => { c2.beginPath(); c2.arc(px(p[0]), py(p[1]), 5, 0, Math.PI * 2); c2.fill(); });
  if (pts.length < 2){ c2.fillStyle = "#c62f3e"; c2.textAlign = "center"; c2.fillText("Trage zuerst Werte in die Tabelle ein.", (L + Wp) / 2, T + 20); }
}
document.querySelectorAll(".plotBtn").forEach(b => b.onclick = () => drawPlot(b.parentElement.querySelector("canvas.plot")));

if ($("solBtn")){
  let shown = false;
  $("solBtn").onclick = () => {
    shown = !shown;
    document.querySelectorAll("#evalTbl td[data-c]").forEach(td => {
      const c = COLS.find(c => c.k === td.dataset.c), k = kOf(td.dataset.k);
      td.querySelector("input").value = shown ? fmt(c.f(k, state.dt), c.d != null ? c.d : (c.si ? 2 : 1)) : "";
    });
    if (shown) checkEval(); else clearMarks(); syncMirror(); syncHeft();
    $("solBtn").textContent = shown ? "Lösungen ausblenden" : "Lösungen zeigen";
  };
}
window.addEventListener("resize", resize);
resize();
})();
