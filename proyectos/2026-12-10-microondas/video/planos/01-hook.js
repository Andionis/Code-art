// «¿Cómo calienta la comida un microondas, si adentro no hay fuego? No la calienta: hace que la comida se caliente sola.»
// El microondas encendido, con una sola cámara.
// - Fotograma 0: la cámara vuela hacia el microondas encendido, atraviesa la rejilla de la puerta y entra en la caja
//   naranja; el plato gira con la sopa.
// - «fuego»: una llama fantasma se enciende alrededor de la sopa y se apaga como un soplido.
// - «No la calienta»: las paredes se ven frías (azuladas) un momento.
// - «hace que la comida»: la cámara baja hacia la sopa. «sola»: hierve sola, burbujas y vapor que suben.
import * as k from "#kit";
import { v } from "#voz";
import { bol, caja, cocina, plato, puerta, remate, vapor, velo, BOL } from "../mundo.js";

export const desde = 0;

const { suave: su, tramo: tr, curva, claves } = k;
const f1 = v.frase(1), f2 = v.frase(2);
const Tmic = f1.t("microondas"), Tsi = f1.t("si"), Tno = f1.t("no"), Tfue = f1.t("fuego");
const Tno2 = f2.t("no"), Thace = f2.t("hace"), Tsola = f2.t("sola"), Tfin = f2.fin;
export const momentos = { cruza: 0.82, llama: Tfue, soplo: Tfue + 0.5, hierve: Tsola };

// La cámara: llega volando (ya en marcha en el fotograma 0), cruza la puerta y frena dentro mirando la sopa; baja
// hacia la sopa en «hace».
const pz = curva([[0, 8.8], [0.82, 1.62], [1.45, 1.6], [Thace, 1.3], [Tsola + 0.1, 1.0]], -13, 0);
const py = curva([[0, 0.1], [0.82, 0.2], [1.45, 0.45], [Thace, 0.45], [Tsola + 0.1, 0.25]], 0, 0);
const mx = () => 0;
const my = claves([[0, -0.15], [1.45, -0.55], [Thace, -0.6], [Tsola + 0.1, -0.75]]);
const mz = claves([[1.45, -0.3], [Thace, -0.3], [Tsola + 0.1, -0.1]]);
const camara = (t) => k.mira([0, py(t), pz(t)], [mx(t), my(t), mz(t)]);

export function dibuja(g, t) {
  const cam = camara(t);
  const fuera = cam.p[2] > 1.7;
  if (fuera) cocina(g, cam);
  else { g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920); }
  const frio = 0.85 * su(tr(t, Tno2 - 0.05, Tno2 + 0.35)) * (1 - su(tr(t, Thace - 0.1, Thace + 0.4)));
  caja(g, cam, { frio });
  plato(g, cam, t);
  // la llama fantasma bajo la sopa: se enciende en «fuego» y se apaga de un soplido
  const llama = su(tr(t, Tfue - 0.2, Tfue + 0.05)) * (1 - su(tr(t, Tfue + 0.3, Tfue + 0.6)));
  if (llama > 0.01) {
    const P = k.proyecta(cam, [0, BOL.y + 0.02, 0]);
    if (P) {
      const esc = 1400 / P.z;
      g.save(); g.globalAlpha *= 0.75 * llama;
      k.anilloDeLlamas(g, P.x, P.y, esc * 0.98, esc * 0.98 * 0.42, t, 1, false, 34, esc * 0.3 * (0.4 + 0.6 * llama));
      g.restore();
    }
  }
  const hierve = su(tr(t, Tsola - 0.25, Tsola + 0.4));
  bol(g, cam, t, { hierve, caliente: hierve });
  if (llama > 0.01) {
    const P = k.proyecta(cam, [0, BOL.y + 0.02, 0]);
    if (P) {
      const esc = 1400 / P.z;
      g.save(); g.globalAlpha *= 0.75 * llama;
      k.anilloDeLlamas(g, P.x, P.y, esc * 0.98, esc * 0.98 * 0.42, t, 1, true, 34, esc * 0.3 * (0.4 + 0.6 * llama));
      g.restore();
    }
  }
  // el humito del soplido
  const humo = k.pulso(t, Tfue + 0.6, 0.25);
  vapor(g, cam, t, Math.max(0.25, 0.25 + 0.75 * hierve, 0.6 * humo), 1.4 + 0.6 * hierve);
  puerta(g, cam, t);
  // el fogonazo al cruzar la rejilla
  k.brillo(g, 540, 960, 2400, "255,190,110", 0.35 * k.pulso(t, 0.84, 0.08));
  velo(g, 0.45);
  remate(g, t);
}
