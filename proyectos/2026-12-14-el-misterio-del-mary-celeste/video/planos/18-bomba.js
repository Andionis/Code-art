// «Otros creen que una bomba rota le hizo pensar que se hundían.»
// En la bodega, la bomba de achique, desarmada, con la palanca suelta. «bomba»: la palanca cae. «hundían»: el agua sube
// deprisa y llega hasta la cámara.
import * as k from "#kit";
import { v } from "#voz";
import { cuarto, lampara, barril, acabado } from "../mundo.js";

export const desde = (v) => v.frase(21).inicio;
const f = v.frase(21);
const Tbom = f.t("bomba"), Thun = f.t("hundian"), Fin = v.frase(22).inicio;
export const momentos = { palanca: Tbom + 0.2, agua: Thun - 0.6 };

export function dibuja(g, t) {
  cuarto(g, t, { luz: [300, 500], calor: 0.8, suelo: 1300, tono: "44,32,24" });
  barril(g, 860, 1180, 280, { luz: 0.6 }); barril(g, 160, 1210, 240, { luz: 0.5 });
  lampara(g, 300, 520, 50, t, 0.9, 0.2);
  // la bomba: tubo de hierro con su palanca
  const pg = g.createLinearGradient(470, 0, 610, 0); pg.addColorStop(0, "#2a2a2e"); pg.addColorStop(0.4, "#8a8a90"); pg.addColorStop(1, "#1a1a1e");
  g.fillStyle = pg; g.fillRect(480, 700, 120, 900); g.fillRect(450, 680, 180, 50);
  const cae = k.sale(k.tramo(t, Tbom + 0.05, Tbom + 0.45));
  g.save(); g.translate(630, 720); g.rotate(-0.5 + 2.0 * cae); g.translate(0, 300 * cae * cae);
  g.fillStyle = "#3a3a40"; g.fillRect(0, -18, 360, 36); g.restore();
  // tornillos sueltos en el suelo
  g.fillStyle = "#4a4a50"; for (const [x, y] of [[420, 1380], [700, 1410], [640, 1360]]) { g.beginPath(); g.arc(x, y, 12, 0, Math.PI * 2); g.fill(); }
  // el agua que sube
  const sube = k.entra(k.tramo(t, f.inicio - 0.2, Fin + 0.3));
  const nivel = k.mez(1700, 1440, k.tramo(t, f.inicio - 0.2, Thun - 0.8)) - 1300 * k.sale(k.tramo(t, Thun - 0.8, Fin - 0.2));
  g.save();
  g.beginPath(); g.moveTo(0, 1920); for (let x = 0; x <= 1080; x += 30) g.lineTo(x, nivel + Math.sin(x * 0.02 + t * 3) * 12 + Math.sin(x * 0.05 - t * 2) * 6); g.lineTo(1080, 1920); g.closePath();
  const wg = g.createLinearGradient(0, nivel, 0, 1920); wg.addColorStop(0, "rgba(40,90,100,0.75)"); wg.addColorStop(1, "rgba(5,20,25,0.95)");
  g.fillStyle = wg; g.fill(); g.clip();
  g.globalCompositeOperation = "lighter"; g.globalAlpha = 0.25; g.drawImage(k.causticas, -((t * 40) % 300), nivel - 50, 1500, 1500);
  g.restore();
  g.strokeStyle = "rgba(200,230,230,0.6)"; g.lineWidth = 4; g.beginPath(); for (let x = 0; x <= 1080; x += 30) g.lineTo(x, nivel + Math.sin(x * 0.02 + t * 3) * 12 + Math.sin(x * 0.05 - t * 2) * 6); g.stroke();
  acabado(g, t, { frio: 0.12 });
}
