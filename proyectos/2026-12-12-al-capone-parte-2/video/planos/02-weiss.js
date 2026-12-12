// «Las fuentes culpan a la banda rival de Hymie Weiss. Tres semanas después,…»
// Corte en «Las»: el cuartel de la banda rival, de noche. Bajo una lámpara que se balancea, Hymie Weiss (abrigo
// marrón, sombrero oscuro, sin cicatrices) y dos de los suyos a contraluz; sobre la mesa, una ametralladora. La cámara
// se acerca a Weiss en «Hymie Weiss». «Tres semanas después»: la cámara pasa al calendario de la pared y sus hojas
// se arrancan solas, de 20 de septiembre a 11 de octubre.
import * as k from "#kit";
import { v } from "#voz";
import { acabado, capone, fuente } from "../mundo.js";

const f = v.frase(3);
export const desde = "las";
const T0 = f.inicio, Thy = f.t("hymie"), Ttre = f.t("tres"), Tdes = f.t("despues"), Fin = f.t("weiss", 2);
export const momentos = { hojas: [0, 1, 2].map((i) => Ttre + 0.1 + i * 0.22) };
const WEISS = { sombrero: ["#231c18", "#4a3c32", "#231c18"], traje: ["#2a1c14", "#5a3e2c", "#2a1c14"], corbata: "#1d3a2a", cinta: "#0a0808" };

// las hojas del calendario: 20 SEP, 27 SEP, 4 OCT y 11 OCT
const HOJAS = [["SEPTIEMBRE", "20"], ["SEPTIEMBRE", "27"], ["OCTUBRE", "4"], ["OCTUBRE", "11"]];
function hoja(g, x, y, mes, dia, rot = 0, al = 1) {
  g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha *= al;
  g.fillStyle = "rgba(0,0,0,0.4)"; g.fillRect(-150, -170, 310, 360);
  g.fillStyle = "#ece2cc"; g.fillRect(-160, -180, 320, 360);
  g.fillStyle = "#8a1d1d"; g.fillRect(-160, -180, 320, 80);
  g.fillStyle = "#f3e9d6"; g.font = "54px SofiaXC"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(mes, 0, -140);
  g.fillStyle = "#1b1712"; g.font = "210px SofiaXC"; g.fillText(dia, 0, 30);
  g.font = "40px SofiaXC"; g.fillText("1926", 0, 140);
  g.restore();
}

function escena(g, t) {
  // la pared de ladrillo, la lámpara que se balancea
  const ang = Math.sin(t * 1.7) * 0.12, lx = 540 + Math.sin(ang) * 760, ly = -400 + Math.cos(ang) * 760;
  g.fillStyle = "#120c0a"; g.fillRect(-300, -300, 1700, 2600);
  g.save(); g.globalAlpha = 0.9;
  for (let r = 0; r < 60; r++) for (let c = -2; c < 12; c++) {
    const x = c * 140 + (r % 2) * 70, y = r * 46 - 200;
    g.fillStyle = `rgb(${60 + ((r * 7 + c * 13) % 5) * 6},${34 + ((r + c) % 3) * 4},${26})`; g.fillRect(x, y, 132, 40);
  }
  g.restore();
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.4; g.drawImage(k.manchas, -300, -300, 1700, 2600); g.restore();
  // la luz de la lámpara (la sala oscura alrededor)
  const lg = g.createRadialGradient(lx, ly + 300, 60, lx, ly + 300, 1100); lg.addColorStop(0, "rgba(0,0,0,0)"); lg.addColorStop(1, "rgba(0,0,0,0.9)");
  g.fillStyle = lg; g.fillRect(-300, -300, 1700, 2600);
  // el calendario, a la derecha
    const n = [0, 1, 2].filter((i) => t >= Ttre + 0.1 + i * 0.22).length;
  const cx = 1180, cy = 700;
  hoja(g, cx, cy, ...HOJAS[n]);
  // la hoja que se arranca ahora: vuela y cae
  for (let i = 0; i < 3; i++) {
    const u = k.tramo(t, Ttre + 0.1 + i * 0.22, Ttre + 0.1 + i * 0.22 + 0.5);
    if (u <= 0 || u >= 1) continue;
    hoja(g, cx - 260 * u, cy - 120 * u + 900 * u * u, ...HOJAS[i], -1.1 * u, 1 - u);
  }
  // los dos de la banda, a contraluz, al fondo
  capone(g, 150, 1640, 420, { silueta: 1, rim: "255,190,120", ropa: WEISS });
  capone(g, 900, 1660, 430, { silueta: 1, rim: "255,190,120", giro: -0.4, ropa: WEISS });
  // la mesa y la ametralladora
  g.fillStyle = "#2a1a10"; g.fillRect(-100, 1560, 1300, 60); g.fillStyle = "#170e08"; g.fillRect(-100, 1620, 1300, 600);
  g.save(); g.translate(250, 1548); g.rotate(-0.05);
  g.fillStyle = "#151517"; g.fillRect(0, -20, 380, 26); g.fillRect(120, -10, 40, 70);
  g.fillStyle = "#2a2a30"; g.beginPath(); g.arc(200, 4, 52, 0, 6.283); g.fill(); g.fillStyle = "#0b0b0c"; g.beginPath(); g.arc(200, 4, 14, 0, 6.283); g.fill();
  g.fillStyle = "#5a3a20"; g.beginPath(); g.moveTo(-160, -10); g.lineTo(0, -22); g.lineTo(0, 10); g.lineTo(-150, 30); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.25)"; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -18); g.lineTo(380, -18); g.stroke();
  g.restore();
  // Weiss, en el centro, bajo la lámpara
  capone(g, 560, 1580, 560, { luz: 0.8, cicatriz: 0, cicatrices: 0, ropa: WEISS, giro: Math.sin(t * 0.7) * 0.2 });
  // la lámpara
  g.strokeStyle = "#0a0a0a"; g.lineWidth = 4; g.beginPath(); g.moveTo(540, -400); g.lineTo(lx, ly); g.stroke();
  g.fillStyle = "#1d3a2a"; g.beginPath(); g.moveTo(lx - 90, ly + 40); g.lineTo(lx + 90, ly + 40); g.lineTo(lx + 40, ly - 10); g.lineTo(lx - 40, ly - 10); g.fill();
  k.brillo(g, lx, ly + 45, 700, "255,200,130", 0.8);
  // humo que sube
  for (let i = 0; i < 6; i++) { const u = (t * 0.15 + i / 6) % 1; g.fillStyle = `rgba(200,190,180,${0.07 * Math.sin(u * Math.PI)})`; g.beginPath(); g.arc(600 + Math.sin(u * 6 + i) * 60, 1200 - u * 700, 60 + u * 120, 0, 6.283); g.fill(); }
}

export function dibuja(g, t) {
  fuente();
  // plano medio → Weiss en «Hymie» → el calendario en «Tres»
  const Z = k.claves([[T0, 0.95], [Thy, 1.15], [Ttre - 0.15, 1.2], [Tdes, 1.3], [Fin - 0.25, 1.33]])(t);
  const cx = k.claves([[T0, 540], [Ttre - 0.2, 560], [Ttre + 0.25, 980], [Fin - 0.25, 1000]])(t);
  const cy = k.claves([[T0, 1050], [Thy, 1000], [Ttre - 0.2, 980], [Ttre + 0.25, 860], [Fin - 0.25, 860]])(t);
  g.save(); g.setTransform(Z, 0, 0, Z, 540 - cx * Z, 960 - cy * Z);
  escena(g, t);
  g.restore();
  acabado(g, t, { velo: 0.45 });
}
