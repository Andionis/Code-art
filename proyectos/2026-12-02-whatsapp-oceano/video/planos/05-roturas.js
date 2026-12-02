// «¿Y qué los rompe? No los tiburones: la mayoría de las veces, las anclas y las redes de los barcos.»
// Vuelta al fondo del mar, ahora a escala de metros: el cable es una línea fina con su luz verde corriendo, tirado
// en la arena; todo lo demás es enorme a su lado.
// - «No los tiburones»: un tiburón llega, baja a mirar el cable y se va de largo.
// - «anclas»: un ancla cae con su cadena, se clava en la arena, engancha el cable, lo arrastra y lo parte (chispas;
//   la luz se para en el corte).
// - «redes»: una red de pesca barre el fondo. Todo acaba y reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { bajoAgua, velo, VERDE } from "../mundo.js";
import { pez } from "./03-cable.js";

const f9 = v.frase(9);
export const desde = (vz) => vz.frase(9).inicio;
const { suave: su, tramo: tr, mez, azar, pulso } = k;
const T9 = f9.inicio, Trom = f9.t("rompe"), Ttib = f9.t("tiburones"), Tmay = f9.t("mayoria"), Tanc = f9.t("anclas"), Tred = f9.t("redes"), Tbar = f9.t("barcos"), Tcorte = v.frase(10).inicio;
const YA = 1290; // la arena
const Tclava = Tanc + 0.05, Tparte = Tanc + 0.65;
export const momentos = { tiburon: Ttib, clava: Tclava, parte: Tparte, red: Tred };

// el tiburón, de lado, mirando a la izquierda: L px de largo
function tiburon(g, x, y, L, ang, t) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(L / 600, L / 600);
  const cola = Math.sin(t * 7) * 0.18;
  // la cola
  g.fillStyle = "#53687a";
  g.beginPath(); g.moveTo(250, -5); g.lineTo(330, -95 + cola * 60); g.lineTo(310, 0); g.lineTo(325, 60 + cola * 60); g.closePath(); g.fill();
  // la aleta de arriba y la de abajo
  g.beginPath(); g.moveTo(-10, -48); g.lineTo(40, -140); g.lineTo(80, -42); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-90, 20); g.lineTo(-30, 95); g.lineTo(-20, 25); g.closePath(); g.fill();
  // el cuerpo: gris arriba, blanco abajo
  const cg = g.createLinearGradient(0, -60, 0, 50);
  cg.addColorStop(0, "#3f5568"); cg.addColorStop(0.5, "#7d93a6"); cg.addColorStop(0.62, "#dfe7ee"); cg.addColorStop(1, "#f6f8fa");
  g.fillStyle = cg; g.beginPath();
  g.moveTo(-300, 5); g.quadraticCurveTo(-280, -45, -180, -55); g.quadraticCurveTo(60, -70, 260, -10); g.lineTo(265, 8);
  g.quadraticCurveTo(60, 50, -180, 45); g.quadraticCurveTo(-270, 38, -300, 5); g.closePath(); g.fill();
  g.save(); g.clip(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.25; g.drawImage(k.red, -320, -80, 640, 140); g.restore();
  // las agallas, el ojo, la boca
  g.strokeStyle = "rgba(40,55,70,0.7)"; g.lineWidth = 4;
  for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-150 + i * 16, -25); g.quadraticCurveTo(-145 + i * 16, 0, -152 + i * 16, 22); g.stroke(); }
  g.fillStyle = "#0b1218"; g.beginPath(); g.arc(-235, -14, 7, 0, 6.2832); g.fill();
  g.strokeStyle = "rgba(60,40,45,0.8)"; g.lineWidth = 3; g.beginPath(); g.moveTo(-275, 22); g.quadraticCurveTo(-245, 32, -215, 24); g.stroke();
  g.restore();
}
// el ancla: la punta de abajo en (x, y), alto H px, girada ang (rad)
function ancla(g, x, y, H, ang) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(H / 500, H / 500);
  const mg = g.createLinearGradient(-30, 0, 30, 0); mg.addColorStop(0, "#2a1d16"); mg.addColorStop(0.5, "#7d6a5c"); mg.addColorStop(1, "#2b221c");
  g.strokeStyle = mg; g.lineCap = "round"; g.lineWidth = 34;
  g.beginPath(); g.moveTo(0, -470); g.lineTo(0, -20); g.stroke();          // la caña
  g.lineWidth = 26; g.beginPath(); g.moveTo(-110, -400); g.lineTo(110, -400); g.stroke(); // el cepo
  g.lineWidth = 30; g.beginPath(); g.moveTo(-190, -150); g.quadraticCurveTo(-170, 10, 0, -10); g.quadraticCurveTo(170, 10, 190, -150); g.stroke(); // los brazos
  g.fillStyle = "#3a4047";
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 190, -150); g.lineTo(s * 235, -110); g.lineTo(s * 175, -215); g.closePath(); g.fill(); }
  g.lineWidth = 16; g.strokeStyle = "#4a5158"; g.beginPath(); g.arc(0, -500, 34, 0, 6.2832); g.stroke(); // la argolla
  g.restore();
}
function cadena(g, x0, y0, x1, y1) {
  const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 34);
  g.save(); g.lineWidth = 8; g.strokeStyle = "#5b636b";
  for (let i = 0; i < n; i++) { const u = i / n, x = mez(x0, x1, u), y = mez(y0, y1, u); g.beginPath(); g.ellipse(x, y, i % 2 ? 7 : 12, i % 2 ? 20 : 18, Math.atan2(x1 - x0, y1 - y0) * -1, 0, 6.2832); g.stroke(); }
  g.restore();
}
// la arena (pantalla)
const azA = azar(808);
const GRANOS = Array.from({ length: 50 }, () => ({ x: azA() * 1300 - 100, y: YA + 20 + Math.pow(azA(), 1.5) * 600, r: 6 + azA() * 26, c: azA() }));
function arena(g) {
  const gr = g.createLinearGradient(0, YA - 30, 0, 1920);
  gr.addColorStop(0, "#d2bb83"); gr.addColorStop(0.2, "#9b8558"); gr.addColorStop(1, "#3b3326");
  g.fillStyle = gr; g.beginPath(); g.moveTo(0, YA - 4); for (let x = 0; x <= 1080; x += 40) g.lineTo(x, YA - 4 + 6 * Math.sin(x / 70)); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.closePath(); g.fill();
  g.save(); g.clip(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.4; g.drawImage(k.manchas, -100, YA - 50, 1300, 800); g.restore();
  for (const p of GRANOS) { const pg = g.createRadialGradient(p.x - p.r * 0.3, p.y - p.r * 0.3, 1, p.x, p.y, p.r); pg.addColorStop(0, p.c < 0.5 ? "#b8b1a4" : "#d8c49a"); pg.addColorStop(1, p.c < 0.5 ? "#4a453e" : "#6f5c3e"); g.fillStyle = pg; g.beginPath(); g.ellipse(p.x, p.y, p.r, p.r * 0.4, 0, 0, 6.2832); g.fill(); }
}
// una nube de arena que se levanta en (x, y) u segundos después
function polvo(g, x, y, u, tam = 1) {
  if (u < 0 || u > 1.6) return;
  const az = azar(Math.round(x));
  g.save();
  for (let i = 0; i < 26; i++) { const a = -Math.PI * az(), d = (40 + 160 * az()) * tam * k.entra(Math.min(1, u * 1.4)); const r = (30 + 50 * az()) * tam * (0.6 + u); g.fillStyle = `rgba(200,180,130,${0.22 * (1 - u / 1.6)})`; g.beginPath(); g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.6, r, 0, 6.2832); g.fill(); }
  g.restore();
}
// la red de pesca: un saco de malla que barre el fondo hacia la derecha; su boca en xb
function red(g, xb, t) {
  if (xb < -900 || xb > 2000) return;
  g.save();
  const top = YA - 520, ancho = 900;
  g.beginPath(); g.moveTo(xb, YA - 6); g.lineTo(xb, top); g.quadraticCurveTo(xb - ancho * 0.6, top + 120, xb - ancho, YA - 260); g.quadraticCurveTo(xb - ancho * 0.6, YA - 40, xb, YA - 6); g.closePath();
  g.fillStyle = "rgba(40,60,50,0.25)"; g.fill(); g.clip();
  g.strokeStyle = "rgba(190,210,170,0.75)"; g.lineWidth = 3;
  for (let i = -30; i < 30; i++) { g.beginPath(); g.moveTo(xb - ancho + i * 46, YA); g.lineTo(xb - ancho + i * 46 + 520, top - 60); g.stroke(); g.beginPath(); g.moveTo(xb - ancho + i * 46, top - 60); g.lineTo(xb - ancho + i * 46 + 520, YA); g.stroke(); }
  g.restore();
  // la boca: el cable de arriba y la barra pesada de abajo, con sus flotadores
  g.save(); g.strokeStyle = "#c9b38a"; g.lineWidth = 8; g.beginPath(); g.moveTo(xb, top); g.lineTo(xb + 140, top - 520); g.stroke();
  g.lineWidth = 22; g.strokeStyle = "#2b2f33"; g.beginPath(); g.moveTo(xb, top); g.lineTo(xb, YA - 6); g.stroke();
  g.fillStyle = "#ff7a2e"; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(xb + 10, top + 20 + i * 120, 18, 0, 6.2832); g.fill(); }
  g.restore();
}

export function dibuja(g, t) {
  bajoAgua(g, t, 32);
  // peces lejanos
  for (const [fx, fy, dir, L] of [[0.2, 0.35, 1, 70], [0.75, 0.28, -1, 55], [0.5, 0.55, 1, 90]]) { const x = ((fx * 1300 + dir * (t - T9) * 80) % 1300 + 1300) % 1300 - 110; g.save(); g.globalAlpha = 0.6; pez(g, x, 640 + fy * 700, L, dir, t, fx * 9); g.restore(); }
  arena(g);
  // el ancla: cae, se clava y arrastra hacia la izquierda enganchando el cable
  const cae = mez(0, 0.35, su(tr(t, Tmay + 0.1, Tanc - 0.45))) + 0.65 * k.sale(tr(t, Tanc - 0.45, Tclava)), arr = su(tr(t, Tclava + 0.12, Tparte + 0.2));
  const ax = 760 - 320 * arr, ay = mez(-300, YA + 30, cae) - 30 * arr;
  const gancho = ax - 190 * 0.55; // la punta del brazo izquierdo
  // el cable: una línea fina con su brillo; se levanta con el ancla y se parte
  const parte = t >= Tparte, lev = t < Tparte ? arr : 0;
  const xr = 600; // donde se engancha
  const yc = (x) => { if (lev <= 0) return YA - 6; const d = Math.abs(x - mez(xr, gancho, 1)) / 260; return YA - 6 - 110 * lev * Math.max(0, 1 - d * d); };
  g.save(); g.lineCap = "round";
  const tramoCable = (x0, x1) => { g.beginPath(); for (let x = x0; x <= x1; x += 10) x === x0 ? g.moveTo(x, yc(x)) : g.lineTo(x, yc(x)); g.stroke(); };
  g.strokeStyle = "#111418"; g.lineWidth = 16;
  if (!parte) tramoCable(-20, 1100); else { tramoCable(-20, 430); tramoCable(540, 1100); }
  g.strokeStyle = "rgba(170,180,190,0.7)"; g.lineWidth = 3;
  if (!parte) tramoCable(-20, 1100); else { tramoCable(-20, 430); tramoCable(540, 1100); }
  g.restore();
  // la luz que corre por el cable: se para en el corte
  for (let i = 0; i < 6; i++) {
    let x = ((t * 420 + i * 220) % 1320) - 120;
    if (parte && x > 430) { if (x > 540) continue; x = 430; }
    k.brillo(g, x, yc(x), 120, VERDE, parte && x === 430 ? 0.3 : 0.8);
  }
  k.brillo(g, 540, YA - 6, 900, VERDE, 0.15 * (parte ? 0 : 1));
  // el tiburón: llega, baja a mirar y se va de largo
  const ts = tr(t, Ttib - 0.5, Tmay + 0.9);
  if (ts > 0 && ts < 1) {
    const x = mez(1500, -500, ts), mira = Math.sin(Math.PI * su(tr(t, Ttib, Tmay)));
    tiburon(g, x, 1060 + 120 * mira, 700, -0.18 * mira * Math.cos(ts * 3), t);
  }
  if (cae > 0) {
    const ang = -0.1 - 0.35 * arr, rx = ax + 360 * Math.sin(ang), ry = ay - 360 * Math.cos(ang) - 24;
    cadena(g, rx + 300, -40, rx, ry);
    ancla(g, ax, ay, 360, ang);
  }
  polvo(g, 760, YA, (t - Tclava) * 1.3, 1.2);
  polvo(g, 480, YA, (t - Tparte) * 1.4, 0.7);
  if (t > Tparte) k.estallido(g, 485, YA - 30, Math.min(1.6, (t - Tparte) * 2.2), "sodio", 0.4, 21, 60, 0);
  // la red barre el fondo de izquierda a derecha
  const xr2 = mez(-250, 2050, su(tr(t, Tred - 0.3, Tbar + 0.45)));
  red(g, xr2, t);
  polvo(g, Math.min(1080, xr2), YA, ((t - Tred) % 0.5) * 2, 0.6 * (t > Tred && xr2 < 1150 ? 1 : 0));
  velo(g, 0.4);
  if (process.env.SIN_MARCA !== "1") marcaDeAgua(g); // SIN_MARCA=1: para la portada
}
