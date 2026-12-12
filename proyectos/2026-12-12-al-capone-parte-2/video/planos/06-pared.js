// «…fusilaron a siete hombres ligados a la banda de Bugs Moran.»
// Corte en «fusilaron»: dentro del garaje, frío y azul. Siete hombres de espaldas, contra el muro
// de ladrillo. Los fogonazos llegan desde detrás de la cámara, de uno en uno: cada uno enciende el muro y deja su
// sombra. Sin enseñar a nadie caer. Después, humo, y la cámara sigue la fila hasta el final («Bugs Moran»).
import * as k from "#kit";
import { v } from "#voz";
import { acabado, capone } from "../mundo.js";

const f = v.frase(6);
export const desde = "fusilaron";
const T0 = f.t("fusilaron"), Tsie = f.t("siete"), Tban = f.t("banda"), Fin = v.frase(7).inicio;
export const disparos = Array.from({ length: 7 }, (_, i) => T0 + 0.06 + i * 0.15);
const MORAN = { sombrero: ["#3a3632", "#6a645c", "#3a3632"], traje: ["#1a1a1e", "#3a3a42", "#1a1a1e"], corbata: "#2a2a2a", cinta: "#0a0a0a" };

export function dibuja(g, t) {
  // la cámara recorre la fila de izquierda a derecha
  const Z = k.mez(1.12, 1.26, k.tramo(t, T0, Fin)), cx = k.mez(330, 700, k.suave(k.tramo(t, T0 - 0.2, Fin + 0.3))), cy = 1180;
  g.save(); g.setTransform(Z, 0, 0, Z, 540 - cx * Z, 960 - cy * Z);
  // el muro de ladrillo
  g.fillStyle = "#1a1416"; g.fillRect(-600, -300, 2600, 2600);
  for (let r = 0; r < 50; r++) for (let c = -6; c < 22; c++) { g.fillStyle = (r * 3 + c) % 4 ? "#7a5850" : "#6a4a46"; g.fillRect(c * 100 + (r % 2) * 50, -200 + r * 44, 94, 40); }
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.4; g.drawImage(k.manchas, -600, -300, 2600, 2600); g.restore();
  // la luz fría que entra por arriba
  g.fillStyle = "rgba(120,150,200,0.15)"; g.fillRect(-600, -300, 2600, 2600);
  const lg = g.createRadialGradient(560, 500, 100, 560, 700, 1300); lg.addColorStop(0, "rgba(0,0,0,0)"); lg.addColorStop(1, "rgba(0,0,0,0.5)");
  g.fillStyle = lg; g.fillRect(-600, -300, 2600, 2600);
  k.brillo(g, 560, 420, 1100, "200,215,240", 0.5);
  // las sombras de cada fogonazo en el muro
  for (let i = 0; i < 7; i++) {
    const x = 60 + i * 160, p = k.pulso(t, disparos[i], 0.06);
    if (p > 0.02) { k.brillo(g, x, 900, 700, "255,230,190", 0.9 * p); g.fillStyle = `rgba(0,0,0,${0.55 * p})`; g.beginPath(); g.ellipse(x + 30, 1050, 95, 260, 0, 0, 6.283); g.fill(); }
  }
  // el suelo de cemento
  const sg = g.createLinearGradient(0, 1500, 0, 2300); sg.addColorStop(0, "#3a3c42"); sg.addColorStop(1, "#14151a");
  g.fillStyle = sg; g.fillRect(-600, 1500, 2600, 900);
  // los siete, de espaldas, con las manos en alto
  for (let i = 0; i < 7; i++) {
    const x = 60 + i * 160, y = 1640 + (i % 2) * 14;
    capone(g, x, y, 400, { silueta: 1, rim: "150,180,230", ropa: MORAN, cicatrices: 0 });
  }
  // el humo que queda
  const hu = k.tramo(t, T0 + 0.3, T0 + 2);
  for (let i = 0; i < 10; i++) { const u = (t * 0.1 + i / 10) % 1; const sx = i * 120 + Math.sin(u * 5) * 40, sy = 1500 - u * 900, sr = 130 + u * 160, hg = g.createRadialGradient(sx, sy, 0, sx, sy, sr); hg.addColorStop(0, `rgba(180,190,210,${0.1 * hu * Math.sin(u * Math.PI)})`); hg.addColorStop(1, "rgba(180,190,210,0)"); g.fillStyle = hg; g.fillRect(sx - sr, sy - sr, sr * 2, sr * 2); }
  g.restore();
  // el destello de cada disparo en toda la imagen
  let fl = 0; for (const d of disparos) fl = Math.max(fl, k.pulso(t, d, 0.05));
  if (fl > 0.02) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,235,200,${0.22 * fl})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  acabado(g, t, { velo: 0.45 });
}
