// «Los agentes del Tesoro reconstruyeron las ganancias de sus negocios de juego en Cicero y reunieron pruebas que lo
//  vinculaban con ellas.»
// Corte en «Los»: la oficina del Tesoro de noche. Un agente con visera verde teclea en una sumadora; la tira de papel
// sale y sale. En «reconstruyeron» las cifras de un libro de cuentas se suman en columnas que crecen («ganancias»).
// «juego en Cicero»: en el tablero de la pared se clavan una ruleta, cartas y dados con «CICERO». «reunieron pruebas»:
// se clavan recibos y hojas del libro. «vinculaban»: hilos rojos van de cada prueba a la foto de Capone, en el centro.
import * as k from "#kit";
import { v } from "#voz";
import { acabado, capone, fuente } from "../mundo.js";

const f = v.frase(11);
export const desde = f.inicio - 0.04;
const T0 = f.inicio, Trec = f.t("reconstruyeron"), Tgan = f.t("ganancias"), Tjue = f.t("juego"), Tcic = f.t("cicero"), Treu = f.t("reunieron"), Tpru = f.t("pruebas"), Tvin = f.t("vinculaban"), Fin = v.frase(12).inicio;
const FOTO = [540, 980];
// las pruebas del tablero: dónde, cuándo se clavan y qué son
const PRUEBAS = [
  { x: 230, y: 760, t: Tjue, tipo: "ruleta" },
  { x: 850, y: 760, t: Tjue + 0.2, tipo: "cartas" },
  { x: 230, y: 1200, t: Tcic - 0.05, tipo: "cicero" },
  { x: 860, y: 1220, t: Tpru - 0.1, tipo: "libro" },
  { x: 540, y: 1380, t: Tpru + 0.15, tipo: "recibo" },
];
export const momentos = { sumadora: [T0 + 0.2, T0 + 0.5, T0 + 0.8, Trec + 0.2, Trec + 0.5], chinchetas: PRUEBAS.map((p) => p.t), hilos: Tvin };

function prueba(g, p, t) {
  const u = k.entra(k.tramo(t, p.t - 0.2, p.t + 0.1));
  if (u <= 0) return;
  g.save(); g.translate(p.x, p.y - (1 - u) * 80); g.rotate(((p.x * 7) % 10 - 5) * 0.015); g.globalAlpha *= u;
  g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 20; g.shadowOffsetY = 10;
  g.fillStyle = "#efe7d4"; g.fillRect(-150, -120, 300, 240); g.shadowColor = "rgba(0,0,0,0)";
  g.textAlign = "center"; g.textBaseline = "middle";
  if (p.tipo === "ruleta") {
    for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? "#b8202a" : "#1a1a1a"; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 95, (i * Math.PI) / 6 + t, ((i + 1) * Math.PI) / 6 + t); g.fill(); }
    g.fillStyle = "#d8b060"; g.beginPath(); g.arc(0, 0, 18, 0, 6.283); g.fill();
  } else if (p.tipo === "cartas") {
    for (const [dx, a, s] of [[-50, -0.3, "A"], [0, 0, "K"], [50, 0.3, "Q"]]) { g.save(); g.translate(dx, 10); g.rotate(a); g.fillStyle = "#fff"; g.fillRect(-45, -70, 90, 140); g.strokeStyle = "#999"; g.lineWidth = 2; g.strokeRect(-45, -70, 90, 140); g.fillStyle = "#b8202a"; g.font = "60px SofiaXC"; g.fillText(s, 0, 0); g.restore(); }
  } else if (p.tipo === "cicero") {
    g.fillStyle = "#1a1712"; g.font = "86px SofiaXC"; g.fillText("CICERO", 0, -30);
    for (const [dx, dy] of [[-50, 60], [50, 60]]) { g.fillStyle = "#fff"; k.redondo(g, dx - 35, dy - 35, 70, 70, 12); g.fill(); g.strokeStyle = "#555"; g.lineWidth = 2; g.stroke(); g.fillStyle = "#111"; for (const [a, b] of [[-14, -14], [14, 14]]) { g.beginPath(); g.arc(dx + a, dy + b, 7, 0, 6.283); g.fill(); } }
  } else if (p.tipo === "libro") {
    g.fillStyle = "#1e3a2a"; g.font = "34px SofiaXC"; g.fillText("LIBRO DE CUENTAS", 0, -88);
    g.fillStyle = "rgba(30,30,40,0.7)"; for (let r = 0; r < 7; r++) { g.fillRect(-130, -55 + r * 26, 140, 6); g.fillRect(40, -55 + r * 26, 90, 6); }
  } else {
    g.fillStyle = "#1a1712"; g.font = "40px SofiaXC"; g.fillText("RECIBO", 0, -80);
    g.fillStyle = "rgba(30,30,40,0.6)"; for (let r = 0; r < 5; r++) g.fillRect(-120, -40 + r * 30, 240 - r * 20, 6);
    g.fillStyle = "#2a5a2a"; g.font = "50px SofiaXC"; g.fillText("$", 100, 80);
  }
  // la chincheta
  g.fillStyle = "#c8282e"; g.beginPath(); g.arc(0, -105, 14, 0, 6.283); g.fill(); g.fillStyle = "rgba(255,255,255,0.5)"; g.beginPath(); g.arc(-4, -109, 5, 0, 6.283); g.fill();
  g.restore();
}

export function dibuja(g, t) {
  fuente();
  // la cámara: la mesa con la sumadora → sube al tablero en «juego»
  const sube = k.suave(k.tramo(t, Tgan + 0.2, Tjue + 0.3));
  const Z = k.mez(1.25, 0.98, sube) + 0.06 * k.tramo(t, Tjue, Fin), cy = k.mez(1500, 1060, sube);
  g.save(); g.setTransform(Z, 0, 0, Z, 540 - 540 * Z, 960 - cy * Z);
  // la pared con el tablero de corcho
  g.fillStyle = "#2a2a24"; g.fillRect(-300, -300, 1700, 2700);
  g.fillStyle = "#3a2a1a"; g.fillRect(40, 560, 1000, 980);
  g.fillStyle = "#a77a4a"; g.fillRect(60, 580, 960, 940);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.5; g.drawImage(k.manchas, 60, 580, 960, 940); g.restore();
  // la foto de Capone, en el centro
  g.save(); g.translate(...FOTO); g.rotate(-0.03);
  g.fillStyle = "#f2ecdc"; g.fillRect(-150, -180, 300, 360);
  g.save(); g.beginPath(); g.rect(-130, -160, 260, 290); g.clip(); g.fillStyle = "#b8b0a0"; g.fillRect(-130, -160, 260, 290);
  capone(g, 0, 650, 460, { luz: 0.7, cicatriz: 0.6 });
  g.globalCompositeOperation = "saturation"; g.fillStyle = "#808080"; g.fillRect(-130, -160, 260, 290);
  g.restore();
  g.fillStyle = "#c8282e"; g.beginPath(); g.arc(0, -165, 14, 0, 6.283); g.fill();
  g.restore();
  for (const p of PRUEBAS) prueba(g, p, t);
  // los hilos rojos de cada prueba a la foto
  PRUEBAS.forEach((p, i) => {
    const u = k.tramo(t, Tvin - 0.15 + i * 0.12, Tvin + 0.25 + i * 0.12);
    if (u <= 0) return;
    const x0 = p.x, y0 = p.y - 105, x1 = k.mez(x0, FOTO[0], u), y1 = k.mez(y0, FOTO[1] - 165, u);
    g.strokeStyle = "#d42a30"; g.lineWidth = 6; g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 6;
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.shadowBlur = 0;
  });
  // la mesa: la sumadora, la tira de papel y el agente de visera verde
  g.fillStyle = "#1e140c"; g.fillRect(-300, 1560, 1700, 900);
  const tira = 80 + 180 * k.tramo(t, T0, Tjue);
  g.fillStyle = "#f2ecdc"; g.fillRect(560, 1700 - tira, 90, tira);
  g.fillStyle = "rgba(30,30,40,0.6)"; for (let y = 1700 - tira + 20; y < 1690; y += 30) g.fillRect(575, y, 30 + ((y * 7) % 40), 6);
  g.fillStyle = "#2a2a30"; k.redondo(g, 460, 1690, 300, 200, 20); g.fill();
  g.fillStyle = "#14141a"; k.redondo(g, 480, 1780, 260, 100, 10); g.fill();
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const p = k.pulso(t, T0 + 0.2 + ((r * 6 + c) % 7) * 0.3, 0.05); g.fillStyle = p > 0.3 ? "#fff" : "#d8d0c0"; g.beginPath(); g.arc(510 + c * 40, 1800 + r * 30 + p * 6, 12, 0, 6.283); g.fill(); }
  // el agente, a la izquierda, a contraluz, con su visera verde
  capone(g, 170, 2200, 560, { silueta: 0.9, rim: "160,220,170", cicatrices: 0, ropa: { sombrero: ["#1d4a30", "#2f7a4a", "#1d4a30"], traje: ["#141418", "#2a2a32", "#141418"], corbata: "#1a1a1a", cinta: "#1d4a30" }, giro: 0.6 });
  g.restore();
  k.brillo(g, 540, 1500, 700, "255,230,170", 0.2);
  acabado(g, t, { velo: 0.45 });
}
