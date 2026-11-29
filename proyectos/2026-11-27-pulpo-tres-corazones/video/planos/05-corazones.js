// «Por eso cada branquia tiene su propio corazón, que empuja la sangre a través de ella. Y el tercero, el más grande, la
// manda cargada de oxígeno a todo el cuerpo. Pero cuando el pulpo nada, ese corazón grande deja de latir.»
// Corte en «Por»: dentro del pulpo, de cerca, como en las branquias; la sangre va lenta.
// - «propio»: al pie de cada branquia nace un corazón pequeño que late. «empuja»: la sangre vuelve a correr rápida.
// - «tercero»: aparece el corazón grande y la cámara se aleja hasta ver el pulpo entero. «manda… cuerpo»: la sangre
//   azul baja por los ocho brazos hasta la punta, y en «cuerpo» todo el pulpo brilla.
// - «nada»: el pulpo aprieta el manto y sale nadando hacia arriba. «latir»: el corazón grande se apaga y la sangre de
//   los brazos se para. Reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { mar, pulpo, integra, latido, velo } from "../mundo.js";

export const desde = "por#3";

const { suave: su, tramo: tr, mez, entra, claves } = k;
const f6 = v.frase(6), f7 = v.frase(7), f8 = v.frase(8);
const Tpro = f6.t("propio"), Temp = f6.t("empuja"), Tter = f7.t("tercero"), Tgra = f7.t("grande"), Tman = f7.t("manda"), Tcue = f7.t("cuerpo");
const Tnad = f8.t("nada"), Tlat = f8.t("latir");
export const momentos = { propio: Tpro, empuja: Temp, tercero: Tter, cuerpo: Tcue, nada: Tnad, latir: Tlat };

const lento = (t) => 1 - su(tr(t, Temp - 0.2, Temp + 0.5));
const para = (t) => su(tr(t, Tlat - 0.1, Tlat + 0.35));
const fase = integra((t) => 90 * (1 - 0.88 * lento(t)) * (1 - 0.85 * para(t)), 40);

const nadaU = (t) => su(tr(t, Tnad - 0.1, Tnad + 0.3));
const sube = (t) => entra(tr(t, Tnad, Tnad + 0.9));
const camY = claves([[0, -270], [Tter, -270], [Tgra + 0.3, 90], [Tnad, 90], [Tnad + 0.9, -330]]);
const camS = claves([[0, 2.25], [Tter, 2.25], [Tgra + 0.3, 1.12], [Tnad, 1.12], [Tnad + 0.9, 1.1]]);
const camYf = (t) => (t < Tter ? -270 : camY(t)), camSf = (t) => (t < Tter ? 2.25 : camS(t));

export function dibuja(g, t) {
  const c = { x: 0, y: camYf(t), s: camSf(t) };
  mar(g, { x: 0, y: -200 + c.y * 0.3, s: 1 }, t, {});
  const chicos = entra(tr(t, Tpro - 0.15, Tpro + 0.3)), grande = entra(tr(t, Tter - 0.1, Tter + 0.3));
  const nada = nadaU(t), p = para(t);
  const brazos = su(tr(t, Tman - 0.1, Tcue + 0.1));
  pulpo(g, c, t, {
    x: 0, y: -180 * sube(t), s: 1, rot: 0,
    pose: { relax: 1 - nada, nada, camina: 0 }, contrae: nada * (1 - 0.4 * su(tr(t, Tnad + 0.5, Tnad + 0.9))), ver: 1,
    lat: { b: [latido(t, 100, 0.4) * chicos, latido(t, 100, 0.4) * chicos, latido(t, 82) * grande * (1 - p)], on: [1, 1, 1 - p], al: [chicos, chicos, grande] },
    sangre: { fase: fase(t), al: 1, branquias: 1, lento: lento(t), brazos, salida: (0.25 + 0.75 * grande) * (1 - 0.75 * p) },
  });
  // en «cuerpo», todo el pulpo brilla de azul
  const brilla = k.pulso(t, Tcue + 0.1, 0.6);
  if (brilla > 0.01) k.brillo(g, 540, 960 + (180 - c.y) * c.s, 1600, "90,170,255", 0.5 * brilla);
  // los corazones pequeños nacen con un destello
  const nace = k.pulso(t, Tpro + 0.1, 0.35);
  if (nace > 0.01) for (const sx of [-100, 100]) k.brillo(g, 540 + (sx - c.x) * c.s, 960 + (-138 - c.y) * c.s, 500, "255,90,150", 0.6 * nace);
  velo(g, 0.55);
}
