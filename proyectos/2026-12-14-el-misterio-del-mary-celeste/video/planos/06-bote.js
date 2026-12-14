// «Tres marineros suben a bordo.»
// A ras de agua, junto al casco enorme y oscuro del Mary Celeste: un bote con tres marineros llega remando. «suben»:
// los tres trepan por la escala del costado.
import * as k from "#kit";
import { v } from "#voz";
import { cielo, mar, niebla, nivel, acabado, persona, bote } from "../mundo.js";

export const desde = (v) => v.frase(8).inicio;
const f = v.frase(8);
const Tsub = f.t("suben"), Fin = v.frase(9).inicio;
export const momentos = { remo: f.inicio + 0.1, suben: Tsub };

export function dibuja(g, t) {
  const horiz = 980;
  cielo(g, t, { horiz, luna: null, nubes: 1, desliza: t * 40 });
  g.fillStyle = "rgba(110,122,128,0.4)"; g.fillRect(0, 0, 1080, horiz);
  const opM = { horiz, mueve: -t * 40, bravo: 0.7 };
  const llega = k.entra(k.tramo(t, f.inicio - 0.3, Tsub));
  mar(g, t, { ...opM, luz: 0.4, objetos: [{ u: 0.62, dibuja: () => {
    // el casco, enorme, ocupa la izquierda y arriba
    const yA = nivel(300, 0.62, t, opM);
    g.save(); g.translate(0, yA);
    const gc = g.createLinearGradient(0, -1200, 0, 0); gc.addColorStop(0, "#2a2520"); gc.addColorStop(1, "#0b0908");
    g.fillStyle = gc; g.beginPath(); g.moveTo(-60, -1300); g.lineTo(700, -1300); g.quadraticCurveTo(760, -500, 640, 40); g.lineTo(-60, 40); g.closePath(); g.fill();
    g.save(); g.clip(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.6; g.drawImage(k.red, -100, -1400, 900, 1500); g.restore();
    g.strokeStyle = "rgba(0,0,0,0.5)"; g.lineWidth = 4; for (let y = -1250; y < 0; y += 70) { g.beginPath(); g.moveTo(-60, y); g.quadraticCurveTo(400, y + 10, 700 - (y + 1300) * 0.02, y + 20); g.stroke(); }
    g.fillStyle = "rgba(190,190,180,0.35)"; g.beginPath(); g.moveTo(-60, -1150); g.quadraticCurveTo(400, -1140, 705, -1130); g.lineTo(705, -1100); g.quadraticCurveTo(400, -1110, -60, -1120); g.fill();
    // la escala de cuerda
    g.strokeStyle = "#a08c6c"; g.lineWidth = 5; for (const x of [560, 620]) { g.beginPath(); g.moveTo(x, -1300); g.lineTo(x + 20, -40); g.stroke(); }
    g.lineWidth = 4; for (let y = -1260; y < -40; y += 60) { g.beginPath(); g.moveTo(560 + (y + 1300) * 0.016, y); g.lineTo(620 + (y + 1300) * 0.016, y); g.stroke(); }
    g.restore();
  } }, { u: 0.7, dibuja: () => {
    const bx = k.mez(1250, 820, llega), by = nivel(bx, 0.7, t, opM);
    bote(g, bx, by - 30, 420, { gente: 0, rol: 0.04 * Math.sin(t * 2), luz: 0.4 });
    // los tres marineros: remando, y luego trepan uno tras otro
    for (let i = 0; i < 3; i++) {
      const sube = k.suave(k.tramo(t, Tsub - 0.1 + i * 0.25, Tsub + 0.9 + i * 0.25));
      const px = k.mez(bx - 110 + i * 110, 650 + i * 8, k.suave(k.tramo(sube, 0, 0.3)));
      const py = k.mez(by - 40, by - 40 - 900 + i * 260, sube);
      persona(g, px, py, 170, "marinero", { col: "#06080a", borde: "rgba(200,210,215,0.4)", brazos: sube > 0 ? 0.8 + 0.2 * Math.sin(t * 9 + i) : 0.3 + 0.3 * Math.sin(t * 5) });
    }
  } }] });
  niebla(g, t, { y: horiz, al: 0.5, vel: 30 });
  acabado(g, t, { frio: 0.12 });
}
