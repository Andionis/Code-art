// «En 1917, según los relatos más conocidos, Capone hizo un comentario ofensivo a una mujer en el Harvard Inn de
//  Coney Island. Su hermano, Frank Galluccio, lo atacó con una navaja. Así nació el apodo: Caracortada.»
// Corte en «En»: Coney Island de noche; las luces de la feria y la noria detrás; el letrero «HARVARD INN» se enciende y
// la cámara se acerca a la puerta. Corte en «Capone»: dentro, la pared iluminada por una lámpara, con humo; dos sombras
// grandes: la de él (fedora) se inclina hacia la de una mujer («ofensivo»), que se aparta («mujer»). «hermano»: se
// levanta una tercera sombra. «navaja»: el destello de la hoja, y las sombras se separan. «Así nació el apodo»: la
// cámara va al espejo de la pared: su cara, y las tres cicatrices que aparecen y brillan en «Caracortada».
import * as k from "#kit";
import { v } from "#voz";
import { acabado, capone, fuente } from "../mundo.js";

const f6 = v.frase(6), f7 = v.frase(7);
export const desde = f6.inicio - 0.06;
const T0 = desde, Tcap = f6.t("capone"), Tofe = f6.t("ofensivo"), Tmuj = f6.t("mujer"), Tharv = f6.t("harvard");
const Ther = f7.t("hermano"), Tata = f7.t("ataco"), Tnav = f7.t("navaja"), Tasi = f7.t("asi"), Tcar = f7.t("caracortada"), Fin = v.frase(8).inicio;
export const momentos = { neon: T0 + 0.15, navaja: Tnav, cicatriz: Tcar };

const azL = k.azar(12);
const BOMBILLAS = Array.from({ length: 70 }, (_, i) => ({ i, f: azL() * 6 }));
const HUMO = Array.from({ length: 10 }, () => ({ x: azL() * 1080, y: 600 + azL() * 1000, r: 200 + azL() * 260, f: azL() * 6 }));

function feria(g, t) {
  const sk = g.createLinearGradient(0, 0, 0, 1920); sk.addColorStop(0, "#07070f"); sk.addColorStop(0.6, "#1d1626"); sk.addColorStop(1, "#0a0706");
  g.fillStyle = sk; g.fillRect(0, 0, 1080, 1920);
  // la noria, girando, al fondo
  const nx = 820, ny = 700, R = 360, a0 = t * 0.18;
  g.strokeStyle = "rgba(255,210,150,0.5)"; g.lineWidth = 6; g.beginPath(); g.arc(nx, ny, R, 0, 6.283); g.stroke();
  g.lineWidth = 3; for (let i = 0; i < 16; i++) { const a = a0 + (i * Math.PI) / 8; g.beginPath(); g.moveTo(nx, ny); g.lineTo(nx + R * Math.cos(a), ny + R * Math.sin(a)); g.stroke(); }
  for (let i = 0; i < 32; i++) { const a = a0 + (i * Math.PI) / 16; k.brillo(g, nx + R * Math.cos(a), ny + R * Math.sin(a), 60, "255,200,120", 0.9); }
  for (let i = 0; i < 8; i++) { const a = a0 + (i * Math.PI) / 4; g.fillStyle = ["#c8282e", "#e2b55c", "#2a6fa8"][i % 3]; g.fillRect(nx + R * Math.cos(a) - 26, ny + R * Math.sin(a), 52, 40); }
  g.strokeStyle = "#1a1210"; g.lineWidth = 16; g.beginPath(); g.moveTo(nx - 200, 1250); g.lineTo(nx, ny); g.lineTo(nx + 200, 1250); g.stroke();
  // una torre de luces a la izquierda
  g.fillStyle = "#120c0a"; g.beginPath(); g.moveTo(80, 1250); g.lineTo(170, 420); g.lineTo(260, 1250); g.fill();
  for (let i = 0; i < 12; i++) k.brillo(g, 170 + (i % 2 ? 30 : -30) * (1 - i / 14), 450 + i * 65, 50, "255,180,110", 0.8);
  // la cuerda de bombillas
  for (const b of BOMBILLAS) { const x = (b.i / 69) * 1180 - 50, y = 1150 + Math.sin((b.i / 69) * Math.PI) * 120; k.brillo(g, x, y, 46, "255,210,140", 0.75 + 0.25 * Math.sin(t * 3 + b.f)); }
  // el local: fachada de madera, puerta con luz, letrero
  g.fillStyle = "#2a1a12"; g.fillRect(-60, 1250, 1200, 700);
  g.fillStyle = "#3a2418"; for (let x = -60; x < 1140; x += 48) g.fillRect(x, 1250, 6, 700);
  g.fillStyle = "#f0b25c"; g.fillRect(400, 1380, 280, 540); k.brillo(g, 540, 1600, 900, "255,180,100", 0.7);
  g.fillStyle = "rgba(40,20,10,0.6)"; g.fillRect(440, 1420, 200, 30);
  // el letrero de neón: se enciende
  fuente();
  const on = k.suave(k.tramo(t, T0 + 0.1, T0 + 0.45));
  g.save(); g.font = "150px SofiaXC"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = "#1a0e0c"; g.fillRect(170, 1140, 740, 200);
  g.shadowColor = `rgba(255,80,90,${0.9 * on})`; g.shadowBlur = 50;
  g.fillStyle = k.mezColor("#3a1a1c", "#ffd0d0", on); g.fillText("HARVARD INN", 540, 1245);
  g.restore();
  k.brillo(g, 540, 1240, 1100, "255,70,90", 0.35 * on);
}

// sombras de perfil en la pared (mirando a la derecha si dir = 1)
function sombraHombre(g, x, y, s, dir, incl, al = 0.85) {
  g.save(); g.translate(x, y); g.scale(s * dir, s); g.rotate(incl); g.fillStyle = `rgba(6,3,2,${al})`;
  g.beginPath();
  g.moveTo(-160, 600); g.lineTo(-170, 120); g.quadraticCurveTo(-150, 30, -60, 10); // espalda y hombro
  g.lineTo(-40, -40); g.quadraticCurveTo(-75, -80, -70, -150); // nuca
  g.lineTo(-150, -160); g.quadraticCurveTo(-120, -175, -70, -175); g.lineTo(-62, -250); g.quadraticCurveTo(0, -275, 62, -250); g.lineTo(70, -178); g.quadraticCurveTo(140, -172, 170, -160); g.lineTo(78, -150); // sombrero
  g.lineTo(88, -120); g.lineTo(108, -90); g.lineTo(88, -82); g.lineTo(92, -55); g.quadraticCurveTo(80, -30, 50, -25); // nariz, boca, barbilla
  g.lineTo(40, 10); g.quadraticCurveTo(140, 30, 160, 120); g.lineTo(170, 600); g.closePath(); g.fill();
  g.restore();
}
function sombraMujer(g, x, y, s, dir, incl, al = 0.85) {
  g.save(); g.translate(x, y); g.scale(s * dir, s); g.rotate(incl); g.fillStyle = `rgba(6,3,2,${al})`;
  g.beginPath();
  g.moveTo(-130, 600); g.lineTo(-140, 140); g.quadraticCurveTo(-120, 40, -40, 20);
  g.lineTo(-30, -30); g.quadraticCurveTo(-110, -60, -100, -150); // melena corta
  g.quadraticCurveTo(-90, -250, 0, -250); g.quadraticCurveTo(80, -250, 95, -170); // sombrero campana
  g.lineTo(70, -140); g.lineTo(90, -105); g.lineTo(72, -95); g.lineTo(76, -70); g.quadraticCurveTo(66, -45, 40, -40);
  g.lineTo(30, 15); g.quadraticCurveTo(110, 40, 130, 140); g.lineTo(140, 600); g.closePath(); g.fill();
  g.restore();
}

function interior(g, t) {
  // la cámara: de la pared con las sombras al espejo (a la derecha)
  const pan = k.suave(k.tramo(t, Tasi - 0.35, Tasi + 0.6));
  const Z = k.mez(k.mez(1, 1.14, k.suave(k.tramo(t, Tcap, Ther + 0.3))), 1.0, pan), cx = k.mez(540, 1500, pan);
  g.save(); g.setTransform(Z, 0, 0, Z, 540 - cx * Z, 960 - 960 * Z);
  // la pared, con papel de rayas, y la luz de la lámpara
  const pg = g.createLinearGradient(0, 0, 2200, 0); pg.addColorStop(0, "#3a2016"); pg.addColorStop(0.5, "#6a3a22"); pg.addColorStop(1, "#3a2016");
  g.fillStyle = pg; g.fillRect(-200, 0, 2400, 1920);
  g.strokeStyle = "rgba(255,200,140,0.06)"; g.lineWidth = 18; for (let x = -200; x < 2200; x += 70) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1920); g.stroke(); }
  k.brillo(g, 420, 520, 1800, "255,170,90", 0.6);
  g.fillStyle = "#c79a5a"; g.beginPath(); g.moveTo(380, 470); g.lineTo(460, 470); g.lineTo(440, 540); g.lineTo(400, 540); g.fill(); k.brillo(g, 420, 520, 260, "255,220,160", 1);
  // las sombras
  const inc = k.suave(k.tramo(t, Tofe - 0.4, Tofe + 0.2)) * (1 - k.suave(k.tramo(t, Tata - 0.2, Tnav + 0.1)));
  const aparta = k.suave(k.tramo(t, Tmuj - 0.3, Tmuj + 0.4));
  const her = k.entra(k.tramo(t, Ther - 0.3, Ther + 0.5));
  const golpe = k.tramo(t, Tata, Tnav + 0.05), retro = k.entra(k.tramo(t, Tnav, Tnav + 0.5));
  sombraHombre(g, 300 + inc * 60 - retro * 160, 1050, 2.0, 1, 0.32 * inc - 0.2 * retro);
  sombraMujer(g, 760 + aparta * 200, 1080, 1.9, -1, -0.22 * aparta);
  if (her > 0) {
    // el hermano se levanta detrás de ella, y el brazo con la navaja
    sombraHombre(g, 900, k.mez(1700, 1000, her), 2.1, -1, -0.12 * k.suave(golpe));
    const bx = k.mez(760, 470, k.suave(golpe)), by = k.mez(980, 830, k.suave(golpe));
    g.save(); g.strokeStyle = "rgba(6,3,2,0.85)"; g.lineWidth = 70; g.lineCap = "round";
    g.beginPath(); g.moveTo(900, 1000); g.lineTo(bx, by); g.stroke(); g.restore();
    // el destello de la hoja
    const d = k.pulso(t, Tnav, 0.12);
    if (t > Tata - 0.1) {
      g.save(); g.translate(bx, by); g.rotate(-0.9);
      g.fillStyle = `rgba(230,235,245,${0.6 + 0.4 * d})`; g.beginPath(); g.moveTo(0, -10); g.lineTo(-170, -4); g.lineTo(0, 12); g.fill(); g.restore();
      k.brillo(g, bx - 90, by - 70, 900 * d + 80, "220,235,255", 0.9 * d + 0.2);
    }
  }
  // humo
  g.save(); g.globalCompositeOperation = "screen";
  for (const h of HUMO) { const hx = h.x + Math.sin(t * 0.4 + h.f) * 60, hy = h.y - ((t * 25) % 300); const gr = g.createRadialGradient(hx, hy, 0, hx, hy, h.r); gr.addColorStop(0, "rgba(200,170,140,0.12)"); gr.addColorStop(1, "rgba(200,170,140,0)"); g.fillStyle = gr; g.fillRect(hx - h.r, hy - h.r, h.r * 2, h.r * 2); }
  g.restore();
  // el espejo (a la derecha, x 1500)
  const mx = 1500, my = 1050, mw = 400, mh = 560;
  g.save(); g.fillStyle = "#6a4a1c"; g.beginPath(); g.ellipse(mx, my, mw + 40, mh + 40, 0, 0, 6.283); g.fill();
  const mg = g.createLinearGradient(mx - mw, 0, mx + mw, 0); mg.addColorStop(0, "#8a6a2a"); mg.addColorStop(0.5, "#f0d48a"); mg.addColorStop(1, "#6a4a1c");
  g.strokeStyle = mg; g.lineWidth = 34; g.beginPath(); g.ellipse(mx, my, mw + 20, mh + 20, 0, 0, 6.283); g.stroke();
  g.beginPath(); g.ellipse(mx, my, mw, mh, 0, 0, 6.283); g.clip();
  g.fillStyle = "#1c120c"; g.fillRect(mx - mw, my - mh, mw * 2, mh * 2);
  k.brillo(g, mx - 200, my - 300, 900, "255,170,90", 0.4);
  const cic = k.suave(k.tramo(t, Tasi + 0.2, Tcar));
  const s = 2100;
  capone(g, mx, my + 1.56 * s, s, { luz: 0.85, cicatriz: 0.3 + 0.7 * k.pulso(t, Tcar + 0.1, 0.35) + 0.3 * cic, cicatrices: cic, giro: 0.15 });
  g.fillStyle = "rgba(255,255,255,0.06)"; g.beginPath(); g.moveTo(mx - mw, my - mh); g.lineTo(mx - mw + 220, my - mh); g.lineTo(mx - mw + 20, my + mh); g.lineTo(mx - mw - 200, my + mh); g.fill();
  g.restore();
  g.restore();
}

export function dibuja(g, t) {
  if (t < Tcap - 0.06) {
    const u = k.suave(k.tramo(t, T0, Tcap - 0.25)), Z = k.mez(1, 1.35, u);
    g.save(); g.setTransform(Z, 0, 0, Z, 540 - 540 * Z, 960 - k.mez(1100, 1450, u) * Z + (1450 - 1100) * 0);
    feria(g, t);
    g.restore();
  } else interior(g, t);
  acabado(g, t);
}
