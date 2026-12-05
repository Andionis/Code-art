// «Por eso los relojes de los satélites vienen ajustados para ir más lento, a propósito.»
// Corte de vuelta a los dos relojes (con la cuña roja que llevaban). En «ajustados», el reloj de arriba frena: su
// aguja se deja alcanzar y la cuña se cierra; en «lento», las dos agujas van juntas y los dos relojes se ponen
// verdes. En «propósito», «−0,000038 s» en verde.
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { escenaRelojes, ventaja, ARRIBA, ABAJO } from "./05-relojes.js";

const f12 = v.frase(12);
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "corte";

const Taj = f12.t("ajustados"), Tlento = f12.t("lento"), Tprop = f12.t("proposito");
const V0 = ventaja(1e9);

export function dibuja(g, t) {
  const cierra = k.suave(k.tramo(t, Taj - 0.1, Tlento + 0.1)), verde = k.suave(k.tramo(t, Tlento - 0.1, Tlento + 0.2));
  const color = verde > 0.5 ? "120,255,150" : cierra > 0.05 ? "255,200,90" : "255,90,80";
  escenaRelojes(g, t, {
    ventajaArriba: V0 * (1 - cierra), colorArriba: color, luzArriba: 0,
    pastilla: () => k.pastilla(g, 730, 1085, "−0,000038", "s", "120,255,150", k.entra(k.tramo(t, Tprop - 0.15, Tprop + 0.1)), 84),
  });
  if (verde > 0) for (const [x, y] of [ARRIBA, ABAJO]) k.brillo(g, x, y, 650, "120,255,150", 0.45 * k.pulso(t, Tlento + 0.1, 0.25));
  // la de abajo también se pone verde: encima, un aro verde
  if (verde > 0) { g.save(); g.globalAlpha *= verde; g.strokeStyle = "rgb(120,255,150)"; g.lineWidth = 6; g.beginPath(); g.arc(ABAJO[0], ABAJO[1], 194, 0, Math.PI * 1.98); g.stroke(); g.restore(); }
  marcaDeAgua(g, { t });
}
