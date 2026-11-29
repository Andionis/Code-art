// «Y la Tierra entera, en una bola de trescientos metros.»
// El espacio: la Tierra grande, girando.
// - Fotograma 0: la Tierra llena media pantalla, con sus nubes.
// - «en una bola»: se aprieta de golpe hasta una bolita azul brillante; fogonazo.
// - «trescientos metros»: la cifra «300 m» debajo. Reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";

export const desde = (v) => v.frase(11).inicio;

const { suave: su, tramo: tr, mez, sale } = k;
const f11 = v.frase(11);
const T0 = f11.inicio, Tbola = f11.t("bola"), Ttres = f11.t("trescientos");
export const Taprieta = Tbola - 0.25, Tlista = Tbola + 0.05;
const C = [540, 980], RT = 420;
const cielo = k.cielo(23, 2400, [0, 0, -200], 700, 40);
const cam = k.mira([0, 0, 30], [0, 0, 0]);

export function dibuja(g, t) {
  k.fondo(g, cam);
  k.estrellas(g, cam, null, cielo);
  const u = sale(tr(t, Taprieta, Tlista));
  if (u < 1) {
    const r = RT * mez(1, 0.05, u);
    k.tierra(g, C[0], C[1], r, (t - T0) * 0.08 + u * 0.5);
    k.brillo(g, C[0], C[1], r * 2.2 + 40, "azul", 0.3 + 0.7 * u);
  }
  if (t >= Tlista - 0.03) {
    const late = k.pulso(t, Tlista + 0.05, 0.2);
    k.brillo(g, C[0], C[1], 260, "azul", 0.8 + 0.2 * late);
    k.estrella(g, "azul", C[0], C[1], 26, t * 2, 0.5 + 0.8 * late);
    k.fogonazo(g, C[0], C[1], t - Tlista, 900, "190,215,255");
  }
  const al = tr(t, Ttres - 0.1, Ttres + 0.15);
  if (al > 0) k.pastilla(g, 540, 1250, k.fmt(Math.round(300 * k.entra(tr(t, Ttres - 0.1, Ttres + 0.5)))), "m", "190,215,255", al, 104);
}
