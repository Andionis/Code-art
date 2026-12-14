// «Pero no había sangre, ni pelea, ni faltaba nada de valor.»
// La cubierta, de cerca, bajo una lupa que la recorre: tablas limpias, sin una gota de sangre («sangre»); las cosas en
// su sitio, sin una silla caída («pelea»). «valor»: un cofre se abre y brillan las monedas y el reloj de oro, intactos.
import * as k from "#kit";
import { v } from "#voz";
import { acabado } from "../mundo.js";

export const desde = (v) => v.frase(17).inicio;
const f = v.frase(17);
const Tsan = f.t("sangre"), Tpel = f.t("pelea"), Tval = f.t("valor"), Tfal = f.t("faltaba"), Fin = v.frase(18).inicio;
export const momentos = { lupa: f.inicio + 0.1, cofre: Tfal + 0.1 };

function tablas(g, desl = 0) {
  const gr = g.createRadialGradient(540, 800, 100, 540, 1000, 1300); gr.addColorStop(0, "#6a5440"); gr.addColorStop(1, "#1a120c");
  g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
  g.strokeStyle = "rgba(0,0,0,0.5)"; g.lineWidth = 3;
  for (let x = -64; x < 1144; x += 64) { g.beginPath(); g.moveTo(x - desl % 64, 0); g.lineTo(x - desl % 64, 1920); g.stroke(); }
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.55; g.drawImage(k.red, -desl % 300 - 300, 0, 1800, 1920); g.restore();
  // clavos
  g.fillStyle = "rgba(20,15,10,0.8)"; for (let x = 0; x < 1144; x += 64) for (let y = 120; y < 1920; y += 380) g.fillRect(x + 28 - desl % 64, y, 6, 6);
}

export function dibuja(g, t) {
  const desl = t * 30;
  tablas(g, desl);
  // la lupa recorre la cubierta
  const lx = k.claves([[f.inicio, 300], [Tsan, 380], [Tpel, 760], [Tfal, 560]])(t), ly = k.claves([[f.inicio, 900], [Tsan, 820], [Tpel, 980], [Tfal, 760]])(t);
  const aleja = k.suave(k.tramo(t, Tfal - 0.2, Tfal + 0.3));
  const R = 230;
  if (aleja < 0.99) {
    g.save(); g.globalAlpha = 1 - aleja;
    g.beginPath(); g.arc(lx, ly, R, 0, Math.PI * 2); g.save(); g.clip();
    g.translate(lx, ly); g.scale(1.8, 1.8); g.translate(-lx, -ly); tablas(g, desl);
    g.restore();
    g.strokeStyle = "#1c1c1c"; g.lineWidth = 26; g.beginPath(); g.arc(lx, ly, R, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = "rgba(220,220,210,0.6)"; g.lineWidth = 5; g.beginPath(); g.arc(lx, ly, R - 16, Math.PI * 1.1, Math.PI * 1.5); g.stroke();
    g.fillStyle = "#2a1a0e"; g.save(); g.translate(lx, ly); g.rotate(0.7); g.fillRect(R + 4, -26, 320, 52); g.restore();
    g.restore();
  }
  // el cofre con lo de valor
  if (aleja > 0.01) {
    const ab = k.entra(k.tramo(t, Tfal + 0.05, Tval + 0.2));
    g.save(); g.globalAlpha = aleja; g.translate(540, 1200);
    g.fillStyle = "#3a1e0c"; g.fillRect(-300, -120, 600, 300);
    g.fillStyle = "#c89a40"; g.fillRect(-300, -120, 600, 22); g.fillRect(-20, -60, 40, 60);
    // dentro: monedas y un reloj
    if (ab > 0.01) {
      g.save(); g.beginPath(); g.rect(-280, -130, 560, 40); g.clip(); g.restore();
      const az = k.azar(3);
      for (let i = 0; i < 26; i++) { const x = -250 + az() * 500, y = -120 - az() * 50 * ab; const gr = g.createRadialGradient(x - 8, y - 4, 1, x, y, 30); gr.addColorStop(0, "#fff0a0"); gr.addColorStop(1, "#9a6a18"); g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, 30, 11, 0, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = "#e8c060"; g.beginPath(); g.arc(150, -150 * ab, 48, 0, Math.PI * 2); g.fill(); g.fillStyle = "#f4ecd8"; g.beginPath(); g.arc(150, -150 * ab, 38, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#222"; g.lineWidth = 4; g.beginPath(); g.moveTo(150, -150 * ab); g.lineTo(150, -150 * ab - 26); g.moveTo(150, -150 * ab); g.lineTo(168, -150 * ab + 6); g.stroke();
      g.save(); g.globalCompositeOperation = "lighter"; const h = g.createRadialGradient(0, -150, 0, 0, -150, 450); h.addColorStop(0, `rgba(255,200,90,${0.35 * ab})`); h.addColorStop(1, "rgba(255,160,40,0)"); g.fillStyle = h; g.fillRect(-450, -600, 900, 900); g.restore();
    }
    // la tapa, que se abre hacia arriba
    g.save(); g.translate(0, -120); g.scale(1, Math.cos(ab * 1.4)); g.fillStyle = "#4a2810"; g.fillRect(-300, -160, 600, 160); g.fillStyle = "#c89a40"; g.fillRect(-300, -30, 600, 18); g.restore();
    g.restore();
  }
  acabado(g, t, { frio: 0.08 });
}
