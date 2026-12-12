// «Le entregó el control de la organización a Capone, que tenía apenas 26 años. Pero sus enemigos no pensaban dejarlo
//  gobernar tranquilamente.»
// Corte en «Le»: el despacho del jefe, de noche: un sillón de cuero de espaldas, un escritorio, y detrás un ventanal
// con la ciudad bajo la lluvia. «Capone»: el sillón se da la vuelta y es él. «26»: la cámara se acerca a su cara.
// «enemigos»: en la oscuridad de la calle, detrás de él, se encienden uno a uno pares de faros. La cámara se aleja.
import * as k from "#kit";
import { v } from "#voz";
import { acabado, capone, lluvia } from "../mundo.js";

const f14 = v.frase(14), f15 = v.frase(15);
export const desde = f14.inicio - 0.06;
const T0 = desde, Tcon = f14.t("control"), Tcap = f14.t("capone"), T26 = f14.t("26"), Tene = f15.t("enemigos"), Tgob = f15.t("gobernar"), Fin = v.frase(16).inicio;
export const faros = [Tene - 0.1, Tene + 0.25, Tene + 0.6, Tene + 0.95];
export const momentos = { sillon: Tcap - 0.3 };

const az = k.azar(41);
const CIUDAD = Array.from({ length: 18 }, (_, i) => ({ x: i * 62 - 20, h: 200 + az() * 520, v: Array.from({ length: 24 }, () => ({ x: az(), y: az(), on: az() < 0.4 })) }));
const FAROS = [[150, 1180], [930, 1150], [200, 1260], [900, 1250]];

export function dibuja(g, t) {
  const cam = k.claves([[T0, 1], [Tcap, 1.02], [T26 + 0.4, 1.32], [Tene - 0.3, 1.32], [Fin - 0.3, 1.05]]);
  const cy = k.claves([[T0, 1150], [T26 + 0.4, 700], [Tene - 0.3, 700], [Fin - 0.3, 900]]);
  const Z = cam(t);
  g.fillStyle = "#050404"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.scale(Z, Z); g.translate(-540, -cy(t));
  // el ventanal, con la ciudad de noche
  const wx = 90, wy = 560, ww = 900, wh = 760;
  g.save(); g.beginPath(); g.rect(wx, wy, ww, wh); g.clip();
  const sk = g.createLinearGradient(0, wy, 0, wy + wh); sk.addColorStop(0, "#0a0e18"); sk.addColorStop(1, "#2a2230"); g.fillStyle = sk; g.fillRect(wx, wy, ww, wh);
  for (const b of CIUDAD) { g.fillStyle = "#0c0b10"; g.fillRect(wx + b.x, wy + wh - b.h, 56, b.h); for (const w of b.v) if (w.on) { g.fillStyle = "rgba(255,200,120,0.7)"; g.fillRect(wx + b.x + 6 + w.x * 40, wy + wh - b.h + 10 + w.y * (b.h - 20), 6, 8); } }
  // los faros que se encienden en la calle
  FAROS.forEach(([fx, fy], i) => { const u = k.suave(k.tramo(t, faros[i], faros[i] + 0.2)); if (u <= 0) return; for (const dx of [-16, 16]) { g.fillStyle = `rgba(255,240,200,${u})`; g.beginPath(); g.arc(fx + dx, fy, 9, 0, 6.283); g.fill(); k.brillo(g, fx + dx, fy, 170, "255,232,180", 0.9 * u); } });
  // la lluvia en el vidrio
  g.fillStyle = "rgba(200,210,230,0.08)"; g.fillRect(wx, wy, ww, wh);
  g.restore();
  g.strokeStyle = "#1a0e08"; g.lineWidth = 26; g.strokeRect(wx, wy, ww, wh); g.beginPath(); g.moveTo(wx + ww / 2, wy); g.lineTo(wx + ww / 2, wy + wh); g.moveTo(wx, wy + wh / 2); g.lineTo(wx + ww, wy + wh / 2); g.stroke();
  // la pared y la lámpara de mesa
  g.fillStyle = "#1a0f0a"; g.fillRect(-300, 1320, 1680, 800);
  k.brillo(g, 200, 1320, 900, "255,180,100", 0.5);
  // el sillón y Capone
  const gira = k.suave(k.tramo(t, Tcap - 0.45, Tcap + 0.15));
  const ca = Math.cos(gira * Math.PI);
  const sx = 540, sy = 1560;
  if (gira > 0.5) {
    // de frente: el respaldo detrás, él sentado
    g.fillStyle = "#3a1810"; k.redondo(g, sx - 330, sy - 860, 660, 900, 90); g.fill();
    g.strokeStyle = "rgba(0,0,0,0.35)"; g.lineWidth = 6; for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { g.beginPath(); g.arc(sx - 225 + i * 150, sy - 760 + j * 160, 8, 0, 6.283); g.stroke(); }
    const luz = 0.55 + 0.25 * k.tramo(t, Tcap, T26);
    capone(g, sx, sy + 600, 1000, { luz, cicatriz: 0.5 + 0.4 * k.pulso(t, T26, 0.3), giro: 0 });
  } else {
    // de espaldas: el respaldo, que gira (se estrecha)
    const w = 660 * Math.max(0.05, Math.abs(ca));
    const rg = g.createLinearGradient(sx - w / 2, 0, sx + w / 2, 0); rg.addColorStop(0, "#1a0a06"); rg.addColorStop(0.5, "#6a3020"); rg.addColorStop(1, "#1a0a06");
    g.fillStyle = rg; k.redondo(g, sx - w / 2, sy - 860, w, 900, Math.min(90, w / 2)); g.fill();
    g.strokeStyle = "rgba(0,0,0,0.35)"; g.lineWidth = 6; for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { g.beginPath(); g.arc(sx + (-225 + i * 150) * Math.abs(ca), sy - 760 + j * 160, 8, 0, 6.283); g.stroke(); }
    // el humo del cigarro que sube por encima del respaldo
    for (let i = 0; i < 4; i++) { const e = (t * 0.5 + i / 4) % 1, r = 40 + e * 120; const gr = g.createRadialGradient(sx + 60 + e * 40, sy - 900 - e * 300, 0, sx + 60 + e * 40, sy - 900 - e * 300, r); gr.addColorStop(0, `rgba(200,190,180,${0.25 * (1 - e)})`); gr.addColorStop(1, "rgba(200,190,180,0)"); g.fillStyle = gr; g.fillRect(sx - 200, sy - 1400, 600, 700); }
  }
  // el escritorio, delante
  const eg = g.createLinearGradient(0, 1560, 0, 1950); eg.addColorStop(0, "#7a4420"); eg.addColorStop(0.08, "#3a1c0c"); eg.addColorStop(1, "#120804");
  g.fillStyle = eg; g.fillRect(-200, 1560, 1480, 500);
  g.fillStyle = "#9a5a2a"; g.fillRect(-200, 1550, 1480, 16);
  g.restore();
  lluvia(g, t, 0.15);
  acabado(g, t);
}
