// «En el camino, tu mensaje se convierte en pulsos de luz.»
// Sigue bajo el agua, donde dejó el hook: la burbuja baja hasta el centro entre burbujitas; en «convierte» tiembla,
// brilla y se deshace en una fila de pulsos de luz verde; en «pulsos» corren en fila, encendiéndose como un código;
// en «luz» brillan y la cámara se lanza dentro de la luz (fogonazo verde) hasta el plano 03.
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { burbuja, bajoAgua, burbujitas, velo, VERDE } from "../mundo.js";
import { camHook, burbujaEn } from "./01-hook.js";

const f3 = v.frase(3);
export const desde = (vz) => vz.frase(3).inicio;
export const entrada = "sigue";
const { suave: su, tramo: tr, mez, pulso } = k;
const T0 = f3.inicio, Tconv = f3.t("convierte"), Tpul = f3.t("pulsos"), Tluz = f3.t("luz"), Tfin = v.frase(4).inicio;

// dónde quedó la burbuja en el último fotograma del hook
const P0 = (() => { const t = T0 - 1 / 30, cam = camHook(t), P = k.proyecta(cam, burbujaEn(t)); return { x: P.x, y: P.y, w: (k.F * 2.2) / P.z, prof: -cam.p[1] }; })();
const PROF = P0.prof;

// la fila de pulsos: cada uno, largo o corto (como un código)
const LARGOS = [1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1];
export const momentos = { convierte: Tconv, pulsos: Tpul, luz: Tluz, dentro: Tfin - 0.12 };

export function dibuja(g, t) {
  bajoAgua(g, t, PROF);
  // la burbuja baja al centro y se acerca
  const u = su(tr(t, T0, Tconv - 0.1));
  const bx = mez(P0.x, 540, u), by = mez(P0.y, 1020, u), bw = mez(P0.w, 560, u);
  const rompe = su(tr(t, Tconv + 0.05, Tconv + 0.45));
  // la cámara entra en la luz al final: todo crece desde el centro
  const zoom = Math.exp(3.2 * k.sale(tr(t, Tluz + 0.15, Tfin)));
  g.save(); g.translate(540, 1020); g.scale(zoom, zoom); g.translate(-540, -1020);
  burbujitas(g, t, bx, by - 300, 900, 1500, 1, 70);
  if (rompe < 1) {
    const tiembla = Math.sin(t * 60) * 6 * pulso(t, Tconv, 0.18);
    burbuja(g, bx + tiembla, by, bw * (1 + 0.08 * pulso(t, Tconv, 0.15)), { al: 1 - rompe, brillo: 1.2 + 1.5 * pulso(t, Tconv, 0.2) });
  }
  // los pulsos: salen del centro de la burbuja y se ponen en fila; luego corren hacia la derecha
  if (rompe > 0) {
    const corre = Math.max(0, t - Tpul) * 520 + 200 * su(tr(t, Tconv + 0.2, Tpul));
    for (let i = 0; i < LARGOS.length; i++) {
      const sale = su(tr(t, Tconv + 0.05 + i * 0.02, Tconv + 0.5 + i * 0.02));
      const x0 = 540 + (i - LARGOS.length / 2) * 150;
      let x = mez(bx, x0, sale) + corre;
      x = ((x + 300) % 2700 + 2700) % 2700 - 300;
      const y = mez(by, 1020, sale) + 10 * Math.sin(i * 1.7 + t * 3) * (1 - sale);
      const L = LARGOS[i] ? 110 : 40, brilla = 0.8 + 0.6 * pulso(t, Tluz + 0.05 + i * 0.012, 0.18);
      const enc = 0.6 + 0.4 * Math.sin(t * 9 + i * 2.3);
      k.brillo(g, x, y, 260 * brilla, VERDE, 0.9 * enc * sale);
      g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha *= sale * (1 - k.tramo(zoom, 1.4, 3));
      g.fillStyle = `rgba(220,255,230,${0.95 * enc})`; k.redondo(g, x - L / 2, y - 12, L, 24, 12); g.fill();
      g.restore();
    }
    // el hilo de luz que los une
    g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha *= 0.35 * su(tr(t, Tpul - 0.2, Tpul + 0.3));
    const lg = g.createLinearGradient(0, 1000, 0, 1040); lg.addColorStop(0, `rgba(${VERDE},0)`); lg.addColorStop(0.5, `rgba(${VERDE},0.9)`); lg.addColorStop(1, `rgba(${VERDE},0)`);
    g.fillStyle = lg; g.fillRect(-200, 1000, 1480, 40); g.restore();
  }
  g.restore();
  // el fogonazo al entrar en la luz
  const f = su(tr(t, Tfin - 0.35, Tfin - 0.05));
  if (f > 0) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(150,255,190,${0.85 * f})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  velo(g, 0.3);
  if (process.env.SIN_MARCA !== "1") marcaDeAgua(g); // SIN_MARCA=1: para la portada
}
