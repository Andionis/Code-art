// «Así que mírala esta noche: no va a estar ahí para siempre. Envíaselo a un amigo que le pueda interesar.»
// Vuelta al mar de noche del principio, con la Luna llena. Se entra con un corte en «Así».
// - Fotograma 0: la Luna llena sobre el mar, con su camino de luz en las olas.
// - «mírala»: la cámara empieza a subir hacia ella; «siempre»: su halo late una vez.
// - «Envíaselo a un amigo»: la cámara sigue acercándose hasta que la Luna llena la pantalla, como en el primer
//   fotograma del video: así se ve en bucle sin notarlo.
import * as k from "#kit";
import { v } from "#voz";
import { luna, cieloNoche, mar } from "../mundo.js";

const f13 = v.frase(13), f14 = v.frase(14);
export const desde = "asi";
export const entrada = "corte";

const { suave: su, tramo: tr, mez, claves } = k;
const T0 = f13.inicio, Tmira = f13.t("mirala"), Tsiempre = f13.t("siempre"), Tfin = v.duracion ?? 75.5;
export const momentos = { late: Tsiempre + 0.15 };

const RL = 260, HOR = 470;
// la misma cámara del hook, al revés: de la Luna sobre el mar a pegada a ella
const logS = claves([[Tmira - 0.2, 0], [Tsiempre + 0.6, Math.log(1.35)], [Tfin - 0.15, Math.log(3.6)]]);
const escala = (t) => Math.exp(logS(Math.max(Tmira - 0.2, Math.min(t, Tfin - 0.15))));
const ancla = (t) => mez(760, 960, su(tr(t, Tmira - 0.2, Tfin - 0.15)));

export function dibuja(g, t) {
  const s = escala(t), ay = ancla(t), hy = ay + HOR * s;
  cieloNoche(g, hy, 1, 0.3, 0, t, 0);
  const late = k.pulso(t, Tsiempre + 0.15, 0.25);
  luna(g, 540, ay, RL * s, 1, 1 + late * 1.2);
  mar(g, hy, t, 540, 1);
  const velo = 0.55 * tr(s, 1.4, 3);
  if (velo > 0.01) {
    const vg = g.createLinearGradient(0, 150, 0, 700);
    vg.addColorStop(0, `rgba(3,5,12,${velo})`); vg.addColorStop(0.6, `rgba(3,5,12,${velo * 0.7})`); vg.addColorStop(1, "rgba(3,5,12,0)");
    g.fillStyle = vg; g.fillRect(0, 0, 1080, 700);
  }
}
