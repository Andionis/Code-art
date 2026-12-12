// «Capone vivía su mejor momento: cervecerías, bares y casinos, con políticos a sueldo.»
// Corte en «Capone»: él, grande, en lo alto de su hotel, con la ciudad de noche detrás. En «momento» la cámara se aleja
// y la ciudad se enciende por partes, cada una en su palabra: la cervecería (tanques de cobre y humo), una calle de
// bares, el casino (una ruleta de neón que gira) y el ayuntamiento («políticos»), al que vuelan billetes («sueldo»).
// Un hilo dorado une cada sitio con Capone: todo es suyo.
import * as k from "#kit";
import { v } from "#voz";
import { acabado, capone, fuente } from "../mundo.js";

const f = v.frase(4);
export const desde = f.inicio - 0.04;
const T0 = f.inicio, Tmom = f.t("momento"), Tcer = f.t("cervecerias"), Tbar = f.t("bares"), Tcas = f.t("casinos"), Tpol = f.t("politicos"), Tsue = f.t("sueldo"), Fin = v.frase(5).inicio;
export const momentos = { luces: [Tcer, Tbar, Tcas, Tpol], billetes: Tsue - 0.2 };
const enc = (t, T) => k.suave(k.tramo(t, T - 0.12, T + 0.3));
const NUDO = [540, 1580]; // de donde salen los hilos (Capone)

const az = k.azar(71);
const SKY = [];
for (let x = -500; x < 1600;) { const w = 60 + az() * 110, h = 200 + az() * 520; SKY.push({ x, w, h, v: Array.from({ length: 40 }, () => az()) }); x += w + 6; }

function hilo(g, x, y, u) {
  if (u <= 0) return;
  const [x0, y0] = NUDO, mx = (x0 + x) / 2, my = Math.min(y0, y) - 160;
  g.save(); g.strokeStyle = `rgba(255,205,110,${0.75 * u})`; g.lineWidth = 5; g.shadowColor = "rgba(255,190,90,0.9)"; g.shadowBlur = 18;
  g.beginPath(); g.moveTo(x0, y0);
  const N = 30; for (let i = 1; i <= N * u; i++) { const s = i / N; g.lineTo((1 - s) ** 2 * x0 + 2 * (1 - s) * s * mx + s * s * x, (1 - s) ** 2 * y0 + 2 * (1 - s) * s * my + s * s * y); }
  g.stroke(); g.restore();
}

function ciudad(g, t) {
  const sk = g.createLinearGradient(0, -400, 0, 1500); sk.addColorStop(0, "#070a16"); sk.addColorStop(0.6, "#1b1d34"); sk.addColorStop(1, "#4a2e24");
  g.fillStyle = sk; g.fillRect(-800, -800, 2700, 3600);
  k.brillo(g, 820, 120, 260, "230,225,200", 0.5); g.fillStyle = "#e9e2cc"; g.beginPath(); g.arc(820, 120, 48, 0, 6.283); g.fill();
  // el horizonte de fondo con ventanitas
  for (const b of SKY) {
    const y = 1300 - b.h;
    g.fillStyle = "#0e0f1a"; g.fillRect(b.x, y, b.w, b.h + 600);
    let i = 0;
    for (let yy = y + 20; yy < 1280; yy += 34) for (let xx = b.x + 10; xx < b.x + b.w - 14; xx += 24) { const r = b.v[i++ % 40]; if (r < 0.28) { g.fillStyle = `rgba(255,196,110,${0.45 + 0.3 * Math.sin(t + r * 20)})`; g.fillRect(xx, yy, 10, 16); } }
  }
  // el casino (arriba a la izquierda): ruleta de neón que gira
  const r = enc(t, Tcas), rx = 250, ry = 700;
  g.fillStyle = "#120e16"; g.fillRect(rx - 170, ry + 120, 340, 700);
  g.save(); g.translate(rx, ry); g.rotate(t * 2.2 * r);
  for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? k.mezColor("#201010", "#e02a3a", r) : k.mezColor("#101010", "#202020", r); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 130, (i * Math.PI) / 8, ((i + 1) * Math.PI) / 8); g.fill(); }
  g.fillStyle = k.mezColor("#1a1a1a", "#2a8a4a", r); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 130, 0, Math.PI / 8); g.fill();
  g.strokeStyle = k.mezColor("#2a2418", "#ffd890", r); g.lineWidth = 10; g.beginPath(); g.arc(0, 0, 130, 0, 6.283); g.stroke();
  g.fillStyle = k.mezColor("#2a2418", "#ffd890", r); g.beginPath(); g.arc(0, 0, 24, 0, 6.283); g.fill();
  g.restore();
  if (r > 0) k.brillo(g, rx, ry, 700, "255,90,110", 0.55 * r);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) { g.fillStyle = `rgba(255,120,140,${0.7 * r})`; g.fillRect(rx - 130 + i * 80, ry + 200 + j * 90, 30, 46); }
  // el ayuntamiento (arriba a la derecha): columnas y cúpula
  const p = enc(t, Tpol), ax = 840, ay = 720;
  const cg = k.mezColor("#16161c", "#e8dcc0", p);
  g.fillStyle = cg; g.beginPath(); g.arc(ax, ay, 110, Math.PI, 0); g.fill(); g.fillRect(ax - 8, ay - 190, 16, 80);
  g.fillRect(ax - 220, ay, 440, 40); g.fillRect(ax - 230, ay + 300, 460, 40);
  for (let i = 0; i < 6; i++) g.fillRect(ax - 200 + i * 76, ay + 40, 34, 260);
  g.fillStyle = "#0e0e14"; g.fillRect(ax - 230, ay + 340, 460, 600);
  if (p > 0) k.brillo(g, ax, ay + 100, 700, "255,225,170", 0.55 * p);
  // la cervecería (izquierda): tanques de cobre, chimenea con humo
  const c = enc(t, Tcer);
  g.save(); g.translate(170, 0);
  g.fillStyle = k.mezColor("#1a1414", "#5a3a26", c); g.fillRect(-180, 980, 420, 360);
  g.fillStyle = k.mezColor("#141010", "#3a2418", c); g.fillRect(150, 640, 60, 360);
  for (let i = 0; i < 3; i++) { const tx = -130 + i * 120; const tg = g.createLinearGradient(tx - 45, 0, tx + 45, 0); tg.addColorStop(0, k.mezColor("#1a1210", "#6a3a1a", c)); tg.addColorStop(0.5, k.mezColor("#2a1a14", "#f0a060", c)); tg.addColorStop(1, k.mezColor("#1a1210", "#5a3014", c)); g.fillStyle = tg; k.redondo(g, tx - 45, 880, 90, 200, 40); g.fill(); }
  for (let i = 0; i < 4; i++) { const u = (t * 0.35 + i / 4) % 1; g.fillStyle = `rgba(220,210,200,${0.25 * c * Math.sin(u * Math.PI)})`; g.beginPath(); g.arc(180 + u * 80, 620 - u * 300, 40 + u * 70, 0, 6.283); g.fill(); }
  if (c > 0) k.brillo(g, 30, 1050, 600, "255,170,80", 0.6 * c);
  g.restore();
  // la calle de bares (derecha abajo): puertas que se encienden una a una
  for (let i = 0; i < 4; i++) {
    const b = enc(t, Tbar + i * 0.1), x = 630 + i * 110;
    g.fillStyle = "#151218"; g.fillRect(x, 1030, 100, 300);
    g.fillStyle = k.mezColor("#1c1612", "#ffb860", b); g.fillRect(x + 25, 1170, 50, 120);
    if (b > 0) k.brillo(g, x + 50, 1230, 260, "255,170,80", 0.7 * b);
  }
  // los hilos dorados
  hilo(g, 200, 1000, k.tramo(t, Tcer, Tcer + 0.5));
  hilo(g, 790, 1150, k.tramo(t, Tbar, Tbar + 0.5));
  hilo(g, rx, ry + 140, k.tramo(t, Tcas, Tcas + 0.5));
  hilo(g, ax, ay + 60, k.tramo(t, Tpol, Tpol + 0.5));
  // los billetes que vuelan al ayuntamiento («a sueldo»)
  for (let i = 0; i < 9; i++) {
    const u = k.tramo(t, Tsue - 0.3 + i * 0.07, Tsue + 0.6 + i * 0.07);
    if (u <= 0 || u >= 1) continue;
    const x = k.mez(540, ax - 120 + i * 30, u), y = k.mez(1580, ay + 160, u) - Math.sin(u * Math.PI) * 220;
    g.save(); g.translate(x, y); g.rotate(Math.sin(u * 9 + i) * 0.8); g.globalAlpha = Math.sin(u * Math.PI);
    g.fillStyle = "#8fb47a"; g.fillRect(-46, -22, 92, 44); g.strokeStyle = "#3e5a30"; g.lineWidth = 3; g.strokeRect(-40, -16, 80, 32);
    g.fillStyle = "#3e5a30"; g.beginPath(); g.arc(0, 0, 10, 0, 6.283); g.fill();
    g.restore();
  }
}

export function dibuja(g, t) {
  fuente();
  // de cerca a Capone → en «momento» la cámara se aleja y enseña la ciudad
  const al = k.suave(k.tramo(t, Tmom - 0.2, Tcer + 0.2));
  const Z = k.mez(k.mez(1.5, 1.4, k.tramo(t, T0, Tmom)), 0.86, al) - 0.03 * k.tramo(t, Tcer, Fin);
  const cy = k.mez(1250, 1120, al), cx = 540;
  g.save(); g.setTransform(Z, 0, 0, Z, 540 - cx * Z, 960 - cy * Z);
  ciudad(g, t);
  // el balcón y Capone
  g.fillStyle = "#1a1410"; g.fillRect(-800, 1560, 2700, 1200);
  g.fillStyle = "#2c2218"; g.fillRect(-800, 1540, 2700, 30);
  capone(g, 540, 2520, 820, { luz: 0.75, cicatriz: 0.5, rim: "255,200,120", giro: Math.sin(t * 0.8) * 0.2 });
  k.brillo(g, 540, 1300, 500, "255,190,110", 0.15 + 0.15 * al);
  g.restore();
  acabado(g, t, { velo: 0.45 });
}
