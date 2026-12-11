// «¿Qué pasaría si esta noche la Luna desapareciera? La noche se quedaría negra… y eso sería lo de menos.»
// El mar de noche, con una sola cámara.
// - Fotograma 0: pegados a la Luna llena, sus cráteres llenan la pantalla; la cámara se aleja deprisa y en «Luna» la
//   Luna está enorme sobre el mar, con su camino de luz en las olas.
// - «desapareciera»: se enciende un instante y se apaga entera, encogiéndose; su camino de luz se va con ella.
// - «La noche se quedaría negra»: el cielo se oscurece y salen las estrellas y la Vía Láctea, que la Luna tapaba.
// - «y eso sería lo de menos»: la cámara baja hacia las olas oscuras y se para.
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { luna, cieloNoche, mar, viaLactea } from "../mundo.js";

export const desde = 0;

const { suave: su, tramo: tr, mez, claves } = k;
const f1 = v.frase(1), f2 = v.frase(2);
const Tluna = f1.t("luna"), Tdes = f1.t("desapareciera"), Tnoche = f2.t("noche"), Ty = f2.t("y"), Tmenos = f2.t("menos");
export const momentos = { llega: Tluna, apaga: Tdes + 0.12, baja: Ty };

// el mundo (a escala 1): la Luna en (0, 0) de radio 260; el horizonte 470 más abajo
const RL = 260, HOR = 470;
// la escala: pegada a la Luna en el fotograma 0, ya alejándose; frena en «Luna»
const logS = claves([[0, Math.log(3.6)], [0.9, Math.log(1.8)], [Tluna + 0.25, Math.log(1)]]);
const escala = (t) => Math.exp(logS(Math.min(t, Tluna + 0.25)));
// dónde queda la Luna en la pantalla: del centro a su sitio, a la vez que se aleja
const ancla = (t) => mez(960, 760, su(tr(t, 0, Tluna + 0.25)));
// la cámara baja: todo sube en pantalla, desde «y» hasta antes de «menos»
const baja = (t) => 480 * su(tr(t, Ty - 0.05, Tmenos + 0.45));

export function dibuja(g, t) {
  const s = escala(t), ay = ancla(t) - baja(t);
  const hy = ay + HOR * s;
  // la Luna se apaga: un destello corto en «desapareciera» y se va, encogiéndose
  const fuera = su(tr(t, Tdes + 0.12, Tdes + 0.85));
  const luz = 1 - su(tr(t, Tdes + 0.15, Tdes + 1.1));                 // su luz en el cielo y en el mar
  const estr = 0.3 + 0.7 * su(tr(t, Tdes + 0.4, Tnoche));
  const via = su(tr(t, Tdes + 0.55, f2.t("negra") + 0.3));
  cieloNoche(g, hy, luz, estr, baja(t), t, via);
  const destello = 0.6 * k.pulso(t, Tdes + 0.1, 0.12);
  luna(g, 540, ay, RL * s * (1 - 0.18 * fuera), 1 - fuera, 1 + destello * 2);
  mar(g, hy, t, 540, luz);
  // la Vía Láctea se refleja, borrosa, en el agua
  if (via > 0.01 && hy < 1920) {
    g.save(); g.beginPath(); g.rect(0, hy, 1080, 1920 - hy); g.clip();
    g.globalCompositeOperation = "lighter"; g.globalAlpha *= 0.22 * via;
    g.translate(0, 2 * hy); g.scale(1, -1); g.drawImage(viaLactea, 0, -600 + baja(t) * 0.4);
    g.restore();
  }
  // un velo suave arriba mientras la Luna llena la pantalla, para que se lea el subtítulo
  const velo = 0.55 * tr(s, 1.4, 3);
  if (velo > 0.01) {
    const vg = g.createLinearGradient(0, 150, 0, 700);
    vg.addColorStop(0, `rgba(3,5,12,${velo})`); vg.addColorStop(0.6, `rgba(3,5,12,${velo * 0.7})`); vg.addColorStop(1, "rgba(3,5,12,0)");
    g.fillStyle = vg; g.fillRect(0, 0, 1080, 700);
  }
  marcaDeAgua(g, { t });
}
