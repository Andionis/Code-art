// «La teoría más aceptada: el alcohol. Algunos barriles llegaron vacíos. Si se salía, sus vapores podían explotar.»
// Otra vez la bodega, más oscura: tres barriles grandes delante. «alcohol»: se ven por dentro, llenos de ámbar.
// «vacíos»: dos se vacían; el líquido gotea por las juntas. «vapores»: un vaho dorado sube y llena la bodega.
// «explotar»: una llamarada azul recorre la bodega de lado a lado y se apaga.
import * as k from "#kit";
import { v } from "#voz";
import { barril, lampara, acabado } from "../mundo.js";

export const desde = (v) => v.frase(18).inicio;
const f18 = v.frase(18), f19 = v.frase(19);
const Talc = f18.t("alcohol"), Tvac = f18.t("vacios"), Tvap = f19.t("vapores"), Texp = f19.t("explotar"), Fin = v.frase(20).inicio;
export const momentos = { ve: Talc, vacios: Tvac, vapores: Tvap, llama: Texp - 0.05 };

const azV = k.azar(88);
const VAHO = Array.from({ length: 50 }, () => ({ x: 100 + azV() * 880, v: 80 + azV() * 160, f: azV() * 6, r: 60 + azV() * 140 }));

function interior(g, x, y, w, nivel, al) {
  // el barril «abierto»: una ventana a su interior con el nivel de alcohol
  if (al <= 0.01) return;
  const h = w * 1.3;
  g.save(); g.globalAlpha *= al;
  g.beginPath(); g.ellipse(x, y, w * 0.33, h * 0.36, 0, 0, Math.PI * 2); g.fillStyle = "#0b0604"; g.fill(); g.clip();
  const top = y + h * 0.36 - nivel * h * 0.72;
  const gr = g.createLinearGradient(0, top, 0, y + h * 0.36); gr.addColorStop(0, "rgba(255,190,80,0.95)"); gr.addColorStop(1, "rgba(160,80,20,0.95)");
  g.fillStyle = gr; g.fillRect(x - w, top, w * 2, h);
  g.strokeStyle = "rgba(255,230,170,0.9)"; g.lineWidth = 4; g.beginPath(); g.moveTo(x - w, top); g.lineTo(x + w, top); g.stroke();
  g.restore();
  g.strokeStyle = `rgba(255,200,120,${0.5 * al})`; g.lineWidth = 4; g.beginPath(); g.ellipse(x, y, w * 0.33, h * 0.36, 0, 0, Math.PI * 2); g.stroke();
}

export function dibuja(g, t) {
  const z = k.mez(1.0, 1.08, k.suave(k.tramo(t, f18.inicio, Fin)));
  g.save(); g.translate(540, 1100); g.scale(z, z); g.translate(-540, -1100);
  const gr = g.createRadialGradient(540, 700, 50, 540, 900, 1300); gr.addColorStop(0, "#2a1a0e"); gr.addColorStop(1, "#060403");
  g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
  g.strokeStyle = "rgba(0,0,0,0.5)"; g.lineWidth = 3; for (let y = 60; y < 1500; y += 70) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); }
  // barriles del fondo
  for (let i = 0; i < 6; i++) barril(g, 90 + i * 180, 760, 150, { luz: 0.35 });
  g.fillStyle = "rgba(6,4,3,0.55)"; g.fillRect(0, 600, 1080, 330);
  const ve = k.suave(k.tramo(t, Talc - 0.2, Talc + 0.3));
  const vac = k.suave(k.tramo(t, Tvac - 0.3, Tvac + 0.8));
  const B = [[230, 1230, 330, 1], [560, 1260, 360, 0], [880, 1230, 330, 1]];
  for (const [x, y, w, vacia] of B) {
    barril(g, x, y, w, { luz: 1, etiqueta: 0.6 });
    interior(g, x, y, w, vacia ? k.mez(0.85, 0.02, vac) : 0.85, ve);
    if (vacia && vac > 0.05 && vac < 0.98) {
      // goteo por la junta
      for (let i = 0; i < 4; i++) { const yy = y + w * 0.66 + ((t * 600 + i * 90) % 360); g.fillStyle = "rgba(255,180,70,0.8)"; g.beginPath(); g.ellipse(x + w * 0.2, yy, 6, 12, 0, 0, Math.PI * 2); g.fill(); }
    }
  }
  // el charco en el suelo
  if (vac > 0.01) { g.fillStyle = `rgba(200,120,30,${0.35 * vac})`; g.beginPath(); g.ellipse(560, 1720, 460 * vac, 60 * vac, 0, 0, Math.PI * 2); g.fill(); }
  lampara(g, 540, 430, 55, t, 0.9);
  // el vaho
  const vap = k.suave(k.tramo(t, Tvap - 0.4, Tvap + 0.6)) * (1 - k.suave(k.tramo(t, Texp + 0.1, Texp + 0.4)));
  if (vap > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    for (const p of VAHO) {
      const y = 1600 - ((t - Tvap + 0.4) * p.v) % 1200, x = p.x + Math.sin(t * 1.5 + p.f) * 40;
      const h = g.createRadialGradient(x, y, 0, x, y, p.r); h.addColorStop(0, `rgba(220,200,110,${0.12 * vap})`); h.addColorStop(1, "rgba(200,180,90,0)");
      g.fillStyle = h; g.fillRect(x - p.r, y - p.r, 2 * p.r, 2 * p.r);
    }
    g.restore();
  }
  // la llamarada azul que recorre la bodega
  const ll = k.tramo(t, Texp - 0.05, Texp + 0.55);
  if (ll > 0 && ll < 1) {
    const fx = k.mez(-300, 1400, k.entra(ll)), al = Math.sin(Math.PI * ll);
    g.save(); g.globalCompositeOperation = "lighter";
    const h = g.createLinearGradient(fx - 600, 0, fx + 150, 0); h.addColorStop(0, "rgba(40,90,255,0)"); h.addColorStop(0.8, `rgba(90,150,255,${0.55 * al})`); h.addColorStop(1, `rgba(200,230,255,${0.8 * al})`);
    g.fillStyle = h; g.fillRect(0, 300, Math.min(1080, fx + 150), 1500);
    const az = k.azar(Math.floor(t * 30));
    for (let i = 0; i < 40; i++) { const x = fx - az() * 500, y = 400 + az() * 1300, r = 30 + az() * 80; const lg = g.createRadialGradient(x, y, 0, x, y, r); lg.addColorStop(0, `rgba(160,200,255,${0.5 * al})`); lg.addColorStop(1, "rgba(60,100,255,0)"); g.fillStyle = lg; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
    g.restore();
  }
  g.restore();
  acabado(g, t, { frio: 0.04, destello: 0.25 * k.pulso(t, Texp + 0.12, 0.12) });
}
