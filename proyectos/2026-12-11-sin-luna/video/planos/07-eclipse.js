// «Dentro de unos seiscientos millones de años, ya no podrá tapar el Sol: se acabarán los eclipses totales.»
// Otro sitio: el cielo durante un eclipse total. Se entra con un corte en «Dentro».
// - Fotograma 0: el Sol tapado por la Luna, con su corona blanca alrededor, en un cielo de día oscurecido.
// - «seiscientos millones de años»: la cifra corre hasta 600 millones.
// - «ya no podrá tapar»: la Luna se encoge (está más lejos) y deja ver un anillo de fuego; el cielo se aclara.
// - «eclipses totales»: el anillo se queda, quieto, antes del corte.
import * as k from "#kit";
import { v } from "#voz";

const f12 = v.frase(12);
export const desde = "dentro";
export const entrada = "corte";

const { suave: su, tramo: tr, mez, azar } = k;
const T0 = f12.inicio, Tsei = f12.t("seiscientos"), Tanos = f12.t("anos"), Tya = f12.t("ya"), Ttapar = f12.t("tapar"), Tsol = f12.t("sol");
export const momentos = { cuenta: Tsei, encoge: Tya + 0.1, anillo: Tsol };

const CX = 540, CY = 900, RS = 230;
const encoge = (t) => su(tr(t, Tya - 0.1, Tsol + 0.15));
const az = azar(7272);
const STREAMERS = Array.from({ length: 70 }, () => ({ a: az() * Math.PI * 2, L: 0.5 + Math.pow(az(), 2) * 2.2, w: 0.04 + az() * 0.08, al: 0.25 + az() * 0.5 }));

export function dibuja(g, t) {
  const e = encoge(t), zoom = mez(1, 1.08, su(tr(t, T0, Tsol)));
  g.save(); g.translate(CX, CY); g.scale(zoom, zoom); g.translate(-CX, -CY);
  // el cielo: azul muy oscuro en el eclipse; se aclara cuando vuelve la luz del Sol
  const cg = g.createRadialGradient(CX, CY, 100, CX, CY, 1500);
  cg.addColorStop(0, k.mezColor("#1a2448", "#ff9a3c", e * 0.5)); cg.addColorStop(0.4, k.mezColor("#0b1230", "#3a5a9a", e)); cg.addColorStop(1, k.mezColor("#04060f", "#1a2e5c", e));
  g.fillStyle = cg; g.fillRect(-200, -200, 1500, 2400);
  // unas estrellas en el eclipse
  const a2 = azar(8);
  for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(240,244,255,${(0.3 + a2() * 0.5) * (1 - e)})`; g.fillRect(a2() * 1080, a2() * 1920, 2, 2); }
  // la corona: largas lenguas blancas
  g.save(); g.globalCompositeOperation = "lighter";
  const cor = 1 - 0.85 * e;
  for (const s of STREAMERS) {
    const L = RS * (1 + s.L), x2 = CX + Math.cos(s.a) * L, y2 = CY + Math.sin(s.a) * L;
    const sg = g.createLinearGradient(CX, CY, x2, y2);
    sg.addColorStop(0.35, `rgba(235,240,255,${s.al * 0.5 * cor})`); sg.addColorStop(1, "rgba(235,240,255,0)");
    g.fillStyle = sg; g.beginPath(); g.moveTo(CX, CY);
    g.lineTo(CX + Math.cos(s.a - s.w) * RS * 1.05, CY + Math.sin(s.a - s.w) * RS * 1.05); g.lineTo(x2, y2); g.lineTo(CX + Math.cos(s.a + s.w) * RS * 1.05, CY + Math.sin(s.a + s.w) * RS * 1.05);
    g.closePath(); g.fill();
  }
  const hg = g.createRadialGradient(CX, CY, RS * 0.95, CX, CY, RS * 2.4);
  hg.addColorStop(0, `rgba(240,244,255,${0.75 * cor})`); hg.addColorStop(0.3, `rgba(200,215,255,${0.25 * cor})`); hg.addColorStop(1, "rgba(200,215,255,0)");
  g.fillStyle = hg; g.beginPath(); g.arc(CX, CY, RS * 2.4, 0, Math.PI * 2); g.fill();
  // el Sol: siempre ahí, detrás; brilla cuando la Luna ya no lo tapa
  const sol = g.createRadialGradient(CX, CY, RS * 0.2, CX, CY, RS);
  sol.addColorStop(0, "#fffbe8"); sol.addColorStop(0.8, "#ffe7a0"); sol.addColorStop(1, "#ffb648");
  g.fillStyle = sol; g.beginPath(); g.arc(CX, CY, RS, 0, Math.PI * 2); g.fill();
  if (e > 0) { const fg = g.createRadialGradient(CX, CY, RS, CX, CY, RS * 3); fg.addColorStop(0, `rgba(255,200,120,${0.6 * e})`); fg.addColorStop(1, "rgba(255,160,80,0)"); g.fillStyle = fg; g.beginPath(); g.arc(CX, CY, RS * 3, 0, Math.PI * 2); g.fill(); }
  g.restore();
  // la Luna, negra, delante: del tamaño justo del Sol (un poco más) a más pequeña
  const rl = RS * mez(1.015, 0.8, e);
  const lg = g.createRadialGradient(CX - rl * 0.2, CY - rl * 0.2, 0, CX, CY, rl);
  lg.addColorStop(0, "#14161c"); lg.addColorStop(1, "#050608");
  g.fillStyle = lg; g.beginPath(); g.arc(CX, CY, rl, 0, Math.PI * 2); g.fill();
  g.restore();
  // la cifra que corre
  const al = su(tr(t, Tsei - 0.15, Tsei + 0.1)) * (1 - su(tr(t, Tya, Tya + 0.3)));
  if (al > 0.01) {
    const n = Math.round(600 * k.entra(tr(t, Tsei - 0.05, Tanos)));
    k.pastilla(g, 540, 1340, String(n), "millones de años", "255,226,140", al, 100);
  }
}
