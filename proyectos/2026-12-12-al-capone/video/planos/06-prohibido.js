// «Quedó prohibido fabricar, vender y transportar alcohol en todo el país.»
// Corte en «Quedó»: tres escenas apiladas, que llegan con su palabra y reciben un sello rojo: el alambique de cobre
// echando vapor («fabricar»), la barra con sus botellas («vender») y el camión cargado de barriles («transportar»).
// «alcohol en todo el país»: la cámara se aleja y las tres se apagan bajo una luz roja.
import * as k from "#kit";
import { v } from "#voz";
import { acabado, autoLado, fuente } from "../mundo.js";

const f = v.frase(10);
export const desde = f.inicio - 0.06;
const T0 = desde, Tfab = f.t("fabricar"), Tven = f.t("vender"), Ttra = f.t("transportar"), Talc = f.t("alcohol"), Tpai = f.t("pais"), Fin = v.frase(11).inicio;
export const sellos = [Tfab + 0.32, Tven + 0.3, Ttra + 0.38];

const PAN = [
  { y: 530, t: T0 + 0.12, lado: -1 },
  { y: 940, t: Tven, lado: 1 },
  { y: 1350, t: Ttra, lado: -1 },
];
const H = 380;

function alambique(g, t) {
  const cg = g.createRadialGradient(-60, -40, 20, 0, 0, 170); cg.addColorStop(0, "#f0a060"); cg.addColorStop(0.5, "#b0602a"); cg.addColorStop(1, "#4a2210");
  g.fillStyle = cg; g.beginPath(); g.ellipse(0, 40, 150, 110, 0, 0, 6.283); g.fill();
  g.fillStyle = "#8a4a20"; g.beginPath(); g.moveTo(-40, -60); g.lineTo(40, -60); g.lineTo(20, -120); g.lineTo(-20, -120); g.fill();
  g.strokeStyle = "#c07a3a"; g.lineWidth = 16; g.beginPath(); g.moveTo(0, -120); g.quadraticCurveTo(120, -170, 230, -60); g.stroke();
  g.strokeStyle = "#9a5a2a"; g.lineWidth = 12; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(250, -40 + i * 30, 50, 14, 0, 0, 6.283); g.stroke(); }
  k.brillo(g, -20, 150, 300, "255,120,40", 0.7 + 0.2 * Math.sin(t * 12)); // el fuego debajo
  for (let i = 0; i < 4; i++) { const e = (t * 0.8 + i / 4) % 1; const r = 30 + e * 60; const gr = g.createRadialGradient(10, -140 - e * 120, 0, 10, -140 - e * 120, r); gr.addColorStop(0, `rgba(230,220,210,${0.4 * (1 - e)})`); gr.addColorStop(1, "rgba(230,220,210,0)"); g.fillStyle = gr; g.fillRect(-100, -340, 220, 260); }
}
function barra(g, t) {
  g.fillStyle = "#3a2214"; g.fillRect(-420, 40, 840, 120); g.fillStyle = "#6a3e22"; g.fillRect(-440, 20, 880, 30);
  const cols = ["120,60,20", "40,90,50", "150,110,40", "90,30,30", "60,60,90"];
  for (let i = 0; i < 9; i++) {
    const x = -340 + i * 85, c = cols[i % 5], h = 130 + (i % 3) * 20;
    g.fillStyle = `rgba(${c},0.95)`; k.redondo(g, x - 22, 20 - h, 44, h, 10); g.fill(); g.fillRect(x - 8, 20 - h - 50, 16, 55);
    g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(x - 14, 20 - h + 14, 6, h - 30);
    g.fillStyle = "#e8dcc0"; g.fillRect(x - 18, 20 - h * 0.55, 36, 40);
  }
}
function camion(g, t) {
  // un camión de reparto con barriles (usa la cabina del sedán y una plataforma)
  g.save(); g.translate(-90, 150);
  g.fillStyle = "#2a2018"; g.fillRect(-430, -160, 520, 40);
  for (let i = 0; i < 4; i++) { const bx = -390 + i * 120; const bg = g.createLinearGradient(bx - 50, 0, bx + 50, 0); bg.addColorStop(0, "#4a2a14"); bg.addColorStop(0.5, "#a06a3a"); bg.addColorStop(1, "#4a2a14"); g.fillStyle = bg; k.redondo(g, bx - 50, -330, 100, 170, 26); g.fill(); g.fillStyle = "#2a2a2a"; g.fillRect(bx - 52, -300, 104, 10); g.fillRect(bx - 52, -200, 104, 10); }
  g.restore();
  autoLado(g, 260, 165, 95, { faros: 0.7, rueda: t * 8 });
  g.fillStyle = "#0a0a0a"; g.beginPath(); g.arc(-380, 150, 36, 0, 6.283); g.arc(-160, 150, 36, 0, 6.283); g.fill();
}

function sello(g, u) {
  if (u <= 0) return;
  fuente();
  const e = k.mez(2.2, 1, k.entra(Math.min(1, u * 1.6)));
  g.save(); g.rotate(-0.16); g.scale(e, e); g.globalAlpha *= Math.min(1, u * 3);
  g.strokeStyle = "rgba(210,30,36,0.92)"; g.lineWidth = 12; g.strokeRect(-280, -70, 560, 140);
  g.font = "120px SofiaXC"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "rgba(210,30,36,0.92)"; g.fillText("PROHIBIDO", 0, 6);
  g.restore();
}

export function dibuja(g, t) {
  g.fillStyle = "#0b0807"; g.fillRect(0, 0, 1080, 1920);
  const roja = k.suave(k.tramo(t, Talc - 0.1, Tpai));
  const Z = k.mez(1, 0.9, roja);
  g.save(); g.translate(540, 1100); g.scale(Z, Z); g.translate(-540, -1100);
  PAN.forEach((p, i) => {
    const u = k.entra(k.tramo(t, p.t - 0.3, p.t + 0.15));
    if (u <= 0) return;
    const x = 540 + p.lado * (1 - u) * 1200;
    g.save(); g.translate(x, p.y + H / 2);
    // el marco del panel, con su luz
    const fg = g.createLinearGradient(0, -H / 2, 0, H / 2); fg.addColorStop(0, ["#3a2a1e", "#2a1c14", "#22201e"][i]); fg.addColorStop(1, "#0e0a08");
    g.fillStyle = fg; g.fillRect(-500, -H / 2, 1000, H);
    g.save(); g.beginPath(); g.rect(-500, -H / 2, 1000, H); g.clip();
    k.brillo(g, -100, -40, 900, "255,180,110", 0.35);
    g.save(); if (i === 2) { g.translate(-40, -10); g.scale(1.15, 1.15); } else g.scale(1.0, 1.0); [alambique, barra, camion][i](g, t); g.restore();
    g.fillStyle = `rgba(140,10,10,${0.45 * roja})`; g.fillRect(-500, -H / 2, 1000, H);
    g.restore();
    g.strokeStyle = "#e4d8bf"; g.lineWidth = 10; g.strokeRect(-500, -H / 2, 1000, H);
    sello(g, k.tramo(t, sellos[i] - 0.12, sellos[i] + 0.2));
    g.restore();
  });
  g.restore();
  k.brillo(g, 540, 1100, 2000, "200,20,20", 0.25 * roja);
  acabado(g, t);
}
