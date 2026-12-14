// «No hay nadie. Ni en la cubierta, ni en los camarotes.»
// En la cubierta, a la altura de los ojos: vacía. La linterna se balancea, el timón gira solo, la vela rota cuelga.
// La cámara avanza. «camarotes»: la puerta de la caseta se abre sola, crujiendo; dentro, luz de lámpara.
import * as k from "#kit";
import { v } from "#voz";
import { cubierta, acabado } from "../mundo.js";

export const desde = (v) => v.frase(9).inicio;
const f = v.frase(9);
const Tcub = f.t("cubierta"), Tcam = f.t("camarotes"), Fin = v.frase(10).inicio;
export const momentos = { cubierta: Tcub, puerta: Tcam - 0.1 };

const cam = k.ruta([
  [f.inicio - 0.1, { pos: [-2.5, 2.3, -2.2], mira: [0.6, 1.6, 14] }],
  [Tcub + 0.6, { pos: [-2.3, 2.1, -1.2], mira: [0.3, 1.4, 12] }],
  [Tcam, { pos: [-1.6, 1.9, -0.6], mira: [0, 1.0, 4] }],
  [Fin - 0.25, { pos: [-0.8, 1.8, 0.4], mira: [0, 0.9, 4] }],
]);

export function dibuja(g, t) {
  const puerta = k.entra(k.tramo(t, Tcam - 0.35, Fin - 0.3));
  cubierta(g, cam(t), t, { linterna: 0.9, puerta, timon: Math.sin(t * 0.8) * 0.9 + t * 0.4, rol: 0.03 * Math.sin(t * 0.9) });
  acabado(g, t, { frio: 0.15 });
}
