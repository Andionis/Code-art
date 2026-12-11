// «Así que mírala esta noche: no va a estar ahí para siempre. ¿Crees que la humanidad podría sobrevivir en una Tierra sin Luna?»
// Vuelta al mar de noche del principio, con la Luna llena. Se entra con un corte en «Así».
// - Fotograma 0: la Luna llena sobre el mar, con su camino de luz en las olas.
// - «mírala»: la cámara empieza a subir hacia ella; «siempre»: su halo late una vez.
// - «¿Crees que la humanidad podría sobrevivir…»: la cámara sigue acercándose a la Luna; en «sin Luna» se apaga,
//   como en el hook, y queda la noche negra con la Vía Láctea (el video vuelve a empezar con la Luna encendida).
import * as k from "#kit";
import { v } from "#voz";
import { luna, cieloNoche, mar } from "../mundo.js";

const f13 = v.frase(13), f14 = v.frase(14);
export const desde = "asi";
export const entrada = "corte";

const { suave: su, tramo: tr, mez, claves } = k;
const T0 = f13.inicio, Tmira = f13.t("mirala"), Tsiempre = f13.t("siempre"), Tfin = v.duracion ?? 75.5;
const Tsinluna = f14.t("sin");
export const momentos = { late: Tsiempre + 0.15, apaga: Tsinluna + 0.1 };

const RL = 260, HOR = 470;
// la misma cámara del hook, al revés: de la Luna sobre el mar a pegada a ella
const logS = claves([[Tmira - 0.2, 0], [Tsiempre + 0.6, Math.log(1.35)], [Tsinluna + 0.2, Math.log(2.1)]]);
const escala = (t) => Math.exp(logS(Math.max(Tmira - 0.2, Math.min(t, Tsinluna + 0.2))));
const ancla = (t) => mez(760, 860, su(tr(t, Tmira - 0.2, Tsinluna + 0.2)));

export function dibuja(g, t) {
  const s = escala(t), ay = ancla(t), hy = ay + HOR * s;
  const fuera = su(tr(t, Tsinluna + 0.1, Tsinluna + 0.8)), luz = 1 - su(tr(t, Tsinluna + 0.15, Tsinluna + 1.0));
  const via = su(tr(t, Tsinluna + 0.5, Tsinluna + 1.3));
  cieloNoche(g, hy, luz, 0.3 + 0.7 * via, 0, t, via);
  const late = k.pulso(t, Tsiempre + 0.15, 0.25) + 0.6 * k.pulso(t, Tsinluna + 0.08, 0.12);
  luna(g, 540, ay, RL * s * (1 - 0.18 * fuera), 1 - fuera, 1 + late * 1.2);
  mar(g, hy, t, 540, luz);
  const velo = 0.55 * tr(s, 1.4, 3);
  if (velo > 0.01) {
    const vg = g.createLinearGradient(0, 150, 0, 700);
    vg.addColorStop(0, `rgba(3,5,12,${velo})`); vg.addColorStop(0.6, `rgba(3,5,12,${velo * 0.7})`); vg.addColorStop(1, "rgba(3,5,12,0)");
    g.fillStyle = vg; g.fillRect(0, 0, 1080, 700);
  }
}
