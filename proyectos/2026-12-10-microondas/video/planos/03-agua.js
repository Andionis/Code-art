// «Y la comida está llena de agua: millones de moléculas con un lado positivo y otro negativo, como pequeños imanes.
//  La onda las jala hacia un lado y hacia el otro, más de dos mil millones de veces por segundo.
//  Giran, chocan y se frotan entre ellas,» (sigue en «como»: las manos)
// Dentro de la sopa, con una sola cámara.
// - «Y la comida»: la cámara avanza por el líquido rojo entre moléculas de agua; «moléculas»: llega a una, grande.
// - «positivo»: su lado de los hidrógenos se enciende en rojo, con +. «negativo»: el del oxígeno, en azul, con −.
//   «imanes»: todas se marcan a la vez; la cámara se aleja para verlas.
// - «La onda las jala»: pasan las ondas cian y todas giran a un lado; «hacia el otro»: al otro. Cada vez más rápido;
//   «millones»: la cifra, quieta, y todas vibran.
// - «Giran, chocan y se frotan»: se agitan y chocan entre ellas (chispas), y se van calentando.
import * as k from "#kit";
import { v } from "#voz";
import { remate, velo } from "../mundo.js";
import { HEROE, liquido, moleculas, ondasLiquido } from "../sopa.js";

export const desde = (v) => v.frase(5).inicio;
export const entrada = "corte";

const { suave: su, tramo: tr, claves } = k;
const f5 = v.frase(5), f6 = v.frase(6), f7 = v.frase(7);
const T0 = f5.inicio, Tmol = f5.t("moleculas"), Tpos = f5.t("positivo"), Tneg = f5.t("negativo"), Timan = f5.t("imanes");
const Tjala = f6.t("jala"), Totro = f6.t("otro"), Tmas = f6.t("mas"), Tmill = f6.t("millones"), Tf6 = f6.fin;
const Tgir = f7.t("giran"), Tcho = f7.t("chocan"), Tfro = f7.t("frotan"), Tcomo = f7.t("como");
const calma = (t) => 1 - 0.85 * su(tr(t, Tcomo - 0.5, Tcomo - 0.2));
export const momentos = { pos: Tpos, neg: Tneg, iman: Timan, jala: Tjala, otro: Totro, cifra: Tmill, chocan: Tcho };

// La cámara: avanza (ya en marcha) hasta la protagonista; se aleja en «imanes»; quieta mientras giran.
const dz = k.curva([[T0, 16], [Tmol + 0.2, 3.0], [Timan - 0.3, 3.0], [Timan + 0.9, 8.5], [Tgir, 9.5]], -9, 0);
const dx = claves([[T0, 0.8], [Tmol + 0.2, 0.15], [Timan + 0.9, 0.0]]);
const camara = (t) => k.mira([dx(t), HEROE[1] + 0.1, HEROE[2] + dz(t)], [dx(t) * 0.6, HEROE[1], HEROE[2] - 6]);

// La dirección de la onda: +1 (los hidrógenos a la derecha) o -1 (a la izquierda). Primero un lado, luego el otro;
// desde «más» va y viene cada vez más rápido.
const fase = (t) => { const u = Math.max(0, t - Tmas); return 0.9 * u * u * 6.2832 * 2.2; }; // la frecuencia sube sin saltos
const lado = (t) => {
  if (t < Totro) return 1;
  if (t < Tmas) return 1 - 2 * su(tr(t, Totro - 0.1, Totro + 0.25));
  return -Math.cos(fase(t));
};
const alinea = (t) => su(tr(t, Tjala - 0.15, Tjala + 0.3)) * (1 - 0.55 * su(tr(t, Tgir - 0.1, Tgir + 0.5)));

export function dibuja(g, t) {
  const cam = camara(t);
  const calor = 0.45 * su(tr(t, Tcho, Tfro + 0.9));
  liquido(g, t, calor);
  const S = lado(t), al = alinea(t), objetivo = (Math.PI * (1 - Math.max(-1, Math.min(1, S * 1.6)))) / 2;
  const tiembla = 0.25 * su(tr(t, Tmill - 0.3, Tmill + 0.2)) + 0.75 * su(tr(t, Tgir - 0.1, Tcho + 0.1)) * calma(t);
  const ang = (m, i, tt) => {
    const libre = m.a + m.gira * tt + (tt > Tgir ? (m.rnd - 0.5) * 7 * (Math.min(tt, Tcomo - 0.2) - Tgir + 0.15 * Math.max(0, tt - Tcomo + 0.2)) : 0);
    // mezcla el ángulo libre con el de la onda, por el camino corto
    let d = objetivo - libre; d = Math.atan2(Math.sin(d), Math.cos(d));
    return libre + d * al;
  };
  const todas = su(tr(t, Timan - 0.2, Timan + 0.3));
  moleculas(g, t, {
    cam, ang, calor, tiembla,
    mas: todas, menos: todas,
    masH: Math.max(todas, su(tr(t, Tpos - 0.1, Tpos + 0.25))), menosH: Math.max(todas, su(tr(t, Tneg - 0.1, Tneg + 0.25))),
  });
  // las ondas que pasan: entran en «jala» y se van con «Giran»
  ondasLiquido(g, t, su(tr(t, Tjala - 0.4, Tjala)) * (1 - su(tr(t, Tgir, Tgir + 0.6))), su(tr(t, Tmas, Tmill)));
  // los chispazos de los choques
  if (t > Tcho - 0.1) chispas(g, t, su(tr(t, Tcho - 0.1, Tcho + 0.3)) * (1 - su(tr(t, Tcomo - 0.5, Tcomo - 0.2))));
  // la cifra
  const cifra = su(tr(t, Tmill - 0.15, Tmill + 0.15)) * (1 - su(tr(t, Tgir - 0.1, Tgir + 0.25)));
  if (cifra > 0) {
    k.pastilla(g, 540, 1240, "2.450.000.000", "", "140,235,255", cifra, 96);
    k.pastilla(g, 540, 1370, "veces por segundo", "", "255,255,255", cifra, 54);
  }
  velo(g, 0.35);
  remate(g, t);
}

// Chispas cortas donde dos moléculas chocan: aparecen en sitios al azar, cada una dura un instante.
const azC = k.azar(77);
const CHISPAS = Array.from({ length: 60 }, () => ({ x: 80 + azC() * 920, y: 560 + azC() * 1100, t: azC() * 3, s: 60 + azC() * 90 }));
function chispas(g, t, al) {
  g.save(); g.globalCompositeOperation = "lighter";
  for (const c of CHISPAS) { const u = (((t * 1.2 + c.t) % 0.75) / 0.75); const p = Math.exp(-Math.pow((u - 0.5) / 0.12, 2)); if (p > 0.05) k.brillo(g, c.x, c.y, c.s, "255,220,150", 0.9 * p * al); }
  g.restore();
}
