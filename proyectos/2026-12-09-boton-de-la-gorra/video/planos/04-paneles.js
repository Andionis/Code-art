// «Lo que queda arriba son seis pedazos de tela en forma de triángulo. Se cosen uno al lado del otro, como los gajos
// de una naranja. Y las seis puntas terminan juntas en el mismo lugar: arriba.»
// - La copa sola, de 3/4; «seis»: el botón sale volando y la copa se abre en seis pétalos que caen planos (la cámara
//   sube a verla desde arriba); se encienden uno a uno, con su número, hasta «triángulo».
// - «Se cosen»: los triángulos se levantan y se juntan, y las costuras se dibujan de abajo arriba.
// - «naranja»: la cámara se aparta y a su lado una naranja se abre en seis gajos, igual.
// - «seis puntas»: la naranja se va; la copa se abre un poco y sus seis puntas brillan; «juntas»: se cierran en un
//   punto, con un destello; «arriba»: la cámara sube a la punta.
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { estudio, vineta, velo, gorraConTela, puntoPanel, H } from "../mundo.js";

export const desde = "lo";
export const entrada = "corte";

const { suave: su, tramo: tr, mez, entra } = k;
const f7 = v.frase(7), f8 = v.frase(8), f9 = v.frase(9);
const T0 = f7.inicio, Tseis = f7.t("seis"), Ttri = f7.t("triangulo");
const Tcosen = f8.t("cosen"), Tgajos = f8.t("gajos"), Tnar = f8.t("naranja");
const Tpuntas = f9.t("puntas"), Tjuntas = f9.t("juntas"), Tarriba = f9.t("arriba"), Tfin = f9.fin;

const cam = k.ruta([
  [T0, { pos: [1.7, 1.8, 2.5], mira: [0, 0.4, 0] }],
  [Tseis + 1.0, { pos: [0.25, 5.4, 2.3], mira: [0, 0, 0.15] }],
  [Tcosen + 0.2, { pos: [0.3, 5.3, 2.4], mira: [0, 0, 0.15] }],
  [Tnar + 0.1, { pos: [1.25, 3.4, 6.3], mira: [1.15, 0.35, 0] }],
  [Tpuntas + 0.2, { pos: [0.7, 3.1, 3.5], mira: [0, 0.5, 0] }],
  [Tjuntas + 0.3, { pos: [0.4, 2.9, 2.7], mira: [0, 0.6, 0] }],
  [Tarriba + 0.3, { pos: [0.02, H + 1.05, 0.38], mira: [0, H, 0] }],
]);

// la copa: se abre en estrella en «seis», vuelve a cerrarse en «Se cosen», se abre un poco en «puntas» y se junta
const plano = (t) => su(tr(t, Tseis - 0.05, Tseis + 0.9)) * (1 - su(tr(t, Tcosen - 0.1, Tgajos - 0.1)));
const abre = (t) => 0.12 * su(tr(t, Tseis - 0.05, Tseis + 0.5)) * (1 - su(tr(t, Tcosen - 0.1, Tgajos - 0.1)))
  + 0.32 * su(tr(t, f9.inicio, Tpuntas + 0.15)) * (1 - su(tr(t, Tjuntas - 0.35, Tjuntas + 0.05)));
const cose = (t) => t < Tcosen ? 1 : su(tr(t, Tcosen, Tnar - 0.2));
// cuándo se enciende cada pétalo
const Tpet = (i) => Tseis + 0.35 + i * ((Ttri - Tseis - 0.2) / 6);

export function dibuja(g, t) {
  estudio(g, t);
  const c = cam(t);
  const pl = plano(t), ab = abre(t);
  const vuela = entra(tr(t, Tseis - 0.1, Tseis + 0.5));
  const apagaNum = 1 - su(tr(t, Tcosen - 0.2, Tcosen + 0.2));
  const lista = [{
    sinVisera: true, plano: pl, abre: ab, cose: cose(t), giro: 0,
    boton: { sube: 4 * vuela, al: vuela < 0.99 ? 1 : 0 },
    sinBoton: vuela >= 0.99,
    brilloPanel: (i) => 0.35 * su(tr(t, Tpet(i), Tpet(i) + 0.15)) * apagaNum,
    alSombra: 1 - pl,
  }];
  // la naranja: llega por la derecha en «gajos», se abre en «naranja» y se va en «puntas»
  const llegaN = entra(tr(t, Tgajos - 0.5, Tgajos + 0.1)), vaN = su(tr(t, f9.inicio, Tpuntas + 0.2));
  if (llegaN > 0 && vaN < 1) {
    const pn = [mez(5.5, 2.35, llegaN) + 4 * vaN, 0.95, 0];
    lista.push({ esfera: true, sinVisera: true, sinBoton: true, color: "#ff9a1f", pos: pn, esc: 0.86, sombra: false, giro: 0.4 + 0.3 * t + 0.5 });
    lista.push({ esfera: true, sinVisera: true, sinBoton: true, color: "#f5891c", pos: pn, esc: 0.95, sinDorso: true, giro: 0.4 + 0.3 * t, abre: 0.2 * su(tr(t, Tnar - 0.15, Tnar + 0.35)), suelo: -0.04, alSombra: 0.8 });
  }
  gorraConTela(g, c, lista);

  // los números de los pétalos
  if (apagaNum > 0.01) {
    for (let i = 0; i < 6; i++) {
      const a = su(tr(t, Tpet(i), Tpet(i) + 0.15));
      if (a <= 0) continue;
      const p = k.proyecta(c, puntoPanel(i, 0, 0.38, ab, pl));
      if (p) k.pastilla(g, p.x, p.y, String(i + 1), "", "255,255,255", a * apagaNum, 70);
    }
  }
  // las seis puntas brillan y se juntan
  const brP = su(tr(t, Tpuntas - 0.1, Tpuntas + 0.2)) * (1 - su(tr(t, Tjuntas + 0.1, Tjuntas + 0.6)));
  if (brP > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 6; i++) {
      const p = k.proyecta(c, puntoPanel(i, 0, 0.985, ab, pl));
      if (p) k.brillo(g, p.x, p.y, 120, "255,230,160", brP);
    }
    g.restore();
  }
  const fl = k.pulso(t, Tjuntas + 0.05, 0.12);
  if (fl > 0.01) {
    const p = k.proyecta(c, [0, H, 0]);
    if (p) { g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, p.x, p.y, 600, "255,230,190", 0.7 * fl); g.restore(); }
  }
  vineta(g);
  velo(g, 0.35);
  if (process.env.SIN_MARCA !== "1") marcaDeAgua(g, { t }); // SIN_MARCA=1: para la portada
}

export const momentos = { abre: Tseis, petalos: Array.from({ length: 6 }, (_, i) => Tpet(i)), cose: Tcosen, naranja: Tnar, juntas: Tjuntas + 0.05 };
