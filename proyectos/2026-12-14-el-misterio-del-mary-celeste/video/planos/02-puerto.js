// «Noviembre de 1872. El Mary Celeste zarpa de Nueva York rumbo a Italia.»
// Atardecer en el puerto de Nueva York: la ciudad recortada en el horizonte, campanarios y ventanas encendidas. El
// bergantín, con las velas recogidas, junto al muelle. «zarpa»: suelta las velas y arranca; la cámara lo acompaña y la
// ciudad se queda atrás. «Italia»: ya navega a toda vela hacia el este.
import * as k from "#kit";
import { v } from "#voz";
import { cielo, mar, niebla, barco, nivel, acabado, ciudad, W } from "../mundo.js";

export const desde = (v) => v.frase(3).inicio;
const f = v.frase(3);
const T0 = f.inicio, Tzar = f.t("zarpa"), Tita = f.t("italia"), Fin = v.frase(4).inicio;
export const momentos = { zarpa: Tzar, velas: Tzar + 0.1 };

const azA = k.azar(12);
const AVES = Array.from({ length: 7 }, () => ({ x: azA() * 1000, y: 500 + azA() * 400, v: 30 + azA() * 40, f: azA() * 6, s: 10 + azA() * 12 }));

export function dibuja(g, t) {
  const s = 26, horiz = 1180;
  const arr = k.suave(k.tramo(t, Tzar - 0.1, Fin));
  const avance = (t - T0) * 18 + 260 * arr * (t - Tzar > 0 ? 1 : 0) + 900 * k.sale(k.tramo(t, Tzar, Fin + 1.5));
  const velas = 0.15 + 0.85 * k.suave(k.tramo(t, Tzar - 0.1, Tzar + 0.9));
  const zz = 1 + 0.1 * k.suave(k.tramo(t, T0, Tzar + 0.5));
  g.save(); g.translate(540, 1250); g.scale(zz, zz); g.translate(-540, -1250);
  cielo(g, t, { horiz, luna: null, tono: 1, desliza: avance * 0.2, nubes: 0.6 });
  // el sol bajo, detrás de la ciudad
  g.save(); g.globalCompositeOperation = "lighter";
  const sg = g.createRadialGradient(250, horiz - 40, 0, 250, horiz - 40, 600);
  sg.addColorStop(0, "rgba(255,170,90,0.6)"); sg.addColorStop(0.2, "rgba(255,120,60,0.25)"); sg.addColorStop(1, "rgba(255,80,30,0)");
  g.fillStyle = sg; g.fillRect(0, horiz - 700, W, 800); g.restore();
  ciudad(g, horiz + 2, avance * 0.35 + 300, 1);
  for (const a of AVES) {
    const x = ((a.x + t * a.v - avance * 0.3) % 1200 + 1200) % 1200 - 60, y = a.y + Math.sin(t * 2 + a.f) * 8, al = Math.sin(t * 9 + a.f) * 0.5;
    g.strokeStyle = "rgba(10,8,8,0.85)"; g.lineWidth = 3; g.beginPath(); g.moveTo(x - a.s, y - a.s * al); g.quadraticCurveTo(x - a.s * 0.4, y - a.s * 0.4, x, y); g.quadraticCurveTo(x + a.s * 0.4, y - a.s * 0.4, x + a.s, y - a.s * al); g.stroke();
  }
  const X0 = 470, Y0 = 1400;
  const uB = Math.sqrt((Y0 - horiz) / (1920 + 200 - horiz));
  const opM = { horiz, mueve: -avance, bravo: 0.25 };
  mar(g, t, { ...opM, lunaX: 250, tono: 0.8, luz: 0.8, objetos: [{ u: uB, dibuja: () => {
    const y = nivel(X0, uB, t, opM);
    barco(g, X0, y + 0.5 * s, s, t, { rol: 0.012 * Math.sin(t * 1.1), velas, luzLuna: 0.75, linterna: 0.7, nombre: 1, bote: true });
  } }] });
  // el muelle que se queda atrás
  const mx = 60 - avance * 1.4;
  if (mx > -400) {
    g.fillStyle = "#0b0807"; g.fillRect(mx - 600, 1560, 700, 60);
    for (let i = 0; i < 6; i++) g.fillRect(mx - 580 + i * 120, 1600, 26, 400);
  }
  niebla(g, t, { y: horiz, al: 0.25, vel: 15 });
  g.restore();
  acabado(g, t, { frio: 0.05 });
}
