// «Se fueron con prisa… pero a propósito.»
// Un costado del barco de noche: la portezuela de la borda abierta y una cuerda atada que baja hasta el agua, donde
// estuvo el bote. «prisa»: la cuerda se sacude; la cámara baja por ella. «propósito»: llega al nudo, bien hecho.
import * as k from "#kit";
import { v } from "#voz";
import { cielo, mar, niebla, nivel, acabado } from "../mundo.js";

export const desde = (v) => v.frase(12).inicio;
const f = v.frase(12);
const Tpri = f.t("prisa"), Tpro = f.t("proposito"), Fin = v.frase(13).inicio;
export const momentos = { cuerda: Tpri };

export function dibuja(g, t) {
  const baja = k.suave(k.tramo(t, f.inicio, Tpro + 0.3));
  const dy = -baja * 520;
  const horiz = 720 + dy;
  cielo(g, t, { horiz, luna: [820, horiz - 420], nubes: 0.8 });
  const opM = { horiz, mueve: -t * 30, bravo: 0.5 };
  mar(g, t, { ...opM, lunaX: 820, luz: 0.9, objetos: [{ u: 0.55, dibuja: () => {
    const yA = nivel(400, 0.55, t, opM);
    g.save(); g.translate(0, yA);
    // el costado del casco, en diagonal hacia la izquierda
    const gc = g.createLinearGradient(0, -900, 0, 0); gc.addColorStop(0, "#3a3028"); gc.addColorStop(1, "#0b0908");
    g.fillStyle = gc; g.beginPath(); g.moveTo(-50, -900); g.lineTo(620, -900); g.quadraticCurveTo(560, -300, 420, 60); g.lineTo(-50, 60); g.closePath(); g.fill();
    g.save(); g.clip(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.5; g.drawImage(k.red, -100, -1000, 800, 1100); g.restore();
    g.strokeStyle = "rgba(0,0,0,0.5)"; g.lineWidth = 4; for (let y = -850; y < 0; y += 60) { g.beginPath(); g.moveTo(-50, y); g.lineTo(620 - (y + 900) * 0.2, y + 4); g.stroke(); }
    // la borda con la portezuela abierta
    g.fillStyle = "#1a130e"; g.fillRect(-50, -1000, 680, 100);
    g.fillStyle = "#050404"; g.fillRect(300, -1000, 160, 100);
    g.save(); g.translate(460, -1000); g.rotate(0.9); g.fillStyle = "#2a1e14"; g.fillRect(0, 0, 160, 22); g.restore();
    // la cuerda, atada a la borda, cae y se pierde en el agua
    const sac = Math.sin((t - Tpri) * 14) * 18 * k.pulso(t, Tpri + 0.3, 0.5);
    g.strokeStyle = "#a89070"; g.lineWidth = 11; g.lineCap = "round";
    g.beginPath(); g.moveTo(330, -905); g.bezierCurveTo(560 + sac, -650, 520 - sac, -250, 600 + Math.sin(t * 1.3) * 20, 40); g.stroke();
    g.strokeStyle = "rgba(60,45,30,0.7)"; g.lineWidth = 3; g.setLineDash([10, 12]); g.stroke(); g.setLineDash([]);
    // el nudo
    g.fillStyle = "#b89a74"; g.beginPath(); g.ellipse(330, -905, 26, 20, 0.3, 0, Math.PI * 2); g.fill(); g.beginPath(); g.ellipse(350, -885, 18, 14, -0.4, 0, Math.PI * 2); g.fill();
    g.restore();
  } }] });
  niebla(g, t, { y: horiz + 60, al: 0.5, vel: 20 });
  acabado(g, t, { frio: 0.15 });
}
