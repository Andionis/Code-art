// «Así que el microondas no cocina: pone a» (sigue en «bailar»: las moléculas)
// Otra vez dentro del microondas: la sopa gira en su plato, humeando, y las ondas cian rebotan alrededor. La cámara se
// acerca despacio a la sopa y se para antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { bol, caja, ondas, plato, remate, vapor, velo } from "../mundo.js";

export const desde = (v) => v.frase(12).inicio;
export const entrada = "corte";

const f12 = v.frase(12);
const T0 = f12.inicio, Tbai = f12.t("bailar");
const K = (lista) => [0, 1, 2].map((i) => k.claves(lista.map(([t, p]) => [t, p[i]])));
const POS = K([[T0, [0, 0.55, 1.55]], [Tbai - 0.25, [0, 0.3, 1.0]]]);
const MIR = K([[T0, [0, -0.6, -0.3]], [Tbai - 0.25, [0, -0.75, -0.1]]]);
const camara = (t) => k.mira(POS.map((f) => f(t)), MIR.map((f) => f(t)));

export function dibuja(g, t) {
  const cam = camara(t);
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  caja(g, cam);
  plato(g, cam, t);
  bol(g, cam, t, { hierve: 0.5, caliente: 1 });
  vapor(g, cam, t, 0.8, 1.8);
  ondas(g, cam, t, { sale: T0 - 3, cada: 0.3, n: 10, al: 1 - k.suave(k.tramo(t, Tbai - 0.7, Tbai - 0.3)) });
  velo(g, 0.45);
  remate(g, t);
}
