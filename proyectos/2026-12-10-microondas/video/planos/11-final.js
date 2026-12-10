// «...hasta que hierve. Envíaselo a un amigo que le pueda interesar.»
// Dentro del microondas, la sopa hierve con fuerza (burbujas que revientan y mucho vapor). En «Envíaselo», la cámara
// sale hacia atrás, cruza la rejilla de la puerta y se aleja hasta ver el microondas entero, encendido, como al
// principio del video (así enlaza con el primer fotograma). El reloj llega a 0:00.
import * as k from "#kit";
import { v } from "#voz";
import { bol, caja, cocina, ondas, plato, puerta, remate, vapor, velo } from "../mundo.js";

export const desde = "hierve";
export const entrada = "corte";

const { suave: su, tramo: tr } = k;
const T0 = v.frase(12).t("hierve"), f13 = v.frase(13), Tenv = f13.inicio, Tami = f13.t("amigo"), Tfin = f13.fin;
export const momentos = { hierve: T0 + 0.05, sale: Tenv };

const pz = k.claves([[T0, 0.95], [Tenv - 0.1, 1.05], [Tfin + 0.3, 8.8]]);
const py = k.claves([[T0, 0.3], [Tenv - 0.1, 0.32], [Tfin + 0.3, 0.1]]);
const my = k.claves([[T0, -0.8], [Tenv - 0.1, -0.78], [Tfin + 0.3, -0.15]]);
const mz = k.claves([[T0, -0.1], [Tenv - 0.1, -0.1], [Tfin + 0.3, -0.3]]);
const camara = (t) => k.mira([0, py(t), pz(t)], [0, my(t), mz(t)]);

export function dibuja(g, t) {
  const cam = camara(t);
  if (cam.p[2] > 1.7) cocina(g, cam); else { g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920); }
  caja(g, cam);
  plato(g, cam, t);
  bol(g, cam, t, { hierve: 1, caliente: 1 });
  vapor(g, cam, t, 1, 2.2);
  ondas(g, cam, t, { sale: T0 - 3, cada: 0.3, n: 10, al: 1 - su(tr(t, Tenv, Tenv + 0.8)) });
  // el golpe de luz al romper a hervir
  k.brillo(g, 540, 1100, 1800, "255,170,90", 0.3 * k.pulso(t, T0 + 0.08, 0.12));
  puerta(g, cam, t);
  velo(g, 0.45);
  remate(g, t);
}
