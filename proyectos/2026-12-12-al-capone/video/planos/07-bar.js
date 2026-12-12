// «Pero la demanda siguió, y aparecieron bares clandestinos que ellos abastecían.»
// Corte en «Pero»: una puerta de madera en un callejón oscuro, bajo la lluvia. «demanda»: alguien llama y la puerta
// tiembla. «aparecieron»: se abre la mirilla: dos ojos y luz ámbar. «bares clandestinos»: la puerta se abre y la
// cámara entra en un bar escondido, lleno: la barra, las botellas, la gente, la banda de jazz. «abastecían»: por
// delante ruedan los barriles de los que lo surten.
import * as k from "#kit";
import { v } from "#voz";
import { acabado, lluvia } from "../mundo.js";

const f = v.frase(11);
export const desde = f.inicio - 0.06;
const T0 = desde, Tdem = f.t("demanda"), Tapa = f.t("aparecieron"), Tbar = f.t("bares"), Tcla = f.t("clandestinos"), Taba = f.t("abastecian"), Fin = v.frase(12).inicio;
export const momentos = { toc: Tdem - 0.05, mirilla: Tapa, puerta: Tbar - 0.1, barriles: Taba - 0.5 };

const dentro = k.lienzo(1080, 1920);
const az = k.azar(66);
const GENTE = Array.from({ length: 14 }, (_, i) => ({ x: 60 + i * 75 + az() * 30, y: 1350 + az() * 120, s: 0.8 + az() * 0.4, f: az() * 6, sombrero: az() < 0.5, mujer: az() < 0.35 }));
const BOT = Array.from({ length: 22 }, (_, i) => ({ x: 90 + i * 42, h: 80 + az() * 60, c: ["140,70,20", "40,100,60", "170,130,50", "110,30,30"][Math.floor(az() * 4)] }));

function bar(c, t) {
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = "source-over";
  const bg = c.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#2a1408"); bg.addColorStop(0.5, "#7a4018"); bg.addColorStop(1, "#1a0c06");
  c.fillStyle = bg; c.fillRect(0, 0, 1080, 1920);
  // lámparas colgantes
  for (const lx of [220, 540, 860]) { c.strokeStyle = "#1a0e08"; c.lineWidth = 4; c.beginPath(); c.moveTo(lx, 0); c.lineTo(lx, 560); c.stroke(); c.fillStyle = "#c9923a"; c.beginPath(); c.moveTo(lx - 60, 600); c.lineTo(lx + 60, 600); c.lineTo(lx + 30, 550); c.lineTo(lx - 30, 550); c.fill(); k.brillo(c, lx, 610, 700, "255,180,90", 0.8); }
  // la estantería y las botellas
  c.fillStyle = "#3a1c0c"; c.fillRect(40, 760, 1000, 360);
  for (const sy of [900, 1060]) { c.fillStyle = "#5a2e14"; c.fillRect(40, sy, 1000, 16); for (const b of BOT) { c.fillStyle = `rgba(${b.c},0.95)`; k.redondo(c, b.x - 14, sy - b.h * 0.8, 28, b.h * 0.8, 6); c.fill(); c.fillRect(b.x - 5, sy - b.h * 0.8 - 26, 10, 28); c.fillStyle = "rgba(255,230,180,0.45)"; c.fillRect(b.x - 9, sy - b.h * 0.7, 4, b.h * 0.5); } }
  // la barra
  const bb = c.createLinearGradient(0, 1180, 0, 1460); bb.addColorStop(0, "#a0602a"); bb.addColorStop(0.1, "#5a2e14"); bb.addColorStop(1, "#2a1408");
  c.fillStyle = bb; c.fillRect(-20, 1180, 1120, 280);
  c.fillStyle = "#c08040"; c.fillRect(-20, 1170, 1120, 20);
  // vasos en la barra
  for (let i = 0; i < 8; i++) { const x = 120 + i * 115; c.fillStyle = "rgba(230,180,90,0.75)"; c.fillRect(x - 18, 1120, 36, 50); c.fillStyle = "rgba(255,255,255,0.4)"; c.fillRect(x - 18, 1110, 36, 12); }
  // la gente, de espaldas, moviéndose con la música
  for (const p of GENTE) {
    const bo = Math.sin(t * 5 + p.f) * 8;
    c.save(); c.translate(p.x, p.y + bo); c.scale(p.s, p.s); c.fillStyle = "#120805";
    c.beginPath(); c.moveTo(-70, 400); c.lineTo(-60, 120); c.quadraticCurveTo(-50, 60, 0, 55); c.quadraticCurveTo(50, 60, 60, 120); c.lineTo(70, 400); c.fill();
    c.beginPath(); c.arc(0, 20, 42, 0, 6.283); c.fill();
    if (p.mujer) { c.beginPath(); c.ellipse(0, -5, 50, 34, 0, Math.PI, 0); c.fill(); }
    else if (p.sombrero) { c.fillRect(-55, -12, 110, 12); c.fillRect(-36, -45, 72, 36); }
    c.restore();
  }
  // humo y polvo dorado
  c.save(); c.globalCompositeOperation = "screen"; c.globalAlpha = 0.18; c.drawImage(k.manchas, -100 + Math.sin(t * 0.3) * 40, 300, 1300, 1300); c.restore();
}

function puerta(g, t) {
  // el callejón de noche
  const sk = g.createLinearGradient(0, 0, 0, 1920); sk.addColorStop(0, "#0a0c12"); sk.addColorStop(1, "#050404");
  g.fillStyle = sk; g.fillRect(-200, -200, 1480, 2320);
  g.fillStyle = "#1e1612"; g.fillRect(-200, 200, 1480, 1400);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.5; g.drawImage(k.red2, -200, 200, 1480, 1400); g.restore();
  k.brillo(g, 820, 520, 700, "255,190,120", 0.6); // una bombilla sobre la puerta
  g.fillStyle = "#ffe0a0"; g.beginPath(); g.arc(540, 520, 20, 0, 6.283); g.fill(); k.brillo(g, 540, 520, 600, "255,200,130", 0.9);
  // la luz de dentro, por la rendija, según se abre
  const abre = k.suave(k.tramo(t, Tbar - 0.15, Tcla + 0.35));
  const PX = 330, PY = 640, PW = 420, PH = 900;
  g.drawImage(dentro, 0, 0, 1080, 1920, PX, PY, PW, PH);
  // la hoja de la puerta, que gira (se estrecha hacia la izquierda)
  const ancho = PW * (1 - abre * 0.92), tiembla = Math.sin(t * 60) * 4 * k.pulso(t, Tdem, 0.12);
  g.save(); g.translate(PX + tiembla, PY);
  const pg = g.createLinearGradient(0, 0, ancho, 0); pg.addColorStop(0, "#2a160c"); pg.addColorStop(0.5, "#5a3018"); pg.addColorStop(1, "#2a160c");
  g.fillStyle = pg; g.beginPath(); g.moveTo(0, 0); g.lineTo(ancho, -abre * 40); g.lineTo(ancho, PH + abre * 40); g.lineTo(0, PH); g.fill();
  g.strokeStyle = "rgba(0,0,0,0.5)"; g.lineWidth = 8; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(ancho * i / 4, -abre * 10 * i); g.lineTo(ancho * i / 4, PH + abre * 10 * i); g.stroke(); }
  // la mirilla
  const mir = k.suave(k.tramo(t, Tapa - 0.1, Tapa + 0.25)) * (1 - abre);
  if (abre < 0.3) {
    g.fillStyle = "#0b0604"; g.fillRect(ancho * 0.28, 280, ancho * 0.44, 90);
    g.fillStyle = "#e8a050"; g.fillRect(ancho * 0.3, 290, ancho * 0.4 * mir, 70);
    if (mir > 0.5) { g.fillStyle = "#1a0e08"; for (const ex of [0.42, 0.58]) { g.beginPath(); g.ellipse(ancho * ex, 325, 18, 10, 0, 0, 6.283); g.fill(); } g.fillStyle = "#fff"; for (const ex of [0.43, 0.59]) { g.beginPath(); g.arc(ancho * ex, 322, 4, 0, 6.283); g.fill(); } }
    k.brillo(g, ancho * 0.5, 325, 400, "255,170,80", 0.6 * mir);
  }
  g.restore();
  // el marco
  g.strokeStyle = "#120a06"; g.lineWidth = 30; g.strokeRect(PX - 15, PY - 15, PW + 30, PH + 30);
  return { PX, PY, PW, PH };
}

export function dibuja(g, t) {
  bar(dentro.getContext("2d"), t);
  const ent = k.suave(k.tramo(t, Tcla, Tcla + 1.0));
  const PX = 330, PY = 640, PW = 420, PH = 900;
  if (ent >= 0.999) g.drawImage(dentro, 0, 0);
  else {
    const Z0 = k.mez(1, 1.15, k.suave(k.tramo(t, T0, Tcla))), zf = 1080 / PW, Z = Math.exp(k.mez(Math.log(Z0), Math.log(zf), ent));
    const cx = k.mez(540, PX + PW / 2, ent), cy = k.mez(1000, PY + PH / 2, ent);
    g.save(); g.setTransform(Z, 0, 0, Z, 540 - cx * Z, 960 - cy * Z);
    puerta(g, t);
    g.restore();
    lluvia(g, t, 0.6 * (1 - ent));
    if (ent > 0.7) { g.save(); g.globalAlpha = k.tramo(ent, 0.7, 1); g.drawImage(dentro, 0, 0); g.restore(); }
  }
  // los barriles que ruedan por delante
  const bu = k.tramo(t, Taba - 0.6, Fin - 0.2);
  if (bu > 0) for (let i = 0; i < 2; i++) {
    const x = k.mez(1400 + i * 420, -900 + i * 420, k.suave(bu)), y = 1640;
    g.save(); g.translate(x, y); g.rotate(-bu * 8);
    const bg = g.createRadialGradient(-40, -40, 20, 0, 0, 210); bg.addColorStop(0, "#c08040"); bg.addColorStop(0.7, "#6a3a1a"); bg.addColorStop(1, "#2a1408");
    g.fillStyle = bg; g.beginPath(); g.arc(0, 0, 200, 0, 6.283); g.fill();
    g.strokeStyle = "#222"; g.lineWidth = 16; g.beginPath(); g.arc(0, 0, 200, 0, 6.283); g.stroke(); g.beginPath(); g.arc(0, 0, 120, 0, 6.283); g.stroke();
    g.fillStyle = "#3a1c0c"; g.beginPath(); g.arc(0, 0, 30, 0, 6.283); g.fill();
    g.restore();
  }
  acabado(g, t);
}
