// «Por eso nadar lo agota, y casi siempre prefiere caminar con sus brazos.»
// Corte en «Por»: el fondo del mar, con arena y piedras, a la luz del agua.
// - Primer fotograma: el pulpo baja despacio desde arriba, con los brazos colgando, cansado.
// - «agota»: se deja caer sobre la arena; el manto se afloja.
// - «caminar»: apoya los brazos y camina por la arena hacia la derecha; la cámara lo acompaña. Se para antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { mar, pulpo, velo } from "../mundo.js";

export const desde = "por#4";

const { suave: su, tramo: tr, mez, entra } = k;
const f9 = v.frase(9);
const T0 = f9.inicio, Tago = f9.t("agota"), Tcam = f9.t("caminar"), Tfin = f9.fin;
export const momentos = { posa: Tago + 0.35, camina: Tcam };

const SUELO = 560;

export function dibuja(g, t) {
  const baja = su(tr(t, T0 - 0.2, Tago + 0.4));
  const anda = su(tr(t, Tcam - 0.25, Tfin - 0.1));
  const ox = -120 + 440 * anda;
  const oy = mez(-200, 270, baja) + 10 * Math.sin(t * 5.2) * anda;
  const c = { x: ox * 0.35 + 60, y: 200, s: 0.85 };
  mar(g, c, t, { suelo: SUELO });
  const posar = su(tr(t, Tago - 0.1, Tago + 0.5));
  const camina = su(tr(t, Tcam - 0.4, Tcam + 0.1)) * (1 - 0.6 * su(tr(t, Tfin - 0.3, Tfin)));
  const cuelga = 1 - posar;
  // la sombra sobre la arena
  const [sx, sy] = [540 + (ox - c.x) * c.s, 960 + (SUELO + 10 - c.y) * c.s];
  g.fillStyle = `rgba(30,20,5,${0.25 + 0.2 * baja})`; g.beginPath(); g.ellipse(sx, sy, 380 * c.s, 40 * c.s, 0, 0, 6.283); g.fill();
  const relax = Math.max(0, 1 - cuelga * 0.8 - camina);
  pulpo(g, c, t * (1 - 0.6 * cuelga), {
    x: ox, y: oy, s: 1, rot: 0.06 * Math.sin(t * 5.2) * camina,
    pose: { relax, nada: cuelga * 0.8, camina }, contrae: -0.15 * posar * (1 - camina), ver: 0,
  });
  // la arena que levanta al posarse
  const polvo = k.pulso(t, Tago + 0.45, 0.6);
  if (polvo > 0.01) {
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI, d = 120 + 260 * su(tr(t, Tago + 0.3, Tago + 1.2));
      g.fillStyle = `rgba(220,200,150,${0.35 * polvo})`;
      g.beginPath(); g.arc(sx + Math.cos(a) * d * (i % 2 ? 1 : -1), sy - Math.sin(a) * 60 - 20, 30 + (i % 3) * 12, 0, 6.283); g.fill();
    }
  }
  velo(g, 0.5);
}
