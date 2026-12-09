// «Y está ahí para darte sombra en los ojos: nació para que los jugadores de béisbol vieran la pelota con el sol de
// frente.»
// Lo que ve un jugador en el estadio, de día, con el sol de frente.
// - Fotograma 0: el sol enorme deslumbra; casi no se ve el campo.
// - «sombra»: la visera baja por arriba de la pantalla y tapa el sol; el deslumbre se va y aparece el campo con color.
// - «jugadores»: el lanzador, al fondo, lanza; «pelota»: la pelota viene hacia la cámara, cada vez más grande, y un
//   guante la atrapa delante en «sol»; reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";

export const desde = "y#2";
export const entrada = "corte";

const { suave: su, tramo: tr, mez, entra } = k;
const f6 = v.frase(6);
const T0 = f6.inicio, Tsombra = f6.t("sombra"), Tnacio = f6.t("nacio"), Tjug = f6.t("jugadores"), Tpelota = f6.t("pelota"), Tsol = f6.t("sol"), Tfin = f6.fin;
const Tlanza = Tjug - 0.1, Tllega = Tsol - 0.05;

const HOR = 1130, SOLX = 600, SOLY = 560;
const az = k.azar(66);
const GENTE = Array.from({ length: 900 }, () => ({ x: az() * 1180 - 50, y: HOR - 150 + az() * 135, c: ["230,60,60", "250,250,250", "40,90,200", "250,200,60", "30,30,40"][Math.floor(az() * 5)], r: 3 + az() * 3 }));

function cielo(g) {
  const s = g.createLinearGradient(0, 0, 0, HOR);
  s.addColorStop(0, "#2f86e0"); s.addColorStop(0.7, "#8fcaff"); s.addColorStop(1, "#d8efff");
  g.fillStyle = s; g.fillRect(0, 0, 1080, HOR);
}
function gradas(g) {
  // las gradas, una franja con gente y su sombra
  const s = g.createLinearGradient(0, HOR - 190, 0, HOR);
  s.addColorStop(0, "#1c2a44"); s.addColorStop(1, "#2a3c5c");
  g.fillStyle = s; g.fillRect(0, HOR - 170, 1080, 170);
  for (const p of GENTE) { g.fillStyle = `rgba(${p.c},0.8)`; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.2832); g.fill(); }
  // el muro verde
  g.fillStyle = "#14532d"; g.fillRect(0, HOR - 28, 1080, 28);
  g.fillStyle = "#f2c230"; g.fillRect(0, HOR - 30, 1080, 4);
  // torres de luz
  for (const x of [120, 960]) {
    g.fillStyle = "#3a4458"; g.fillRect(x - 6, HOR - 420, 12, 260);
    g.fillStyle = "#5b6680"; k.redondo(g, x - 70, HOR - 470, 140, 60, 8); g.fill();
    g.fillStyle = "rgba(255,255,230,0.9)";
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { g.beginPath(); g.arc(x - 48 + i * 32, HOR - 452 + j * 26, 9, 0, 6.2832); g.fill(); }
  }
}
function campo(g) {
  const s = g.createLinearGradient(0, HOR, 0, 1920);
  s.addColorStop(0, "#3f9b3a"); s.addColorStop(1, "#1f6a24");
  g.fillStyle = s; g.fillRect(0, HOR, 1080, 1920 - HOR);
  // franjas del césped cortado, en perspectiva
  g.save(); g.globalAlpha = 0.18; g.fillStyle = "#b8f08a";
  for (let i = -8; i < 8; i += 2) {
    g.beginPath(); g.moveTo(540 + i * 40, HOR); g.lineTo(540 + (i + 1) * 40, HOR); g.lineTo(540 + (i + 1) * 420, 1920); g.lineTo(540 + i * 420, 1920); g.closePath(); g.fill();
  }
  g.restore();
  // la tierra del cuadro y el montículo del lanzador
  g.fillStyle = "#b9824f";
  g.beginPath(); g.ellipse(540, HOR + 240, 560, 150, 0, Math.PI, 0); g.lineTo(1100, 1920); g.lineTo(-20, 1920); g.closePath(); g.fill();
  g.fillStyle = "#3f9b3a"; g.beginPath(); g.moveTo(540, HOR + 140); g.lineTo(980, HOR + 380); g.lineTo(540, HOR + 700); g.lineTo(100, HOR + 380); g.closePath(); g.fill();
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.25; g.drawImage(k.manchas, 0, HOR, 1080, 800); g.restore();
  const m = g.createRadialGradient(540, HOR + 120, 5, 540, HOR + 120, 120);
  m.addColorStop(0, "#d19a63"); m.addColorStop(1, "#a8723f");
  g.fillStyle = m; g.beginPath(); g.ellipse(540, HOR + 120, 120, 30, 0, 0, 6.2832); g.fill();
  // líneas de cal
  g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 6;
  g.beginPath(); g.moveTo(540, 1920); g.lineTo(-200, HOR + 180); g.moveTo(540, 1920); g.lineTo(1280, HOR + 180); g.stroke();
}
// el lanzador, de lejos: una silueta con uniforme blanco; brazo según el lanzamiento (u: 0 atrás, 1 lanzado)
function lanzador(g, u) {
  const x = 540, y = HOR + 112, e = 1.1;
  g.save(); g.translate(x, y); g.scale(e, e);
  g.fillStyle = "rgba(0,0,0,0.3)"; g.beginPath(); g.ellipse(0, 0, 30, 7, 0, 0, 6.2832); g.fill();
  g.fillStyle = "#e9edf2"; g.strokeStyle = "#e9edf2"; g.lineCap = "round";
  g.lineWidth = 11; g.beginPath(); g.moveTo(-6, -40); g.lineTo(-14, 0); g.moveTo(6, -40); g.lineTo(16, 0); g.stroke();
  k.redondo(g, -15, -86, 30, 50, 12); g.fill();
  g.fillStyle = "#c58f6a"; g.beginPath(); g.arc(0, -98, 10, 0, 6.2832); g.fill();
  g.fillStyle = "#1a3f8f"; g.beginPath(); g.arc(0, -101, 10.5, Math.PI, 0); g.fill(); g.fillRect(0, -102, 15, 4);
  const a = mez(-2.6, 0.9, u);
  g.strokeStyle = "#e9edf2"; g.lineWidth = 9;
  g.beginPath(); g.moveTo(10, -78); g.lineTo(10 + Math.cos(a) * 34, -78 + Math.sin(a) * 34); g.stroke();
  g.strokeStyle = "#7a4a22"; g.lineWidth = 12; g.beginPath(); g.moveTo(-10, -78); g.lineTo(-28, -62); g.stroke();
  g.restore();
}
// la pelota de béisbol: blanca, con sus costuras rojas
function pelota(g, x, y, r, giro) {
  const s = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
  s.addColorStop(0, "#ffffff"); s.addColorStop(0.65, "#eceae2"); s.addColorStop(1, "#a9a69a");
  g.fillStyle = s; g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fill();
  g.save(); g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.clip(); g.translate(x, y); g.rotate(giro);
  g.strokeStyle = "#d22a2a"; g.lineWidth = Math.max(1, r * 0.05);
  for (const lado of [-1, 1]) {
    g.beginPath(); g.arc(lado * r * 1.25, 0, r * 0.8, Math.PI / 2 + (lado > 0 ? 0 : Math.PI) - 1.25, Math.PI / 2 + (lado > 0 ? 0 : Math.PI) + 1.25); g.stroke();
    if (r > 25) {
      g.lineWidth = Math.max(1, r * 0.025);
      for (let i = -9; i <= 9; i++) {
        const a = Math.PI + (lado > 0 ? 0 : Math.PI) + i * 0.13;
        const cx = lado * r * 1.25 + Math.cos(a) * r * 0.8, cy = Math.sin(a) * r * 0.8;
        const nx = Math.cos(a), ny = Math.sin(a);
        g.beginPath(); g.moveTo(cx - nx * r * 0.08 - ny * r * 0.04, cy - ny * r * 0.08 + nx * r * 0.04); g.lineTo(cx + nx * r * 0.08 + ny * r * 0.04, cy + ny * r * 0.08 - nx * r * 0.04); g.stroke();
      }
      g.lineWidth = Math.max(1, r * 0.05);
    }
  }
  g.restore();
}
// el guante que atrapa la pelota: cuero marrón, de cuatro dedos y el pulgar, abierto hacia la cámara
function guante(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.15);
  const cuero = g.createRadialGradient(-60, -80, 20, 0, 0, 260);
  cuero.addColorStop(0, "#c98a4b"); cuero.addColorStop(0.6, "#94582a"); cuero.addColorStop(1, "#5a3214");
  g.fillStyle = cuero; g.strokeStyle = "#4a2810"; g.lineWidth = 6;
  // dedos
  for (let i = 0; i < 4; i++) {
    const dx = -105 + i * 70, alto = 230 - Math.abs(i - 1.5) * 30;
    k.redondo(g, dx - 34, -alto, 68, alto + 40, 34); g.fill(); g.stroke();
  }
  // palma
  g.beginPath(); g.ellipse(0, 40, 175, 150, 0, 0, 6.2832); g.fill(); g.stroke();
  // pulgar
  g.save(); g.rotate(-0.9); k.redondo(g, -230, -40, 80, 190, 40); g.fill(); g.stroke(); g.restore();
  // bolsillo oscuro
  const b = g.createRadialGradient(0, 10, 10, 0, 10, 140);
  b.addColorStop(0, "rgba(40,18,6,0.75)"); b.addColorStop(1, "rgba(40,18,6,0)");
  g.fillStyle = b; g.beginPath(); g.ellipse(0, 10, 150, 130, 0, 0, 6.2832); g.fill();
  // cordones
  g.strokeStyle = "#d9b07a"; g.lineWidth = 7; g.setLineDash([16, 10]);
  g.beginPath(); g.ellipse(0, 40, 160, 135, 0, Math.PI * 0.1, Math.PI * 0.9); g.stroke(); g.setLineDash([]);
  g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.25; g.drawImage(k.red, -260, -280, 520, 520);
  g.restore();
}
// la visera vista desde debajo, de quien la lleva puesta: baja desde arriba
function visera(g, yv) {
  if (yv < -50) return;
  const borde = (x) => yv + 120 * (1 - Math.pow((x - 540) / 760, 2));
  g.save();
  // sombra que echa la visera hacia abajo
  const sh = g.createLinearGradient(0, yv, 0, yv + 420);
  sh.addColorStop(0, "rgba(0,0,0,0.35)"); sh.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = sh; g.fillRect(0, yv, 1080, 420);
  g.beginPath(); g.moveTo(-20, -20); g.lineTo(1100, -20);
  for (let x = 1100; x >= -20; x -= 20) g.lineTo(x, borde(x));
  g.closePath();
  const u = g.createLinearGradient(0, yv - 700, 0, yv + 120);
  u.addColorStop(0, "#0f1612"); u.addColorStop(1, "#2f4235");
  g.fillStyle = u; g.fill();
  g.save(); g.clip(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.35; g.drawImage(k.red, 0, yv - 900, 1080, 1080); g.restore();
  // pespuntes, paralelos al borde
  g.strokeStyle = "rgba(160,190,165,0.35)"; g.lineWidth = 3; g.setLineDash([12, 9]);
  for (let i = 1; i <= 5; i++) { g.beginPath(); for (let x = -20; x <= 1100; x += 20) { const y = borde(x) - i * 46; x === -20 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
  g.setLineDash([]);
  // el canto rojo
  g.strokeStyle = "#b51d22"; g.lineWidth = 16;
  g.beginPath(); for (let x = -20; x <= 1100; x += 20) { const y = borde(x) + 4; x === -20 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
  g.restore();
}

export function dibuja(g, t) {
  const baja = entra(tr(t, Tsombra - 0.45, Tsombra + 0.15));
  const yv = mez(-260, 560, baja);
  cielo(g);
  // el sol
  g.save(); g.globalCompositeOperation = "lighter";
  k.brillo(g, SOLX, SOLY, 900, "255,240,200", 1);
  k.brillo(g, SOLX, SOLY, 260, "255,255,255", 1);
  g.restore();
  gradas(g);
  campo(g);
  // el lanzamiento
  const u = su(tr(t, Tlanza - 0.5, Tlanza));
  lanzador(g, u);
  const p = tr(t, Tlanza, Tllega);
  if (p > 0) {
    const z = mez(30, 1.3, p);
    const r = 260 / z * 1.3;
    const x = mez(552, 600, p) + 0, y = mez(HOR + 26, 1040, Math.pow(p, 1.4)) - 120 * Math.sin(p * Math.PI) * 0.3;
    const atrapada = t > Tllega;
    if (!atrapada) pelota(g, x, y, r, t * 18);
  }
  // el guante entra por abajo y la atrapa
  const gu = entra(tr(t, Tllega - 0.45, Tllega));
  if (gu > 0) {
    const gx = mez(820, 640, gu), gy = mez(2300, 1180, gu) + 30 * k.pulso(t, Tllega + 0.06, 0.08);
    guante(g, gx, gy, 1.1);
    if (t > Tllega) pelota(g, gx - 20, gy - 40 + 30 * k.pulso(t, Tllega + 0.06, 0.08), 200, 0.8);
  }
  // el deslumbre: casi todo blanco hasta que baja la visera
  const desl = mez(0.78, 0.06, baja);
  g.save(); g.globalCompositeOperation = "lighter";
  g.fillStyle = `rgba(255,245,220,${desl})`; g.fillRect(0, 0, 1080, 1920);
  k.brillo(g, SOLX, SOLY, 2400, "255,240,210", desl);
  g.restore();
  visera(g, yv);
  // detrás del subtítulo, mientras deslumbra
  const vd = 0.6 * (1 - baja);
  if (vd > 0.01) { const vg = g.createLinearGradient(0, 180, 0, 640); vg.addColorStop(0, `rgba(30,24,10,${vd})`); vg.addColorStop(0.6, `rgba(30,24,10,${vd * 0.7})`); vg.addColorStop(1, "rgba(30,24,10,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 640); }
  // el sol se asoma por debajo del borde
  if (baja > 0.9) { g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, SOLX, yv + 150, 500, "255,230,190", 0.25); g.restore(); }
  if (process.env.SIN_MARCA !== "1") marcaDeAgua(g, { t }); // SIN_MARCA=1: para la portada
}

export const momentos = { visera: Tsombra, lanza: Tlanza, atrapa: Tllega };
