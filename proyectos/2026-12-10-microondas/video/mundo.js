// Lo que comparten los planos: el microondas (la caja de metal por dentro, con su luz naranja; la puerta con su
// rejilla y el panel por fuera), el plato de vidrio que gira, el plato hondo de sopa (con su vapor y sus burbujas) y la
// molécula de agua. Las microondas, siempre en cian (ONDA): no se usa para nada más.
import * as k from "#kit";
import { marcaDeAgua } from "#piezas/marca-agua.js";

const { azar, mez, F, CX, CY } = k;
export const ONDA = "120,230,255";

// ---------------------------------------------------------------- la cámara por dentro
// Un punto del mundo en los ejes de la cámara: [derecha, arriba, delante].
export const aCam = (cam, X) => { const d = k.res(X, cam.p); return [k.pto(d, cam.e.r), k.pto(d, cam.e.u), k.pto(d, cam.e.f)]; };
const aPant = (q) => ({ x: CX + (F * q[0]) / q[2], y: CY - (F * q[1]) / q[2], z: q[2] });
// Un polígono del mundo, recortado por delante de la cámara (para las paredes que pasan por detrás de ella).
export function poligono(cam, pts, cerca = 0.05) {
  const c = pts.map((p) => aCam(cam, p)), out = [];
  for (let i = 0; i < c.length; i++) {
    const a = c[i], b = c[(i + 1) % c.length], ia = a[2] >= cerca, ib = b[2] >= cerca;
    if (ia) out.push(a);
    if (ia !== ib) { const u = (cerca - a[2]) / (b[2] - a[2]); out.push([a[0] + u * (b[0] - a[0]), a[1] + u * (b[1] - a[1]), cerca]); }
  }
  return out.map(aPant);
}
const traza = (g, P) => { g.beginPath(); P.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.closePath(); };
// Un círculo horizontal (centro c, radio r) visto por la cámara: sus puntos en pantalla (null si alguno queda detrás).
export function circulo(cam, c, r, n = 40, giro = 0) {
  const P = [];
  for (let i = 0; i < n; i++) { const a = giro + (i / n) * 6.2832, q = k.proyecta(cam, [c[0] + Math.cos(a) * r, c[1], c[2] + Math.sin(a) * r]); if (!q) return null; P.push(q); }
  return P;
}

// ---------------------------------------------------------------- la caja
export const W = 1.7, H = 1.15, D = 1.6; // la caja por dentro: x ±W, y ±H, z ±D (la puerta, en z = +D)
export const SUELO = -H;
const LAMPARA = [-W + 0.05, 0.75, -0.7];
// La luz de dentro: cálida, más fuerte cerca de la lámpara, más oscura en las esquinas.
function luzEn(X, frio = 0) {
  const d = k.largo(k.res(X, LAMPARA));
  const l = 0.42 + 1.05 * Math.exp(-(d * d) / 5.5);
  const borde = Math.min(1, Math.min(W - Math.abs(X[0]), H - Math.abs(X[1]), D - Math.abs(X[2]) + (X[2] > 0 ? 9 : 0)) / 0.35 + 0.35);
  const s = l * (0.55 + 0.45 * borde);
  const c = k.mezRgb(`${Math.round(Math.min(255, 250 * s))},${Math.round(Math.min(255, 178 * s))},${Math.round(Math.min(255, 100 * s))}`, `${Math.round(130 * s)},${Math.round(190 * s)},${Math.round(250 * s)}`, frio);
  return c;
}
// Las cinco paredes, partidas en baldosas para que la luz cambie por ellas.
const PAREDES = [
  { n: 7, m: 5, p: (u, w) => [mez(-W, W, u), mez(-H, H, w), -D] },     // fondo
  { n: 7, m: 6, p: (u, w) => [mez(-W, W, u), -H, mez(-D, D, w)] },     // suelo
  { n: 7, m: 6, p: (u, w) => [mez(-W, W, u), H, mez(D, -D, w)] },      // techo
  { n: 6, m: 5, p: (u, w) => [-W, mez(-H, H, w), mez(D, -D, u)] },     // izquierda
  { n: 6, m: 5, p: (u, w) => [W, mez(-H, H, w), mez(-D, D, u)] },      // derecha
];
// caja(g, cam, o): o = { frio (0-1: las paredes se ven frías), encendido (0-1: la luz) }
export function caja(g, cam, o = {}) {
  const frio = o.frio || 0;
  g.save();
  for (const pa of PAREDES) {
    for (let i = 0; i < pa.n; i++) for (let j = 0; j < pa.m; j++) {
      const u0 = i / pa.n, u1 = (i + 1) / pa.n, w0 = j / pa.m, w1 = (j + 1) / pa.m;
      const P = poligono(cam, [pa.p(u0, w0), pa.p(u1, w0), pa.p(u1, w1), pa.p(u0, w1)]);
      if (P.length < 3) continue;
      const c = luzEn(pa.p((u0 + u1) / 2, (w0 + w1) / 2), frio);
      traza(g, P); g.fillStyle = `rgb(${c})`; g.fill(); g.strokeStyle = `rgb(${c})`; g.lineWidth = 1.5; g.stroke();
    }
  }
  // la textura del esmalte, muy suave
  g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.12; g.drawImage(k.manchas, -200, -200, 1480, 2320);
  g.restore();
  // las esquinas: una línea de sombra donde se juntan las paredes
  g.save(); g.strokeStyle = "rgba(60,30,10,0.45)"; g.lineWidth = 3;
  for (const [a, b] of [[[-W, -H, -D], [W, -H, -D]], [[-W, H, -D], [W, H, -D]], [[-W, -H, -D], [-W, H, -D]], [[W, -H, -D], [W, H, -D]], [[-W, -H, -D], [-W, -H, D]], [[W, -H, -D], [W, -H, D]], [[-W, H, -D], [-W, H, D]], [[W, H, -D], [W, H, D]]]) {
    const P = poligono(cam, [a, b, b]);
    if (P.length >= 2) { g.beginPath(); g.moveTo(P[0].x, P[0].y); g.lineTo(P[1].x, P[1].y); g.stroke(); }
  }
  g.restore();
  // la lámpara: la rejilla de agujeros encendida en la pared izquierda
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) {
    const q = k.proyecta(cam, [-W + 0.01, 0.6 + j * 0.09, -0.92 + i * 0.09]);
    if (q) { const r = (F * 0.025) / q.z; g.fillStyle = "rgba(255,240,200,0.95)"; g.beginPath(); g.arc(q.x, q.y, r, 0, 6.2832); g.fill(); }
  }
  const L = k.proyecta(cam, LAMPARA);
  if (L) k.brillo(g, L.x, L.y, (F * 1.6) / L.z, "255,190,110", 0.55 * (o.encendido ?? 1));
  // la tapa de mica de la pared derecha (por donde entran las ondas)
  const M = poligono(cam, [[W - 0.005, 0.25, -0.75], [W - 0.005, 0.25, 0.05], [W - 0.005, 0.85, 0.05], [W - 0.005, 0.85, -0.75]]);
  if (M.length >= 3) { traza(g, M); g.fillStyle = "rgba(196,160,110,0.85)"; g.fill(); g.strokeStyle = "rgba(120,80,40,0.6)"; g.lineWidth = 2; g.stroke(); }
}

// ---------------------------------------------------------------- el plato de vidrio que gira y la sopa
export const giro = (t) => 0.55 * t;
const PLATO = 1.2, YPL = SUELO + 0.05;
export function plato(g, cam, t) {
  // el aro de las ruedas, debajo
  const A = circulo(cam, [0, SUELO + 0.02, 0], 0.8, 40);
  if (A) { traza(g, A); g.strokeStyle = "rgba(40,25,15,0.35)"; g.lineWidth = 6; g.stroke(); }
  const P = circulo(cam, [0, YPL, 0], PLATO, 56);
  if (!P) return;
  traza(g, P);
  const xs = P.map((p) => p.x), x0 = Math.min(...xs), x1 = Math.max(...xs);
  g.fillStyle = "rgba(190,235,215,0.22)"; g.fill();
  k.vidrio(g, x0, x1, 0.6);
  // el borde levantado del plato: un segundo aro, un poco más adentro
  const B = circulo(cam, [0, YPL + 0.01, 0], PLATO * 0.9, 56);
  if (B) { traza(g, B); g.strokeStyle = "rgba(255,255,255,0.28)"; g.lineWidth = 3; g.stroke(); }
  // los reflejos que giran con el plato (así se ve que gira)
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 3; i++) {
    const a = giro(t) + i * 2.1, c = [Math.cos(a) * PLATO * 0.95, YPL + 0.01, Math.sin(a) * PLATO * 0.95], q = k.proyecta(cam, c);
    if (q) k.brillo(g, q.x, q.y, (F * 0.35) / q.z, "255,240,215", 0.5);
  }
  g.restore();
}

// El plato hondo: su cuerpo de cerámica, por dentro, y la sopa (con sus trocitos que giran, sus burbujas y el vapor).
export const BOL = { y: YPL + 0.02, alto: 0.42, rBoca: 0.62, rPie: 0.3 };
const azB = azar(808);
const TROZOS = Array.from({ length: 18 }, () => ({ a: azB() * 6.2832, r: Math.sqrt(azB()) * 0.48, c: azB() < 0.6 ? "#e8892e" : azB() < 0.6 ? "#6f9e34" : "#e9d39a", s: 0.022 + azB() * 0.014, f: azB() * 6, g: azB() * 3 }));
const BURBUJAS = Array.from({ length: 70 }, () => ({ a: azB() * 6.2832, r: Math.sqrt(azB()) * 0.46, f: azB(), p: 0.5 + azB() * 0.7, s: 0.018 + azB() * 0.035 }));
export const NIVEL = BOL.y + BOL.alto * 0.78, RSOPA = BOL.rBoca * 0.9;
// o: { hierve (0-1), caliente (0-1: más roja y brillante), calor (0-1: colores de cámara térmica), al }
export function bol(g, cam, t, o = {}) {
  const gi = giro(t), hierve = o.hierve || 0, calor = o.calor || 0;
  const camX = cam.p[0], camZ = cam.p[2];
  // la sombra en el plato
  const S = circulo(cam, [0.08, YPL + 0.005, 0.04], BOL.rPie * 1.25, 32);
  if (S) { traza(g, S); g.fillStyle = "rgba(40,20,5,0.35)"; g.fill(); }
  // el cuerpo: aros de abajo arriba, cada uno tapa al de antes
  const N = 22;
  for (let i = 0; i <= N; i++) {
    const h = i / N, r = mez(BOL.rPie, BOL.rBoca, Math.pow(Math.sin(h * 1.5708), 0.75)), y = BOL.y + h * BOL.alto;
    const P = circulo(cam, [0, y, 0], r, 36);
    if (!P) continue;
    const xs = P.map((p) => p.x), x0 = Math.min(...xs), x1 = Math.max(...xs);
    const cg = g.createLinearGradient(x0, 0, x1, 0);
    if (calor > 0.5) { cg.addColorStop(0, "#1a2a8a"); cg.addColorStop(0.5, "#2f5fd0"); cg.addColorStop(1, "#14206a"); }
    else {
      cg.addColorStop(0, "#fff4e2"); cg.addColorStop(0.25, "#f2e2c8"); cg.addColorStop(0.7, "#b89a74"); cg.addColorStop(1, "#6b5038");
    }
    traza(g, P); g.fillStyle = cg; g.fill();
    // la franja roja de la cerámica
    if (calor <= 0.5 && i > N * 0.62 && i < N * 0.72) { traza(g, P); g.fillStyle = "rgba(190,40,30,0.75)"; g.fill(); }
  }
  // la boca: el borde y lo de dentro
  const Bo = circulo(cam, [0, BOL.y + BOL.alto, 0], BOL.rBoca, 48);
  if (!Bo) return;
  traza(g, Bo); g.fillStyle = calor > 0.5 ? "#203c9e" : "#e6d2b2"; g.fill();
  g.strokeStyle = calor > 0.5 ? "rgba(120,170,255,0.9)" : "rgba(255,250,240,0.95)"; g.lineWidth = 5; g.stroke();
  const Bi = circulo(cam, [0, BOL.y + BOL.alto - 0.01, 0], BOL.rBoca * 0.95, 48);
  // la sopa
  const Ps = circulo(cam, [0, NIVEL, 0], RSOPA, 48);
  if (!Ps) return;
  g.save();
  if (Bi) { traza(g, Bi); g.clip(); }
  traza(g, Ps);
  const xs = Ps.map((p) => p.x), ys = Ps.map((p) => p.y);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2, rx = (Math.max(...xs) - Math.min(...xs)) / 2;
  const sg = g.createRadialGradient(cx - rx * 0.3, cy - rx * 0.1, rx * 0.05, cx, cy, rx * 1.1);
  const cal = o.caliente || 0;
  if (calor > 0.5) { sg.addColorStop(0, "#fffbd0"); sg.addColorStop(0.35, "#ffd23a"); sg.addColorStop(0.75, "#ff6a1a"); sg.addColorStop(1, "#d81e1e"); }
  else { sg.addColorStop(0, k.mezColor("#ff8a3d", "#ffb060", cal)); sg.addColorStop(0.6, k.mezColor("#e2471c", "#f2551e", cal)); sg.addColorStop(1, "#8e2410"); }
  g.fillStyle = sg; g.fill();
  if (calor <= 0.5) {
    g.save(); g.clip(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.25; g.drawImage(k.manchas, cx - rx * 1.5, cy - rx * 1.5, rx * 3, rx * 3); g.restore();
    // los trocitos de verdura, girando con el plato
    for (const q of TROZOS) {
      const a = q.a + gi, P = k.proyecta(cam, [Math.cos(a) * q.r, NIVEL + 0.01 + 0.01 * Math.sin(t * 3 + q.f) * hierve, Math.sin(a) * q.r]);
      if (!P) continue;
      const s = (F * q.s) / P.z;
      // un cubito: la cara de arriba clara y un lado en sombra
      g.save(); g.translate(P.x, P.y); g.scale(1, 0.62); g.rotate(a + q.g);
      g.fillStyle = "rgba(80,20,5,0.5)"; g.fillRect(-s * 0.8, -s * 0.6, s * 2, s * 2);
      g.fillStyle = q.c; g.fillRect(-s, -s, s * 2, s * 2);
      g.fillStyle = "rgba(255,255,255,0.3)"; g.fillRect(-s, -s, s * 2, s * 0.5);
      g.restore();
    }
    // el brillo de la luz en la superficie
    g.save(); g.globalCompositeOperation = "lighter";
    k.brillo(g, cx - rx * 0.35, cy - rx * 0.12, rx * 0.7, "255,220,170", 0.22 + 0.15 * cal);
    g.restore();
  }
  // las burbujas: salen, crecen y revientan en un anillo
  if (hierve > 0) {
    for (const b of BURBUJAS) {
      if (b.f > hierve) continue;
      const ciclo = ((t / b.p + b.f * 7) % 1), a = b.a + gi;
      const P = k.proyecta(cam, [Math.cos(a) * b.r, NIVEL + 0.01, Math.sin(a) * b.r]);
      if (!P) continue;
      const s = (F * b.s) / P.z;
      if (ciclo < 0.8) {
        const cr = k.entra(ciclo / 0.8) * s;
        g.fillStyle = calor > 0.5 ? "rgba(255,255,220,0.3)" : "rgba(255,150,90,0.3)"; g.beginPath(); g.ellipse(P.x, P.y - cr * 0.3, cr, cr * 0.75, 0, 0, 6.2832); g.fill();
        g.strokeStyle = "rgba(255,225,190,0.75)"; g.lineWidth = Math.max(1, cr * 0.12); g.stroke();
        g.fillStyle = "rgba(255,255,255,0.85)"; g.beginPath(); g.arc(P.x - cr * 0.35, P.y - cr * 0.65, cr * 0.18, 0, 6.2832); g.fill();
      } else {
        const u = (ciclo - 0.8) / 0.2;
        g.strokeStyle = `rgba(255,230,200,${0.7 * (1 - u)})`; g.lineWidth = Math.max(1, s * 0.15);
        g.beginPath(); g.ellipse(P.x, P.y, s * (1 + u), s * 0.6 * (1 + u), 0, 0, 6.2832); g.stroke();
      }
    }
  }
  g.restore();
}

// El vapor que sube de la sopa: bocanadas suaves que nacen, suben, crecen y se apagan. cuanto (0-1).
const BOCANADA = (() => {
  const c = k.lienzo(256, 256), x = c.getContext("2d"), rg = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  rg.addColorStop(0, "rgba(255,255,255,0.55)"); rg.addColorStop(0.5, "rgba(255,250,240,0.22)"); rg.addColorStop(1, "rgba(255,250,240,0)");
  x.fillStyle = rg; x.fillRect(0, 0, 256, 256); return k.fijar(c);
})();
const azV = azar(515);
const VAPOR = Array.from({ length: 40 }, () => ({ a: azV() * 6.2832, r: Math.sqrt(azV()) * 0.4, f: azV(), p: 2.2 + azV() * 1.6, s: 0.2 + azV() * 0.22, sw: azV() * 6 }));
export function vapor(g, cam, t, cuanto, sube = 1.6) {
  if (cuanto <= 0) return;
  const cosas = [];
  for (const b of VAPOR) {
    const u = ((t / b.p + b.f) % 1);
    const X = [Math.cos(b.a) * b.r + 0.15 * Math.sin(t * 1.3 + b.sw) * u, NIVEL + 0.05 + u * sube, Math.sin(b.a) * b.r];
    const P = k.proyecta(cam, X);
    if (!P) continue;
    const s = (F * b.s * (0.5 + u * 1.3)) / P.z, al = cuanto * Math.sin(u * 3.1416) * 0.9;
    cosas.push({ z: P.z, dibuja: () => { g.save(); g.globalAlpha *= al; g.drawImage(BOCANADA, P.x - s, P.y - s, 2 * s, 2 * s); g.restore(); } });
  }
  k.deLejosACerca(cosas);
}

// ---------------------------------------------------------------- el microondas por fuera (la puerta y el panel)
export const FUERA = { x0: -2.35, x1: 2.55, y0: -1.5, y1: 1.5, z: D + 0.02 };
const VENT = { x0: -1.55, x1: 1.12, y0: -0.98, y1: 0.98 };
// La cocina de fondo y la encimera (solo se ven con la cámara fuera).
export function cocina(g, cam) {
  const bg = g.createLinearGradient(0, 0, 0, 1920);
  bg.addColorStop(0, "#1a0f0a"); bg.addColorStop(0.6, "#2b1a10"); bg.addColorStop(1, "#120a06");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  // los azulejos de la pared, al fondo
  g.save(); g.strokeStyle = "rgba(255,200,150,0.06)"; g.lineWidth = 2;
  for (let i = -6; i <= 6; i++) for (let j = -4; j <= 5; j++) {
    const P = poligono(cam, [[i * 0.8, j * 0.8, -2.4], [i * 0.8 + 0.8, j * 0.8, -2.4], [i * 0.8 + 0.8, j * 0.8 + 0.8, -2.4], [i * 0.8, j * 0.8 + 0.8, -2.4]]);
    if (P.length >= 3) { traza(g, P); g.stroke(); }
  }
  g.restore();
  // la encimera
  const E = poligono(cam, [[-30, FUERA.y0, -2.4], [30, FUERA.y0, -2.4], [30, FUERA.y0, 14], [-30, FUERA.y0, 14]]);
  if (E.length >= 3) {
    traza(g, E);
    const ys = E.map((p) => p.y), eg = g.createLinearGradient(0, Math.min(...ys), 0, Math.min(1920, Math.max(...ys)));
    eg.addColorStop(0, "#5a3a24"); eg.addColorStop(1, "#22140b"); g.fillStyle = eg; g.fill();
  }
  // el reflejo de la luz del microondas en la encimera
  const R = k.proyecta(cam, [-0.2, FUERA.y0, D + 0.8]);
  if (R) k.brillo(g, R.x, R.y, (F * 4) / R.z, "255,170,80", 0.45);
}
// La cara de delante: el cuerpo negro con su ventana (por la que se ve lo de dentro), la rejilla y el panel.
// cerca: lo cerca que está la cámara de la puerta (para que el tinte de la ventana se vaya al entrar).
export function puerta(g, cam, t, o = {}) {
  const z = FUERA.z;
  if (cam.p[2] < z + 0.06) return;
  const fx = [[FUERA.x0, FUERA.y0], [FUERA.x1, FUERA.y0], [FUERA.x1, FUERA.y1], [FUERA.x0, FUERA.y1]].map(([x, y]) => [x, y, z]);
  const vx = [[VENT.x0, VENT.y0], [VENT.x0, VENT.y1], [VENT.x1, VENT.y1], [VENT.x1, VENT.y0]].map(([x, y]) => [x, y, z]);
  const Pf = poligono(cam, fx), Pv = poligono(cam, vx);
  if (Pf.length < 3) return;
  const lejos = cam.p[2] - z, tinte = Math.min(1, Math.max(0, (lejos - 0.4) / 3));
  // el tinte oscuro y la rejilla de la ventana
  g.save();
  traza(g, Pv); g.clip();
  g.fillStyle = `rgba(8,5,3,${0.2 * tinte})`; g.fillRect(0, 0, 1080, 1920);
  // la luz naranja de dentro, que sale por la ventana
  { const c = k.proyecta(cam, [(VENT.x0 + VENT.x1) / 2, 0, z]); if (c) { g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, c.x, c.y, (F * 3.2) / c.z, "255,150,60", 0.45 * tinte); g.restore(); } }
  const paso = 0.05;
  g.strokeStyle = `rgba(10,8,6,${0.3 + 0.35 * tinte})`;
  const ancho = (q) => Math.max(1, (F * paso * 0.3) / q.z);
  for (let x = VENT.x0; x <= VENT.x1; x += paso) {
    const a = k.proyecta(cam, [x, VENT.y0, z]), b = k.proyecta(cam, [x, VENT.y1, z]);
    if (a && b) { g.lineWidth = ancho(a); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); }
  }
  for (let y = VENT.y0; y <= VENT.y1; y += paso) {
    const a = k.proyecta(cam, [VENT.x0, y, z]), b = k.proyecta(cam, [VENT.x1, y, z]);
    if (a && b) { g.lineWidth = ancho(a); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); }
  }
  // el reflejo del vidrio
  const r0 = k.proyecta(cam, [VENT.x0 + 0.3, VENT.y1, z]), r1 = k.proyecta(cam, [VENT.x0 + 1.1, VENT.y0, z]);
  if (r0 && r1) { const rg = g.createLinearGradient(r0.x, r0.y, r1.x, r1.y); rg.addColorStop(0, "rgba(255,255,255,0)"); rg.addColorStop(0.5, `rgba(255,255,255,${0.12 * tinte})`); rg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = rg; g.fillRect(0, 0, 1080, 1920); }
  g.restore();
  // el cuerpo, con el hueco de la ventana
  g.save();
  g.beginPath();
  Pf.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.closePath();
  Pv.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.closePath();
  const xs = Pf.map((p) => p.x), cg = g.createLinearGradient(Math.min(...xs), 0, Math.max(...xs), 0);
  cg.addColorStop(0, "#2c2c30"); cg.addColorStop(0.45, "#3d3e44"); cg.addColorStop(1, "#1b1b1e");
  g.fillStyle = cg; g.fill("evenodd");
  g.globalCompositeOperation = "screen"; g.globalAlpha = 0.07; g.clip("evenodd"); g.drawImage(k.red2, Math.min(...xs), 0, 1400, 2000);
  g.restore();
  // el borde de la ventana y el del cuerpo
  g.save(); traza(g, Pv); g.strokeStyle = "rgba(140,140,150,0.7)"; g.lineWidth = Math.max(2, (F * 0.03) / Pv[0].z); g.stroke();
  traza(g, Pf); g.strokeStyle = "rgba(180,180,190,0.55)"; g.lineWidth = Math.max(2, (F * 0.025) / Pf[0].z); g.stroke(); g.restore();
  // la manija y el panel con su reloj
  const m0 = k.proyecta(cam, [1.32, -0.85, z + 0.08]), m1 = k.proyecta(cam, [1.32, 0.85, z + 0.08]);
  if (m0 && m1) { g.save(); g.lineCap = "round"; g.strokeStyle = "#9da2ab"; g.lineWidth = (F * 0.09) / m0.z; g.beginPath(); g.moveTo(m0.x, m0.y); g.lineTo(m1.x, m1.y); g.stroke(); g.strokeStyle = "rgba(255,255,255,0.6)"; g.lineWidth = (F * 0.025) / m0.z; g.beginPath(); g.moveTo(m0.x - (F * 0.02) / m0.z, m0.y); g.lineTo(m1.x - (F * 0.02) / m0.z, m1.y); g.stroke(); g.restore(); }
  const Pd = poligono(cam, [[1.72, 0.55, z], [2.38, 0.55, z], [2.38, 1.05, z], [1.72, 1.05, z]]);
  if (Pd.length >= 3) {
    traza(g, Pd); g.fillStyle = "#050806"; g.fill();
    const c = k.proyecta(cam, [2.05, 0.8, z]);
    if (c) {
      const seg = Math.max(0, Math.ceil(42 - t)), txt = `0:${String(seg).padStart(2, "0")}`;
      g.save(); g.font = `700 ${(F * 0.3) / c.z}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle";
      g.shadowColor = "rgba(90,255,140,0.9)"; g.shadowBlur = (F * 0.06) / c.z; g.fillStyle = "#8dffb0"; g.fillText(txt, c.x, c.y); g.restore();
    }
  }
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) {
    const q = k.proyecta(cam, [1.85 + i * 0.22, 0.25 - j * 0.24, z]);
    if (q) { const r = (F * 0.075) / q.z; g.fillStyle = "#4a4b52"; g.beginPath(); g.arc(q.x, q.y, r, 0, 6.2832); g.fill(); g.fillStyle = "rgba(255,255,255,0.18)"; g.beginPath(); g.arc(q.x - r * 0.2, q.y - r * 0.25, r * 0.55, 0, 6.2832); g.fill(); }
  }
}

// ---------------------------------------------------------------- la molécula de agua
// Una bola grande (el oxígeno, el lado −, azul) y dos pequeñas (los hidrógenos, el lado +, rojos), en su ángulo de
// 104,5°. ang: hacia dónde apuntan los hidrógenos. carga (0-1): cuánto se ven los signos y el brillo de cada lado.
// calor (0-1): se pone al rojo.
export function molecula(g, x, y, r, ang, o = {}) {
  const carga = o.carga || 0, calor = o.calor || 0, al = o.al ?? 1;
  if (al <= 0 || r < 1) return;
  g.save(); g.globalAlpha *= al;
  const ab = 0.912; // la mitad de 104,5° en radianes
  const hs = [-1, 1].map((s) => [x + Math.cos(ang + s * ab) * r * 0.95, y + Math.sin(ang + s * ab) * r * 0.95]);
  const esfera = (cx, cy, rr, c0, c1, c2) => {
    const rg = g.createRadialGradient(cx - rr * 0.35, cy - rr * 0.4, rr * 0.08, cx, cy, rr);
    rg.addColorStop(0, c0); rg.addColorStop(0.55, c1); rg.addColorStop(1, c2);
    g.fillStyle = rg; g.beginPath(); g.arc(cx, cy, rr, 0, 6.2832); g.fill();
  };
  // los brillos de cada carga, detrás
  if (carga > 0) {
    g.save(); g.globalCompositeOperation = "lighter";
    k.brillo(g, x - Math.cos(ang) * r * 0.5, y - Math.sin(ang) * r * 0.5, r * 3.2, "90,150,255", 0.5 * carga);
    k.brillo(g, (hs[0][0] + hs[1][0]) / 2, (hs[0][1] + hs[1][1]) / 2, r * 2.6, "255,90,80", 0.5 * carga);
    g.restore();
  }
  const caliente = (a, b) => k.mezColor(a, b, calor);
  // los hidrógenos que quedan detrás del oxígeno, primero
  for (const h of hs) esfera(h[0], h[1], r * 0.62, caliente("#ffe1dc", "#fff1c8"), caliente("#ff7a6e", "#ffa03a"), caliente("#a8282a", "#c2380c"));
  esfera(x, y, r, caliente("#cfe2ff", "#ffe6b0"), caliente("#3c7cf0", "#ff6a2a"), caliente("#102a78", "#8a1406"));
  // los signos
  if (carga > 0) {
    g.save(); g.globalAlpha *= carga; g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = `800 ${r * 0.9}px Figtree`; g.fillText("−", x - Math.cos(ang) * r * 0.15, y - Math.sin(ang) * r * 0.15 + r * 0.04);
    g.font = `800 ${r * 0.6}px Figtree`; for (const h of hs) g.fillText("+", h[0], h[1] + r * 0.03);
    g.restore();
  }
  if (calor > 0) { g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, x, y, r * 4, "255,120,40", 0.45 * calor); g.restore(); }
  g.restore();
}

// ---------------------------------------------------------------- al final de cada plano
export function remate(g, t) {
  marcaDeAgua(g, { t });
}
// Un velo oscuro arriba, para que el subtítulo se lea sobre lo claro.
export function velo(g, al = 0.5) {
  const vg = g.createLinearGradient(0, 230, 0, 620);
  vg.addColorStop(0, `rgba(0,0,0,${al})`); vg.addColorStop(0.6, `rgba(0,0,0,${al * 0.6})`); vg.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = vg; g.fillRect(0, 0, 1080, 640);
}
