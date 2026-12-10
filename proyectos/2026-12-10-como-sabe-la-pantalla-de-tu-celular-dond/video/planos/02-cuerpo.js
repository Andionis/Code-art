// «Y tu cuerpo conduce la electricidad, como el agua.»
// Un dedo enorme, de vidrio rosado, apuntando hacia abajo. «conduce»: las bolitas de electricidad entran por arriba y
// la luz lo llena hasta la yema, mientras la cámara baja con ella; «agua»: la luz de dentro ondula como agua.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { bolita, dedoDeVidrio, veloSub } from "../mundo.js";

const f4 = v.frase(4);
export const desde = f4.inicio;
export const entrada = "corte";

const { suave: su, tramo: tr, claves, entra } = k;
const Tcue = f4.t("cuerpo"), Tcon = f4.t("conduce"), Tagu = f4.t("agua");
export const momentos = { entra: Tcon - 0.1, agua: Tagu };

const yYema = claves([[f4.inicio, 1560], [Tcon + 1.0, 1370], [f4.fin + 0.6, 1350]]);
const W = 340, L = 860;
const BOLAS = [[-90, 0], [-30, 0.08], [30, 0.03], [90, 0.12], [-60, 0.18], [60, 0.22]];

export function dibuja(g, t) {
  // el fondo: azul hondo con la luz de una piscina, muy suave
  const fg = g.createLinearGradient(0, 0, 0, 1920);
  fg.addColorStop(0, "#081633"); fg.addColorStop(1, "#040a1c");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "screen"; g.globalAlpha = 0.06; g.drawImage(k.manchas, 0, 0, 1080, 1920); g.restore();
  k.brillo(g, 540, 1150, 1500, "255,150,170", 0.35);

  const y = yYema(t), top = y - L;
  const nivel = su(tr(t, Tcon - 0.05, Tcon + 1.05));
  const agua = su(tr(t, Tagu - 0.35, Tagu + 0.3));
  dedoDeVidrio(g, 600, y, Math.PI, W, L, t, { nivel, agua, corre: 1, mano: true });
  // las bolitas entran desde arriba, por el dedo
  for (const [x, d] of BOLAS) {
    const u = tr(t, Tcon - 0.45 + d, Tcon + 0.55 + d);
    if (u <= 0 || u >= 1) continue;
    const yy = k.mez(top + L * 0.15, y - W * 0.6, entra(u));
    bolita(g, 600 + x, yy, 24, 1 - su(tr(u, 0.7, 1)));
  }
  // la yema brilla cuando llega la luz
  k.brillo(g, 600, y - W * 0.35, 700, "255,214,90", 0.55 * su(tr(t, Tcon + 0.6, Tcon + 1.1)));

  veloSub(g, 1);
  sombraSubtitulos(g, t);
  marcaDeAgua(g, { t });
}
