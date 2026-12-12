// «Salió libre en 1939, enfermo y confundido. Nunca volvió a mandar.»
// Corte en «Salió»: el muro de la prisión y su puerta de hierro, cerrada. En «libre» se abre hacia una luz blanca de
// invierno y Capone sale despacio, encorvado, con su abrigo y su sombrero. «enfermo y confundido»: se para, mira a un
// lado y a otro, se tambalea. «Nunca volvió a mandar»: la cámara sube y se aleja; él queda pequeño y solo ante el muro.
import * as k from "#kit";
import { v } from "#voz";
import { acabado, capone } from "../mundo.js";

const f = v.frase(15);
export const desde = f.inicio - 0.04;
const T0 = f.inicio, Tlib = f.t("libre"), Tenf = f.t("enfermo"), Tcon = f.t("confundido"), Tnun = f.t("nunca"), Tman = f.t("mandar"), Fin = v.frase(16).inicio;
export const momentos = { puerta: Tlib - 0.05, pasos: [0, 1, 2, 3, 4].map((i) => Tlib + 0.6 + i * 0.4) };

export function dibuja(g, t) {
  const aleja = k.suave(k.tramo(t, Tnun - 0.2, Fin + 0.2));
  const Z = k.mez(k.mez(1.1, 1.18, k.tramo(t, T0, Tnun)), 0.7, aleja), cy = k.mez(1150, 1000, aleja);
  g.save(); g.setTransform(Z, 0, 0, Z, 540 - 540 * Z, 960 - cy * Z);
  // cielo blanco de invierno
  const sk = g.createLinearGradient(0, -800, 0, 1000); sk.addColorStop(0, "#9aa4ae"); sk.addColorStop(1, "#dfe2e4");
  g.fillStyle = sk; g.fillRect(-1200, -1200, 3500, 2400);
  // el muro de piedra
  g.fillStyle = "#6e6a62"; g.fillRect(-1200, 300, 3500, 1200);
  for (let r = 0; r < 14; r++) for (let c = -10; c < 26; c++) { g.fillStyle = (r + c) % 3 ? "#78736a" : "#66625a"; g.fillRect(c * 120 + (r % 2) * 60, 300 + r * 86, 116, 82); }
  g.fillStyle = "#4a4640"; g.fillRect(-1200, 280, 3500, 30);
  // el hueco de la puerta: dentro, luz blanca; las dos hojas de hierro se abren en «libre»
  const ab = k.suave(k.tramo(t, Tlib - 0.1, Tlib + 0.8));
  g.fillStyle = "#f4f2ec"; g.fillRect(330, 560, 420, 940);
  k.brillo(g, 540, 1100, 800, "255,255,250", 0.5 * ab);
  const hoja = (x0, w) => { const hg = g.createLinearGradient(x0, 0, x0 + w, 0); hg.addColorStop(0, "#2a2c30"); hg.addColorStop(0.5, "#4a4e54"); hg.addColorStop(1, "#24262a"); g.fillStyle = hg; g.fillRect(x0, 560, w, 940); g.fillStyle = "#1a1c20"; for (let y = 620; y < 1480; y += 120) for (let x = x0 + 20; x < x0 + w - 10; x += 60) { g.beginPath(); g.arc(x, y, 7, 0, 6.283); g.fill(); } };
  const w = 210 * (1 - ab);
  if (w > 1) { hoja(330, w); hoja(750 - w, w); }
  // Capone sale caminando despacio
  const sale = k.tramo(t, Tlib + 0.4, Tenf);
  const y = k.mez(1500, 1720, sale), s = k.mez(430, 520, sale), x = 540 + Math.sin(t * 1.3) * 10 * k.tramo(t, Tenf, Tnun);
  const paso = Math.abs(Math.sin(t * 4.5)) * 10 * (sale > 0 && sale < 1 ? 1 : 0);
  const mira = Math.sin((t - Tenf) * 3.2) * 0.9 * k.tramo(t, Tenf - 0.1, Tcon) * (1 - k.tramo(t, Tnun, Tnun + 0.5));
  const tamb = Math.sin(t * 2.1) * 0.04 * k.tramo(t, Tcon - 0.3, Tcon + 0.3);
  // el suelo con nieve sucia
  g.fillStyle = "#b8b6b0"; g.fillRect(-1200, 1500, 3500, 1200);
  g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.ellipse(x, y + 4, s * 0.3, s * 0.05, 0, 0, 6.283); g.fill();
  if (ab > 0.2) {
    g.save(); g.globalAlpha *= k.tramo(ab, 0.2, 0.7); g.translate(x, y); g.rotate(tamb); g.scale(1, 0.94); g.translate(-x, -y);
    capone(g, x, y - paso, s, { luz: 0.55, cicatriz: 0.3, giro: mira, ropa: { traje: ["#2a2622", "#4a443c", "#2a2622"] } });
    g.restore();
  }
  g.restore();
  acabado(g, t, { velo: 0.45, vineta: 0.7 });
}
