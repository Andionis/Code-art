// «Y si alguna vez se lo arrancas, ahí está otra vez el agujero.»
// La gorra roja de cerca, de 3/4 desde arriba; «arrancas»: el botón sale disparado hacia arriba (tira de unos hilos);
// la cámara baja a la punta y en «agujero» está otra vez el nudo con su hueco.
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { estudio, vineta, velo, gorraConTela, H } from "../mundo.js";

export const desde = (v) => v.frase(13).inicio;
export const entrada = "corte";

const { suave: su, tramo: tr, mez, entra, sale } = k;
const f13 = v.frase(13);
const T0 = f13.inicio, Tarr = f13.t("arrancas"), Tahi = f13.t("ahi"), Tagu = f13.t("agujero"), Tfin = f13.fin;

const cam = k.ruta([
  [T0, { pos: [1.6, 2.3, 2.7], mira: [0, 0.45, 0] }],
  [Tarr + 0.35, { pos: [1.3, 2.4, 2.3], mira: [0, 0.6, 0] }],
  [Tagu, { pos: [0.08, H + 0.62, 0.3], mira: [0, H, 0] }],
  [Tfin + 0.5, { pos: [0.06, H + 0.58, 0.27], mira: [0, H, 0] }],
]);

export function dibuja(g, t) {
  estudio(g, t);
  const c = cam(t);
  const tira = tr(t, Tarr - 0.15, Tarr + 0.2), vuela = tr(t, Tarr + 0.2, Tarr + 0.65);
  const sube = 0.12 * su(tira) + 3.5 * sale(vuela);
  gorraConTela(g, c, [{ giro: 0.4, nudo: tira > 0.5 ? 1 : 0, agujero: tira > 0.5 ? 1 : 0, sinBoton: vuela >= 1, boton: { sube } }]);
  // los hilos que se rompen al arrancarlo
  if (tira > 0 && vuela < 0.6) {
    const a = k.proyecta(c, [0, H, 0]), b = k.proyecta(c, [0, H + sube, 0]);
    if (a && b) {
      g.save(); g.strokeStyle = `rgba(120,20,26,${1 - vuela / 0.6})`; g.lineWidth = 3;
      for (let i = 0; i < 6; i++) { const dx = (i - 2.5) * 9; g.beginPath(); g.moveTo(a.x + dx, a.y); g.quadraticCurveTo(a.x + dx * 2, (a.y + b.y) / 2, b.x + dx * 0.5, b.y + 10); g.stroke(); }
      g.restore();
    }
  }
  const fl = k.pulso(t, Tagu + 0.05, 0.12);
  if (fl > 0.01) { const p = k.proyecta(c, [0, H, 0]); if (p) { g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, p.x, p.y, 500, "255,120,110", 0.35 * fl); g.restore(); } }
  vineta(g);
  velo(g, 0.4);
  if (process.env.SIN_MARCA !== "1") marcaDeAgua(g, { t }); // SIN_MARCA=1: para la portada
}

export const momentos = { arranca: Tarr + 0.2, agujero: Tagu };
