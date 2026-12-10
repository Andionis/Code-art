// «...como cuando te frotas las manos en invierno.»
// Una noche de invierno, con nieve: dos manos juntas, palma con palma, con las mangas de lana, que se frotan; entre
// las palmas se enciende un brillo naranja de calor. Frotan más despacio al final y reposan antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { remate, velo } from "../mundo.js";

export const desde = (v) => v.frase(7).t("como");
export const entrada = "corte";

const { suave: su, tramo: tr, azar } = k;
const f7 = v.frase(7);
const T0 = f7.t("como"), Tman = f7.t("manos"), Tinv = f7.t("invierno"), Tfin = f7.fin;
export const momentos = { frota: T0 + 0.05 };

const azN = azar(616);
const NIEVE = Array.from({ length: 140 }, () => ({ x: azN() * 1200, y: azN() * 2000, s: 3 + azN() * 9, v: 60 + azN() * 120, f: azN() * 6 }));

// Una mano derecha vista de canto (el lado del pulgar), con los dedos hacia arriba y la palma en x = 0.
function mano(g, piel) {
  // la mano
  g.beginPath();
  g.moveTo(0, 250);
  g.lineTo(0, -255);
  g.quadraticCurveTo(2, -300, 40, -298);
  g.quadraticCurveTo(78, -292, 80, -235);
  g.quadraticCurveTo(92, -120, 104, -40);
  g.quadraticCurveTo(122, 70, 112, 160);
  g.quadraticCurveTo(104, 230, 100, 260);
  g.closePath();
  const pg = g.createLinearGradient(0, 0, 120, 0);
  pg.addColorStop(0, piel[0]); pg.addColorStop(0.55, piel[1]); pg.addColorStop(1, piel[2]);
  g.fillStyle = pg; g.fill();
  g.save(); g.clip(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.18; g.drawImage(k.manchas, -200, -320, 500, 700); g.restore();
  // los pliegues de los dedos
  g.strokeStyle = "rgba(120,60,40,0.45)"; g.lineWidth = 4; g.lineCap = "round";
  for (const y of [-175, -95]) { g.beginPath(); g.moveTo(52, y - 6); g.quadraticCurveTo(70, y, 88, y - 10); g.stroke(); }
  // la uña del índice, arriba
  g.fillStyle = "rgba(255,225,215,0.75)"; g.beginPath(); g.ellipse(58, -262, 14, 24, 0.15, 0, 6.2832); g.fill();
  // el pulgar, delante
  g.beginPath();
  g.moveTo(14, 150);
  g.quadraticCurveTo(6, 0, 12, -88);
  g.quadraticCurveTo(18, -128, 42, -124);
  g.quadraticCurveTo(66, -118, 62, -70);
  g.quadraticCurveTo(70, 30, 96, 110);
  g.quadraticCurveTo(80, 170, 14, 150);
  g.closePath();
  const tg = g.createLinearGradient(0, -120, 90, 120);
  tg.addColorStop(0, piel[0]); tg.addColorStop(0.6, piel[1]); tg.addColorStop(1, piel[2]);
  g.fillStyle = tg; g.fill();
  g.strokeStyle = "rgba(130,60,40,0.35)"; g.lineWidth = 3; g.stroke();
  g.fillStyle = "rgba(255,225,215,0.7)"; g.beginPath(); g.ellipse(34, -102, 11, 17, 0.1, 0, 6.2832); g.fill();
  // el brillo del borde, de donde viene la luz
  g.strokeStyle = "rgba(255,240,230,0.35)"; g.lineWidth = 5;
  g.beginPath(); g.moveTo(80, -230); g.quadraticCurveTo(92, -120, 104, -40); g.stroke();
}
// La manga de lana, con sus canalés.
function manga(g, color) {
  g.beginPath(); k.redondo(g, -10, 230, 150, 300, 26);
  const mg = g.createLinearGradient(-10, 0, 140, 0);
  mg.addColorStop(0, k.mezColor(color, "#ffffff", 0.15)); mg.addColorStop(0.6, color); mg.addColorStop(1, k.mezColor(color, "#000000", 0.45));
  g.fillStyle = mg; g.fill();
  g.strokeStyle = "rgba(0,0,0,0.22)"; g.lineWidth = 5;
  for (let x = 8; x < 140; x += 18) { g.beginPath(); g.moveTo(x, 240); g.lineTo(x, 520); g.stroke(); }
  g.fillStyle = "rgba(255,255,255,0.08)"; g.fillRect(-10, 230, 150, 18);
}

export function dibuja(g, t) {
  // la noche de invierno
  const bg = g.createLinearGradient(0, 0, 0, 1920);
  bg.addColorStop(0, "#0b1a3a"); bg.addColorStop(0.6, "#173a6e"); bg.addColorStop(1, "#cfe2f5");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, 540, 1650, 1800, "180,210,255", 0.35); g.restore();
  // la nieve, detrás
  nieve(g, t, 0);
  // las manos: cada una sube y baja al revés que la otra
  const frena = 1 - su(tr(t, Tfin - 0.55, Tfin - 0.05));
  const A = 46 * frena, w = 6.2832 * 2.6, d = A * Math.sin(w * (t - T0));
  const calor = su(tr(t, T0, T0 + 0.7));
  const piel = ["#ffd9c0", "#e9a47e", "#a8603e"];
  const E = 1.25, CXm = 540, CYm = 980;
  // el brillo de calor entre las palmas, detrás
  g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, CXm, CYm - 60, 900, "255,140,50", 0.55 * calor); g.restore();
  for (const s of [1, -1]) {
    g.save(); g.translate(CXm + s * 2, CYm + s * d); g.scale(s * E * 1.4, E);
    manga(g, s > 0 ? "#c8312b" : "#c8312b");
    mano(g, piel);
    g.restore();
  }
  // el calor: la línea entre las palmas se enciende, con chispitas
  g.save(); g.globalCompositeOperation = "lighter";
  const lg = g.createLinearGradient(0, CYm - 380, 0, CYm + 300);
  lg.addColorStop(0, "rgba(255,170,80,0)"); lg.addColorStop(0.4, `rgba(255,190,100,${0.75 * calor})`); lg.addColorStop(1, "rgba(255,170,80,0)");
  g.fillStyle = lg; g.fillRect(CXm - 14, CYm - 380, 28, 680);
  k.brillo(g, CXm, CYm - 40, 420, "255,170,80", 0.6 * calor);
  g.restore();
  // la nieve, delante (pocos copos grandes)
  nieve(g, t, 1);
  velo(g, 0.35);
  remate(g, t);
}

function nieve(g, t, delante) {
  g.save(); g.fillStyle = "rgba(255,255,255,0.85)";
  NIEVE.forEach((c, i) => {
    if ((i % 7 === 0) !== !!delante) return;
    const s = delante ? c.s * 1.8 : c.s, y = (c.y + c.v * (delante ? 2 : 1) * t) % 2000 - 40, x = (c.x + 30 * Math.sin(t * 0.8 + c.f)) % 1200 - 60;
    g.globalAlpha = delante ? 0.6 : 0.8; g.beginPath(); g.arc(x, y, s, 0, 6.2832); g.fill();
  });
  g.restore();
}
