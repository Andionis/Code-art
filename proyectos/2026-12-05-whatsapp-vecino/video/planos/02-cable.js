// «De ahí entra a los cables y viaja hasta los…»
// Otro sitio: la tierra cortada bajo la calle. Arriba, la calle y la antena; abajo, el cable. La luz verde baja por
// la antena, entra al cable en «cables» y corre por él a toda velocidad hacia la derecha; la cámara la sigue. La luz
// sale por la derecha y la imagen reposa antes del corte (a los servidores).
import * as k from "#kit";
import { v } from "#voz";
import { VERDE } from "#piezas/burbuja-chat.js";
import { velo } from "../mundo.js";

const f4 = v.frase(4);
export const desde = (vz) => vz.frase(4).inicio;
const { suave: su, tramo: tr, mez, azar } = k;
const T4 = f4.inicio, Tcab = f4.t("cables"), Tserv = f4.t("servidores");
export const momentos = { baja: T4 + 0.1, entra: Tcab, corre: Tcab + 0.1 };

const YC = 1250; // el cable
// la cámara: se desplaza a la derecha con la luz y frena antes del corte
const despl = k.claves([[T4, 0], [Tcab, 0], [Tserv - 0.3, 2600], [Tserv, 2640]]);
// la luz: baja por la antena, entra al cable y corre
function luz(t) {
  if (t < Tcab) { const u = su(tr(t, T4 + 0.05, Tcab)); return [mez(300, 300, u), mez(420, YC, u)]; }
  const u = k.sale(tr(t, Tcab, Tserv - 0.45)); return [300 + u * 3300, YC];
}
const azP = azar(515);
const PIEDRAS = Array.from({ length: 90 }, () => ({ x: azP() * 4600 - 400, y: 760 + azP() * 1200, r: 10 + azP() * 40, c: azP() }));

export function dibuja(g, t) {
  const d = despl(t);
  // la tierra en capas
  const tg = g.createLinearGradient(0, 600, 0, 1920);
  tg.addColorStop(0, "#5a3d27"); tg.addColorStop(0.4, "#3d2a1d"); tg.addColorStop(1, "#1d140e");
  g.fillStyle = tg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(-d, 0);
  g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.5;
  for (let x = Math.floor(d / 1400) * 1400; x < d + 1500; x += 1400) g.drawImage(k.manchas, x, 600, 1400, 1400);
  g.restore();
  g.save(); g.translate(-d, 0);
  for (const p of PIEDRAS) { if (p.x < d - 60 || p.x > d + 1140) continue; const pg = g.createRadialGradient(p.x - p.r * 0.3, p.y - p.r * 0.3, 1, p.x, p.y, p.r); pg.addColorStop(0, p.c < 0.5 ? "#8c7a66" : "#9a8a72"); pg.addColorStop(1, "#2c2018"); g.fillStyle = pg; g.beginPath(); g.ellipse(p.x, p.y, p.r, p.r * 0.7, p.c * 3, 0, 6.2832); g.fill(); }
  // la calle por encima, con el cielo
  const cg = g.createLinearGradient(0, 0, 0, 600); cg.addColorStop(0, "#070b1c"); cg.addColorStop(1, "#1c2550");
  g.fillStyle = cg; g.fillRect(d - 10, 0, 1100, 600);
  g.fillStyle = "#3a3a4c"; g.fillRect(d - 10, 600, 1100, 70); g.fillStyle = "#5a5a6c"; g.fillRect(d - 10, 600, 1100, 10);
  // la antena (a la izquierda, en x 300)
  g.strokeStyle = "#9aa3ad"; g.lineWidth = 8; g.beginPath(); g.moveTo(240, 600); g.lineTo(295, 150); g.moveTo(360, 600); g.lineTo(305, 150); g.stroke();
  for (let i = 0; i < 8; i++) { const y0 = mez(600, 150, i / 8), y1 = mez(600, 150, (i + 1) / 8), w0 = mez(60, 5, i / 8), w1 = mez(60, 5, (i + 1) / 8); g.lineWidth = 3; g.beginPath(); g.moveTo(300 - w0, y0); g.lineTo(300 + w1, y1); g.moveTo(300 + w0, y0); g.lineTo(300 - w1, y1); g.stroke(); }
  // el tubo que baja de la antena al cable
  g.fillStyle = "#23262d"; g.fillRect(290, 600, 20, YC - 600);
  // el cable: negro con su brillo, a lo largo
  g.fillStyle = "#0e1014"; g.fillRect(290, YC - 18, d + 1200, 36);
  g.fillStyle = "rgba(170,180,195,0.45)"; g.fillRect(290, YC - 12, d + 1200, 5);
  // la luz y su estela
  const [lx, ly] = luz(t);
  if (t > T4) {
    g.save(); g.globalCompositeOperation = "lighter";
    if (t >= Tcab) { const largo = Math.min(lx - 300, 900); const eg = g.createLinearGradient(lx - largo, 0, lx, 0); eg.addColorStop(0, `rgba(${VERDE},0)`); eg.addColorStop(1, `rgba(${VERDE},0.9)`); g.fillStyle = eg; g.fillRect(lx - largo, YC - 10, largo, 20); }
    else { g.fillStyle = `rgba(${VERDE},0.8)`; g.fillRect(295, 420, 10, ly - 420); }
    g.restore();
    k.brillo(g, lx, ly, 260, VERDE, 1);
    g.fillStyle = "#eaffef"; g.beginPath(); g.arc(lx, ly, 14, 0, 6.2832); g.fill();
  }
  g.restore();
  velo(g, 0.45);
}
