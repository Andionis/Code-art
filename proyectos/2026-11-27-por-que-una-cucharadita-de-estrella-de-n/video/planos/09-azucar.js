// «A esa densidad, toda la humanidad cabría en un terrón de azúcar.»
// Otro sitio: una mesa de madera con un terrón de azúcar, de cerca.
// - Fotograma 0: el terrón, grande, brillando con sus cristalitos; alrededor ya llegan personitas desde los bordes.
// - «toda la humanidad»: un remolino de miles de personitas da vueltas y se mete dentro del terrón; la cifra corre
//   hasta «8.000 millones».
// - «azúcar»: el terrón destella, ya con todas dentro. Reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";

export const desde = (v) => v.frase(10).inicio;

const { suave: su, tramo: tr, mez, entra, azar } = k;
const f10 = v.frase(10);
const T0 = f10.inicio, Thum = f10.t("humanidad"), Taz = f10.t("azucar");
const C = [540, 960], L = 380;                           // el centro del terrón y su lado (en pantalla)

// el terrón, dibujado una vez: un cubo visto un poco desde arriba, con sus cristales
// las vetas de la madera, finas y onduladas (dibujadas una vez)
let vetasHechas = null;
function vetas(g) {
  if (!vetasHechas) {
    const l = k.lienzo(1080, 1920), c = l.getContext("2d"), a = azar(5);
    for (let i = 0; i < 120; i++) {
      const y0 = a() * 1920, amp = 6 + a() * 18, f = 0.004 + a() * 0.006, ph = a() * 6;
      c.strokeStyle = a() < 0.5 ? `rgba(40,20,8,${0.15 + a() * 0.25})` : `rgba(255,190,130,${0.05 + a() * 0.1})`;
      c.lineWidth = 1 + a() * 3; c.beginPath();
      for (let x = 0; x <= 1080; x += 20) c.lineTo(x, y0 + Math.sin(x * f + ph) * amp);
      c.stroke();
    }
    vetasHechas = k.fijar(l);
  }
  g.drawImage(vetasHechas, 0, 0);
}
let hecho = null;
function hacer() {
  const l = k.lienzo(800, 800), g = l.getContext("2d"), cx = 400, cy = 430, h = L / 2;
  const top = [[cx, cy - h * 1.15], [cx + h * 1.15, cy - h * 0.55], [cx, cy + h * 0.05], [cx - h * 1.15, cy - h * 0.55]];
  const izq = [[cx - h * 1.15, cy - h * 0.55], [cx, cy + h * 0.05], [cx, cy + h * 1.3], [cx - h * 1.15, cy + h * 0.7]];
  const der = [[cx + h * 1.15, cy - h * 0.55], [cx, cy + h * 0.05], [cx, cy + h * 1.3], [cx + h * 1.15, cy + h * 0.7]];
  const cara = (pts, c1, c2) => {
    g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
    const gr = g.createLinearGradient(pts[0][0], pts[0][1], pts[2][0], pts[2][1]); gr.addColorStop(0, c1); gr.addColorStop(1, c2);
    g.fillStyle = gr; g.fill();
    g.save(); g.clip();
    const a = azar(pts[0][0] | 0);
    for (let i = 0; i < 700; i++) { g.fillStyle = a() < 0.5 ? "rgba(255,255,255,0.8)" : "rgba(150,160,190,0.35)"; g.fillRect(cx - 200 + a() * 400, cy - 200 + a() * 420, 2 + a() * 4, 2 + a() * 4); }
    g.restore();
  };
  cara(top, "#ffffff", "#e6e9f2"); cara(izq, "#d9dde8", "#aab0c2"); cara(der, "#c3c9d8", "#8c93a8");
  g.strokeStyle = "rgba(255,255,255,0.7)"; g.lineWidth = 3; g.beginPath(); g.moveTo(...top[3]); g.lineTo(...top[2]); g.lineTo(...top[1]); g.moveTo(...top[2]); g.lineTo(...izq[2]); g.stroke();
  return k.fijar(l);
}
const az = azar(88);
const GENTE = Array.from({ length: 360 }, () => ({ a: az() * Math.PI * 2, r: 650 + az() * 450, nace: mez(T0 - 0.2, Thum + 0.4, az()), vel: 0.7 + az() * 0.6, c: ["#ff7a5a", "#5aa0ff", "#ffd24a", "#7ae07a", "#ff9ae0", "#ffffff"][Math.floor(az() * 6)] }));
const DUR = 1.4;                                          // lo que tarda cada una en entrar
function persona(g, x, y, s, c) {
  g.fillStyle = c; g.beginPath(); g.arc(x, y - s * 1.1, s * 0.45, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(x, y, s * 0.42, s * 0.7, 0, 0, Math.PI * 2); g.fill();
}

export function dibuja(g, t) {
  hecho ??= hacer();
  // la mesa de madera, con luz cálida
  const mg = g.createLinearGradient(0, 0, 0, 1920);
  mg.addColorStop(0, "#2a1810"); mg.addColorStop(0.5, "#6a4024"); mg.addColorStop(1, "#24140c");
  g.fillStyle = mg; g.fillRect(0, 0, 1080, 1920);
  vetas(g);
  k.brillo(g, 540, 900, 1600, "naranja", 0.4);
  // la sombra y el terrón
  g.fillStyle = "rgba(0,0,0,0.45)"; g.beginPath(); g.ellipse(C[0] + 20, C[1] + 205, 290, 70, 0, 0, Math.PI * 2); g.fill();
  const llena = su(tr(t, Thum, Taz + 0.1)), destello = k.pulso(t, Taz + 0.15, 0.25);
  k.brillo(g, C[0], C[1], 900, "amarilla", 0.25 + 0.3 * llena + 0.5 * destello);
  g.drawImage(hecho, C[0] - 400, C[1] - 430);
  // las personitas: llegan en remolino y entran por arriba
  for (const q of GENTE) {
    const u = tr(t, q.nace, q.nace + DUR / q.vel);
    if (u <= 0 || u >= 1) continue;
    const e = u * u, an = q.a + e * 5, r = q.r * (1 - e);
    const x = C[0] + Math.cos(an) * r, y = C[1] - 60 + Math.sin(an) * r * 0.75;
    persona(g, x, y, 26 * (1 - 0.7 * e), q.c);
  }
  // la cifra
  const al = tr(t, Thum - 0.2, Thum + 0.1);
  if (al > 0) k.pastilla(g, 540, 1340, k.fmt(Math.round(8000 * entra(tr(t, Thum, Taz)))) + " millones", "", "255,225,150", al, 84);
}
