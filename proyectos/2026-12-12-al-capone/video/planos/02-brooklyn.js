// «Nació en 1899, en un barrio pobre de inmigrantes italianos.»
// Brooklyn al amanecer, en sepia. Corte en «Nació»: la cámara empieza arriba, entre ropa tendida y escaleras de
// incendio, y baja por la fachada de ladrillo hasta la calle: la barbería, con su poste girando, y un cochecito de
// bebé en la puerta («1899»). «inmigrantes italianos»: pasan por delante familias con sus bultos.
import * as k from "#kit";
import { v } from "#voz";
import { acabado } from "../mundo.js";

const f = v.frase(3);
export const desde = f.inicio - 0.12;
const T0 = desde, Tano = f.t("1899"), Tbar = f.t("barrio"), Tinm = f.t("inmigrantes"), Fin = v.frase(4).inicio;

const Z = k.claves([[T0, Math.log(1.25)], [Tano + 0.8, Math.log(1.0)], [Tinm, Math.log(1.05)], [Fin, Math.log(1.1)]]);
const CY = k.claves([[T0, -1180], [Tano + 0.8, -300], [Tinm, 170], [Fin, 190]]);

const az = azar0(9);
function azar0(s) { return k.azar(s); }
// los edificios: tres fachadas de ladrillo
const EDS = [
  { x: -820, w: 560, top: -1650, tono: "#5a3426" },
  { x: -260, w: 560, top: -1800, tono: "#6b3e2c" },
  { x: 300, w: 560, top: -1580, tono: "#4f2f25" },
];
for (const e of EDS) { e.vent = []; for (let r = 0; r < 7; r++) for (let c = 0; c < 3; c++) e.vent.push({ c, r, luz: az() < 0.3, cort: az() }); }
const ROPA = Array.from({ length: 16 }, (_, i) => ({ u: (i + 0.5) / 16, c: ["#d9cfbf", "#a33a32", "#3f6e4a", "#e8e2d4", "#c9a66b", "#556a8a"][Math.floor(az() * 6)], w: 50 + az() * 40, h: 70 + az() * 70, f: az() * 6 }));
const GENTE = [
  { x0: -900, x1: 330, s: 1.0, bulto: true, d: 0 },
  { x0: -1150, x1: 60, s: 0.7, bulto: false, d: 0.3 },
  { x0: -1400, x1: -260, s: 1.05, bulto: true, d: 0.6 },
];

function fachada(g, e, t) {
  const bg = g.createLinearGradient(e.x, 0, e.x + e.w, 0);
  bg.addColorStop(0, k.mezColor(e.tono, "#000000", 0.45)); bg.addColorStop(0.6, e.tono); bg.addColorStop(1, k.mezColor(e.tono, "#000000", 0.3));
  g.fillStyle = bg; g.fillRect(e.x, e.top, e.w, 300 - e.top);
  // ladrillos
  g.save(); g.beginPath(); g.rect(e.x, e.top, e.w, 300 - e.top); g.clip();
  g.strokeStyle = "rgba(20,10,6,0.35)"; g.lineWidth = 2;
  for (let y = e.top; y < 300; y += 22) { g.beginPath(); g.moveTo(e.x, y); g.lineTo(e.x + e.w, y); g.stroke(); }
  g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.3; g.drawImage(k.manchas, e.x, e.top, e.w, 300 - e.top);
  g.restore();
  // cornisa
  g.fillStyle = "#2a1a14"; g.fillRect(e.x - 15, e.top - 30, e.w + 30, 40);
  // ventanas
  for (const w of e.vent) {
    const wx = e.x + 60 + w.c * 170, wy = e.top + 90 + w.r * 210;
    if (wy > 40) continue;
    g.fillStyle = "#1a120e"; g.fillRect(wx - 8, wy - 8, 116, 166);
    g.fillStyle = w.luz ? "#e8b26a" : "#2c2a30"; g.fillRect(wx, wy, 100, 150);
    g.fillStyle = "rgba(230,215,190,0.85)"; g.fillRect(wx, wy, 100, 30 + w.cort * 70);
    g.fillStyle = "#1a120e"; g.fillRect(wx + 47, wy, 6, 150); g.fillRect(wx, wy + 72, 100, 6);
    g.fillStyle = "#3a2a22"; g.fillRect(wx - 14, wy + 150, 128, 14);
  }
}

function escalera(g, x, top) {
  g.strokeStyle = "#0b0807"; g.lineWidth = 6;
  for (let y = top + 250; y < -60; y += 210) {
    g.fillStyle = "rgba(10,8,7,0.9)"; g.fillRect(x, y, 300, 10);
    g.beginPath(); for (let i = 0; i <= 10; i++) { g.moveTo(x + i * 30, y); g.lineTo(x + i * 30, y - 60); } g.stroke();
    g.beginPath(); g.moveTo(x, y - 60); g.lineTo(x + 300, y - 60); g.stroke();
    g.beginPath(); g.moveTo(x + 40, y + 10); g.lineTo(x + 240, y + 200); g.stroke();
  }
}

function cuerda(g, x0, y0, x1, y1, t, sem) {
  g.strokeStyle = "#1a1410"; g.lineWidth = 3;
  const cx = (x0 + x1) / 2, cyy = Math.max(y0, y1) + 60;
  g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cyy, x1, y1); g.stroke();
  for (const r of ROPA) {
    if ((r.u * 7 + sem) % 1 > 0.55) continue;
    const u = r.u, x = (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * cx + u * u * x1, y = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * cyy + u * u * y1;
    const sw = Math.sin(t * 2.2 + r.f + sem) * 0.12;
    g.save(); g.translate(x, y); g.rotate(sw);
    g.fillStyle = r.c; g.fillRect(-r.w / 2, 0, r.w, r.h);
    g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(r.w * 0.1, 0, r.w * 0.4, r.h);
    g.restore();
  }
}

function persona(g, x, y, s, bulto, t, d) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const paso = Math.sin(t * 7 + d * 6) * 18 * (arguments[7] ?? 1);
  g.fillStyle = "#15100d";
  g.beginPath(); g.moveTo(-60, -330); g.lineTo(60, -330); g.lineTo(70, -110); g.lineTo(-70, -110); g.fill();
  g.fillRect(-45 + paso * 0.5, -120, 34, 120); g.fillRect(12 - paso * 0.5, -120, 34, 120);
  g.beginPath(); g.arc(0, -380, 48, 0, 6.283); g.fill();
  g.beginPath(); g.ellipse(0, -420, 62, 18, 0, 0, 6.283); g.fill();
  if (bulto) { g.fillStyle = "#3a2c22"; g.beginPath(); g.ellipse(80, -300, 75, 60, 0.3, 0, 6.283); g.fill(); g.fillStyle = "#4a3828"; k.redondo(g, -150, -170, 100, 90, 10); g.fill(); }
  g.restore();
}

export function dibuja(g, t) {
  const Zz = Math.exp(Z(t)), cy = CY(t);
  // el cielo del amanecer
  const sk = g.createLinearGradient(0, 0, 0, 1920);
  sk.addColorStop(0, "#3b2a22"); sk.addColorStop(0.5, "#b07a4c"); sk.addColorStop(1, "#d9a86c");
  g.fillStyle = sk; g.fillRect(0, 0, 1080, 1920);
  k.brillo(g, 820, 300, 1400, "255,200,140", 0.5);
  g.save(); g.setTransform(Zz, 0, 0, Zz, 540 - 0 * Zz, 960 - cy * Zz);
  for (const e of EDS) fachada(g, e, t);
  escalera(g, -230, -1800);
  cuerda(g, -820, -1050, 860, -1120, t, 0.1);
  cuerda(g, -820, -640, 860, -600, t + 1, 0.6);
  // la calle: acera y adoquines
  const cg = g.createLinearGradient(0, 300, 0, 1200); cg.addColorStop(0, "#4a3a2c"); cg.addColorStop(1, "#1d1611");
  g.fillStyle = cg; g.fillRect(-1200, 300, 2400, 900);
  g.fillStyle = "#2a2018"; g.fillRect(-1200, 290, 2400, 30);
  g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 3;
  for (let y = 420; y < 1200; y += 50) for (let x = -1200 + ((y / 50) % 2) * 40; x < 1200; x += 80) { g.beginPath(); g.ellipse(x, y, 36, 18, 0, 0, 6.283); g.stroke(); }
  // la barbería (planta baja del edificio del medio)
  g.fillStyle = "#21150f"; g.fillRect(-300, -120, 640, 420);
  g.fillStyle = "#e8b26a"; g.fillRect(-260, -60, 330, 280);
  k.brillo(g, -95, 90, 700, "255,190,110", 0.5);
  g.fillStyle = "rgba(60,30,15,0.5)"; g.fillRect(-260, 140, 330, 80);
  // dentro: el sillón del barbero
  g.fillStyle = "#3a1c14"; k.redondo(g, -170, 60, 130, 120, 20); g.fill(); g.fillStyle = "#1a0e0a"; g.fillRect(-120, 180, 30, 40);
  // el letrero
  g.fillStyle = "#1b1410"; g.fillRect(-300, -175, 640, 70);
  g.font = "800 50px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#e2b55c"; g.fillText("BARBIERE", 20, -140);
  // la puerta
  g.fillStyle = "#3c2418"; g.fillRect(110, -40, 170, 340); g.fillStyle = "#e8b26a"; g.fillRect(135, -15, 120, 120);
  // el poste girando
  const px = 300, py0 = -80, py1 = 160, pw = 46;
  g.save(); g.beginPath(); g.rect(px - pw / 2, py0, pw, py1 - py0); g.clip();
  g.fillStyle = "#f4efe6"; g.fillRect(px - pw / 2, py0, pw, py1 - py0);
  const off = (t * 70) % 100;
  for (let y = py0 - 200 + off; y < py1 + 100; y += 100) {
    g.fillStyle = "#c8282e"; g.beginPath(); g.moveTo(px - pw / 2, y); g.lineTo(px + pw / 2, y - 40); g.lineTo(px + pw / 2, y - 15); g.lineTo(px - pw / 2, y + 25); g.fill();
    g.fillStyle = "#2a4fa8"; g.beginPath(); g.moveTo(px - pw / 2, y + 50); g.lineTo(px + pw / 2, y + 10); g.lineTo(px + pw / 2, y + 35); g.lineTo(px - pw / 2, y + 75); g.fill();
  }
  const sg = g.createLinearGradient(px - pw / 2, 0, px + pw / 2, 0); sg.addColorStop(0, "rgba(0,0,0,0.4)"); sg.addColorStop(0.4, "rgba(255,255,255,0.3)"); sg.addColorStop(1, "rgba(0,0,0,0.5)");
  g.fillStyle = sg; g.fillRect(px - pw / 2, py0, pw, py1 - py0); g.restore();
  g.fillStyle = "#c9b99a"; g.fillRect(px - 32, py0 - 20, 64, 22); g.fillRect(px - 32, py1, 64, 22);
  // el cochecito de bebé, que llega rodando hasta la puerta en «1899»
  const cu = k.entra(k.tramo(t, Tano - 0.6, Tano + 0.3)), cx = k.mez(-700, -40, cu), cyb = 300;
  g.save(); g.translate(cx, cyb);
  g.fillStyle = "#0c0908"; for (const wx of [-60, 70]) { g.beginPath(); g.arc(wx, -40, 40, 0, 6.283); g.fill(); g.strokeStyle = "#6a5a4a"; g.lineWidth = 4; g.beginPath(); g.arc(wx, -40, 28, 0, 6.283); g.stroke(); }
  g.fillStyle = "#2a3550"; g.beginPath(); g.moveTo(-110, -90); g.lineTo(120, -90); g.quadraticCurveTo(120, -180, 40, -190); g.lineTo(-110, -190); g.closePath(); g.fill();
  g.fillStyle = "#1c2438"; g.beginPath(); g.arc(-60, -170, 80, Math.PI, Math.PI * 1.9); g.lineTo(-60, -170); g.fill();
  g.strokeStyle = "#0c0908"; g.lineWidth = 8; g.beginPath(); g.moveTo(120, -110); g.lineTo(200, -230); g.stroke();
  g.restore();
  // las familias que pasan («inmigrantes italianos»)
  for (const p of GENTE) {
    const u = k.tramo(t, Tinm - 1.2, Fin - 0.45), x = k.mez(p.x0, p.x1, k.entra(u));
    if (u <= 0) continue;
    persona(g, x, 560, 1.25 * p.s, p.bulto, t, p.d, 1 - u);
  }
  g.restore();
  acabado(g, t, { vineta: 0.7 });
}
