// «El Mary Celeste apareció navegando solo en medio del océano, con las velas puestas… y nadie a bordo. Diez personas
// se esfumaron. Y hasta hoy, nadie sabe por qué.»
// Fotograma 0: de noche, en mar abierto, un relámpago revela el bergantín enorme saliendo de la niebla; la cámara corre
// sobre las olas hacia él. «velas»: la luna sale y las velas se encienden. «nadie a bordo»: la cámara se lanza a la
// cubierta vacía; el timón gira solo. «Diez personas»: aparecen diez siluetas fantasma en cubierta; «esfumaron»: se
// deshacen en niebla. «nadie sabe por qué»: la cámara se aleja y el barco se pierde en la niebla.
import * as k from "#kit";
import { v } from "#voz";
import { cielo, mar, niebla, barco, nivel, acabado, rayoCae, cubiertaY } from "../mundo.js";

export const desde = 0;
const f1 = v.frase(1), f2 = v.frase(2);
const Tvel = f1.t("velas"), Tnad = f1.t("nadie"), Tdiez = f2.t("diez"), Tesf = f2.t("esfumaron"), Tnad2 = f2.t("nadie"), Fin = v.frase(3).inicio;
export const momentos = { rayo: 0.12, rayo2: Tvel - 0.1, lanza: Tnad - 0.25, aparecen: Tdiez, esfuman: Tesf, aleja: Tnad2 - 0.6 };

// la cámara: [cx (m, a lo largo del barco), cy (m sobre el agua), s (px por metro)]
const C = k.ruta([
  [0, { pos: [11, 12, 52], mira: [0, 0, 0] }],
  [1.4, { pos: [3, 14.5, 19.5], mira: [0, 0, 0] }],
  [Tvel, { pos: [3, 15, 23], mira: [0, 0, 0] }],
  [Tnad - 0.3, { pos: [3, 15, 25], mira: [0, 0, 0] }],
  [Tnad + 0.55, { pos: [-9, 6.4, 78], mira: [0, 0, 0] }],
  [Tdiez - 0.15, { pos: [0.8, 7.2, 72], mira: [0, 0, 0] }],
  [Tesf + 1.2, { pos: [0.8, 7.4, 68], mira: [0, 0, 0] }],
  [Tnad2 - 0.6, { pos: [1, 8, 60], mira: [0, 0, 0] }],
  [Fin - 0.3, { pos: [3, 15, 12], mira: [0, 0, 0] }],
]);
const camAt = (t) => { const c = C(t).p; return { cx: c[0], cy: c[1], s: c[2] }; };

const GENTE = [
  ["marinero", 7.6], ["marinero", 6.5], ["marinero", 5.4], ["marinero", 4.3], ["marinero", 3.2], ["capitan", 0.9], ["mujer", 0.0], ["nina", -0.8], ["marinero", -4.7], ["marinero", -5.8],
];
const azP = k.azar(31);
const PART = Array.from({ length: 260 }, () => ({ i: Math.floor(azP() * 10), dx: (azP() - 0.5) * 0.7, dy: azP() * 1.8, vx: 0.6 + azP() * 1.8, vy: 0.4 + azP() * 1.4, r: 1 + azP() * 3.5 }));

export function dibuja(g, t) {
  const { cx, cy, s } = camAt(t);
  const Y0 = 960 + cy * s, X0 = 540 - cx * s;
  const horiz = Math.min(1250, Y0 - 3.5 * s);
  const rayo = Math.max(k.pulso(t, 0.12, 0.07), 0.7 * k.pulso(t, 0.38, 0.05), 0.5 * k.pulso(t, Tvel - 0.1, 0.06));
  const luna = k.suave(k.tramo(t, Tvel - 0.4, Tvel + 0.6));
  const mueve = -t * 260 - 900 * k.entra(k.tramo(t, 0, 1.6));
  const uB = Math.sqrt(Math.max(0.01, (Y0 - horiz) / (1920 + 200 - horiz)));
  const opM = { horiz, mueve, bravo: 0.55 };
  const yb = nivel(540, uB, t, opM) - Y0 + Y0;
  const rol = 0.035 * Math.sin(t * 0.9);
  // la gente fantasma
  const apar = k.suave(k.tramo(t, Tdiez - 0.1, Tdiez + 0.5));
  const des = k.tramo(t, Tesf - 0.05, Tesf + 0.9);
  const alG = apar * (1 - k.suave(des));
  const gente = alG > 0.01 ? GENTE.map(([tipo, x], i) => ({ x, tipo, al: alG * 0.85, col: "rgba(150,215,210,0.35)", borde: "rgba(190,250,240,0.8)" })) : [];
  cielo(g, t, { horiz, luna: [800, horiz - 760], rayo, desliza: cx * 10 });
  if (rayo > 0.05) rayoCae(g, 230, horiz - 30, rayo, Math.floor(t * 3) + 2);
  niebla(g, t, { y: horiz - 60, al: 0.9, vel: 30, esc: 1.2 });
  mar(g, t, {
    ...opM, lunaX: 800, luz: 0.3 + 0.7 * luna, rayo,
    objetos: [{ u: uB, dibuja: () => {
      barco(g, X0, yb + 0.6 * s, s, t, { rol, roto: 0.5, flamea: 0.4, luzLuna: 0.25 + 0.6 * luna + 0.6 * rayo, linterna: 0.9, bote: false, gente, fantasma: 0.4 + 0.6 * apar * (1 - des), nombre: 0 });
      // la niebla en que se deshacen
      if (des > 0 && des < 1) {
        g.save(); g.globalCompositeOperation = "lighter";
        for (const p of PART) {
          const [, x] = GENTE[p.i];
          const sx = X0 + (x + p.dx + p.vx * des * 3) * s, sy = yb + 0.6 * s - (cubiertaY(x) + 1.1 + p.dy + p.vy * des * 2.5) * s;
          g.fillStyle = `rgba(170,230,225,${0.5 * (1 - des)})`;
          g.beginPath(); g.arc(sx, sy, p.r * (1 + des * 2), 0, Math.PI * 2); g.fill();
        }
        g.restore();
      }
    } }],
  });
  // niebla por delante: se abre al principio y se cierra al final
  const cierra = k.suave(k.tramo(t, Tnad2 - 0.4, Fin - 0.3));
  const abre = 0.5 * (1 - k.suave(k.tramo(t, 0, 1.6)));
  niebla(g, t, { y: 1250, al: 0.35 + 0.9 * abre + 1.1 * cierra, vel: 60, esc: 1.6, desfase: 400 });
  niebla(g, t, { y: 900, al: 0.5 * abre + 0.9 * cierra, vel: 40, esc: 1.4, desfase: 1200 });
  acabado(g, t, { destello: 0.25 * rayo });
}
