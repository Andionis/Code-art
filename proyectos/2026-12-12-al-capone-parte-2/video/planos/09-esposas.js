// «Nunca lograron condenarlo por asesinato.»
// Corte en «Nunca»: una muñeca con la manga de raya diplomática bajo un foco. Unas esposas de acero bajan y se cierran
// en «condenarlo»… y en «asesinato» se abren solas y caen. La mano se va.
import * as k from "#kit";
import { v } from "#voz";
import { acabado, fondoCalido } from "../mundo.js";

const f = v.frase(9);
export const desde = "nunca";
const T0 = f.inicio, Tcon = f.t("condenarlo"), Tase = f.t("asesinato"), Fin = f.t("asi");
export const momentos = { cierra: Tcon + 0.15, abre: Tase + 0.1, cae: Tase + 0.75 };

function argolla(g, x, y, r, ab, ang) {
  g.save(); g.translate(x, y); g.rotate(ang);
  const mg = g.createLinearGradient(-r, -r, r, r); mg.addColorStop(0, "#5c626a"); mg.addColorStop(0.45, "#eef2f6"); mg.addColorStop(0.6, "#9aa2ad"); mg.addColorStop(1, "#3c4148");
  g.strokeStyle = mg; g.lineWidth = r * 0.28; g.lineCap = "round";
  g.beginPath(); g.arc(0, 0, r, Math.PI * 0.5 + ab * 1.4, Math.PI * 2.45); g.stroke();
  g.fillStyle = mg; k.redondo(g, -r * 0.35, r * 0.7, r * 0.7, r * 0.55, r * 0.1); g.fill();
  g.restore();
}

export function dibuja(g, t) {
  fondoCalido(g, 540, 700, "120,140,170", "#0a0b0e", 0.6);
  const Z = k.mez(1.0, 1.12, k.suave(k.tramo(t, T0, Fin - 0.2)));
  g.save(); g.setTransform(Z, 0, 0, Z, 540 - 540 * Z, 960 - 1100 * Z);
  // el haz del foco
  g.save(); g.globalCompositeOperation = "lighter";
  const hg = g.createLinearGradient(0, 0, 0, 1700); hg.addColorStop(0, "rgba(220,230,255,0.25)"); hg.addColorStop(1, "rgba(220,230,255,0.02)");
  g.fillStyle = hg; g.beginPath(); g.moveTo(440, 0); g.lineTo(640, 0); g.lineTo(1000, 1700); g.lineTo(80, 1700); g.fill(); g.restore();
  // la mesa
  g.fillStyle = "#1c1612"; g.fillRect(-200, 1460, 1500, 800);
  // el brazo: la manga de raya diplomática y la mano (se va al final)
  const va = k.sale(k.tramo(t, Tase + 0.45, Fin - 0.25));
  const bx = k.mez(0, 1300, va);
  g.save(); g.translate(bx, 0);
  const sg = g.createLinearGradient(0, 1050, 0, 1350); sg.addColorStop(0, "#2c2b33"); sg.addColorStop(1, "#0e0e12");
  g.fillStyle = sg; g.fillRect(-300, 1060, 760, 280);
  g.strokeStyle = "rgba(200,200,210,0.12)"; g.lineWidth = 3; for (let y = 1080; y < 1340; y += 26) { g.beginPath(); g.moveTo(-300, y); g.lineTo(460, y); g.stroke(); }
  g.fillStyle = "#ece5d6"; g.fillRect(440, 1070, 60, 260);
  g.fillStyle = "#c48a64"; k.redondo(g, 490, 1110, 180, 190, 60); g.fill();
  g.fillStyle = "#a8714f"; for (let i = 0; i < 4; i++) { k.redondo(g, 640, 1120 + i * 44, 110, 38, 18); g.fill(); }
  // las esposas: bajan, se cierran en «condenarlo», se abren en «asesinato»
  const baja = k.entra(k.tramo(t, T0 - 0.1, Tcon + 0.1)), ab = k.mez(1, 0, k.suave(k.tramo(t, Tcon, Tcon + 0.2))) + k.suave(k.tramo(t, Tase, Tase + 0.2));
  const cae = k.tramo(t, Tase + 0.2, Tase + 0.7);
  const ex = 470 - bx, ey = k.mez(400, 1200, baja) + 700 * cae * cae;
  g.restore();
  g.save(); g.translate(bx * (cae > 0 ? 0 : 1), 0);
  argolla(g, 470 + (cae > 0 ? 0 : 0), ey, 150, Math.min(1, ab), cae * 1.2);
  // la cadena y la otra argolla
  g.strokeStyle = "#b8c0ca"; g.lineWidth = 10; for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(470 + 40 + i * 36, ey + 150 + i * 16 + cae * 80, 22, 12, 0.4, 0, 6.283); g.stroke(); }
  argolla(g, 690, ey + 300 + cae * 140, 130, 0.2, 0.5 + cae * 2);
  if (k.pulso(t, Tcon + 0.12, 0.05) > 0.1 || k.pulso(t, Tase + 0.08, 0.05) > 0.1) k.brillo(g, 470, ey, 300, "255,255,255", 0.6);
  g.restore();
  g.restore();
  acabado(g, t, { velo: 0.45 });
}
