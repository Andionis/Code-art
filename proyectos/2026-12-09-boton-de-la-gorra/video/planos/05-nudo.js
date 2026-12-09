// «Ahí se cruzan todas las costuras, y queda un nudo de hilo feo, con un agujerito en medio. El botón lo tapa todo de
// un solo golpe.»
// Sigue de la punta (plano 04), muy de cerca y desde arriba.
// - «costuras»: las seis costuras llegan al centro; «nudo»: se enredan en un nudo de hilos; «agujerito»: en medio se
//   abre el hueco oscuro.
// - «botón»: el botón entra cayendo desde arriba; «tapa»: tapa el nudo de golpe, con una onda; la cámara sube un poco
//   y reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { estudio, vineta, velo, gorraConTela, H } from "../mundo.js";

export const desde = (v) => v.frase(10).inicio;
export const entrada = "sigue";

const { suave: su, tramo: tr, mez, entra } = k;
const f10 = v.frase(10), f11 = v.frase(11);
const T0 = f10.inicio, Tcost = f10.t("costuras"), Tnudo = f10.t("nudo"), Tagu = f10.t("agujerito");
const Tboton = f11.t("boton"), Ttapa = f11.t("tapa"), Tgolpe = f11.t("golpe"), Tfin = f11.fin;

const cam = k.ruta([
  [T0 - 0.1, { pos: [0.02, H + 1.05, 0.38], mira: [0, H, 0] }],
  [Tnudo, { pos: [0.01, H + 0.62, 0.2], mira: [0, H, 0] }],
  [Tagu + 0.4, { pos: [0.01, H + 0.5, 0.17], mira: [0, H, 0] }],
  [Ttapa, { pos: [0.01, H + 0.55, 0.19], mira: [0, H, 0] }],
  [Tfin, { pos: [0.02, H + 0.85, 0.3], mira: [0, H, 0] }],
]);

export function dibuja(g, t) {
  estudio(g, t);
  const c = cam(t);
  const nudo = su(tr(t, Tcost, Tnudo + 0.8));
  const agu = entra(tr(t, Tagu - 0.1, Tagu + 0.35));
  const cae = tr(t, Tboton - 0.15, Ttapa);
  const golpe = k.pulso(t, Ttapa + 0.05, 0.06);
  const op = { sinVisera: true, nudo, agujero: agu, sinBoton: cae <= 0, boton: { off: [0, 0.45 * (1 - cae * cae), -0.55 * (1 - cae * cae)], brillo: 0.4 * k.pulso(t, Tgolpe, 0.15) } };
  gorraConTela(g, c, [op]);
  // la onda del golpe
  if (t > Ttapa) {
    const p = k.proyecta(c, [0, H, 0]);
    const u = tr(t, Ttapa, Ttapa + 0.7);
    if (p && u < 1) {
      const r = mez(120, 900, entra(u));
      g.save(); g.strokeStyle = `rgba(255,220,200,${0.5 * (1 - u)})`; g.lineWidth = 18 * (1 - u) + 2;
      g.beginPath(); g.ellipse(p.x, p.y, r, r * 0.9, 0, 0, 6.2832); g.stroke(); g.restore();
      g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, p.x, p.y, 700, "255,200,180", 0.35 * golpe); g.restore();
    }
  }
  vineta(g);
  velo(g, 0.4);
  if (process.env.SIN_MARCA !== "1") marcaDeAgua(g, { t }); // SIN_MARCA=1: para la portada
}

export const momentos = { nudo: Tnudo, agujero: Tagu, tapa: Ttapa };
