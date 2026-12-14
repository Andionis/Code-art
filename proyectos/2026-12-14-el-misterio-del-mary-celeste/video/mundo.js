// Lo que comparten los planos del Mary Celeste: el cielo de noche con luna y nubes, la niebla, el mar (filas de olas
// de lejos a cerca), el bergantín visto de lado (siempre el mismo dibujo), las siluetas de la gente, el bote, la
// cubierta en 3D (con la cámara del kit) y el acabado de película (viñeta, grano y tono frío).
// Ilustración 2D oscura: azul de luna, niebla gris verdosa y un acento cálido (la linterna, el ámbar del alcohol).
import * as k from "#kit";
import { GlobalFonts } from "@napi-rs/canvas";

const { azar, suave: su, tramo: tr, mez } = k;
export const W = 1080, H = 1920;

// ---------------------------------------------------------------- letra de época
let fuenteLista = false;
export function fuente() {
  if (fuenteLista) return;
  GlobalFonts.registerFromPath(new URL("../../../letra/SofiaSansExtraCondensed-Black.ttf", import.meta.url).pathname, "SofiaXC");
  fuenteLista = true;
}

// ---------------------------------------------------------------- texturas (se hacen la primera vez)
let NUBES = null, NIEBLA = null;
function hacerNubes() {
  const c = k.lienzo(2160, 900), x = c.getContext("2d"), az = azar(404);
  for (let i = 0; i < 70; i++) {
    const cx = az() * 2160, cy = 120 + az() * 640, r = 120 + az() * 260;
    for (const dx of [-2160, 0, 2160]) {
      const gr = x.createRadialGradient(cx + dx, cy, 0, cx + dx, cy, r);
      const a = 0.18 + az() * 0.22;
      gr.addColorStop(0, `rgba(30,38,52,${a})`); gr.addColorStop(0.6, `rgba(26,33,46,${a * 0.6})`); gr.addColorStop(1, "rgba(20,26,38,0)");
      x.fillStyle = gr; x.beginPath(); x.ellipse(cx + dx, cy, r * 1.8, r * 0.7, 0, 0, Math.PI * 2); x.fill();
    }
  }
  x.globalCompositeOperation = "multiply"; x.globalAlpha = 0.35; x.drawImage(k.manchas, 0, 0, 2160, 900);
  return k.fijar(c);
}
function hacerNiebla() {
  const c = k.lienzo(2160, 700), x = c.getContext("2d"), az = azar(909);
  for (let i = 0; i < 90; i++) {
    const cx = az() * 2160, cy = 120 + az() * 460, r = 90 + az() * 220;
    for (const dx of [-2160, 0, 2160]) {
      const gr = x.createRadialGradient(cx + dx, cy, 0, cx + dx, cy, r);
      const a = 0.10 + az() * 0.14;
      gr.addColorStop(0, `rgba(170,190,195,${a})`); gr.addColorStop(1, "rgba(170,190,195,0)");
      x.fillStyle = gr; x.beginPath(); x.ellipse(cx + dx, cy, r * 2.2, r * 0.6, 0, 0, Math.PI * 2); x.fill();
    }
  }
  return k.fijar(c);
}
const nubesTex = () => (NUBES ??= hacerNubes());
const nieblaTex = () => (NIEBLA ??= hacerNiebla());

// ---------------------------------------------------------------- el cielo
// horiz: la y del horizonte. luna: [x, y] o null. rayo: 0..1 (un relámpago). desliza: cuánto se mueven las nubes (px).
export function cielo(g, t, { horiz = 1100, luna = [760, 520], rayo = 0, desliza = 0, tono = 0, nubes = 1 } = {}) {
  const gr = g.createLinearGradient(0, 0, 0, horiz);
  gr.addColorStop(0, k.mezColor("#04070d", "#1a1410", tono)); gr.addColorStop(0.55, k.mezColor("#0b1520", "#3a2a1e", tono));
  gr.addColorStop(1, k.mezColor("#2a3d48", "#a0603a", tono));
  g.fillStyle = gr; g.fillRect(0, 0, W, horiz + 2);
  // estrellas pálidas entre las nubes
  const az = azar(7);
  g.fillStyle = "rgba(220,230,255,0.55)";
  for (let i = 0; i < 120; i++) { const x = az() * W, y = az() * horiz * 0.8, r = az() * 1.6 + 0.3; if (az() < 0.7) g.fillRect(x, y, r, r); }
  if (luna) {
    const [lx, ly] = luna;
    g.save(); g.globalCompositeOperation = "lighter";
    const h = g.createRadialGradient(lx, ly, 0, lx, ly, 520);
    h.addColorStop(0, "rgba(190,215,235,0.35)"); h.addColorStop(0.25, "rgba(120,150,180,0.14)"); h.addColorStop(1, "rgba(60,80,110,0)");
    g.fillStyle = h; g.fillRect(lx - 520, ly - 520, 1040, 1040);
    g.restore();
    const m = g.createRadialGradient(lx - 18, ly - 18, 4, lx, ly, 70);
    m.addColorStop(0, "#f4f6ee"); m.addColorStop(0.8, "#d8dccf"); m.addColorStop(1, "#b9bdb3");
    g.fillStyle = m; g.beginPath(); g.arc(lx, ly, 66, 0, Math.PI * 2); g.fill();
    g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.5;
    g.beginPath(); g.arc(lx, ly, 66, 0, Math.PI * 2); g.clip(); g.drawImage(k.manchas, lx - 90, ly - 90, 180, 180); g.restore();
  }
  if (nubes > 0) {
    const n = nubesTex(), off = ((desliza + t * 8) % 2160 + 2160) % 2160;
    g.save(); g.globalAlpha = nubes;
    g.drawImage(n, -off, horiz - 950, 2160, 900); g.drawImage(n, 2160 - off, horiz - 950, 2160, 900);
    g.restore();
  }
  if (rayo > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    const r = g.createLinearGradient(0, 0, 0, horiz);
    r.addColorStop(0, `rgba(170,190,255,${0.55 * rayo})`); r.addColorStop(1, `rgba(120,140,200,${0.25 * rayo})`);
    g.fillStyle = r; g.fillRect(0, 0, W, horiz); g.restore();
  }
}

// Un rayo que cae (un trazo quebrado con brillo), de (x, 0) hasta y1. semilla para la forma.
export function rayoCae(g, x, y1, al, semilla = 3) {
  if (al < 0.02) return;
  const az = azar(semilla), P = [[x, 0]];
  let cx = x;
  for (let y = 0; y < y1; y += 60) { cx += (az() - 0.5) * 90; P.push([cx, y + 60]); }
  g.save(); g.globalCompositeOperation = "lighter"; g.lineJoin = "round";
  for (const [w, a] of [[26, 0.12], [10, 0.35], [3.5, 1]]) {
    g.strokeStyle = `rgba(210,220,255,${a * al})`; g.lineWidth = w;
    g.beginPath(); P.forEach(([px, py], i) => (i ? g.lineTo(px, py) : g.moveTo(px, py))); g.stroke();
  }
  g.restore();
}

// ---------------------------------------------------------------- la niebla
// y: centro vertical; al: cuánta; vel: px/s; escala.
export function niebla(g, t, { y = 1100, al = 0.6, vel = 25, esc = 1, desfase = 0 } = {}) {
  if (al <= 0.01) return;
  const n = nieblaTex(), w = 2160 * esc, h = 700 * esc, off = (((desfase + t * vel) % w) + w) % w;
  g.save(); g.globalAlpha *= al;
  g.drawImage(n, -off, y - h / 2, w, h); g.drawImage(n, w - off, y - h / 2, w, h);
  g.restore();
}

// ---------------------------------------------------------------- el mar
// Filas de olas desde el horizonte hasta abajo. objetos: [{ u, dibuja() }] (u: 0 horizonte, 1 abajo del todo) que se
// dibujan entre las filas, para que las olas de delante tapen la quilla del barco. mueve: desplazamiento lateral (px)
// para que el mar corra cuando la cámara viaja. bravo: 0 calma, 1 temporal. lunaX: la columna del reflejo.
const FILAS = 34;
export function oleaje(x, u, t, bravo) {
  const a = (6 + 34 * u * u) * (0.6 + 0.9 * bravo);
  return a * (Math.sin(x * 0.011 / (0.3 + u) + t * 1.3 + u * 40) * 0.6 + Math.sin(x * 0.023 / (0.3 + u) - t * 0.9 + u * 17) * 0.4);
}
export function mar(g, t, { horiz = 1100, mueve = 0, bravo = 0.4, lunaX = 760, objetos = [], tono = 0, luz = 1, rayo = 0 } = {}) {
  const fondo = g.createLinearGradient(0, horiz, 0, H);
  fondo.addColorStop(0, k.mezColor("#1d2c35", "#5a3a26", tono)); fondo.addColorStop(0.3, k.mezColor("#0c161d", "#2a1c14", tono)); fondo.addColorStop(1, "#03070a");
  g.fillStyle = fondo; g.fillRect(0, horiz, W, H - horiz);
  const obj = objetos.slice().sort((a, b) => a.u - b.u);
  let oi = 0;
  for (let i = 0; i <= FILAS; i++) {
    const u = i / FILAS, y0 = horiz + (H + 200 - horiz) * u * u;
    while (oi < obj.length && obj[oi].u <= u) obj[oi++].dibuja();
    const desp = mueve * (0.15 + u * u * 1.2);
    g.beginPath(); g.moveTo(-20, H + 20);
    const P = [];
    for (let x = -20; x <= W + 20; x += 24) { const y = y0 + oleaje(x + desp, u, t, bravo); P.push([x, y]); g.lineTo(x, y); }
    g.lineTo(W + 20, H + 20); g.closePath();
    const c = Math.round(mez(30, 6, u)), cg = Math.round(mez(44, 12, u)), cb = Math.round(mez(52, 16, u));
    const gr = g.createLinearGradient(0, y0 - 20, 0, y0 + 60 + 120 * u);
    gr.addColorStop(0, `rgb(${c + 10},${cg + 12},${cb + 12})`); gr.addColorStop(1, `rgb(${c},${cg},${cb})`);
    g.fillStyle = gr; g.fill();
    // la cresta con luz de luna, más fuerte en la columna del reflejo
    g.lineWidth = 1 + 2.5 * u;
    for (let j = 1; j < P.length; j++) {
      const [x, y] = P[j], [px, py] = P[j - 1];
      const col = Math.exp(-Math.pow((x - lunaX) / (90 + 260 * u), 2));
      const sube = py - y; // la cara que mira hacia arriba
      const a = luz * (0.06 + 0.5 * col) * Math.max(0, 0.3 + sube * 0.08) + rayo * 0.25;
      if (a < 0.02) continue;
      g.strokeStyle = `rgba(${Math.round(mez(150, 230, col))},${Math.round(mez(175, 235, col))},${Math.round(mez(190, 240, col))},${Math.min(0.9, a)})`;
      g.beginPath(); g.moveTo(px, py); g.lineTo(x, y); g.stroke();
    }
  }
  while (oi < obj.length) obj[oi++].dibuja();
  // destellos del reflejo de la luna
  if (luz > 0.05) {
    const az = azar(Math.floor(t * 10) + 5);
    g.save(); g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 70; i++) {
      const u = 0.05 + az() * 0.8, y = horiz + (H - horiz) * u * u, x = lunaX + (az() - 0.5) * (80 + 380 * u);
      const w = 6 + 26 * u;
      g.fillStyle = `rgba(220,232,240,${0.25 * luz * az()})`; g.fillRect(x - w / 2, y, w, 1.5 + 2 * u);
    }
    g.restore();
  }
  // espuma en las crestas de delante
  if (bravo > 0.4) {
    const az = azar(55);
    g.save(); g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 40; i++) {
      const u = 0.5 + az() * 0.5, y0 = horiz + (H + 200 - horiz) * u * u, x = ((az() * 1300 + mueve * (0.15 + u * u * 1.2) * -1 + t * 30) % 1300 + 1300) % 1300 - 110;
      const y = y0 + oleaje(x + mueve * (0.15 + u * u * 1.2), u, t, bravo) - 4;
      g.fillStyle = `rgba(200,215,220,${0.12 * (bravo - 0.4) * 2})`;
      g.beginPath(); g.ellipse(x, y, 30 + 40 * u, 4 + 5 * u, 0, 0, Math.PI * 2); g.fill();
    }
    g.restore();
  }
}
// La altura de la superficie del mar en (x) para una fila u (para poner el barco a flote).
export function nivel(x, u, t, { horiz = 1100, mueve = 0, bravo = 0.4 } = {}) {
  return horiz + (H + 200 - horiz) * u * u + oleaje(x + mueve * (0.15 + u * u * 1.2), u, t, bravo);
}

// ---------------------------------------------------------------- las siluetas de la gente
// En coordenadas locales: (x, y) los pies, h la altura en px. tipo: "marinero", "capitan", "mujer", "nina".
// col: color de relleno; borde: el contorno de luz (rgba).
export function persona(g, x, y, h, tipo = "marinero", { col = "#07090c", borde = null, al = 1, gira = 0, brazos = 0 } = {}) {
  if (al <= 0.01) return;
  g.save(); g.globalAlpha *= al; g.translate(x, y); const s = h / 1.75; g.scale(s, s);
  g.beginPath();
  const cabeza = tipo === "nina" ? 0.15 : 0.11;
  const alto = 1.75;
  // cabeza
  g.moveTo(0.11, -alto + cabeza); g.arc(0, -alto + cabeza, cabeza, 0, Math.PI * 2);
  // cuerpo
  if (tipo === "mujer") {
    g.moveTo(-0.1, -1.5); g.lineTo(0.1, -1.5); g.lineTo(0.2, -1.05); g.quadraticCurveTo(0.42, -0.3, 0.38, 0); g.lineTo(-0.38, 0); g.quadraticCurveTo(-0.42, -0.3, -0.2, -1.05); g.closePath();
    // moño
    g.moveTo(-0.08, -1.73); g.arc(-0.12, -1.7, 0.07, 0, Math.PI * 2);
  } else if (tipo === "nina") {
    g.moveTo(-0.12, -1.42); g.lineTo(0.12, -1.42); g.lineTo(0.3, -0.5); g.lineTo(-0.3, -0.5); g.closePath();
    g.rect(-0.14, -0.5, 0.09, 0.5); g.rect(0.05, -0.5, 0.09, 0.5);
  } else {
    const ab = tipo === "capitan" ? 0.29 : 0.24;
    g.moveTo(-0.08, -1.55); g.lineTo(0.08, -1.55); g.lineTo(ab, -1.45); g.lineTo(ab - 0.02, -0.85); g.lineTo(0.17, tipo === "capitan" ? -0.55 : -0.85);
    g.lineTo(0.16, 0); g.lineTo(0.02, 0); g.lineTo(0, -0.8); g.lineTo(-0.02, 0); g.lineTo(-0.16, 0); g.lineTo(-0.17, tipo === "capitan" ? -0.55 : -0.85);
    g.lineTo(-ab + 0.02, -0.85); g.lineTo(-ab, -1.45); g.closePath();
    // brazos sueltos (o levantados)
    const b = brazos;
    g.moveTo(ab, -1.45); g.lineTo(ab + 0.08 + 0.2 * b, -0.95 - 0.6 * b); g.lineTo(ab + 0.0 + 0.2 * b, -0.9 - 0.6 * b); g.lineTo(ab - 0.06, -1.3); g.closePath();
    g.moveTo(-ab, -1.45); g.lineTo(-ab - 0.08, -0.95); g.lineTo(-ab, -0.9); g.lineTo(-ab + 0.06, -1.3); g.closePath();
    if (tipo === "capitan") { // gorra de capitán con visera
      g.moveTo(-0.12, -1.7); g.lineTo(0.12, -1.7); g.lineTo(0.14, -1.84); g.lineTo(-0.14, -1.84); g.closePath();
      g.moveTo(0.08, -1.72); g.lineTo(0.22, -1.7); g.lineTo(0.08, -1.66); g.closePath();
    } else { // gorro de marinero
      g.moveTo(-0.125, -1.68); g.quadraticCurveTo(0, -1.9, 0.125, -1.68); g.closePath();
    }
  }
  g.fillStyle = col; g.fill();
  if (borde) { g.strokeStyle = borde; g.lineWidth = 0.025; g.stroke(); }
  g.restore();
}

// ---------------------------------------------------------------- el bote salvavidas (de lado)
// (x, y): centro de la borda; largo en px; gente: cuántas cabezas asoman.
export function bote(g, x, y, largo, { gente = 0, rol = 0, luz = 0.5 } = {}) {
  g.save(); g.translate(x, y); g.rotate(rol); const s = largo / 6; g.scale(s, s);
  g.beginPath(); g.moveTo(-3, -0.2); g.quadraticCurveTo(-2.8, 1.1, -1.5, 1.2); g.lineTo(1.6, 1.2); g.quadraticCurveTo(2.9, 1.0, 3.2, -0.45); g.lineTo(-3, -0.2); g.closePath();
  const gr = g.createLinearGradient(0, -0.4, 0, 1.2);
  gr.addColorStop(0, `rgb(${Math.round(70 + 60 * luz)},${Math.round(56 + 50 * luz)},${Math.round(44 + 40 * luz)})`); gr.addColorStop(1, "#120d0a");
  g.fillStyle = gr; g.fill();
  g.strokeStyle = `rgba(200,210,215,${0.25 + 0.4 * luz})`; g.lineWidth = 0.07;
  g.beginPath(); g.moveTo(-3, -0.2); g.lineTo(3.2, -0.45); g.stroke();
  g.strokeStyle = "rgba(0,0,0,0.5)"; g.lineWidth = 0.04;
  g.beginPath(); g.moveTo(-2.8, 0.35); g.lineTo(3.0, 0.2); g.moveTo(-2.4, 0.8); g.lineTo(2.6, 0.75); g.stroke();
  const tipos = ["capitan", "mujer", "marinero", "marinero", "marinero", "marinero", "marinero", "marinero", "marinero"];
  for (let i = 0; i < gente; i++) {
    const px = -2.2 + (i / Math.max(1, gente - 1)) * 4.4;
    persona(g, px, 0.25, 1.15, tipos[i % tipos.length], { col: "#05070a" });
  }
  g.restore();
}

// ---------------------------------------------------------------- el bergantín, de lado
// (X, Y): el punto de la línea de flotación en el centro del barco; s: píxeles por metro; proa a la derecha (dir 1)
// o a la izquierda (dir -1). o: { rol (rad), roto (0..1: velas rotas), flamea (0..1), luzLuna (0..1),
// linterna (0..1), bote (true: el bote está en cubierta), gente: [{ x, tipo, al, borde }], fantasma (0..1) }
const AZB = azar(1872);
const JIRONES = Array.from({ length: 14 }, () => ({ u: AZB(), l: 0.6 + AZB() * 2.2, f: AZB() * 6, w: 0.25 + AZB() * 0.5 }));
const VELAS_C = [
  // [yTop, yBot, wTop, wBot, rota?]
  [10.2, 5.4, 14.5, 16, 1],
  [16.2, 10.8, 12, 14, 1],
  [21.6, 16.8, 9.6, 11.6, 0],
  [25.9, 22.1, 7.2, 9.2, 0],
];
const FX = 6.4, MX = -3.6; // mástiles
function vela(g, pts, t, roto, flamea, seed, luz) {
  // pts: [ [x,y] arriba-izq, arriba-der, abajo-der, abajo-izq ]; borde de abajo curvado
  const [a, b, c, d] = pts, az = azar(seed);
  const fl = (q) => flamea * Math.sin(t * 9 + q + seed) * 0.35;
  g.beginPath(); g.moveTo(a[0], a[1]);
  g.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.25, b[0], b[1]);
  g.quadraticCurveTo((b[0] + c[0]) / 2 + 0.5 + fl(1), (b[1] + c[1]) / 2, c[0], c[1]);
  // borde de abajo: con mordiscos si está rota
  const n = 12;
  for (let i = 1; i <= n; i++) {
    const u = i / n, x = mez(c[0], d[0], u), yb = mez(c[1], d[1], u) - Math.sin(u * Math.PI) * 0.6;
    const mord = roto * (az() < 0.55 ? az() * (Math.abs(a[1] - d[1]) * 0.55) : 0);
    g.lineTo(x + fl(i) * 0.3, yb + mord + fl(i * 2) * 0.4);
  }
  g.quadraticCurveTo((d[0] + a[0]) / 2 - 0.5 + fl(3), (d[1] + a[1]) / 2, a[0], a[1]);
  g.closePath();
  // agujeros si está rota (se recortan con evenodd: se ve el cielo a través)
  if (roto > 0.05) {
    for (let i = 0; i < 3; i++) {
      const hx = mez(a[0], b[0], 0.2 + az() * 0.6), hy = mez(a[1], d[1], 0.3 + az() * 0.4), rx = roto * (0.4 + az()), ry = roto * (0.3 + az() * 0.6), an = az();
      g.moveTo(hx + rx * Math.cos(an), hy + rx * Math.sin(an)); g.ellipse(hx, hy, rx, ry, an, 0, Math.PI * 2);
    }
  }
  const gr = g.createLinearGradient(a[0], a[1], c[0], c[1]);
  gr.addColorStop(0, `rgb(${Math.round(110 + 110 * luz)},${Math.round(118 + 106 * luz)},${Math.round(118 + 96 * luz)})`);
  gr.addColorStop(1, `rgb(${Math.round(40 + 70 * luz)},${Math.round(48 + 72 * luz)},${Math.round(54 + 70 * luz)})`);
  g.fillStyle = gr; g.fill("evenodd");
  g.save(); g.clip("evenodd");
  g.globalCompositeOperation = "multiply"; g.globalAlpha *= 0.16; g.drawImage(k.manchas, -40, -10, 90, 90);
  g.globalAlpha /= 0.16; g.globalCompositeOperation = "source-over";
  g.strokeStyle = "rgba(0,0,0,0.13)"; g.lineWidth = 0.05;
  for (let x = Math.min(a[0], d[0]); x < Math.max(b[0], c[0]); x += 0.9) { g.beginPath(); g.moveTo(x, 40); g.lineTo(x, -5); g.stroke(); }
  g.restore();
  // jirones colgando
  if (roto > 0.05) {
    for (let i = 0; i < 4; i++) {
      const j = JIRONES[(seed + i) % JIRONES.length], x = mez(d[0], c[0], 0.1 + j.u * 0.8), y = mez(d[1], c[1], j.u);
      const sw = Math.sin(t * 5 + j.f) * 0.5 * (0.4 + flamea);
      g.beginPath(); g.moveTo(x - j.w / 2, y); g.lineTo(x + j.w / 2, y); g.lineTo(x + sw + j.w / 3, y - j.l * roto); g.lineTo(x + sw - j.w / 3, y - j.l * roto * 0.9); g.closePath();
      g.fillStyle = `rgba(${Math.round(90 + 90 * luz)},${Math.round(98 + 90 * luz)},${Math.round(100 + 80 * luz)},0.9)`; g.fill();
    }
  }
}
export const cubiertaY = (x) => 3.5 + 0.9 * Math.pow(Math.abs(x - 0) / 15, 2) + (x > 0 ? 0.35 * (x / 15) : 0);
export function barco(g, X, Y, s, t, o = {}) {
  const { rol = 0, roto = 0, flamea = 0, luzLuna = 0.7, linterna = 0, bote: conBote = true, gente = [], dir = 1, fantasma = 0, velas = 1, nombre = 0 } = o;
  g.save(); g.translate(X, Y); g.rotate(rol); g.scale(s * dir, -s);
  const L = luzLuna;
  // --- jarcia de fondo (detrás de las velas)
  g.lineCap = "round";
  const cuerda = (x1, y1, x2, y2, w = 0.06, a = 0.85) => { g.strokeStyle = `rgba(14,16,20,${a})`; g.lineWidth = w; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
  // estays
  cuerda(FX, 28.5, 22.6, 7.4); cuerda(FX, 24, 19, 6.6); cuerda(MX, 29.5, FX, 22); cuerda(MX, 24, FX, 12);
  // obenques
  for (const [mx, top] of [[FX, 27], [MX, 28]]) for (const dx of [-2.2, -1.3, 1.3, 2.2]) cuerda(mx, top * 0.62, mx + dx, cubiertaY(mx + dx) + 1, 0.05, 0.7);
  // --- mástiles
  const mastil = (x, top) => {
    const gr = g.createLinearGradient(x - 0.25, 0, x + 0.25, 0);
    gr.addColorStop(0, `rgb(${30 + 50 * L},${24 + 40 * L},${20 + 30 * L})`); gr.addColorStop(1, "#0d0a08");
    g.fillStyle = gr; g.beginPath(); g.moveTo(x - 0.28, 3); g.lineTo(x + 0.28, 3); g.lineTo(x + 0.1, top); g.lineTo(x - 0.1, top); g.closePath(); g.fill();
  };
  mastil(FX, 29); mastil(MX, 30.5);
  // bauprés
  g.strokeStyle = `rgb(${26 + 40 * L},${22 + 30 * L},${18 + 22 * L})`; g.lineWidth = 0.32; g.beginPath(); g.moveTo(13, 4.6); g.lineTo(22.8, 7.5); g.stroke();
  // --- velas
  if (velas > 0.01) {
    g.save();
    const sube = (yt, fn) => { g.save(); g.translate(0, yt); g.scale(1, velas); g.translate(0, -yt); fn(); g.restore(); };
    const lv = 0.35 + 0.65 * L;
    // foques
    sube(25.5, () => vela(g, [[FX + 0.2, 25.5], [FX + 0.3, 25.3], [21.8, 7.3], [12.8, 5.9]], t, 0, flamea * 0.6, 3, lv * 0.9));
    sube(20.5, () => vela(g, [[FX + 0.2, 20.5], [FX + 0.3, 20.3], [18.3, 6.4], [10.5, 5.3]], t, roto * 0.6, flamea * 0.6, 4, lv * 0.85));
    // cangreja (vela mayor) y escandalosa
    sube(20, () => vela(g, [[MX - 0.2, 17.5], [MX - 10.8, 20.6], [MX - 12.8, 6.0], [MX - 0.3, 6.0]], t, roto, flamea, 9, lv * 0.95));
    sube(28.5, () => vela(g, [[MX - 0.2, 28.5], [MX - 0.3, 28.4], [MX - 9.2, 19.6], [MX - 0.3, 18.6]], t, 0, flamea * 0.5, 10, lv));
    // palo y botavara
    cuerda(MX, 17.5, MX - 11, 20.8, 0.2, 1); cuerda(MX, 6, MX - 13, 6, 0.22, 1);
    // velas cuadradas del trinquete
    VELAS_C.forEach(([yt, yb, wt, wb, r], i) => {
      cuerda(FX - wt / 2 - 0.3, yt + 0.15, FX + wt / 2 + 0.3, yt + 0.15, 0.22, 1);
      sube(yt, () => vela(g, [[FX - wt / 2, yt], [FX + wt / 2, yt], [FX + wb / 2, yb], [FX - wb / 2, yb]], t, roto * r, flamea, 20 + i, lv * (1 - i * 0.04)));
    });
    g.restore();
  }
  // --- el casco
  const casco = () => {
    g.beginPath(); g.moveTo(-15.6, cubiertaY(-15.6) + 1.1);
    for (let x = -15; x <= 13.4; x += 1) g.lineTo(x, cubiertaY(x) + 1.1);
    g.lineTo(13.6, cubiertaY(13.6) + 1.1);
    g.bezierCurveTo(13.4, 1.5, 12.6, -1.5, 10.5, -2.6);
    g.lineTo(-12.5, -2.6); g.bezierCurveTo(-14.2, -2.2, -15.2, 0.5, -15.6, cubiertaY(-15.6) + 1.1); g.closePath();
  };
  casco();
  const gc = g.createLinearGradient(0, 5.5, 0, -2.6);
  gc.addColorStop(0, `rgb(${Math.round(40 + 50 * L)},${Math.round(34 + 42 * L)},${Math.round(30 + 34 * L)})`); gc.addColorStop(0.35, `rgb(${Math.round(22 + 22 * L)},${Math.round(19 + 18 * L)},${Math.round(17 + 15 * L)})`); gc.addColorStop(1, "#070606");
  g.fillStyle = gc; g.fill();
  g.save(); g.clip();
  // tablas
  g.strokeStyle = "rgba(0,0,0,0.45)"; g.lineWidth = 0.05;
  for (let y = -2; y < 5.5; y += 0.45) { g.beginPath(); for (let x = -16; x <= 14; x += 1) g.lineTo(x, y + 0.25 * Math.pow(x / 15, 2) * (y / 5)); g.stroke(); }
  // franja clara pintada
  g.fillStyle = `rgba(${150 + 60 * L},${150 + 60 * L},${140 + 60 * L},${0.25 + 0.35 * L})`;
  g.beginPath(); for (let x = -16; x <= 14; x += 1) g.lineTo(x, cubiertaY(x) + 0.1); for (let x = 14; x >= -16; x -= 1) g.lineTo(x, cubiertaY(x) - 0.35); g.fill();
  // ojos de buey
  for (const px of [-10, -6.5, 1, 4.5]) { g.fillStyle = linterna > 0 ? `rgba(255,180,90,${0.25 + 0.6 * linterna})` : "rgba(10,12,14,0.9)"; g.beginPath(); g.arc(px, cubiertaY(px) - 1.2, 0.22, 0, Math.PI * 2); g.fill(); }
  g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.5; g.drawImage(k.red, -20, -5, 40, 15);
  g.restore();
  // borda con candeleros (la barandilla)
  g.strokeStyle = `rgba(${60 + 90 * L},${55 + 80 * L},${50 + 70 * L},0.9)`; g.lineWidth = 0.12;
  g.beginPath(); for (let x = -15.4; x <= 13.4; x += 1) g.lineTo(x, cubiertaY(x) + 1.1); g.stroke();
  // nombre en la popa
  if (nombre > 0.01) {
    fuente();
    g.save(); g.translate(-12.4, cubiertaY(-12.4) - 0.1); g.scale(1, -1); g.font = "1.05px SofiaXC"; g.fillStyle = `rgba(225,205,150,${0.85 * nombre})`; g.textAlign = "center";
    g.fillText(dir > 0 ? "MARY CELESTE" : "", 0, 0); g.restore();
  }
  // caseta, timón, bote
  g.fillStyle = `rgb(${30 + 40 * L},${26 + 34 * L},${22 + 28 * L})`;
  g.fillRect(-1.8, cubiertaY(-1.8) + 1.1, 4.4, 1.5);
  g.fillStyle = linterna > 0 ? `rgba(255,190,100,${0.4 + 0.5 * linterna})` : "rgba(8,9,10,1)"; g.fillRect(-0.9, cubiertaY(-0.9) + 1.6, 0.7, 0.6); g.fillRect(1.2, cubiertaY(1.2) + 1.6, 0.7, 0.6);
  // timón (rueda con radios)
  {
    const wx = -13, wy = cubiertaY(-13) + 2.0, gira = o.timon ?? Math.sin(t * 0.7) * 0.8;
    g.strokeStyle = "rgba(10,10,12,1)"; g.lineWidth = 0.12; g.beginPath(); g.arc(wx, wy, 0.75, 0, Math.PI * 1.98); g.stroke();
    g.lineWidth = 0.07;
    for (let i = 0; i < 8; i++) { const a = gira + (i * Math.PI) / 4; g.beginPath(); g.moveTo(wx, wy); g.lineTo(wx + Math.cos(a) * 1.0, wy + Math.sin(a) * 1.0); g.stroke(); }
    g.fillStyle = "#0a0a0c"; g.fillRect(wx - 0.12, cubiertaY(wx) + 1.1, 0.24, 0.9);
  }
  if (conBote) bote(g, -8.5, cubiertaY(-8.5) + 2.0, 5.2, { rol: Math.PI, luz: L });
  // linterna colgada del palo mayor
  if (linterna > 0.01) {
    const lx = MX + 0.5, ly = 7.2 + Math.sin(t * 1.3) * 0.15;
    g.save(); g.globalCompositeOperation = "lighter";
    const h = g.createRadialGradient(lx, ly, 0, lx, ly, 5);
    h.addColorStop(0, `rgba(255,190,100,${0.6 * linterna})`); h.addColorStop(1, "rgba(255,150,60,0)");
    g.fillStyle = h; g.fillRect(lx - 5, ly - 5, 10, 10); g.restore();
    g.fillStyle = `rgba(255,220,150,${linterna})`; g.fillRect(lx - 0.18, ly - 0.25, 0.36, 0.5);
  }
  // la gente en cubierta
  for (const p of gente) {
    g.save(); g.translate(p.x, cubiertaY(p.x) + 1.1); g.scale(1, -1);
    persona(g, 0, 0, (p.tipo === "nina" ? 1.0 : 1.75), p.tipo, { col: p.col || "#07090c", borde: p.borde, al: p.al ?? 1, brazos: p.brazos || 0 });
    g.restore();
  }
  g.restore();
  // el aura fantasmal
  if (fantasma > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    const h = g.createRadialGradient(X, Y - 14 * s, 0, X, Y - 14 * s, 26 * s);
    h.addColorStop(0, `rgba(140,200,190,${0.16 * fantasma})`); h.addColorStop(1, "rgba(80,140,140,0)");
    g.fillStyle = h; g.fillRect(X - 26 * s, Y - 40 * s, 52 * s, 52 * s); g.restore();
  }
}

// ---------------------------------------------------------------- un barril (de frente, de pie)
export function barril(g, x, y, w, { luz = 1, vacio = 0, etiqueta = 0, ambar = 0.7 } = {}) {
  const h = w * 1.3;
  g.save(); g.translate(x, y);
  const gr = g.createLinearGradient(-w / 2, 0, w / 2, 0);
  gr.addColorStop(0, "#1a0f08"); gr.addColorStop(0.35, `rgb(${Math.round(100 + 80 * luz * ambar)},${Math.round(60 + 40 * luz * ambar)},${Math.round(28 + 14 * luz)})`); gr.addColorStop(1, "#120a05");
  g.beginPath(); g.moveTo(-w * 0.42, -h / 2); g.quadraticCurveTo(-w * 0.56, 0, -w * 0.42, h / 2); g.lineTo(w * 0.42, h / 2); g.quadraticCurveTo(w * 0.56, 0, w * 0.42, -h / 2); g.closePath();
  g.fillStyle = gr; g.fill();
  g.save(); g.clip(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.5; g.drawImage(k.red, -w, -h, w * 2, h * 2); g.restore();
  // duelas
  g.strokeStyle = "rgba(0,0,0,0.35)"; g.lineWidth = w * 0.012;
  for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(i * w * 0.12, -h / 2); g.quadraticCurveTo(i * w * 0.16, 0, i * w * 0.12, h / 2); g.stroke(); }
  // aros de hierro
  for (const yy of [-0.38, -0.22, 0.22, 0.38]) {
    const ww = w * (0.43 + 0.1 * Math.cos(yy * Math.PI));
    g.strokeStyle = "rgba(25,25,28,0.95)"; g.lineWidth = w * 0.05; g.beginPath(); g.moveTo(-ww, yy * h); g.quadraticCurveTo(0, yy * h + w * 0.03, ww, yy * h); g.stroke();
    g.strokeStyle = `rgba(200,190,170,${0.25 * luz})`; g.lineWidth = w * 0.012; g.beginPath(); g.moveTo(-ww * 0.6, yy * h - w * 0.02); g.quadraticCurveTo(0, yy * h + w * 0.0, ww * 0.2, yy * h - w * 0.02); g.stroke();
  }
  if (etiqueta > 0.01) {
    fuente(); g.font = `${w * 0.2}px SofiaXC`; g.textAlign = "center"; g.fillStyle = `rgba(230,220,200,${0.7 * etiqueta})`; g.fillText("ALCOHOL", 0, w * 0.05);
  }
  if (vacio > 0.01) { g.fillStyle = `rgba(0,0,0,${0.0})`; }
  g.restore();
}

// ---------------------------------------------------------------- un polígono 3D
export function poli(g, cam, pts) {
  const P = pts.map((p) => k.proyecta(cam, p));
  if (P.some((p) => !p)) return null;
  g.beginPath(); g.moveTo(P[0].x, P[0].y); for (let i = 1; i < P.length; i++) g.lineTo(P[i].x, P[i].y); g.closePath();
  return P;
}

// ---------------------------------------------------------------- la cubierta en 3D
// El barco va a lo largo de z (popa z=0, proa z=30), x de -3.6 a 3.6, la cubierta en y=0. Mástiles en z=13 (mayor) y
// z=23 (trinquete). Timón en z=2. Escotilla en z=16-18. Puerta de la caseta (camarotes) en z=7, de cara a proa.
// o: { luz (luna 0..1), linterna (0..1), puerta (0..1 abierta), timon (ángulo), extra: [{ z, dibuja }], rayo }
export function cubierta(g, cam, t, o = {}) {
  const { linterna = 0.8, puerta = 0, timon = 0, extra = [], rayo = 0, horiz = null, rol = 0, roto = 0.6, bote: conBote = false } = o;
  // cielo y mar: el horizonte sale de la cámara
  const hz = k.proyecta(cam, [cam.p[0], 0.4 + Math.sin(rol) * 0, cam.p[2] + 400]);
  const hy = horiz ?? (hz ? hz.y : 900);
  g.save();
  g.translate(540, 960); g.rotate(rol); g.translate(-540, -960);
  cielo(g, t, { horiz: hy, luna: [300, hy - 640], rayo, desliza: cam.p[2] * 20 });
  mar(g, t, { horiz: hy, bravo: 0.5, lunaX: 300, rayo });
  niebla(g, t, { y: hy - 40, al: 0.7, vel: 18 });
  const cosas = [];
  const madera = (a, b, c, d, z, base) => cosas.push({ z, dibuja: () => { const P = poli(g, cam, [a, b, c, d]); if (P) { g.fillStyle = base; g.fill(); } } });
  // tablas de la cubierta (de lejos a cerca): franjas
  for (let z = 0; z < 31; z += 1.5) {
    cosas.push({ z: 1e5 - z, dibuja: () => {
      const P = poli(g, cam, [[-3.6, 0, z], [3.6, 0, z], [3.6, 0, z + 1.5], [-3.6, 0, z + 1.5]]);
      if (!P) return;
      const l = 0.35 + 0.25 * Math.sin(z * 3.1);
      g.fillStyle = `rgb(${Math.round(48 + 30 * l)},${Math.round(40 + 24 * l)},${Math.round(32 + 18 * l)})`; g.fill();
      g.save(); g.clip(); g.strokeStyle = "rgba(0,0,0,0.35)"; g.lineWidth = 1.2;
      for (let x = -3.6; x <= 3.6; x += 0.3) { const a = k.proyecta(cam, [x, 0, z]), b = k.proyecta(cam, [x, 0, z + 1.5]); if (a && b) { g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); } }
      g.restore();
    } });
  }
  // borda a cada lado (la pared baja) y su barandilla
  for (const lado of [-1, 1]) for (let z = 0; z < 31; z += 2) {
    const x = lado * 3.6;
    const zc = k.proyecta(cam, [x, 0.5, z + 1]);
    cosas.push({ z: zc ? zc.z : 0, dibuja: () => {
      const P = poli(g, cam, [[x, 0, z], [x, 1.05, z], [x, 1.05, z + 2], [x, 0, z + 2]]);
      if (!P) return;
      g.fillStyle = lado < 0 ? "#2b211a" : "#1a140f"; g.fill();
      g.strokeStyle = "rgba(160,150,135,0.35)"; g.lineWidth = 2.5;
      const a = k.proyecta(cam, [x, 1.05, z]), b = k.proyecta(cam, [x, 1.05, z + 2]);
      if (a && b) { g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); }
    } });
  }
  // mástiles
  for (const [zm, r] of [[13, 0.24], [23, 0.22]]) {
    const c = k.proyecta(cam, [0, 0, zm]);
    if (!c) continue;
    cosas.push({ z: c.z, dibuja: () => {
      const a = k.proyecta(cam, [0, 0, zm]), b = k.proyecta(cam, [0, 30, zm]);
      if (!a || !b) return;
      const w0 = k.F * r / a.z, w1 = k.F * r * 0.5 / Math.max(1, b.z);
      const gr = g.createLinearGradient(a.x - w0, 0, a.x + w0, 0);
      gr.addColorStop(0, "#5a4636"); gr.addColorStop(0.5, "#2a2018"); gr.addColorStop(1, "#0e0a08");
      g.fillStyle = gr; g.beginPath(); g.moveTo(a.x - w0, a.y); g.lineTo(a.x + w0, a.y); g.lineTo(b.x + w1, b.y); g.lineTo(b.x - w1, b.y); g.closePath(); g.fill();
      // vela en lo alto, rota y suelta
      const v1 = k.proyecta(cam, [-5, 9, zm]), v2 = k.proyecta(cam, [5, 9, zm]), v3 = k.proyecta(cam, [5.5, 3.5, zm + 0.8]), v4 = k.proyecta(cam, [-5.5, 3.5, zm + 0.8]);
      if (v1 && v2 && v3 && v4) {
        g.beginPath(); g.moveTo(v1.x, v1.y); g.lineTo(v2.x, v2.y);
        const n = 10, az = azar(zm);
        for (let i = 0; i <= n; i++) { const u = i / n, x = mez(v3.x, v4.x, u), y = mez(v3.y, v4.y, u) - Math.sin(t * 4 + i) * 8 - roto * az() * 120 * (az() < 0.5 ? 1 : 0); g.lineTo(x, y); }
        g.closePath();
        const gv = g.createLinearGradient(0, v1.y, 0, v3.y); gv.addColorStop(0, "rgba(120,132,132,0.97)"); gv.addColorStop(1, "rgba(50,58,62,0.97)");
        g.fillStyle = gv; g.fill();
        g.strokeStyle = "rgba(20,20,22,0.9)"; g.lineWidth = Math.max(2, k.F * 0.12 / v1.z); g.beginPath(); g.moveTo(v1.x, v1.y); g.lineTo(v2.x, v2.y); g.stroke();
      }
      // jarcia hacia la borda
      g.strokeStyle = "rgba(10,10,12,0.7)"; g.lineWidth = 1.5;
      for (const dz of [-1.2, 0, 1.2]) for (const lado of [-1, 1]) { const p = k.proyecta(cam, [lado * 3.6, 1.05, zm + dz]); if (p) { g.beginPath(); g.moveTo(b.x, b.y); g.lineTo(p.x, p.y); g.stroke(); } }
      // linterna en el mayor
      if (zm === 13 && linterna > 0.01) {
        const sw = Math.sin(t * 1.6) * 0.18;
        const L = k.proyecta(cam, [0.35 + sw, 2.2, zm - 0.3]);
        if (L) {
          const s = k.F / L.z;
          g.save(); g.globalCompositeOperation = "lighter";
          const h = g.createRadialGradient(L.x, L.y, 0, L.x, L.y, s * 4);
          h.addColorStop(0, `rgba(255,185,95,${0.5 * linterna})`); h.addColorStop(1, "rgba(255,140,50,0)");
          g.fillStyle = h; g.fillRect(L.x - s * 4, L.y - s * 4, s * 8, s * 8); g.restore();
          g.fillStyle = `rgba(255,225,160,${linterna})`; k.redondo(g, L.x - s * 0.13, L.y - s * 0.2, s * 0.26, s * 0.4, s * 0.05); g.fill();
          g.strokeStyle = "#111"; g.lineWidth = s * 0.03; g.strokeRect(L.x - s * 0.13, L.y - s * 0.2, s * 0.26, s * 0.4);
        }
      }
    } });
  }
  // la caseta de los camarotes, de z=4 a z=9, x de -2.2 a 2.2, alto 2.1; puerta en la cara de proa (z=9)
  {
    const c = k.proyecta(cam, [0, 1, 6.5]);
    if (c) cosas.push({ z: c.z, dibuja: () => {
      const caras = [
        [[[-2.2, 2.0, 4], [2.2, 2.0, 4], [2.2, 2.0, 9], [-2.2, 2.0, 9]], "#3a2e24"],
        [[[-2.2, 0, 4], [-2.2, 0, 9], [-2.2, 2.0, 9], [-2.2, 2.0, 4]], "#241b14"],
        [[[2.2, 0, 4], [2.2, 0, 9], [2.2, 2.0, 9], [2.2, 2.0, 4]], "#16110c"],
        [[[-2.2, 0, 4], [2.2, 0, 4], [2.2, 2.0, 4], [-2.2, 2.0, 4]], "#2c2118"],
      ];
      for (const [pts, col] of caras) {
        const P = poli(g, cam, pts); if (!P) continue;
        g.fillStyle = col; g.fill(); g.strokeStyle = "rgba(150,130,105,0.35)"; g.lineWidth = 2; g.stroke();
        // tablas horizontales
        if (pts[0][1] !== pts[2][1]) {
          g.save(); g.clip(); g.strokeStyle = "rgba(0,0,0,0.4)"; g.lineWidth = 2;
          for (let yy = 0.25; yy < 2; yy += 0.25) { const a = k.proyecta(cam, [pts[0][0], yy, pts[0][2]]), b = k.proyecta(cam, [pts[1][0], yy, pts[1][2]]); if (a && b) { g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); } }
          g.restore();
        }
      }
      // el hueco de la puerta (oscuro, con algo de luz cálida dentro si está abierta)
      const P = poli(g, cam, [[-0.55, 0, 3.99], [0.55, 0, 3.99], [0.55, 1.85, 3.99], [-0.55, 1.85, 3.99]]);
      if (P) {
        const gr = g.createLinearGradient(0, P[2].y, 0, P[0].y);
        gr.addColorStop(0, `rgba(60,40,22,1)`); gr.addColorStop(1, `rgba(${20 + 90 * puerta * linterna},${12 + 55 * puerta * linterna},6,1)`);
        g.fillStyle = gr; g.fill();
        // la hoja de la puerta, que gira hacia fuera
        const ang = puerta * 1.6;
        const bx = -0.55 + Math.cos(ang) * 1.1, bz = 3.99 - Math.sin(ang) * 1.1;
        const Q = poli(g, cam, [[-0.55, 0, 3.99], [bx, 0, bz], [bx, 1.85, bz], [-0.55, 1.85, 3.99]]);
        if (Q) { g.fillStyle = "#2a1e14"; g.fill(); g.strokeStyle = "rgba(140,120,95,0.4)"; g.lineWidth = 2; g.stroke(); }
      }
    } });
  }
  // la escotilla de la bodega
  {
    const c = k.proyecta(cam, [0, 0.4, 17]);
    if (c) cosas.push({ z: c.z, dibuja: () => {
      const P = poli(g, cam, [[-1.3, 0.45, 16], [1.3, 0.45, 16], [1.3, 0.45, 18.2], [-1.3, 0.45, 18.2]]);
      if (P) { g.fillStyle = "#3a2c20"; g.fill(); g.strokeStyle = "rgba(0,0,0,0.6)"; g.lineWidth = 2; g.stroke(); }
      const Q = poli(g, cam, [[-1.3, 0, 16], [1.3, 0, 16], [1.3, 0.45, 16], [-1.3, 0.45, 16]]);
      if (Q) { g.fillStyle = "#1e160f"; g.fill(); }
    } });
  }
  // el timón (rueda) en z=2.2, de cara a proa
  {
    const c = k.proyecta(cam, [0, 1.3, 2.2]);
    if (c) cosas.push({ z: c.z, dibuja: () => {
      const base = poli(g, cam, [[-0.15, 0, 2.3], [0.15, 0, 2.3], [0.15, 1.2, 2.3], [-0.15, 1.2, 2.3]]);
      if (base) { g.fillStyle = "#1a120c"; g.fill(); }
      const C = k.proyecta(cam, [0, 1.4, 2.2]);
      if (!C) return;
      const R = k.F * 0.75 / C.z;
      g.save(); g.translate(C.x, C.y); g.strokeStyle = "#2a1c12"; g.lineWidth = R * 0.12;
      g.beginPath(); g.arc(0, 0, R, 0, Math.PI * 1.98); g.stroke();
      g.strokeStyle = "rgba(170,150,120,0.35)"; g.lineWidth = R * 0.03; g.beginPath(); g.arc(0, 0, R * 1.04, Math.PI * 1.1, Math.PI * 1.6); g.stroke();
      g.strokeStyle = "#24180f"; g.lineWidth = R * 0.07; g.lineCap = "round";
      for (let i = 0; i < 8; i++) { const a = timon + (i * Math.PI) / 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * R * 1.32, Math.sin(a) * R * 1.32); g.stroke(); }
      g.fillStyle = "#3a2818"; g.beginPath(); g.arc(0, 0, R * 0.16, 0, Math.PI * 2); g.fill();
      g.restore();
    } });
  }
  if (conBote) {
    const c = k.proyecta(cam, [0, 0.8, 15]);
    if (c) cosas.push({ z: c.z - 0.5, dibuja: () => { const p = k.proyecta(cam, [0, 0.9, 15]); if (p) bote(g, p.x, p.y, k.F * 5 / p.z, { luz: 0.4 }); } });
  }
  for (const e of extra) cosas.push(e);
  k.deLejosACerca(cosas);
  g.restore();
}

// ---------------------------------------------------------------- un título de época sobre la imagen
export function rotulo(g, x, y, texto, al = 1, tam = 120, color = "235,225,200") {
  if (al <= 0.01) return;
  fuente();
  g.save(); g.globalAlpha *= al; g.font = `${tam}px SofiaXC`; g.textAlign = "center"; g.textBaseline = "middle";
  g.shadowColor = "rgba(0,0,0,0.85)"; g.shadowBlur = 30; g.fillStyle = `rgb(${color})`;
  g.fillText(texto, x, y); g.restore();
}

// ---------------------------------------------------------------- el acabado de película
export function acabado(g, t, { vineta = 0.8, grano = 0.08, velo = 0.5, frio = 0.18, destello = 0 } = {}) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
  if (frio > 0) { g.globalCompositeOperation = "soft-light"; g.fillStyle = `rgba(40,90,110,${frio})`; g.fillRect(0, 0, W, H); g.globalCompositeOperation = "source-over"; }
  const vg = g.createRadialGradient(540, 1000, 420, 540, 1000, 1250);
  vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, `rgba(0,0,0,${vineta})`);
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
  if (velo > 0) {
    const vv = g.createLinearGradient(0, 150, 0, 720);
    vv.addColorStop(0, `rgba(2,4,6,${velo})`); vv.addColorStop(0.6, `rgba(2,4,6,${velo * 0.6})`); vv.addColorStop(1, "rgba(2,4,6,0)");
    g.fillStyle = vv; g.fillRect(0, 0, W, 720);
  }
  const f = Math.floor(t * 12), az = azar(1000 + f);
  g.globalCompositeOperation = "overlay"; g.globalAlpha = grano;
  g.drawImage(k.red, -az() * 300, -az() * 300, 1500, 2400);
  if (destello > 0.01) { g.globalCompositeOperation = "lighter"; g.globalAlpha = destello; g.fillStyle = "rgb(200,215,255)"; g.fillRect(0, 0, W, H); }
  g.restore();
}

// ---------------------------------------------------------------- la ciudad en el horizonte (Nueva York, 1872)
const AZC = azar(1872 + 5);
const CIUDAD = [];
{ let x = -200; while (x < 2400) { const w = 20 + AZC() * 60, h = 20 + AZC() * 90, aguja = AZC() < 0.12; CIUDAD.push({ x, w, h, aguja, v: Array.from({ length: 6 }, () => AZC() < 0.35) }); x += w + AZC() * 6; } }
export function ciudad(g, horiz, desliza = 0, luz = 1) {
  for (const b of CIUDAD) {
    const x = b.x - desliza; if (x > W + 50 || x + b.w < -50) continue;
    g.fillStyle = "#120c0b"; g.fillRect(x, horiz - b.h, b.w, b.h + 2);
    if (b.aguja) { g.beginPath(); g.moveTo(x + b.w * 0.3, horiz - b.h); g.lineTo(x + b.w / 2, horiz - b.h - 90); g.lineTo(x + b.w * 0.7, horiz - b.h); g.fill(); }
    b.v.forEach((on, i) => { if (!on) return; g.fillStyle = `rgba(255,190,110,${0.75 * luz})`; g.fillRect(x + 5 + (i % 3) * (b.w / 3.3), horiz - b.h + 10 + Math.floor(i / 3) * 18, 4, 6); });
  }
}

// ---------------------------------------------------------------- una lámpara de aceite colgada (x, y: el cristal)
export function lampara(g, x, y, s, t, al = 1, balanceo = 0.12) {
  const a = Math.sin(t * 1.7) * balanceo;
  const lx = x + Math.sin(a) * s * 1.2, ly = y - (1 - Math.cos(a)) * s * 1.2;
  g.save(); g.globalCompositeOperation = "lighter";
  const h = g.createRadialGradient(lx, ly, 0, lx, ly, s * 7);
  h.addColorStop(0, `rgba(255,190,100,${0.55 * al})`); h.addColorStop(0.4, `rgba(255,150,60,${0.18 * al})`); h.addColorStop(1, "rgba(255,120,40,0)");
  g.fillStyle = h; g.fillRect(lx - s * 7, ly - s * 7, s * 14, s * 14); g.restore();
  g.strokeStyle = "#0c0a08"; g.lineWidth = s * 0.05; g.beginPath(); g.moveTo(x, y - s * 1.6); g.lineTo(lx, ly - s * 0.4); g.stroke();
  g.fillStyle = "#16110c"; g.fillRect(lx - s * 0.3, ly - s * 0.45, s * 0.6, s * 0.12); g.fillRect(lx - s * 0.32, ly + s * 0.35, s * 0.64, s * 0.14);
  const gr = g.createRadialGradient(lx, ly, 0, lx, ly, s * 0.35);
  gr.addColorStop(0, `rgba(255,245,210,${al})`); gr.addColorStop(1, `rgba(255,170,70,${0.8 * al})`);
  g.fillStyle = gr; k.redondo(g, lx - s * 0.25, ly - s * 0.33, s * 0.5, s * 0.68, s * 0.12); g.fill();
  return [lx, ly];
}

// ---------------------------------------------------------------- un cuarto de madera (camarote, bodega, despacho)
// luz: [x, y] de la lámpara; calor: 0..1.
export function cuarto(g, t, { luz = [540, 700], calor = 1, suelo = 1350, tono = "52,36,24" } = {}) {
  const [lx, ly] = luz;
  g.fillStyle = "#070504"; g.fillRect(0, 0, W, H);
  // paredes de tablas
  const gr = g.createRadialGradient(lx, ly, 50, lx, ly, 1300);
  gr.addColorStop(0, `rgba(${tono},1)`); gr.addColorStop(1, "rgba(8,6,5,1)");
  g.fillStyle = gr; g.fillRect(0, 0, W, suelo);
  g.strokeStyle = "rgba(0,0,0,0.5)"; g.lineWidth = 3;
  for (let y = 40; y < suelo; y += 70) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  const az = azar(3); g.lineWidth = 2;
  for (let y = 40; y < suelo; y += 70) for (let i = 0; i < 2; i++) { const x = az() * W; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 70); g.stroke(); }
  // vigas
  g.fillStyle = "rgba(10,7,5,0.9)"; for (const x of [80, 1000]) g.fillRect(x - 30, 0, 60, suelo);
  // suelo
  const gs = g.createLinearGradient(0, suelo, 0, H);
  gs.addColorStop(0, `rgba(${tono},0.9)`); gs.addColorStop(1, "#050403");
  g.fillStyle = gs; g.fillRect(0, suelo, W, H - suelo);
  g.strokeStyle = "rgba(0,0,0,0.45)"; g.lineWidth = 2;
  for (let i = -12; i <= 12; i++) { g.beginPath(); g.moveTo(540 + i * 50, suelo); g.lineTo(540 + i * 260, H); g.stroke(); }
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.45; g.drawImage(k.red, 0, 0, W, H); g.restore();
  g.save(); g.globalCompositeOperation = "lighter";
  const h = g.createRadialGradient(lx, ly, 0, lx, ly, 900);
  h.addColorStop(0, `rgba(255,170,80,${0.22 * calor})`); h.addColorStop(1, "rgba(255,120,40,0)");
  g.fillStyle = h; g.fillRect(0, 0, W, H); g.restore();
}

// ---------------------------------------------------------------- contorno a rayas de algo que falta
export function contornoFalta(g, dibujaCamino, al = 1, t = 0) {
  if (al <= 0.01) return;
  g.save(); g.globalAlpha *= al; g.setLineDash([18, 14]); g.lineDashOffset = -t * 30;
  dibujaCamino(); g.strokeStyle = "rgba(255,80,70,0.95)"; g.lineWidth = 6; g.shadowColor = "rgba(255,60,50,0.9)"; g.shadowBlur = 18; g.stroke();
  g.restore();
}
