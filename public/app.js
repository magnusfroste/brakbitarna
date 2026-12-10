/* app.js – Bråkbitarna. Bråk som del av helhet och del av antal, matematik åk 1–3
   (Lgr22 MA.1-3.1.4). Allt ritas i kod, ingen bildfil, ingen talsyntes –
   bara förinspelade mp3-filer. */
(function () {
'use strict';
const D = window.BB;
const $ = (s) => document.querySelector(s);

const S = {
  niva: 0, i: 0, stjarnor: [0, 0, 0], valda: [], klar: false, ljud: true,
  fel: 0, hintad: false, shapes: [], samling: 0, steg: 0
};

let duk, ctx, scen;

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}

function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- rita helheten ---------- */
function layout() {
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

function arVald(k) { return S.valda.indexOf(k) !== -1; }

function ritaKaka(w, h) {
  const n = uppgift().delar;
  const bw = Math.min(w * 0.86, 780), bh = Math.min(h * 0.62, 210);
  const x0 = (w - bw) / 2, y0 = (h - bh) / 2, rad = Math.min(18, bh * 0.16);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(x0, y0, bw, bh, rad) : ctx.rect(x0, y0, bw, bh);
  ctx.clip();
  for (let k = 0; k < n; k += 1) {
    const x = x0 + (bw / n) * k;
    ctx.fillStyle = arVald(k) ? '#B5446E' : '#F6E7ED';
    ctx.fillRect(x, y0, bw / n, bh);
    S.shapes.push({ typ: 'rect', x: x, y: y0, w: bw / n, h: bh, k: k });
  }
  ctx.restore();
  ctx.strokeStyle = '#8E3356';
  ctx.lineWidth = 4;
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x0, y0, bw, bh, rad); else ctx.rect(x0, y0, bw, bh);
  ctx.stroke();
  for (let k = 1; k < n; k += 1) {
    const x = x0 + (bw / n) * k;
    ctx.beginPath();
    ctx.moveTo(x, y0 + 2); ctx.lineTo(x, y0 + bh - 2);
    ctx.strokeStyle = '#FBF7EF'; ctx.lineWidth = 5; ctx.stroke();
  }
}

function ritaPizza(w, h) {
  const n = uppgift().delar;
  const r = Math.min(w * 0.36, h * 0.42, 262);
  const cx = w / 2, cy = h / 2;
  for (let k = 0; k < n; k += 1) {
    const a0 = -Math.PI / 2 + (Math.PI * 2 / n) * k;
    const a1 = a0 + Math.PI * 2 / n;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a0, a1);
    ctx.closePath();
    ctx.fillStyle = arVald(k) ? '#B5446E' : '#F6E3C4';
    ctx.fill();
    ctx.strokeStyle = '#C9A06A';
    ctx.lineWidth = 2;
    ctx.stroke();
    S.shapes.push({ typ: 'sector', cx: cx, cy: cy, r: r, a0: a0, a1: a1, k: k });
  }
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#8E5B2A';
  ctx.lineWidth = 4;
  ctx.stroke();
  /* kant som visar att det är en pizza */
  ctx.beginPath();
  ctx.arc(cx, cy, r + 9, 0, Math.PI * 2);
  ctx.strokeStyle = '#E8C79A';
  ctx.lineWidth = 14;
  ctx.stroke();
  /* hint: pulserande ring på de delar som ska målas */
  if (S.hintad && !S.klar) {
    for (let k = 0; k < Math.min(uppgift().mal, n); k += 1) {
      const a0 = -Math.PI / 2 + (Math.PI * 2 / n) * k;
      const a1 = a0 + Math.PI * 2 / n;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.62, a0 + 0.05, a1 - 0.05);
      ctx.strokeStyle = '#E8B94A';
      ctx.lineWidth = 8;
      ctx.stroke();
    }
  }
}

function ritaApplen(w, h) {
  const u = uppgift();
  const n = u.antal;
  const cols = Math.min(n, 6);
  const rows = Math.ceil(n / cols);
  const cellW = (w * 0.86) / cols, cellH = (h * 0.82) / rows;
  const r = Math.max(16, Math.min(cellW * 0.34, cellH * 0.36, 42));
  const x0 = (w - cellW * cols) / 2, y0 = (h - cellH * rows) / 2;
  for (let k = 0; k < n; k += 1) {
    const c = k % cols, rad = Math.floor(k / cols);
    const cx = x0 + cellW * (c + 0.5), cy = y0 + cellH * (rad + 0.5);
    const vald = arVald(k);
    const lyft = vald ? -r * 0.18 : 0;
    ctx.beginPath();
    ctx.arc(cx, cy + lyft, r, 0, Math.PI * 2);
    ctx.fillStyle = vald ? '#B5446E' : '#E7A9BF';
    ctx.fill();
    ctx.strokeStyle = vald ? '#8E3356' : '#C98AA2';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    /* skaft + blad */
    ctx.beginPath();
    ctx.moveTo(cx, cy + lyft - r);
    ctx.lineTo(cx + r * 0.12, cy + lyft - r * 1.32);
    ctx.strokeStyle = '#6B4A2A';
    ctx.lineWidth = Math.max(2, r * 0.11);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx + r * 0.42, cy + lyft - r * 1.18, r * 0.30, r * 0.16, -0.5, 0, Math.PI * 2);
    ctx.fillStyle = '#5E8C4A';
    ctx.fill();
    if (vald) {
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.32, cy + lyft);
      ctx.lineTo(cx - r * 0.06, cy + lyft + r * 0.26);
      ctx.lineTo(cx + r * 0.38, cy + lyft - r * 0.28);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = Math.max(3, r * 0.13);
      ctx.stroke();
    }
    S.shapes.push({ typ: 'cirkel', cx: cx, cy: cy + lyft, r: r, k: k });
  }
  if (S.hintad && !S.klar) {
    for (let k = 0; k < Math.min(u.mal, n); k += 1) {
      const c = k % cols, rad = Math.floor(k / cols);
      const cx = x0 + cellW * (c + 0.5), cy = y0 + cellH * (rad + 0.5);
      ctx.beginPath();
      ctx.arc(cx, cy, r + 7, 0, Math.PI * 2);
      ctx.strokeStyle = '#E8B94A';
      ctx.lineWidth = 5;
      ctx.stroke();
    }
  }
}

function rita(w, h) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, w, h);
  S.shapes = [];
  const form = niva().form;
  if (form === 'kaka') ritaKaka(w, h);
  else if (form === 'pizza') ritaPizza(w, h);
  else ritaApplen(w, h);
  if (form === 'kaka' && S.hintad && !S.klar) {
    const n = uppgift().delar;
    const bw = Math.min(w * 0.86, 780), bh = Math.min(h * 0.62, 210);
    const x0 = (w - bw) / 2, y0 = (h - bh) / 2;
    for (let k = 0; k < Math.min(uppgift().mal, n); k += 1) {
      ctx.strokeStyle = '#E8B94A';
      ctx.lineWidth = 5;
      ctx.strokeRect(x0 + (bw / n) * k + 4, y0 + 4, bw / n - 8, bh - 8);
    }
  }
}

/* ---------- uppgifter ---------- */
function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function visaPrickar() {
  const p = $('#prickar');
  p.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i) i.className = 'gjord';
    if (k === S.i) i.className = 'nu';
    p.appendChild(i);
  });
}

function uppdateraRaknare() {
  const u = uppgift();
  const ord = niva().form === 'saker' ? 'tagna' : 'målade';
  $('#raknText').textContent = S.valda.length + ' ' + ord;
  $('#brok').setAttribute('aria-label', 'Bråket ' + u.mal + ' genom ' + u.delar);
}

function startaBild(tyst) {
  const u = uppgift(), n = niva();
  S.steg += 1;
  S.valda = [];
  S.klar = false;
  S.fel = 0;
  S.hintad = false;
  $('#talj').textContent = u.mal;
  $('#namn').textContent = u.delar;
  $('#fragText').textContent = D.fraga(u, n.form);
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#kotte').innerHTML = kotten('tanker');
  $('#kotte').className = 'hopp';
  setTimeout(function () { $('#kotte').className = ''; }, 300);
  visaPrickar();
  uppdateraRaknare();
  layout();
  if (!tyst) tala(D.fraga(u, n.form));
}

function startaNiva(nr, tyst) {
  S.niva = nr;
  S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

/* ---------- ett tryck på en del ---------- */
function valj(k) {
  if (S.klar) return;
  const pos = S.valda.indexOf(k);
  if (pos === -1) S.valda.push(k); else S.valda.splice(pos, 1);
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  uppdateraRaknare();
  layout();
}

/* ---------- Klar: barnet har valt och trycker på knappen ---------- */
function kolla() {
  if (S.klar) return;
  const u = uppgift(), form = niva().form;
  if (S.valda.length === u.mal) return maletNatt();
  S.fel += 1;
  const forFatt = S.valda.length < u.mal;
  const txt = forFatt ? D.FRASER.forFatt : D.FRASER.forManga;
  $('#svarText').textContent = txt;
  $('#svarText').className = 'fel';
  $('#kotte').innerHTML = kotten('tanker');
  tala(txt);
  if (S.fel >= 2 && !S.hintad) {
    S.hintad = true;
    const h = D.hint(u, form);
    $('#svarText').textContent = h;
    tala(h);
    skicka('hint');
    layout();
  }
}

function maletNatt() {
  if (S.klar) return;
  S.klar = true;
  if (S.fel === 0) S.stjarnor[S.niva] += 1; /* stjärna bara på första försöket */
  S.samling += 1;
  $('#stjarnText').textContent = S.stjarnor[S.niva];
  const txt = D.bra(uppgift(), niva().form);
  $('#svarText').textContent = txt;
  $('#svarText').className = 'ratt';
  $('#kotte').innerHTML = kotten('firar');
  $('#kotte').className = 'hopp';
  tala(txt);
  skicka('round_done', Math.round((S.samling / D.ANTAL) * 100));
  visaPrickar();
  layout();
  /* vidare först när rösten har läst klart, och bara om barnet fortfarande är på samma bild */
  const steg = S.steg;
  setTimeout(function () {
    $('#kotte').className = '';
    $('#kotte').innerHTML = kotten('glad');
    window.__rostNar(function () {
      if (steg !== S.steg) return;
      if ($('#spel').hidden) return;
      if (!S.klar) return;
      S.i += 1;
      if (S.i >= niva().uppgifter.length) return klartNiva();
      startaBild();
    });
  }, 1500);
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' +
    D.ANTAL + ' stjärnor.';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
  if (sista) skicka('round_done', 100);
}

/* ---------- start ---------- */
function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  $('#kotte').innerHTML = kotten('glad');
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function traff(x, y) {
  for (let i = S.shapes.length - 1; i >= 0; i -= 1) {
    const s = S.shapes[i];
    if (s.typ === 'rect') {
      if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) return s.k;
    } else if (s.typ === 'cirkel') {
      const dx = x - s.cx, dy = y - s.cy;
      if (dx * dx + dy * dy <= s.r * s.r * 1.1) return s.k;
    } else {
      const dx = x - s.cx, dy = y - s.cy;
      if (dx * dx + dy * dy > s.r * s.r) continue;
      let a = Math.atan2(dy, dx);
      let a0 = s.a0, a1 = s.a1;
      while (a < a0) a += Math.PI * 2;
      while (a > a1) a -= Math.PI * 2;
      if (a >= a0 && a <= a1) return s.k;
    }
  }
  return -1;
}

function init() {
  duk = $('#duk');
  ctx = duk.getContext('2d');
  scen = $('#scen');
  $('#kotte').innerHTML = kotten('glad');
  $('#startkotte').innerHTML = kotten('glad');

  $('#spela').addEventListener('click', starta);

  duk.addEventListener('pointerdown', function (ev) {
    if (S.klar || $('#spel').hidden) return;
    const r = duk.getBoundingClientRect();
    const k = traff(ev.clientX - r.left, ev.clientY - r.top);
    if (k >= 0) { valj(k); ev.preventDefault(); }
  });

  $('#klar').addEventListener('click', kolla);

  $('#rensa').addEventListener('click', function () {
    if (S.klar) return;
    S.valda = [];
    $('#svarText').textContent = '';
    $('#svarText').className = '';
    uppdateraRaknare();
    layout();
  });

  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length);
  });

  $('#rutaKnapp').addEventListener('click', function () {
    const n2 = S.niva + 1;
    if (n2 >= D.nivaer.length) {
      S.stjarnor = [0, 0, 0];
      S.samling = 0;
      startaNiva(0);
    } else {
      startaNiva(n2);
    }
  });

  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', String(S.ljud));
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) {
      if (window.__rostStopp) window.__rostStopp();
      skicka('sound_off');
    }
  });

  /* tangentbord: 1–6 väljer del, Backspace rensar */
  document.addEventListener('keydown', function (ev) {
    if ($('#spel').hidden) return;
    const n = parseInt(ev.key, 10);
    if (n >= 1 && n <= 6) { valj(n - 1); ev.preventDefault(); }
    if (ev.key === 'Backspace') { $('#rensa').click(); ev.preventDefault(); }
    if (ev.key === 'Enter' && $('#ruta').hidden) { kolla(); ev.preventDefault(); }
    if (ev.key === 'Enter' && !$('#ruta').hidden) { $('#rutaKnapp').click(); ev.preventDefault(); }
  });

  window.addEventListener('resize', function () { if (!$('#spel').hidden) layout(); });

  window.__game = {
    S: S, starta: starta, startaNiva: startaNiva, valj: valj, kolla: kolla, niva: niva,
    uppgift: uppgift, traff: traff, shapes: function () { return S.shapes; },
    kotten: kotten
  };
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
