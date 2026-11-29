// «Para sacar el oxígeno del agua, esa sangre tiene que cruzar sus dos branquias. Y al pasar por ellas pierde fuerza,»
// Corte en «Para»: dentro del pulpo, de cerca (el manto transparente). Los corazones aún no se ven.
// - Primer fotograma: las dos branquias como plumas, la sangre azul subiendo por ellas.
// - «oxígeno»: del agua de fuera llegan burbujitas de oxígeno que se meten en las branquias.
// - «branquias»: las dos se encienden y la cámara se acerca un poco.
// - «pierde fuerza»: la sangre va cada vez más lenta y se apaga. Reposa antes del corte en «como».
import * as k from "#kit";
import { v } from "#voz";
import { mar, pulpo, integra, velo, ANAT } from "../mundo.js";

export const desde = "para#2";

const { suave: su, tramo: tr, mez, entra } = k;
const f4 = v.frase(4), f5 = v.frase(5);
const T0 = f4.inicio, Toxi = f4.t("oxigeno"), Tbra = f4.t("branquias"), Tpie = f5.t("pierde"), Tfue = f5.t("fuerza");
export const momentos = { oxigeno: Toxi, branquias: Tbra, fuerza: Tfue };

const lento = (t) => su(tr(t, Tpie - 0.1, Tfue + 0.45));
const fase = integra((t) => 90 * (1 - 0.88 * lento(t)), 20);

const azO = k.azar(404);
const OXI = Array.from({ length: 60 }, (_, i) => ({ lado: i % 2 ? 1 : -1, d: azO() * 2.2, y: -420 + azO() * 300, r: 5 + azO() * 7, ph: azO() }));

export function dibuja(g, t) {
  const acerca = su(tr(t, Tbra - 0.4, Tbra + 0.5));
  const c = { x: 0, y: mez(-250, -270, acerca), s: mez(2.0, 2.25, acerca) };
  mar(g, { x: 0, y: -200, s: 1 }, t, {});
  const enciende = 1 + 0.0 * acerca;
  pulpo(g, c, t, {
    x: 0, y: 0, s: 1, rot: 0, pose: { relax: 1, nada: 0, camina: 0 }, ver: 1,
    lat: { b: [0, 0, 0], on: [1, 1, 1], al: 0 },
    sangre: { fase: fase(t), al: 1, branquias: enciende, brazos: 1, lento: lento(t) },
  });
  // las branquias se encienden en «branquias»
  const br = k.pulso(t, Tbra + 0.15, 0.5);
  for (const [bx, by] of ANAT.branquia) {
    const x = 540 + (bx - c.x) * c.s, y = 960 + (by - c.y) * c.s;
    k.brillo(g, x, y, 700, "120,200,255", 0.55 * br);
  }
  // el oxígeno del agua: burbujitas que llegan desde fuera y entran en las branquias
  const flujoO = su(tr(t, Toxi - 0.3, Toxi + 0.3)) * (1 - 0.7 * lento(t));
  if (flujoO > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    for (const q of OXI) {
      const u = ((t - T0) * 0.45 + q.ph) % 1;
      const [bx, by] = ANAT.branquia[q.lado > 0 ? 1 : 0];
      const wx = mez(q.lado * 420, bx + q.lado * 30, entra(u)), wy = mez(q.y, by + (q.y + 270) * 0.3, entra(u));
      const x = 540 + (wx - c.x) * c.s, y = 960 + (wy - c.y) * c.s;
      const al = flujoO * Math.min(1, u * 5) * Math.min(1, (1 - u) * 4);
      g.fillStyle = `rgba(220,250,255,${0.9 * al})`; g.beginPath(); g.arc(x, y, q.r * c.s * 0.6, 0, 6.283); g.fill();
      k.brillo(g, x, y, 60, "150,230,255", 0.4 * al);
    }
    g.restore();
  }
  velo(g, 0.55);
}
