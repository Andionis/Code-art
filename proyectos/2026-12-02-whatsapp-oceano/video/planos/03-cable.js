// «Y esa luz viaja por un hilo de vidrio tan fino como un pelo. Ese hilo va dentro de un cable del grosor de una
// manguera, tirado en el fondo del océano.»
// Un solo viaje de cámara (2D, de lado), alejándose: se sale del fogonazo verde del plano 02.
// - «Y esa luz»: los pulsos corren dentro de un hilo de vidrio que cruza la pantalla, rebotando por dentro.
// - «pelo»: un pelo llega a su lado: igual de fino.
// - «Ese hilo va dentro»: el pelo se va y la cámara se aleja: el hilo es uno de doce dentro de un tubo, y alrededor,
//   las capas del cable cortadas en escalón (alambres de acero, cobre, plástico).
// - «cable»: las capas se cierran una tras otra; «manguera»: una manguera verde llega arriba, igual de gruesa.
// - «tirado en el fondo del océano»: la cámara se aleja más: el cable en la arena del fondo, con peces y rayos de luz.
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { velo, VERDE } from "../mundo.js";

const f4 = v.frase(4), f5 = v.frase(5);
export const desde = (vz) => vz.frase(4).inicio;
const { suave: su, tramo: tr, mez, azar, pulso, claves } = k;
const T4 = f4.inicio, Thilo = f4.t("hilo"), Tfino = f4.t("fino"), Tpelo = f4.t("pelo");
const T5 = f5.inicio, Tdentro = f5.t("dentro"), Tcable = f5.t("cable"), Tmang = f5.t("manguera"), Ttir = f5.t("tirado"), Tfon = f5.t("fondo"), Toce = f5.t("oceano"), Tfin = v.frase(6).inicio;

// medidas del mundo (1 unidad = 1 µm): la fibra, 125; el cable, 20 mm
const FIB = 125, PELO = 110, R_TUBO = 2200, R_ACERO = 6000, R_COBRE = 6800, R_CABLE = 10000;
const Y_MANG = -26000, Y_ARENA = R_CABLE;

// la cámara: zoom Z (px por unidad), centro (cx, cy)
const Zc = claves([[T4, 4.2], [Thilo, 3.5], [Tpelo, 3.05], [T5 + 0.1, 2.95], [Tcable - 0.05, 0.036], [Tmang - 0.25, 0.032], [Tmang + 0.45, 0.019], [Ttir, 0.018], [Toce + 0.25, 0.0092], [Tfin, 0.009]].map(([a, b]) => [a, Math.log(b)]));
const CX = claves([[T4, 0], [T5 + 0.1, 0], [Tcable - 0.05, -4200], [Tmang - 0.25, -4500], [Ttir, -4500], [Toce + 0.25, 0], [Tfin, 0]]);
const CY = claves([[T4, 85], [T5 + 0.1, 85], [Tcable - 0.05, 0], [Tmang - 0.25, 0], [Tmang + 0.45, -11000], [Ttir, -11000], [Toce + 0.25, -27000], [Tfin, -27000]]);
const camara = (t) => ({ Z: Math.exp(Zc(t)), cx: CX(t), cy: CY(t) });
const vista = (g, c) => g.setTransform(c.Z, 0, 0, c.Z, 540 - c.cx * c.Z, 1000 - c.cy * c.Z);
const pantalla = (c, x, y) => [540 + (x - c.cx) * c.Z, 1000 + (y - c.cy) * c.Z];

// dónde acaba cada capa por la izquierda (lo de la derecha, cortado): se cierran en «cable»
const cierra = (t, i) => su(tr(t, Tcable - 0.1 + i * 0.16, Tcable + 0.45 + i * 0.16));
const corteDe = (t) => [mez(-5200, 90000, cierra(t, 0)), mez(-7600, 90000, cierra(t, 1)), mez(-9700, 90000, cierra(t, 2)), mez(-12000, 90000, cierra(t, 3))];

// los otros once hilos del tubo, con sus colores
const COLORES_FIB = ["#3d7bff", "#ff8a1f", "#25c26b", "#a0683a", "#9aa3ad", "#f4f4f4", "#e8333a", "#222", "#f2d22e", "#a24bd6", "#ff6fae", "#2fd0d8"];
const HILOS = COLORES_FIB.map((c, i) => ({ c, y: i === 0 ? 0 : ((i % 2 ? 1 : -1) * Math.ceil(i / 2) * 340) }));

// partículas que flotan en el agua: un «campo infinito» que se aleja con el zoom
const azP = azar(6262);
const MOTAS = Array.from({ length: 160 }, () => ({ a: azP() * 6.2832, l: azP(), s: 1 + azP() * 2.5, b: 0.2 + azP() * 0.5 }));
function motas(g, c, t) {
  const lz = Math.log(c.Z) / Math.log(8);
  g.save(); g.globalCompositeOperation = "lighter";
  for (const m of MOTAS) {
    const f = (((m.l + lz) % 1) + 1) % 1, r = 60 * Math.pow(8, f) * 1.3, x = 540 + Math.cos(m.a + t * 0.05) * r, y = 1000 + Math.sin(m.a + t * 0.05) * r;
    const al = m.b * Math.sin(f * Math.PI);
    if (x < -10 || x > 1090 || y < -10 || y > 1930) continue;
    g.fillStyle = `rgba(190,230,255,${al})`; g.beginPath(); g.arc(x, y, m.s * (0.5 + f), 0, 6.2832); g.fill();
  }
  g.restore();
}

// un cilindro de lado, de x0 a x1, centrado en y con radio r: degradado de luz de arriba
function cilindro(g, x0, x1, y, r, stops) {
  const gr = g.createLinearGradient(0, y - r, 0, y + r);
  stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c));
  g.fillStyle = gr; g.fillRect(x0, y - r, x1 - x0, 2 * r);
}

// el fondo de arena
const azA = azar(7373);
const PIEDRAS = Array.from({ length: 14 }, () => ({ x: (azA() - 0.5) * 1.6e5, y: azA() * 40000, r: 1200 + azA() * 3500, c: azA() }));
function arena(g, c, t) {
  const Z = c.Z, yA = Y_ARENA;
  const gr = g.createLinearGradient(0, yA, 0, yA + 300000);
  gr.addColorStop(0, "#c9b27a"); gr.addColorStop(0.15, "#8f7d55"); gr.addColorStop(1, "#2b2a2a");
  g.fillStyle = gr; g.fillRect(c.cx - 2e6, yA, 4e6, 400000);
  g.save(); g.beginPath(); g.rect(c.cx - 2e6, yA, 4e6, 400000); g.clip();
  g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.45;
  g.drawImage(k.manchas, c.cx - 600 / Z, yA, 1200 / Z, 900 / Z);
  g.globalAlpha = 0.3; g.drawImage(k.red, c.cx - 600 / Z, yA, 1200 / Z, 900 / Z);
  g.restore();
  // ondas en la arena
  g.save(); g.strokeStyle = "rgba(255,240,200,0.25)"; g.lineWidth = 2 / Z;
  for (let i = 1; i < 9; i++) { const yy = yA + i * i * 2500; g.beginPath(); for (let x = c.cx - 700 / Z; x < c.cx + 700 / Z; x += 40 / Z) { const y2 = yy + Math.sin(x / 9000 + i) * 1200; x === c.cx - 700 / Z ? g.moveTo(x, y2) : g.lineTo(x, y2); } g.stroke(); }
  g.restore();
  for (const p of PIEDRAS) { const y = yA + p.y * (p.y / 40000) + p.r * 0.3; const pg = g.createRadialGradient(p.x - p.r * 0.3, y - p.r * 0.4, p.r * 0.1, p.x, y, p.r); pg.addColorStop(0, p.c < 0.5 ? "#a9a49a" : "#c7b48c"); pg.addColorStop(1, p.c < 0.5 ? "#3e3b37" : "#6a583c"); g.fillStyle = pg; g.beginPath(); g.ellipse(p.x, y, p.r, p.r * 0.35, 0, 0, 6.2832); g.fill(); }
}

// un pez de lado (mira a la derecha si dir > 0), de largo L px, en pantalla
export function pez(g, x, y, L, dir, t, fase) {
  g.save(); g.translate(x, y); g.scale(dir, 1);
  const cola = Math.sin(t * 9 + fase) * 0.25;
  const gr = g.createLinearGradient(0, -L * 0.2, 0, L * 0.2); gr.addColorStop(0, "#5f88a8"); gr.addColorStop(0.5, "#cfe3f0"); gr.addColorStop(1, "#8fa9bd");
  g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, L * 0.42, L * 0.15, 0, 0, 6.2832); g.fill();
  g.beginPath(); g.moveTo(-L * 0.36, 0); g.lineTo(-L * 0.58, -L * (0.14 + cola * 0.3)); g.lineTo(-L * 0.55, L * (0.14 - cola * 0.3)); g.closePath(); g.fill();
  g.fillStyle = "#10202c"; g.beginPath(); g.arc(L * 0.28, -L * 0.03, L * 0.025, 0, 6.2832); g.fill();
  g.restore();
}
const PECES = [[0.15, 0.32, 1, 90], [0.8, 0.25, -1, 70], [0.45, 0.6, 1, 120], [0.95, 0.55, -1, 60], [0.3, 0.45, -1, 80]];

// el pelo: un cilindro castaño con sus escamas
function pelo(g, x0, x1, y, al) {
  if (al <= 0.01) return;
  g.save(); g.globalAlpha *= al;
  cilindro(g, x0, x1, y, PELO / 2, ["#1a0d06", "#4a2a16", "#7d5235", "#3a2010", "#120803"]);
  g.strokeStyle = "rgba(30,15,5,0.55)"; g.lineWidth = 3;
  for (let x = Math.ceil(x0 / 70) * 70; x < x1; x += 70) { g.beginPath(); g.moveTo(x, y - PELO / 2); g.quadraticCurveTo(x + 30, y, x + 6, y + PELO / 2); g.stroke(); }
  g.restore();
}

// la fibra de vidrio (la nuestra, con la luz corriendo dentro)
function fibra(g, c, t, y, x0, x1, nuestra, color) {
  const r = FIB / 2, Z = c.Z;
  if (nuestra) {
    if (r * Z < 3) { g.fillStyle = `rgba(${VERDE},0.9)`; g.fillRect(x0, y - 1.5 / Z, x1 - x0, 3 / Z); return; }
    cilindro(g, x0, x1, y, r, ["rgba(200,240,255,0.55)", "rgba(120,200,230,0.25)", "rgba(150,230,255,0.18)", "rgba(80,160,200,0.35)", "rgba(200,240,255,0.6)"]);
    g.fillStyle = "rgba(255,255,255,0.75)"; g.fillRect(x0, y - r * 0.72, x1 - x0, r * 0.12);
    // el núcleo, y los pulsos de luz corriendo por él (con su rebote, suave)
    g.fillStyle = "rgba(190,255,215,0.18)"; g.fillRect(x0, y - r * 0.16, x1 - x0, r * 0.32);
    g.save(); g.globalCompositeOperation = "lighter";
    const per = 520, desp = (t - T4) * 1100;
    for (let n = Math.floor((x0 - desp) / per) - 1; n * per + desp < x1 + per; n++) {
      const xc = n * per + desp, L = (Math.abs(n) % 3 === 1) ? 110 : 260;
      // el rebote: una línea fina en zigzag por detrás
      g.strokeStyle = `rgba(${VERDE},0.35)`; g.lineWidth = Math.max(r * 0.035, 1 / Z);
      g.beginPath(); for (let s2 = 0; s2 <= 1; s2 += 0.05) { const xx = xc - L * 1.6 + s2 * L * 1.6, yy = y + r * 0.7 * Math.sin((xx / 110) * Math.PI); s2 === 0 ? g.moveTo(xx, yy) : g.lineTo(xx, yy); } g.stroke();
      // el pulso: un trazo de luz alargado
      const pg = g.createLinearGradient(xc - L, 0, xc + 8, 0);
      pg.addColorStop(0, `rgba(${VERDE},0)`); pg.addColorStop(0.7, `rgba(${VERDE},0.9)`); pg.addColorStop(1, "rgba(235,255,240,1)");
      g.fillStyle = pg; g.beginPath(); g.ellipse(xc - L / 2, y, L / 2, Math.max(r * 0.22, 1.5 / Z), 0, 0, 6.2832); g.fill();
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const P = pantalla(c, xc, y); k.brillo(g, P[0], P[1], Math.max(30, r * 4 * Z), VERDE, 0.6); g.restore();
    }
    g.restore();
    g.strokeStyle = "rgba(220,250,255,0.8)"; g.lineWidth = Math.max(1, 3 / Z); g.strokeRect(x0, y - r, x1 - x0, 2 * r);
  } else {
    const rr = Math.max(r * 1.6, 0.8 / Z);
    cilindro(g, x0, x1, y, rr, ["#000", color, "#fff", color, "#000"].map((q, i) => (i === 2 ? "rgba(255,255,255,0.8)" : q)));
  }
}

export const momentos = { pelo: Tpelo, cierra: Tcable, manguera: Tmang, fondo: Tfon };

export function dibuja(g, t) {
  const c = camara(t), Z = c.Z;
  // el agua
  const prof = su(tr(t, Ttir, Toce + 0.25));
  const fg = g.createLinearGradient(0, 0, 0, 1920);
  fg.addColorStop(0, k.mezColor("#0b3a66", "#1d6fa8", prof)); fg.addColorStop(1, k.mezColor("#020d1e", "#06223f", prof));
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  if (prof > 0) { g.save(); g.globalAlpha = prof; k.rayos(g, t, 1700, 0.9, 7, "190,235,255"); g.restore(); }
  motas(g, c, t);

  const x0 = c.cx - 700 / Z, x1 = c.cx + 700 / Z;
  vista(g, c);
  const alA = su(tr(t, Ttir - 0.4, Ttir + 0.4));
  if (alA > 0) { g.save(); g.globalAlpha *= alA; arena(g, c, t); g.restore(); }
  const [cT, cA, cC, cJ] = corteDe(t);
  // de dentro a fuera: los hilos, el tubo, el acero, el cobre, el plástico (cada capa, hasta su corte)
  const otros = su(tr(t, Tdentro - 0.3, Tdentro + 0.4));
  if (otros > 0) { g.save(); g.globalAlpha *= otros; for (const h of HILOS.slice(1)) fibra(g, c, t, h.y, x0, x1, false, h.c); g.restore(); }
  // de dentro a fuera, cada capa entera (de lado tapa lo de dentro) hasta su corte
  if (Math.min(cT, x1) > x0) cilindro(g, x0, Math.min(cT, x1), 0, R_TUBO, ["#3e444a", "#c5ccd3", "#f4f6f8", "#8c949d", "#2e3338"]);
  if (Math.min(cA, x1) > x0) {
    const xa = Math.min(cA, x1);
    cilindro(g, x0, xa, 0, R_ACERO, ["#2c3036", "#9aa2ab", "#e8ecf0", "#7d858e", "#202328"]);
    g.save(); g.beginPath(); g.rect(x0, -R_ACERO, xa - x0, 2 * R_ACERO); g.clip();
    g.strokeStyle = "rgba(20,24,30,0.55)"; g.lineWidth = 220;
    for (let x = Math.floor(x0 / 1300) * 1300; x < xa + R_ACERO; x += 1300) { g.beginPath(); g.moveTo(x, -R_ACERO); g.lineTo(x - R_ACERO * 0.9, R_ACERO); g.stroke(); }
    g.restore();
  }
  if (Math.min(cC, x1) > x0) cilindro(g, x0, Math.min(cC, x1), 0, R_COBRE, ["#4a1e06", "#c0652a", "#ffc08a", "#d07434", "#3a1604"]);
  if (Math.min(cJ, x1) > x0) {
    const xj = Math.min(cJ, x1);
    cilindro(g, x0, xj, 0, R_CABLE, ["#05070a", "#2b323d", "#5a6473", "#1c2129", "#030405"]);
    g.save(); g.beginPath(); g.rect(x0, -R_CABLE, xj - x0, 2 * R_CABLE); g.clip(); g.globalCompositeOperation = "multiply"; g.globalAlpha *= 0.25; g.drawImage(k.red, x0, -R_CABLE, Math.max(1, xj - x0), 2 * R_CABLE); g.restore();
    g.fillStyle = "rgba(255,255,255,0.22)"; g.fillRect(x0, -R_CABLE * 0.55, xj - x0, R_CABLE * 0.08);
  }
  // los cortes en escalón: cada capa termina en un borde claro
  for (const [cx, r] of [[cT, R_TUBO], [cA, R_ACERO], [cC, R_COBRE], [cJ, R_CABLE]]) if (cx > x0 && cx < x1) { g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(cx - 2 / Z, -r, 4 / Z, 2 * r); }
  // nuestro hilo, encima (en el centro del cable, visible mientras el tubo no lo tapa)
  const xf0 = Math.max(x0, cT);
  if (xf0 < x1) fibra(g, c, t, 0, xf0, x1, true);
  // cerrado: un brillo verde que corre por dentro del cable
  const cerrado = cierra(t, 3);
  if (cerrado > 0.5) { const [sx, sy] = [c.cx + (((t * 2.2) % 1.6) - 0.8) * 1400 / Z, 0]; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const P = pantalla(c, sx, sy); k.brillo(g, P[0], P[1], Math.max(120, R_CABLE * 3 * Z), VERDE, 0.35 * (cerrado - 0.5) * 2); g.restore(); vista(g, c); }

  // el pelo: llega en «pelo» por debajo del hilo; se va al alejarse
  const pl = su(tr(t, Tpelo - 0.45, Tpelo + 0.1)), pa = 1 - su(tr(t, T5, T5 + 0.35));
  if (pl > 0 && pa > 0) pelo(g, mez(c.cx - 1400, c.cx - 700 / Z, pl), mez(c.cx - 700, c.cx + 700 / Z, pl), 175, pa);

  // la manguera: llega arriba en «manguera», igual de gruesa; se va al alejarse
  const ml = k.entra(tr(t, Tmang - 0.35, Tmang + 0.2)), ma = 1 - su(tr(t, Ttir + 0.1, Ttir + 0.6));
  if (ml > 0 && ma > 0) {
    g.save(); g.globalAlpha *= ma;
    const xm0 = mez(c.cx + 800 / Z, c.cx - 700 / Z, ml);
    cilindro(g, xm0, x1, Y_MANG - 3000 * (1 - ma), R_CABLE, ["#0d4a17", "#3fbf4d", "#b8ffb0", "#2c9a3a", "#0a3511"]);
    g.strokeStyle = "rgba(0,40,8,0.35)"; g.lineWidth = 900;
    for (let x = Math.floor(xm0 / 4000) * 4000; x < x1; x += 4000) if (x > xm0) { g.beginPath(); g.moveTo(x, Y_MANG - R_CABLE); g.lineTo(x, Y_MANG + R_CABLE); g.stroke(); }
    g.restore();
  }
  g.setTransform(1, 0, 0, 1, 0, 0);
  // peces en el fondo, al alejarse
  if (prof > 0.3) for (const [fx, fy, dir, L] of PECES) { const x = ((fx * 1300 + dir * (t - Ttir) * 90) % 1300 + 1300) % 1300 - 110; pez(g, x, 620 + fy * 1000, L, dir, t, fx * 9); }
  // la salida del fogonazo del plano 02
  const fl = 1 - su(tr(t, T4, T4 + 0.4));
  if (fl > 0) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(150,255,190,${0.85 * fl})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  velo(g, 0.35);
  if (process.env.SIN_MARCA !== "1") marcaDeAgua(g); // SIN_MARCA=1: para la portada
}
