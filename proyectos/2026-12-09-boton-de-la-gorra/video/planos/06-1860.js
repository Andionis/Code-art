// «Por eso ya lo llevaban las gorras de béisbol de 1860, y en inglés hasta tiene nombre: squatchee.»
// Una foto antigua, en sepia: una gorra de béisbol de 1860 (copa redonda, visera corta) girando despacio, ya con su
// botón; «1860» en su pastilla; la cámara se acerca al botón y en «squatchee» su nombre lo señala.
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { estudio, gorraConTela, H } from "../mundo.js";

export const desde = (v) => v.frase(12).inicio;
export const entrada = "corte";

const { suave: su, tramo: tr, mez } = k;
const f12 = v.frase(12);
const T0 = f12.inicio, T1860 = f12.t("1860"), Tingles = f12.t("ingles"), Tsq = f12.t("squatchee"), Tfin = f12.fin;

const cam = k.ruta([
  [T0, { pos: [0, 1.5, 3.6], mira: [0, 0.45, 0] }],
  [T1860 + 0.6, { pos: [0, 1.6, 3.3], mira: [0, 0.5, 0] }],
  [Tsq, { pos: [0, H + 0.9, 1.15], mira: [0, H - 0.05, 0] }],
  [Tfin + 0.3, { pos: [0, H + 0.85, 1.1], mira: [0, H - 0.05, 0] }],
]);
const azR = k.azar(1860);
const RAYAS = Array.from({ length: 7 }, () => ({ x: azR() * 1080, t: azR() * 4, w: 1 + azR() * 2 }));

export function dibuja(g, t) {
  estudio(g, t, "150,110,70");
  const c = cam(t);
  gorraConTela(g, c, [{ giro: -0.6 + 0.35 * (t - T0), color: "#6a4a33", forro: "#2a1a10", bajoVisera: "#3b2a1c", visera: { largo: 0.45 }, boton: { brillo: 0.6 * k.pulso(t, Tsq + 0.1, 0.2) } }]);
  // a sepia, con grano, rayas y viñeta de foto vieja
  g.save();
  g.globalCompositeOperation = "color"; g.fillStyle = "rgb(140,98,58)"; g.fillRect(0, 0, 1080, 1920);
  g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.25; g.drawImage(k.manchas, -100 + (Math.floor(t * 12) % 3) * 30, -100, 1400, 2200);
  g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
  for (const r of RAYAS) { const x = (r.x + Math.floor(t * 8 + r.t) * 97) % 1080; g.fillStyle = "rgba(240,220,190,0.12)"; g.fillRect(x, 0, r.w, 1920); }
  const vg = g.createRadialGradient(540, 960, 420, 540, 960, 1150);
  vg.addColorStop(0, "rgba(30,18,8,0)"); vg.addColorStop(1, "rgba(30,18,8,0.85)");
  g.fillStyle = vg; g.fillRect(0, 0, 1080, 1920);
  g.restore();
  // 1860
  const a = su(tr(t, T1860 - 0.15, T1860 + 0.2)) * (1 - su(tr(t, Tingles - 0.3, Tingles + 0.1)));
  if (a > 0.01) k.pastilla(g, 540, 1330, "1860", "", "255,226,170", a, 150);
  // squatchee
  const b = su(tr(t, Tsq - 0.15, Tsq + 0.2));
  if (b > 0.01) {
    const p = k.proyecta(c, [0, H + 0.03, 0]);
    if (p) {
      g.save(); g.globalAlpha = b; g.strokeStyle = "rgba(255,236,200,0.95)"; g.lineWidth = 8; g.lineCap = "round";
      g.beginPath(); g.moveTo(p.x + 60, p.y + 150); g.lineTo(540, 1300); g.stroke();
      g.beginPath(); g.moveTo(p.x + 40, p.y + 110); g.lineTo(p.x + 85, p.y + 125); g.moveTo(p.x + 40, p.y + 110); g.lineTo(p.x + 55, p.y + 155); g.stroke();
      g.restore();
      k.pastilla(g, 540, 1340, "SQUATCHEE", "", "255,226,170", b, 110);
    }
  }
  if (process.env.SIN_MARCA !== "1") marcaDeAgua(g, { t }); // SIN_MARCA=1: para la portada
}

export const momentos = { ano: T1860, nombre: Tsq };
