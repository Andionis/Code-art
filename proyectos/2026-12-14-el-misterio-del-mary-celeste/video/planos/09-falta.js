// «Pero falta el bote salvavidas, el sextante y los papeles del barco.»
// La cubierta vista desde arriba, de noche. Tres cosas en su sitio; cada una, en su palabra, se desvanece y deja solo
// su contorno rojo: «bote» (el bote salvavidas, sobre sus calzos), «sextante» (en su caja abierta), «papeles» (los
// documentos del barco, en la mesa de cartas).
import * as k from "#kit";
import { v } from "#voz";
import { bote, contornoFalta, acabado } from "../mundo.js";

export const desde = (v) => v.frase(11).inicio;
const f = v.frase(11);
const Tbot = f.t("bote"), Tsex = f.t("sextante"), Tpap = f.t("papeles"), Fin = v.frase(12).inicio;
export const momentos = { bote: Tbot + 0.05, sextante: Tsex + 0.05, papeles: Tpap + 0.05 };

function tablas(g, t) {
  const gr = g.createRadialGradient(400, 600, 100, 540, 1000, 1300); gr.addColorStop(0, "#5a4a3a"); gr.addColorStop(1, "#140f0b");
  g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
  g.strokeStyle = "rgba(0,0,0,0.5)"; g.lineWidth = 3;
  for (let x = 0; x < 1080; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1920); g.stroke(); }
  const az = k.azar(4); for (let x = 0; x < 1080; x += 64) for (let i = 0; i < 3; i++) { const y = az() * 1920; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 64, y); g.stroke(); }
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.5; g.drawImage(k.red, 0, 0, 1080, 1920); g.restore();
}
const caminoBote = (g) => { g.beginPath(); g.ellipse(540, 820, 170, 400, 0, 0, Math.PI * 2); };
const caminoSex = (g) => { g.beginPath(); g.moveTo(170, 1290); g.lineTo(450, 1290); g.lineTo(450, 1560); g.lineTo(170, 1560); g.closePath(); };
const caminoPap = (g) => { g.beginPath(); g.moveTo(610, 1300); g.lineTo(900, 1270); g.lineTo(930, 1560); g.lineTo(640, 1590); g.closePath(); };

export function dibuja(g, t) {
  const z = k.mez(1.06, 1.0, k.suave(k.tramo(t, f.inicio - 0.2, Fin)));
  g.save(); g.translate(540, 1000); g.scale(z, z); g.translate(-540, -1000);
  tablas(g, t);
  const vB = 1 - k.suave(k.tramo(t, Tbot - 0.05, Tbot + 0.45));
  const vS = 1 - k.suave(k.tramo(t, Tsex - 0.05, Tsex + 0.45));
  const vP = 1 - k.suave(k.tramo(t, Tpap - 0.05, Tpap + 0.45));
  // calzos del bote (se quedan)
  g.fillStyle = "#24180f"; for (const y of [600, 1040]) g.fillRect(380, y, 320, 40);
  // las cuerdas sueltas
  g.strokeStyle = "#8a7656"; g.lineWidth = 7; g.lineCap = "round";
  for (const [x, y] of [[370, 620], [710, 1060]]) { g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - 80, y + 60, x + 40, y + 140, x - 40 + Math.sin(t) * 6, y + 200); g.stroke(); }
  if (vB > 0.01) {
    g.save(); g.globalAlpha = vB; g.translate(540, 820);
    const casco = () => { g.beginPath(); g.moveTo(0, -400); g.bezierCurveTo(150, -300, 175, 150, 120, 390); g.lineTo(-120, 390); g.bezierCurveTo(-175, 150, -150, -300, 0, -400); g.closePath(); };
    casco(); const gb = g.createLinearGradient(-170, 0, 170, 0); gb.addColorStop(0, "#2a1a0e"); gb.addColorStop(0.4, "#8a6440"); gb.addColorStop(1, "#24160c"); g.fillStyle = gb; g.fill();
    g.save(); casco(); g.clip(); g.scale(0.86, 0.9); casco(); g.fillStyle = "#4a321c"; g.fill(); g.restore();
    g.strokeStyle = "rgba(0,0,0,0.4)"; g.lineWidth = 3; for (let x = -100; x <= 100; x += 33) { g.beginPath(); g.moveTo(x, -300 + Math.abs(x) * 0.9); g.lineTo(x, 340); g.stroke(); }
    g.fillStyle = "#6a4a2c"; for (const y of [-180, 20, 220]) g.fillRect(-140, y, 280, 34);
    g.strokeStyle = "#c8b89a"; g.lineWidth = 6; casco(); g.stroke();
    g.fillStyle = "#3a2410"; g.fillRect(-12, 200, 24, 300); g.fillRect(-40, 470, 80, 16);
    g.restore();
  }
  // caja del sextante
  g.fillStyle = "#3a2210"; g.fillRect(160, 1280, 300, 290); g.fillStyle = "#4a1820"; g.fillRect(180, 1300, 260, 250);
  if (vS > 0.01) {
    g.save(); g.globalAlpha = vS; g.translate(310, 1430);
    g.strokeStyle = "#d8c08a"; g.lineWidth = 9; g.beginPath(); g.moveTo(0, -110); g.lineTo(-90, 80); g.moveTo(0, -110); g.lineTo(90, 80); g.stroke();
    g.beginPath(); g.arc(0, -110, 210, Math.PI * 0.36, Math.PI * 0.64); g.stroke();
    g.fillStyle = "#b09060"; g.fillRect(-12, -40, 24, 60); g.beginPath(); g.arc(0, -110, 14, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  // mesa de cartas con los papeles
  if (vP > 0.01) {
    g.save(); g.globalAlpha = vP;
    for (let i = 0; i < 4; i++) { g.save(); g.translate(770 + i * 4, 1430 - i * 6); g.rotate(-0.1 + i * 0.05); g.fillStyle = i === 3 ? "#e6dcc2" : "#cfc4a8"; g.fillRect(-140, -150, 280, 300); g.restore(); }
    g.strokeStyle = "rgba(60,50,40,0.5)"; g.lineWidth = 3; for (let y = -110; y < 120; y += 26) { g.beginPath(); g.moveTo(670, 1420 + y); g.lineTo(870, 1400 + y); g.stroke(); }
    g.fillStyle = "#8a1e1e"; g.beginPath(); g.arc(840, 1530, 22, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  contornoFalta(g, () => caminoBote(g), 1 - vB, t);
  contornoFalta(g, () => caminoSex(g), 1 - vS, t);
  contornoFalta(g, () => caminoPap(g), 1 - vP, t);
  g.restore();
  acabado(g, t, { frio: 0.12 });
}
