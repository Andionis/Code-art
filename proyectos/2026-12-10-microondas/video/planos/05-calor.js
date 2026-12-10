// «Ese roce es el calor.»
// Otra vez dentro de la sopa: las mismas moléculas, ahora al rojo, agitándose y chocando; la cámara se aleja y en
// «calor» todo se enciende en naranja, con un golpe de luz que se apaga antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { remate, velo } from "../mundo.js";
import { HEROE, liquido, moleculas } from "../sopa.js";

export const desde = "ese";
export const entrada = "corte";

const { suave: su, tramo: tr, claves } = k;
const f8 = v.frase(8);
const T0 = f8.inicio, Troce = f8.t("roce"), Tcal = f8.t("calor"), Tfin = f8.fin;
export const momentos = { calor: Tcal };

const dz = claves([[T0, 5.5], [Tcal + 0.3, 10]]);
const camara = (t) => k.mira([0, HEROE[1] + 0.1, HEROE[2] + dz(t)], [0, HEROE[1], HEROE[2] - 6]);

export function dibuja(g, t) {
  const cam = camara(t);
  const calor = 0.85 + 0.15 * su(tr(t, Tcal - 0.2, Tcal + 0.2));
  liquido(g, t, calor);
  moleculas(g, t, { cam, calor, tiembla: 1, mas: 0.3, menos: 0.3, ang: (m, i, tt) => m.a + (m.rnd - 0.5) * 9 * tt });
  g.save(); g.globalCompositeOperation = "lighter";
  k.brillo(g, 540, 1000, 2200, "255,140,50", 0.45 * k.pulso(t, Tcal + 0.1, 0.25) + 0.2 * calor);
  g.restore();
  velo(g, 0.35);
  remate(g, t);
}
