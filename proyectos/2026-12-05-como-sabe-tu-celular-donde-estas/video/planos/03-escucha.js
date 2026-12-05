// «Tu celular no les contesta: solo escucha.»
// Corte al celular (otro sitio): el mismo de siempre, con el punto azul. Del cielo bajan las ondas de los satélites
// y chocan con él, una tras otra.
// - «no les contesta»: del punto sale una flecha hacia arriba, frena a medio camino y en «contesta» se tacha en rojo.
// - «solo escucha»: la flecha se ha ido; las ondas siguen llegando y, en cada una, el punto se enciende.
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { celularMapa, espacio } from "../mundo.js";
import { zoom as zoomHook, CXC, CYC } from "./01-hook.js";

const f5 = v.frase(5);
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "corte";

const T0 = f5.inicio, Tcont = f5.t("contesta"), Tsolo = f5.t("solo"), Tesc = f5.t("escucha"), Tfin = f5.fin;
const L = zoomHook(5.36);
const ONDAS = []; for (let t0 = T0 - 0.5; t0 < Tfin - 0.6; t0 += 0.42) ONDAS.push(t0);
export const golpes = ONDAS.map((t0) => t0 + 0.75);

export function dibuja(g, t) {
  espacio(g);
  // el punto se enciende en cada onda que llega
  let luz = 0; for (const tg of golpes) luz = Math.max(luz, k.pulso(t, tg, 0.1));
  celularMapa(g, CXC, CYC, 1.0, L, t, null);
  k.brillo(g, CXC, CYC, 300, "120,220,255", 0.6 * luz);
  // las ondas: arcos que bajan del cielo, se abren y se apagan al llegar al punto
  g.save(); g.globalCompositeOperation = "lighter";
  for (const t0 of ONDAS) {
    const u = k.tramo(t, t0, t0 + 0.75); if (u <= 0 || u >= 1) continue;
    const y = k.mez(-150, CYC, u), al = Math.min(1, u * 4) * (1 - Math.pow(u, 6));
    for (const [w, a] of [[30, 0.22], [10, 0.9]]) {
      g.strokeStyle = `rgba(120,230,255,${a * al})`; g.lineWidth = w;
      g.beginPath(); g.ellipse(CXC, y, 700 - 520 * u, 160 - 110 * u, 0, 0.08 * Math.PI, 0.92 * Math.PI); g.stroke();
    }
  }
  g.restore();
  // la flecha que quiere subir: sale del punto, frena a medio camino; en «contesta», tachada; se va antes de «escucha»
  const sube = k.entra(k.tramo(t, T0 + 0.35, Tcont - 0.05)), va = 1 - k.suave(k.tramo(t, Tsolo - 0.2, Tsolo + 0.15));
  if (sube > 0 && va > 0) {
    const y1 = CYC - 60, y2 = CYC - 60 - 380 * sube;
    g.save(); g.globalAlpha *= va;
    g.strokeStyle = "rgba(255,255,255,0.95)"; g.fillStyle = "rgba(255,255,255,0.95)"; g.lineWidth = 16; g.lineCap = "round";
    g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 18;
    g.beginPath(); g.moveTo(CXC, y1); g.lineTo(CXC, y2 + 30); g.stroke();
    g.beginPath(); g.moveTo(CXC, y2 - 20); g.lineTo(CXC - 42, y2 + 40); g.lineTo(CXC + 42, y2 + 40); g.closePath(); g.fill();
    // la X roja
    const x = k.entra(k.tramo(t, Tcont - 0.05, Tcont + 0.15));
    if (x > 0) {
      const cy = (y1 + y2) / 2, r = 120 * (0.6 + 0.4 * x);
      g.globalAlpha *= x; g.strokeStyle = "#ff3b30"; g.lineWidth = 26;
      g.beginPath(); g.moveTo(CXC - r, cy - r); g.lineTo(CXC + r, cy + r); g.moveTo(CXC + r, cy - r); g.lineTo(CXC - r, cy + r); g.stroke();
    }
    g.restore();
  }
  marcaDeAgua(g, { t });
}
