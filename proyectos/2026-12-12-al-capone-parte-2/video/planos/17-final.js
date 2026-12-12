// «El hombre que dominó Chicago a balazos cayó por no pagar impuestos. Envíaselo a un amigo que le pueda interesar.»
// Corte en «El»: la misma calle de Chicago bajo la lluvia del principio de la Parte 1; Capone de pie en medio, entero,
// con los autos detrás. «balazos»: un relámpago. «cayó»: una hoja de papel baja girando desde arriba; la cámara la sigue
// y se posa en el asfalto mojado, a sus pies, en «impuestos»: su declaración de impuestos. El cierre, con la lluvia.
import * as k from "#kit";
import { v } from "#voz";
import { acabado, calle, capone, fuente, lluvia } from "../mundo.js";

const f17 = v.frase(17), f18 = v.frase(18);
export const desde = f17.inicio - 0.04;
const T0 = f17.inicio, Tdom = f17.t("domino"), Tbal = f17.t("balazos"), Tcay = f17.t("cayo"), Timp = f17.t("impuestos"), Tenv = f18.inicio, Fin = v.duracion;
export const momentos = { rayo: Tbal + 0.05, papel: Tcay, posa: Timp + 0.25 };
const ZC = 110;

const cam = k.ruta([
  [T0, { pos: [0, 1.3, ZC - 3.6], mira: [0, 1.4, ZC] }],
  [Tcay, { pos: [0, 1.28, ZC - 3.1], mira: [0, 1.25, ZC] }],
  [Timp + 0.3, { pos: [0, 1.25, ZC - 2.7], mira: [0, 0.5, ZC - 0.4] }],
  [Fin, { pos: [0, 1.2, ZC - 2.5], mira: [0, 0.5, ZC - 0.4] }],
]);

function papel(g, c, t) {
  // cae de 2,6 m a 0 en [Tcay - 0.2, Timp + 0.25], delante de él
  const u = k.tramo(t, Tcay - 0.25, Timp + 0.25);
  if (u <= 0) return;
  const yw = k.mez(2.8, 0.01, Math.pow(u, 1.25)), xw = Math.sin(u * 7) * 0.35 * (1 - u) + 0.1, zw = ZC - 0.7;
  const p = k.proyecta(c, [xw, yw, zw]);
  if (!p) return;
  const s = k.F / p.z, posado = k.suave(k.tramo(t, Timp + 0.1, Timp + 0.3));
  fuente();
  const sombra = k.tramo(yw, 1.2, 0);
  if (sombra > 0) { const r = k.proyecta(c, [xw, 0, zw]); if (r) { g.fillStyle = `rgba(0,0,0,${0.45 * sombra})`; g.beginPath(); g.ellipse(r.x, r.y, 0.3 * s, 0.07 * s, 0, 0, 6.283); g.fill(); } }
  g.save(); g.translate(p.x, p.y); g.rotate(Math.sin(u * 9) * 0.7 * (1 - posado) + 0.08); g.scale(1, k.mez(Math.abs(Math.cos(u * 6)) * 0.6 + 0.4, 0.22, posado));
  const w = 0.42 * s, h = 0.56 * s;
  g.fillStyle = "#ece6d4"; g.fillRect(-w / 2, -h / 2, w, h);
  g.fillStyle = "#1e3a2a"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `${w * 0.1}px SofiaXC`;
  g.fillText("DECLARACIÓN DE IMPUESTOS", 0, -h * 0.38); g.fillText("ALPHONSE CAPONE", 0, -h * 0.25);
  g.fillStyle = "rgba(30,58,42,0.5)"; for (let i = 0; i < 6; i++) g.fillRect(-w * 0.4, -h * 0.1 + i * h * 0.09, w * 0.8, h * 0.015);
  g.restore();

}

export function dibuja(g, t) {
  const c = cam(t);
  const rayo = Math.max(k.pulso(t, Tbal + 0.05, 0.07), 0.6 * k.pulso(t, Tbal + 0.27, 0.05));
  const autos = [{ x: -2.6, z: 150 - 8 * (t - T0), dir: -1 }, { x: 2.5, z: 135 + 6 * (t - T0), dir: 1 }];
  const extra = [{ z: ZC, dibuja: () => {
    const p = k.proyecta(c, [0, 0, ZC]);
    if (!p) return;
    capone(g, p.x, p.y, k.F / p.z, { luz: 0.45 + 0.5 * rayo, silueta: 0.25 * (1 - rayo), cicatriz: 0.4 + 0.6 * rayo, giro: Math.sin(t * 0.6) * 0.15 });
  } }, { z: ZC - 0.7, dibuja: () => papel(g, c, t) }];
  calle(g, c, t, { rayo, autos, extra });
  lluvia(g, t, 1);
  if (rayo > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(200,215,255,${0.35 * rayo})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  acabado(g, t);
  // al final, un fundido a negro
  const fn = k.tramo(t, Fin - 0.45, Fin);
  if (fn > 0) { g.fillStyle = `rgba(0,0,0,${fn})`; g.fillRect(0, 0, 1080, 1920); }
}
