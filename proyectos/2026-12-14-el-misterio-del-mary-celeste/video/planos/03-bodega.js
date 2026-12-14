// «En su bodega lleva 1.701 barriles de alcohol.»
// Dentro de la bodega, a la luz de una linterna: filas y filas de barriles hasta perderse en la oscuridad. La cámara
// avanza por el pasillo. «1.701»: la cifra corre hasta 1.701. «alcohol»: el sello ALCOHOL del barril de delante se
// enciende, ámbar.
import * as k from "#kit";
import { v } from "#voz";
import { barril, lampara, acabado } from "../mundo.js";

export const desde = (v) => v.frase(4).inicio;
const f = v.frase(4);
const Tnum = f.t("1701"), Talc = f.t("alcohol"), Fin = v.frase(5).inicio;
export const momentos = { cifra: Tnum, sello: Talc };

let SPR = null;
const sprite = () => SPR ??= (() => { const c = k.lienzo(240, 320), x = c.getContext("2d"); barril(x, 120, 160, 200, { luz: 1 }); return k.fijar(c); })();
const BAR = [];
for (let z = 2; z < 26; z += 1.15) for (const xx of [-3.3, -2.35, -1.4, 1.4, 2.35, 3.3]) for (const yy of [0.6, 1.85]) BAR.push([xx, yy, z]);

export function dibuja(g, t) {
  const camZ = k.mez(-2.5, 1.2, k.suave(k.tramo(t, f.inicio - 0.3, Fin)));
  const cam = k.mira([0, 1.6, camZ], [0, 1.2, camZ + 10]);
  g.fillStyle = "#050302"; g.fillRect(0, 0, 1080, 1920);
  // techo y suelo, en perspectiva
  const fondo = k.proyecta(cam, [0, 1.2, 30]);
  const gr = g.createRadialGradient(540, fondo.y, 10, 540, fondo.y, 1200);
  gr.addColorStop(0, "#120b06"); gr.addColorStop(1, "#2a1a0e");
  g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
  g.strokeStyle = "rgba(0,0,0,0.5)"; g.lineWidth = 3;
  for (let x = -4; x <= 4; x += 0.5) { const a = k.proyecta(cam, [x, 0, camZ + 0.3]), b = k.proyecta(cam, [x, 0, 30]); if (a && b) { g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); } }
  for (let z = 2; z < 30; z += 2) { const a = k.proyecta(cam, [-4, 3.4, z]), b = k.proyecta(cam, [4, 3.4, z]); if (a && b) { g.fillStyle = "rgba(10,6,3,0.9)"; g.fillRect(a.x, a.y - 6 * 1400 / (z - camZ) / 40, b.x - a.x, 1400 * 0.25 / (z - camZ)); } }
  const spr = sprite();
  const lista = BAR.map(([x, y, z]) => ({ x, y, z, p: k.proyecta(cam, [x, y, z]) })).filter((b) => b.p).sort((a, b) => b.p.z - a.p.z);
  for (const b of lista) {
    const w = k.F * 0.95 / b.p.z;
    if (w > 1400) continue;
    g.drawImage(spr, b.p.x - w * 0.6, b.p.y - w * 0.8, w * 1.2, w * 1.6);
    const osc = Math.min(0.92, Math.max(0, (b.p.z - 2) / 16));
    g.fillStyle = `rgba(5,3,2,${osc})`; g.fillRect(b.p.x - w * 0.6, b.p.y - w * 0.8, w * 1.2, w * 1.6);
  }
  // el barril de delante, con su sello
  const sello = k.suave(k.tramo(t, Talc - 0.15, Talc + 0.3));
  const bx = 540, by = 1430, bw = 470;
  barril(g, bx, by, bw, { luz: 1.1, etiqueta: 0.3 + 0.7 * sello });
  if (sello > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    const h = g.createRadialGradient(bx, by, 0, bx, by, 380); h.addColorStop(0, `rgba(255,170,60,${0.3 * sello})`); h.addColorStop(1, "rgba(255,120,30,0)");
    g.fillStyle = h; g.fillRect(bx - 400, by - 400, 800, 800); g.restore();
  }
  lampara(g, 760, 650, 70, t, 1);
  // la cifra que corre
  const u = k.tramo(t, Tnum - 0.05, Tnum + 1.1);
  const al = k.suave(k.tramo(t, Tnum - 0.2, Tnum + 0.1));
  if (al > 0.01) k.pastilla(g, 540, 900, k.fmt(Math.round(1701 * k.entra(u))), "barriles", "255,200,120", al, 120);
  acabado(g, t, { frio: 0.03 });
}
