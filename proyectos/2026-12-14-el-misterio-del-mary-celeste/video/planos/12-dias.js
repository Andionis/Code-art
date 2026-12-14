// «Después, el barco navegó diez días sin nadie al timón.»
// La rueda del timón, sola, girando sin manos. Detrás, el cielo pasa del día a la noche diez veces, deprisa: el sol y la
// luna cruzan una y otra vez. La cifra corre de 1 a 10 días. «timón»: la rueda en primer plano, sola.
import * as k from "#kit";
import { v } from "#voz";
import { acabado, mar } from "../mundo.js";

export const desde = (v) => v.frase(14).inicio;
const f = v.frase(14);
const Tdie = f.t("diez"), Ttim = f.t("timon"), Fin = v.frase(15).inicio;
const T0 = f.inicio + 0.3, T1 = Ttim - 0.1;
export const ticks = Array.from({ length: 10 }, (_, i) => k.mez(T0, T1, (i + 1) / 10));

export function dibuja(g, t) {
  const u = k.tramo(t, T0, T1), ciclos = u * 10;
  const fase = ciclos % 1; // 0..1 un día
  const dia = Math.max(0, Math.sin(fase * Math.PI * 2));
  const horiz = 1250;
  const top = k.mezColor("#04070d", "#3a6a9a", dia), bot = k.mezColor("#1a2a38", "#d0a070", dia * 0.8);
  const gr = g.createLinearGradient(0, 0, 0, horiz); gr.addColorStop(0, top); gr.addColorStop(1, bot);
  g.fillStyle = gr; g.fillRect(0, 0, 1080, horiz);
  // el sol y la luna, cruzando
  const a = fase * Math.PI * 2;
  const sx = 540 - Math.cos(a) * 620, sy = horiz - Math.sin(a) * 900;
  const mx = 540 + Math.cos(a) * 620, my = horiz + Math.sin(a) * 900;
  if (sy < horiz) { g.save(); g.globalCompositeOperation = "lighter"; const h = g.createRadialGradient(sx, sy, 0, sx, sy, 260); h.addColorStop(0, "rgba(255,230,170,0.9)"); h.addColorStop(0.15, "rgba(255,200,120,0.5)"); h.addColorStop(1, "rgba(255,150,60,0)"); g.fillStyle = h; g.fillRect(sx - 260, sy - 260, 520, 520); g.restore(); }
  if (my < horiz) { g.fillStyle = "#e8eadf"; g.beginPath(); g.arc(mx, my, 50, 0, Math.PI * 2); g.fill(); }
  mar(g, t, { horiz, mueve: -t * 200, bravo: 0.4, lunaX: dia > 0.1 ? sx : mx, luz: 0.6, tono: dia * 0.3 });
  // la rueda del timón, delante
  const R = 400, cx = 540, cy = 1300;
  const gira = Math.sin(t * 1.1) * 0.6 + u * 3;
  g.fillStyle = "#120c08"; g.fillRect(cx - 50, cy, 100, 700);
  g.save(); g.translate(cx, cy);
  g.strokeStyle = "#2c1d12"; g.lineCap = "round";
  for (let i = 0; i < 8; i++) { const an = gira + (i * Math.PI) / 4; g.lineWidth = 30; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(an) * R * 1.3, Math.sin(an) * R * 1.3); g.stroke(); g.fillStyle = "#3a2616"; g.beginPath(); g.arc(Math.cos(an) * R * 1.3, Math.sin(an) * R * 1.3, 22, 0, Math.PI * 2); g.fill(); }
  g.lineWidth = 46; g.strokeStyle = "#3a2616"; g.beginPath(); g.arc(0, 0, R, 0, Math.PI * 1.98); g.stroke();
  g.lineWidth = 8; g.strokeStyle = `rgba(255,220,170,${0.15 + 0.3 * dia})`; g.beginPath(); g.arc(0, 0, R + 16, Math.PI * 1.1, Math.PI * 1.6); g.stroke();
  g.fillStyle = "#4a3220"; g.beginPath(); g.arc(0, 0, 70, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#c8a050"; g.beginPath(); g.arc(0, 0, 26, 0, Math.PI * 2); g.fill();
  g.restore();
  const n = Math.min(10, Math.max(1, Math.ceil(ciclos)));
  const al = k.suave(k.tramo(t, T0 - 0.2, T0 + 0.1));
  k.pastilla(g, 540, 700, String(n), n === 1 ? "día" : "días", "255,220,160", al, 130);
  acabado(g, t, { frio: 0.08 });
}
