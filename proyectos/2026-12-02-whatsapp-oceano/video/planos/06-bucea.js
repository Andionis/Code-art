// «Así que tu mensaje no vuela: bucea.»
// Otro sitio: a ras del fondo, mirando a lo largo de un cable sano que se pierde a lo lejos. La burbuja verde nada
// junto a él, con la cámara; «bucea»: se zambulle hacia el cable soltando burbujas y vuelve; luego sube disparada
// hacia la superficie (sale por arriba) y la arena frena antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { bajoAgua, burbuja, burbujitas, velo, VERDE } from "../mundo.js";

const f10 = v.frase(10);
export const desde = (vz) => vz.frase(10).inicio;
const { suave: su, tramo: tr, mez, pulso } = k;
const T0 = f10.inicio, Tvue = f10.t("vuela"), Tbu = f10.t("bucea"), Tcorte = v.frase(11).inicio;
const Tsube = Tbu + 0.45;
const YH = 1080;
export const momentos = { bucea: Tbu, sube: Tsube };

// lo que se ha avanzado: constante, y frena al final
const AV = []; for (let tt = T0, d = 0; tt < Tcorte + 0.5; tt += 1 / 120) { AV.push(d); d += 300 * (1 - su(tr(tt, Tsube, Tcorte - 0.2))) / 120; }
const avance = (t) => AV[Math.max(0, Math.min(AV.length - 1, Math.round((t - T0) * 120)))];

export function dibuja(g, t) {
  bajoAgua(g, t, 24);
  const d = avance(t);
  k.superficie(g, YH, d / 300, 1, 300, ["#7f8f86", "#b9a874", "#6a5a3c"]);
  // el cable: de lo lejos (en el horizonte) hasta abajo, cada vez más gordo
  const x0 = 520, x1 = 700;
  const P = (u) => [mez(x0, x1, u * u), mez(YH + 20, 1960, u * u), mez(3, 70, u * u)];
  g.save(); g.lineCap = "round";
  for (let i = 0; i < 60; i++) {
    const a = P(i / 60), b = P((i + 1) / 60);
    g.strokeStyle = "#0e1114"; g.lineWidth = b[2]; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
  }
  for (let i = 0; i < 60; i++) { const a = P(i / 60), b = P((i + 1) / 60); g.strokeStyle = "rgba(180,190,200,0.5)"; g.lineWidth = Math.max(1, b[2] * 0.15); g.beginPath(); g.moveTo(a[0] - b[2] * 0.25, a[1]); g.lineTo(b[0] - b[2] * 0.25, b[1]); g.stroke(); }
  g.restore();
  // la luz verde corriendo hacia nosotros por el cable
  for (let i = 0; i < 5; i++) { const u = ((t * 0.35 + i / 5) % 1), q = P(Math.sqrt(u)); k.brillo(g, q[0], q[1], q[2] * 4 + 30, VERDE, 0.7 * Math.min(1, u * 4)); }
  // la burbuja: nada con la cámara; se zambulle en «bucea»; luego sube y sale por arriba
  const zam = Math.sin(Math.PI * su(tr(t, Tbu - 0.15, Tbu + 0.4)));
  const sube = k.sale(tr(t, Tsube, Tcorte - 0.2));
  const bx = 520 + 30 * Math.sin(t * 2.5) + 80 * zam, by = 860 + 30 * Math.sin(t * 3.1) + 300 * zam - 1500 * sube;
  const giro = 0.08 * Math.sin(t * 2.5) + 0.35 * zam - 0.3 * sube;
  const entra = k.entra(tr(t, T0, T0 + 0.5));
  burbujitas(g, t, bx, by - 320, 260, 760, 1, 40);
  burbujitas(g, t + 1.7, bx + 60, by - 200, 360, 600, 1.2 * pulso(t, Tbu + 0.25, 0.35), 70);
  burbuja(g, bx, by + 200 * (1 - entra), 560, { giro, brillo: 1.1 + 0.6 * pulso(t, Tbu, 0.2), al: entra });
  velo(g, 0.35);
  if (process.env.SIN_MARCA !== "1") marcaDeAgua(g); // SIN_MARCA=1: para la portada
}
