// «Por eso el plato de vidrio casi no se calienta: no tiene agua que sacudir.»
// Dentro del microondas, con una sola cámara: la sopa humea en su plato y las ondas cian siguen rebotando.
// - «vidrio»: una línea baja por la pantalla y todo pasa a colores de calor: la sopa, roja y amarilla; el plato de
//   vidrio, azul. Abajo, la escala: frío, caliente.
// - «no tiene agua que sacudir»: la cámara baja hacia el borde del plato; las ondas lo atraviesan sin calentarlo.
import * as k from "#kit";
import { v } from "#voz";
import { bol, caja, ondas, plato, remate, vapor, velo, ONDA } from "../mundo.js";

export const desde = (v) => v.frase(9).inicio;
export const entrada = "corte";

const { suave: su, tramo: tr, claves } = k;
const f9 = v.frase(9);
const T0 = f9.inicio, Tvid = f9.t("vidrio"), Tno = f9.t("no"), Tagua = f9.t("agua"), Tfin = f9.fin;
export const momentos = { termica: Tvid - 0.1 };

const K = (lista) => [0, 1, 2].map((i) => claves(lista.map(([t, p]) => [t, p[i]])));
const POS = K([[T0, [0.2, 0.75, 1.55]], [Tno - 0.2, [0.1, 0.55, 1.5]], [Tfin - 0.3, [0.9, 0.05, 1.45]]]);
const MIR = K([[T0, [0, -0.7, -0.3]], [Tno - 0.2, [0, -0.8, -0.3]], [Tfin - 0.3, [0.5, -1.05, -0.2]]]);
const camara = (t) => k.mira(POS.map((f) => f(t)), MIR.map((f) => f(t)));

function escena(g, t, cam, termica) {
  caja(g, cam, { termica: termica ? 1 : 0, encendido: termica ? 0 : 1 });
  plato(g, cam, t, { termica });
  bol(g, cam, t, { hierve: 0.6, caliente: 1, calor: termica ? 1 : 0 });
  if (!termica) vapor(g, cam, t, 0.8, 1.8);
  ondas(g, cam, t, { sale: T0 - 3, cada: 0.3, n: 10 });
}

export function dibuja(g, t) {
  const cam = camara(t);
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  // la línea que baja y lo pasa todo a colores de calor
  const u = su(tr(t, Tvid - 0.25, Tvid + 0.35)), yl = -40 + u * 2000;
  if (u < 1) escena(g, t, cam, false);
  if (u > 0) {
    g.save(); g.beginPath(); g.rect(0, 0, 1080, yl); g.clip();
    escena(g, t, cam, true);
    g.restore();
    if (u < 1) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(200,240,255,0.8)"; g.fillRect(0, yl - 4, 1080, 8); k.brillo(g, 540, yl, 900, "160,220,255", 0.25); g.restore(); }
  }
  // las ondas que atraviesan el vidrio sin calentarlo
  for (let i = 0; i < 3; i++) {
    const t0 = f9.t("tiene") - 0.45 + i * 0.28, u2 = tr(t, t0, t0 + 0.8);
    if (u2 <= 0 || u2 >= 1) continue;
    const x = -200 + u2 * 1500, y = 1150 + i * 110;
    g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round";
    for (const [w, c] of [[30, `rgba(${ONDA},0.2)`], [10, `rgba(${ONDA},0.75)`], [4, "rgba(235,255,255,0.95)"]]) {
      g.strokeStyle = c; g.lineWidth = w; g.beginPath();
      for (let j = 0; j <= 30; j++) { const xx = x - j * 12, yy = y + j * 4 + Math.sin(j * 0.8 - t * 22) * 14 * Math.min(1, j / 4); j ? g.lineTo(xx, yy) : g.moveTo(xx, yy); }
      g.stroke();
    }
    k.brillo(g, x, y, 90, ONDA, 0.9);
    g.restore();
  }
  // la escala de colores
  const esc = su(tr(t, Tvid + 0.1, Tvid + 0.45));
  if (esc > 0) escala(g, esc);
  velo(g, 0.4);
  remate(g, t);
}

function escala(g, al) {
  g.save(); g.globalAlpha *= al;
  const x0 = 200, x1 = 880, y = 1385;
  const cg = g.createLinearGradient(x0, 0, x1, 0);
  [["#1b2b8f", 0], ["#6b2fb5", 0.35], ["#e0262b", 0.6], ["#ff8a1e", 0.8], ["#fff3a0", 1]].forEach(([c, s]) => cg.addColorStop(s, c));
  g.fillStyle = "rgba(0,0,0,0.5)"; k.redondo(g, x0 - 30, y - 30, x1 - x0 + 60, 130, 30); g.fill();
  g.fillStyle = cg; k.redondo(g, x0, y - 12, x1 - x0, 24, 12); g.fill();
  g.font = "700 44px Figtree"; g.textBaseline = "middle"; g.fillStyle = "#fff";
  g.textAlign = "left"; g.fillText("frío", x0, y + 50);
  g.textAlign = "right"; g.fillText("caliente", x1, y + 50);
  g.restore();
}
