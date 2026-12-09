// «¿Por qué todas las gorras tienen un botón arriba? No abrocha nada, no se mueve… y aun así está en todas.»
// - Fotograma 0: la gorra roja enorme, girando rápido; la cámara cae en picada hacia su punta y en «botón» frena
//   encima del botón, que llena media pantalla, con un destello.
// - «No abrocha nada»: la cámara se aparta un poco; «no se mueve»: la gorra gira debajo y el botón sigue en su sitio,
//   en el eje.
// - «y aun así está en todas»: la cámara se aleja y caen gorras de colores alrededor, cada una con su botón; en
//   «todas», todos los botones brillan a la vez. Reposa antes del corte en «Para».
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { estudio, vineta, velo, gorraConTela, H } from "../mundo.js";

export const desde = 0;

const { suave: su, tramo: tr } = k;
const f1 = v.frase(1), f2 = v.frase(2);
const Tboton = f1.t("boton"), Tarriba = f1.t("arriba");
const Tno = f2.t("no"), Tmueve = f2.t("mueve"), Ty = f2.t("y"), Ttodas = f2.t("todas"), Tfin = f2.fin;

const cam = k.ruta([
  [0, { pos: [0.9, 2.6, 3.4], mira: [0, 0.35, 0] }],
  [Tboton + 0.05, { pos: [0.02, H + 0.46, 0.24], mira: [0, H + 0.02, 0] }],
  [Tarriba + 0.5, { pos: [0.02, H + 0.5, 0.27], mira: [0, H + 0.02, 0] }],
  [Tmueve + 0.35, { pos: [0.4, 2.2, 2.1], mira: [0, 0.5, 0] }],
  [Ty + 0.1, { pos: [0.5, 2.4, 2.6], mira: [0, 0.5, 0] }],
  [Ttodas + 0.05, { pos: [0.5, 5.6, 7.8], mira: [0, -0.2, -0.9] }],
]);

// el giro: rápido al principio, frena en «botón»; luego gira despacio
const giro = (t) => {
  const u = Math.min(t, Tboton + 0.1);
  const g0 = 9 * u - (9 / (2 * (Tboton + 0.1))) * u * u;
  return g0 + 0.9 * su(tr(t, Tno, Tmueve + 0.4)) * 2.4 + 0.15 * Math.max(0, t - Tboton);
};

// las otras gorras: llegan cayendo una tras otra entre «y» y «todas»
const COLORES = ["#2c6fe0", "#f2c230", "#1fa463", "#f4f4f4", "#222832", "#ff7a1a", "#8a3fd1", "#e94f9a", "#19b5c9"];
const OTRAS = COLORES.map((c, i) => {
  const a = -2.2 + (i / (COLORES.length - 1)) * 4.4 + (i % 2 ? 0.12 : -0.12), r = i % 2 ? 3.6 : 2.6;
  return { color: c, x: Math.sin(a) * r * 0.78, z: -Math.cos(a) * r * 0.65 + 0.4, gi: i * 1.7, t0: Ty - 0.1 + i * 0.095 };
});

export function dibuja(g, t) {
  estudio(g, t);
  const c = cam(t);
  const brillo = k.pulso(t, Tboton + 0.02, 0.12) * 0.9 + 0.45 * k.pulso(t, Ttodas + 0.05, 0.14);
  const lista = [{ giro: giro(t), boton: { brillo } }];
  for (const o of OTRAS) {
    const u = tr(t, o.t0, o.t0 + 0.42);
    if (u <= 0) continue;
    const y = 5 * (1 - k.entra(u)) * (1 - k.entra(u)) + 0.25 * Math.sin(u * Math.PI) * (1 - u) * 0;
    const caida = u < 1 ? 6 * Math.pow(1 - u, 2) : 0;
    const bote = 0.18 * Math.max(0, Math.sin(tr(t, o.t0 + 0.42, o.t0 + 0.62) * Math.PI));
    lista.push({ pos: [o.x, caida + bote, o.z], giro: o.gi + 0.15 * t, color: o.color, detalle: true, boton: { brillo }, alSombra: 1 - Math.min(1, caida / 4) });
    void y;
  }
  gorraConTela(g, c, lista);
  // el destello del botón en «botón»
  const p = k.proyecta(c, [0, H + 0.04, 0]);
  if (p) {
    const d = k.pulso(t, Tboton + 0.02, 0.1);
    if (d > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, p.x, p.y, 900, "255,200,180", 0.3 * d); g.restore(); }
  }
  vineta(g);
  velo(g, 0.35);
  if (process.env.SIN_MARCA !== "1") marcaDeAgua(g, { t }); // SIN_MARCA=1: para la portada
}

export const golpes = OTRAS.map((o) => o.t0 + 0.42);
export const momentos = { boton: Tboton, todas: Ttodas };
