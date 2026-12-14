// «La última nota del diario es del 25 de noviembre.»
// El diario de a bordo abierto, a la luz de una vela. Líneas escritas a mano, día tras día; la última, «Nov. 25» (en
// inglés, como el diario de verdad), se ilumina. Debajo, todo en blanco: la cámara baja por las líneas vacías.
import * as k from "#kit";
import { v } from "#voz";
import { cuarto, acabado, fuente } from "../mundo.js";

export const desde = (v) => v.frase(13).inicio;
const f = v.frase(13);
const Tdia = f.t("diario"), T25 = f.t("25"), Fin = v.frase(14).inicio;
export const momentos = { pagina: f.inicio + 0.1, nota: T25 };

const azL = k.azar(25);
const LINEAS = Array.from({ length: 9 }, () => Array.from({ length: 14 }, () => 12 + azL() * 40));

function garabato(g, x, y, anchos, al) {
  g.strokeStyle = `rgba(40,28,18,${al})`; g.lineWidth = 3;
  let cx = x;
  for (const w of anchos) {
    g.beginPath();
    for (let i = 0; i <= w; i += 4) g.lineTo(cx + i, y + Math.sin((cx + i) * 0.35) * 6 - (i % 16 < 4 ? 8 : 0));
    g.stroke(); cx += w + 10;
    if (cx > x + 700) break;
  }
}

export function dibuja(g, t) {
  const baja = k.suave(k.tramo(t, T25 + 0.2, Fin - 0.2));
  const z = k.mez(1.0, 1.15, k.suave(k.tramo(t, f.inicio - 0.2, T25)));
  g.save(); g.translate(540, 1000); g.scale(z, z); g.translate(-540, -1000 + baja * 260);
  cuarto(g, t, { luz: [900, 500], calor: 0.9, suelo: 2400, tono: "40,28,18" });
  // las dos páginas
  g.save(); g.translate(540, 1150); g.rotate(-0.04);
  g.fillStyle = "#2a1206"; g.fillRect(-500, -720, 1000, 1500);
  for (const lado of [-1, 1]) {
    const pg = g.createLinearGradient(lado * 480, 0, 0, 0); pg.addColorStop(0, "#d8c9a4"); pg.addColorStop(0.85, "#c8b48a"); pg.addColorStop(1, "#8a7650");
    g.fillStyle = pg; g.fillRect(lado < 0 ? -480 : 0, -700, 480, 1460);
  }
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.35; g.drawImage(k.manchas, -480, -700, 960, 1460); g.restore();
  // renglones
  g.strokeStyle = "rgba(90,110,140,0.35)"; g.lineWidth = 2;
  for (let y = -620; y < 740; y += 56) for (const x0 of [-460, 20]) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + 440, y); g.stroke(); }
  // lo escrito: página izquierda llena, derecha con pocas líneas
  for (let i = 0; i < 22; i++) garabato(g, -450, -628 + i * 56, LINEAS[i % 9].slice(0, 8), 0.8);
  for (let i = 0; i < 5; i++) garabato(g, 30, -628 + i * 56, LINEAS[(i + 3) % 9].slice(0, 8), 0.8);
  // la última nota
  fuente();
  const luz = k.suave(k.tramo(t, T25 - 0.25, T25 + 0.2));
  g.save(); g.translate(40, -628 + 5 * 56 - 6); g.transform(1, 0, -0.25, 1, 0, 0);
  g.font = "62px SofiaXC"; g.fillStyle = "rgba(30,20,12,0.95)"; g.fillText("Nov. 25 — 8 a.m.", 0, 0);
  g.restore();
  garabato(g, 30, -628 + 6 * 56, [40, 30, 70, 25, 50], 0.8);
  if (luz > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    const h = g.createRadialGradient(230, -628 + 5 * 56 - 20, 0, 230, -628 + 5 * 56 - 20, 300);
    h.addColorStop(0, `rgba(255,190,110,${0.35 * luz})`); h.addColorStop(1, "rgba(255,150,60,0)");
    g.fillStyle = h; g.fillRect(-100, -628, 700, 400); g.restore();
    g.strokeStyle = `rgba(200,40,30,${0.9 * luz})`; g.lineWidth = 6; g.beginPath(); g.ellipse(225, -628 + 5 * 56 - 22, 230, 52, -0.02, 0, Math.PI * 1.98); g.stroke();
  }
  g.restore();
  // la vela
  g.save(); g.globalCompositeOperation = "lighter";
  const fl = 1 + 0.06 * Math.sin(t * 13) + 0.04 * Math.sin(t * 7.3);
  const h = g.createRadialGradient(960, 520, 0, 960, 520, 260 * fl); h.addColorStop(0, "rgba(255,200,120,0.6)"); h.addColorStop(1, "rgba(255,140,50,0)");
  g.fillStyle = h; g.fillRect(700, 260, 520, 520); g.restore();
  g.fillStyle = "#e8dcc0"; g.fillRect(935, 540, 50, 220);
  g.fillStyle = "rgba(255,230,160,1)"; g.beginPath(); g.ellipse(960, 515, 12 * fl, 30 * fl, 0, 0, Math.PI * 2); g.fill();
  g.restore();
  acabado(g, t, { frio: 0.02 });
}
