// «Para entenderlo, hay que desarmar una gorra. Primero sale la visera. Por dentro no es tela: lleva una lámina de
// cartón o de plástico, para que no se doble.»
// - La gorra roja sola, de 3/4, girando despacio; «desarmar»: salta en piezas (el botón arriba, la visera adelante,
//   los paneles se separan) y vuelve a juntarse en «gorra».
// - «sale la visera»: la visera se despega y viene hacia la cámara; la copa se va hacia el fondo.
// - «Por dentro no es tela»: la tela de encima se pela de lado a lado y deja ver la lámina blanca («plástico»).
// - «para que no se doble»: la visera se dobla hacia abajo y vuelve de golpe, con un rebote; reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { estudio, vineta, velo, gorraConTela } from "../mundo.js";

export const desde = "para";
export const entrada = "corte";

const { suave: su, tramo: tr, mez } = k;
const f3 = v.frase(3), f4 = v.frase(4), f5 = v.frase(5);
const T0 = f3.inicio, Tdes = f3.t("desarmar"), Tgorra = f3.t("gorra");
const Tsale = f4.t("sale"), Tvisera = f4.t("visera");
const Ttela = f5.t("tela"), Tlamina = f5.t("lamina"), Tplas = f5.t("plastico"), Tpara = f5.t("para"), Tdoble = f5.t("doble"), Tfin = f5.fin;

const cam = k.ruta([
  [T0, { pos: [2.3, 1.7, 3.3], mira: [0, 0.3, 0] }],
  [Tgorra + 0.2, { pos: [2.1, 1.8, 3.6], mira: [0, 0.3, 0.2] }],
  [Tvisera + 0.2, { pos: [0.4, 2.7, 3.9], mira: [0, 0.1, 1.5] }],
  [Tplas, { pos: [-0.5, 2.6, 3.8], mira: [0, 0.05, 1.5] }],
  [Tpara + 0.1, { pos: [-2.6, 1.15, 2.9], mira: [0, -0.15, 1.45] }],
  [Tfin + 0.2, { pos: [-2.7, 1.1, 3.0], mira: [0, -0.15, 1.45] }],
]);

// la gorra se desarma en «desarmar» y vuelve en «gorra»
const explota = (t) => k.entra(tr(t, Tdes - 0.05, Tdes + 0.3)) * (1 - su(tr(t, Tgorra - 0.1, Tgorra + 0.35)));
// la visera sale
const sale = (t) => su(tr(t, Tsale - 0.1, Tvisera + 0.25));
// el doble y su rebote
function dobla(t) {
  const a = tr(t, Tpara, Tdoble + 0.05);
  if (t < Tdoble + 0.05) return 1.1 * su(a);
  const u = t - (Tdoble + 0.05);
  return 1.1 * Math.cos(u * 24) * Math.exp(-u * 8);
}

export function dibuja(g, t) {
  estudio(g, t);
  const c = cam(t);
  const e = explota(t), s = sale(t);
  const giro = 0.25 * (t - T0);
  const copa = {
    giro, pos: [2.6 * su(tr(t, Tsale, Tvisera + 0.5)), -0.6 * su(tr(t, Tsale, Tvisera + 0.5)), -2.4 * su(tr(t, Tsale, Tvisera + 0.5))], abre: 0.4 * e,
    sinVisera: true, boton: { sube: 0.7 * e }, alSombra: 1,
  };
  const voff = [0, -0.1 * e + 0.25 * s, 0.75 * e + 0.6 * s];
  const visera = {
    giro: giro * (1 - s), paneles: 0, sinBoton: true, sombra: false,
    visera: { off: voff, gira: 0, pela: su(tr(t, f5.t("dentro"), Tplas - 0.1)), dobla: dobla(t) },
  };
  const alCopa = 1 - su(tr(t, Tsale + 0.1, Tvisera + 0.3));
  if (alCopa > 0.01) gorraConTela(g, c, [copa], alCopa);
  gorraConTela(g, c, [visera]);
  vineta(g);
  velo(g, 0.35);
  if (process.env.SIN_MARCA !== "1") marcaDeAgua(g, { t }); // SIN_MARCA=1: para la portada
}

export const momentos = { desarmar: Tdes, junta: Tgorra + 0.3, sale: Tsale, pela: Ttela, doble: Tdoble + 0.05 };
