// «Y por eso en Corea, con el frío, hubo gente que usaba salchichas para escribir en el celular.»
// Una calle de noche, nevando, con luces de la ciudad desenfocadas. Una mano con guante rojo sostiene el celular
// abierto en un chat; la otra, con guante, sostiene una salchicha y escribe con ella: cada toque hunde una tecla y
// aparece la letra («hace frío»). En «salchichas», el toque más fuerte, con su onda.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { SW, SH, celular } from "../mundo.js";

const f8 = v.frase(8);
export const desde = f8.inicio;
export const entrada = "corte";

const { suave: su, tramo: tr, claves, entra, mez } = k;
const Tcor = f8.t("corea"), Tfri = f8.t("frio"), Tsal = f8.t("salchichas"), Tesc = f8.t("escribir"), Tcel = f8.t("celular");

// el teclado, en coordenadas de la pantalla
const FILAS = ["qwertyuiop", "asdfghjklñ", "zxcvbnm"];
const KY0 = 905, KH = 96, KW = SW / 10;
const tecla = (c) => {
  if (c === " ") return { x: SW / 2, y: KY0 + 3 * KH + KH / 2, w: KW * 5 };
  const ch = c === "í" ? "i" : c;
  for (let r = 0; r < 3; r++) { const q = FILAS[r].indexOf(ch); if (q >= 0) { const off = r === 2 ? KW * 1.5 : 0; return { x: off + KW * q + KW / 2, y: KY0 + r * KH + KH / 2, w: KW }; } }
  return { x: SW / 2, y: KY0, w: KW };
};
const TEXTO = "hace frío";
const TOQUES = [];
{ const t0 = Tfri - 0.25, t1 = Tcel + 0.1; for (let i = 0; i < TEXTO.length; i++) TOQUES.push(mez(t0, t1, i / (TEXTO.length - 1))); }
// el toque de «salchichas», justo en la palabra
{ let m = 0; TOQUES.forEach((tt, i) => { if (Math.abs(tt - Tsal) < Math.abs(TOQUES[m] - Tsal)) m = i; }); TOQUES[m] = Tsal + 0.05; }
export const momentos = { toques: TOQUES.slice(), fuerte: Tsal + 0.05 };

// la punta de la salchicha: de tecla en tecla; se levanta entre toques
const pX = claves([[f8.inicio, SW * 0.75], ...TOQUES.map((tt, i) => [tt, tecla(TEXTO[i]).x])]);
const pY = claves([[f8.inicio, KY0 + 140], ...TOQUES.map((tt, i) => [tt, tecla(TEXTO[i]).y])]);
const alto = (t) => { let m = 1; for (const tt of TOQUES) m = Math.min(m, Math.abs(t - tt) / 0.16); return t < TOQUES[0] - 0.4 ? 1 : Math.min(1, m); };

// la nieve y las luces de la ciudad
const az = k.azar(808);
const NIEVE = Array.from({ length: 170 }, () => ({ x: az() * 1200 - 60, y: az() * 2000, v: 70 + az() * 160, r: 2 + az() ** 3 * 14, o: az() * 6 }));
const LUCES = Array.from({ length: 26 }, () => ({ x: az() * 1080, y: 250 + az() * 1300, r: 60 + az() * 160, c: ["255,180,90", "255,90,170", "90,200,255", "255,230,150"][Math.floor(az() * 4)] }));

function salchicha(g, x, y, ang, L, R) {
  g.save(); g.translate(x, y); g.rotate(ang);
  const forma = () => { g.beginPath(); g.arc(0, R, R, Math.PI, 0); g.lineTo(R, L); g.arc(0, L, R, 0, Math.PI); g.closePath(); };
  forma();
  const gr = g.createLinearGradient(-R, 0, R, 0);
  gr.addColorStop(0, "#7a2a1c"); gr.addColorStop(0.3, "#d0674a"); gr.addColorStop(0.55, "#f29a7c"); gr.addColorStop(0.8, "#c25638"); gr.addColorStop(1, "#6a2214");
  g.fillStyle = gr; g.fill();
  g.save(); forma(); g.clip();
  g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.25; g.drawImage(k.manchas, -R, 0, 2 * R, L + R); g.globalAlpha = 1;
  g.globalCompositeOperation = "source-over";
  g.fillStyle = "rgba(255,235,220,0.45)"; k.redondo(g, -R * 0.35, R * 0.5, R * 0.22, L * 0.9, R * 0.11); g.fill();
  g.restore();
  g.restore();
}
// la manopla roja (vista por fuera), con su tejido
function manopla(g, x, y, ang, w, h) {
  g.save(); g.translate(x, y); g.rotate(ang);
  g.save(); g.shadowColor = "rgba(0,0,0,0.45)"; g.shadowBlur = 40; g.shadowOffsetY = 20;
  k.redondo(g, -w / 2, -h / 2, w, h, w * 0.45);
  const gr = g.createLinearGradient(-w / 2, 0, w / 2, 0);
  gr.addColorStop(0, "#5e0d12"); gr.addColorStop(0.35, "#c42a31"); gr.addColorStop(0.6, "#d93a3f"); gr.addColorStop(1, "#5a0b10");
  g.fillStyle = gr; g.fill(); g.restore();
  g.save(); k.redondo(g, -w / 2, -h / 2, w, h, w * 0.45); g.clip();
  g.strokeStyle = "rgba(255,150,150,0.25)"; g.lineWidth = 3.4;
  for (let yy = -h / 2; yy < h / 2; yy += 22) for (let xx = -w / 2; xx < w / 2; xx += 24) { g.beginPath(); g.moveTo(xx - 8, yy - 7); g.lineTo(xx, yy + 5); g.lineTo(xx + 8, yy - 7); g.stroke(); }
  g.restore();
  g.restore();
}

function chat(g, t) {
  const fg = g.createLinearGradient(0, 0, 0, SH);
  fg.addColorStop(0, "#e9eef6"); fg.addColorStop(1, "#d7dfec");
  g.fillStyle = fg; g.fillRect(0, 0, SW, SH);
  g.fillStyle = "#1f2a44"; g.fillRect(0, 0, SW, 150);
  g.fillStyle = "#7fb2ff"; g.beginPath(); g.arc(70, 105, 30, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#fff"; g.font = "700 34px Figtree"; g.textAlign = "left"; g.fillText("Mamá", 120, 117);
  // un mensaje recibido
  g.fillStyle = "#ffffff"; k.redondo(g, 30, 220, 360, 90, 30); g.fill();
  g.fillStyle = "#1f2a44"; g.font = "500 32px Figtree"; g.fillText("¿Dónde estás?", 60, 277);
  // lo que se escribe
  const n = TOQUES.filter((tt) => t >= tt).length, txt = TEXTO.slice(0, n);
  g.fillStyle = "#ffffff"; k.redondo(g, 24, KY0 - 120, SW - 48, 84, 42); g.fill();
  g.fillStyle = "#1f2a44"; g.font = "600 38px Figtree"; g.fillText(txt, 56, KY0 - 66);
  const w = g.measureText(txt).width;
  g.fillStyle = "#3478f6"; g.fillRect(58 + w, KY0 - 100, 4, 46);
  // el teclado
  g.fillStyle = "#c9d0db"; g.fillRect(0, KY0 - 20, SW, SH - KY0 + 20);
  const activa = TOQUES.findIndex((tt) => t >= tt && t < tt + 0.22);
  for (let r = 0; r < 4; r++) {
    const keys = r < 3 ? FILAS[r].split("") : [" "];
    for (const c of keys) {
      const K = tecla(c), x = K.x - K.w / 2 + 5, y = K.y - KH / 2 + 7, w2 = K.w - 10, h2 = KH - 14;
      const pulsada = activa >= 0 && (TEXTO[activa] === c || (TEXTO[activa] === "í" && c === "i"));
      g.fillStyle = "rgba(0,0,0,0.25)"; k.redondo(g, x, y + 3, w2, h2, 10); g.fill();
      g.fillStyle = pulsada ? "#9aa6b8" : "#ffffff"; k.redondo(g, x, y, w2, h2, 10); g.fill();
      if (c !== " ") { g.fillStyle = "#1f2a44"; g.font = "500 36px Figtree"; g.textAlign = "center"; g.fillText(c, K.x, K.y + 13); g.textAlign = "left"; }
    }
  }
}

export function dibuja(g, t) {
  // la noche y la ciudad desenfocada
  const fg = g.createLinearGradient(0, 0, 0, 1920);
  fg.addColorStop(0, "#0a1030"); fg.addColorStop(0.6, "#1a1440"); fg.addColorStop(1, "#08081a");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  for (const l of LUCES) k.brillo(g, l.x, l.y, l.r * 2.2, l.c, 0.45);
  // la nieve de detrás
  const nieve = (cerca) => {
    for (const n of NIEVE) {
      if ((n.r > 9) !== cerca) continue;
      const y = (n.y + t * n.v) % 2000 - 40, x = n.x + 30 * Math.sin(t * 0.8 + n.o);
      g.fillStyle = `rgba(255,255,255,${cerca ? 0.55 : 0.85})`;
      if (cerca) { g.save(); g.filter = "blur(4px)"; }
      g.beginPath(); g.arc(x, y, n.r, 0, Math.PI * 2); g.fill();
      if (cerca) g.restore();
    }
  };
  nieve(false);

  const esc = mez(0.8, 0.9, su(tr(t, f8.inicio, Tcel + 0.4)));
  const V = { cx: 520, cy: 1000, esc, giro: -0.07 };
  // la palma de la mano izquierda, por detrás del celular
  manopla(g, 330, 1660, 0.15, 560, 560);
  celular(g, V, (gp) => {
    chat(gp, t);
    // cada toque, una onda pequeña
    for (let i = 0; i < TOQUES.length; i++) {
      const u = t - TOQUES[i]; if (u < 0 || u > 0.6) continue;
      const K = tecla(TEXTO[i]), f = TOQUES[i] === Tsal + 0.05 ? 1.8 : 1;
      gp.strokeStyle = `rgba(52,120,246,${0.6 * (1 - u / 0.6)})`; gp.lineWidth = 5; gp.beginPath(); gp.arc(K.x, K.y, (20 + 120 * entra(u / 0.6)) * f, 0, Math.PI * 1.98); gp.stroke();
    }
  }, (ge) => {
    // la mano izquierda sostiene el celular por abajo
    manopla(ge, -14, SH * 0.5, 0.3, 120, 300); // el pulgar por el borde
    // la salchicha y la mano que la sostiene
    const x = pX(t), y = pY(t), h = alto(t), s = 1 + 0.12 * h;
    ge.save(); ge.translate(x, y); ge.scale(s, s); ge.translate(-x, -y);
    ge.save(); ge.translate(14 + 30 * h, 20 + 40 * h); ge.filter = "blur(14px)"; ge.globalAlpha = 0.4; salchicha(ge, x, y - 40, -0.55, 600, 66); ge.restore();
    salchicha(ge, x, y - 40, -0.55, 600, 66);
    manopla(ge, x + 400, y + 520, -0.55, 300, 340);
    ge.restore();
  }, 0.6);
  nieve(true);
  sombraSubtitulos(g, t);
}
