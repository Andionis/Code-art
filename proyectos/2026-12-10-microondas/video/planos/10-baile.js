// «...bailar el agua de tu comida» (hasta «hierve»)
// Dentro de la sopa: las moléculas de agua, calientes, bailan todas a la vez: giran a un lado y al otro al mismo
// ritmo y saltan un poco, con las ondas cian pasando. Se calman antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { remate, velo } from "../mundo.js";
import { HEROE, liquido, moleculas, ondasLiquido } from "../sopa.js";

export const desde = "bailar";
export const entrada = "corte";

const { suave: su, tramo: tr } = k;
const f12 = v.frase(12);
const T0 = f12.t("bailar"), Thie = f12.t("hierve");
export const momentos = { baile: T0 };

const dz = k.claves([[T0, 7.5], [Thie - 0.2, 6.2]]);
const camara = (t) => k.mira([0, HEROE[1] + 0.1, HEROE[2] + dz(t)], [0, HEROE[1], HEROE[2] - 6]);

export function dibuja(g, t) {
  const cam = camara(t);
  liquido(g, t, 0.7);
  const ritmo = 1 - su(tr(t, Thie - 0.45, Thie - 0.15));
  const paso = Math.sin((t - T0) * 6.2832 * 2.2);
  moleculas(g, t, {
    cam, calor: 1, tiembla: 0.15 + 0.2 * ritmo, mas: 0.25, menos: 0.25,
    ang: (m, i, tt) => m.a * 0.2 + (i % 2 ? Math.PI : 0) + 0.9 * paso * ritmo,
  });
  ondasLiquido(g, t, 0.6 * ritmo, 0.4);
  velo(g, 0.35);
  remate(g, t);
}
