// «Pero hay un problema: allá arriba, el tiempo pasa más rápido. Sus relojes se adelantan treinta y ocho millonésimas
// de segundo cada día.»
// Corte (otro sitio): arriba, en el espacio, un satélite con su reloj; abajo, la Tierra de noche con el reloj de tu
// celular. Las dos agujas giran juntas.
// - «allá arriba»: el reloj de arriba se enciende; en «rápido», su aguja acelera y se le adelanta a la de abajo: la
//   ventaja, una cuña roja que crece.
// - «Sus relojes se adelantan...»: la cuña sigue creciendo; en «treinta y ocho», «+0,000038 s» en rojo entre los dos.
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { espacio, satelite, tierraNoche, reloj } from "../mundo.js";

const f9 = v.frase(9), f10 = v.frase(10);
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "corte";

const Tarriba = f9.t("alla"), Trap = f9.t("rapido"), Tadel = f10.t("adelantan"), T38 = f10.t("treinta"), Tdia = f10.t("dia");
export const ARRIBA = [700, 790], ABAJO = [380, 1215], R = 200;
export const base = (t) => t * Math.PI; // una vuelta cada 2 s (las dos, mientras van juntas)
// lo que se adelanta la de arriba (radianes): crece desde «rápido» hasta el final de la frase 10, y se queda
export const ventaja = (t) => 1.6 * k.suave(k.tramo(t, Trap - 0.15, Tdia + 0.3));

export function escenaRelojes(g, t, { ventajaArriba, colorArriba, luzArriba, pastilla }) {
  espacio(g);
  tierraNoche(g, 540, 1460 + 1500, 1500);
  satelite(g, 250, 650, 120, -0.12, 0.5 * luzArriba);
  const a = base(t), b = a + ventajaArriba;
  reloj(g, ARRIBA[0], ARRIBA[1], R, b, colorArriba, ventajaArriba > 0.01 ? [a, b] : null);
  reloj(g, ABAJO[0], ABAJO[1], R, a, "120,230,255");
  k.etiqueta(g, 120, 760, "SATÉLITE", colorArriba, 1, 38);
  k.etiqueta(g, 620, 1250, "TIERRA", "120,230,255", 1, 38);
  if (pastilla) pastilla();
}

export function dibuja(g, t) {
  const rojo = k.suave(k.tramo(t, Trap - 0.2, Trap + 0.3));
  escenaRelojes(g, t, {
    ventajaArriba: ventaja(t),
    colorArriba: rojo > 0.5 ? "255,90,80" : "120,230,255",
    luzArriba: k.pulso(t, Tarriba + 0.1, 0.25),
    pastilla: () => k.pastilla(g, 730, 1085, "+0,000038", "s", "255,90,80", k.entra(k.tramo(t, T38 - 0.1, T38 + 0.15)), 84),
  });
  k.brillo(g, ARRIBA[0], ARRIBA[1], 600, "255,80,60", 0.5 * k.pulso(t, Trap + 0.1, 0.2));
  marcaDeAgua(g, { t });
}
