// «Desde varios automóviles abrieron fuego contra el restaurante. Según los relatos de la época, dispararon cientos de
//  veces. Capone estaba dentro… y salió ileso.»
// Dentro del restaurante del hotel Hawthorne, mirando al ventanal. Desde el fotograma 0, un auto pasa por la calle
// disparando: fogonazos en su ventanilla y agujeros en el vidrio. «PARTE 2». En «fuego» el ventanal estalla y los
// vidrios vuelan hacia la cámara; pasan más autos («cientos de veces»: los agujeros se multiplican por la pared). El
// último auto se va; el polvo cae. «Capone estaba dentro»: la cámara baja a la mesa volcada: detrás, su sombrero y sus
// ojos. «ileso»: se levanta, entero, entre el polvo.
import * as k from "#kit";
import { v } from "#voz";
import { acabado, autoLado, capone, fuente, rotuloParte } from "../mundo.js";

const f1 = v.frase(1), f2 = v.frase(2);
export const desde = 0;
const Tfue = f1.t("fuego"), Tcie = f2.t("cientos"), Tcap = f2.t("capone"), Tden = f2.t("dentro"), Tile = f2.t("ileso"), Fin = f2.fin;

// la caravana: autos que pasan de derecha a izquierda por la calle, disparando
const S = 150, YC = 1150; // px por metro y el suelo de la calle
const AUTOS = Array.from({ length: 6 }, (_, i) => ({ t0: -1.1 + i * 1.3, dur: 2.2, i }));
const xAuto = (a, t) => k.mez(1750, -950, (t - a.t0) / a.dur);
// la boca de fuego de cada auto (en su ventanilla) y cuánto dispara ahora (parpadeo de ametralladora)
function fuegoDe(a, t) {
  const u = (t - a.t0) / a.dur;
  if (u < 0.12 || u > 0.88 || t > Tcie + 0.9) return 0;
  return Math.max(0, Math.sin(t * 6.283 * 9 + a.i * 1.7)) ** 2;
}
export const disparos = [];
for (const a of AUTOS) for (let t = a.t0 + 0.27 * a.dur; t < Math.min(a.t0 + 0.88 * a.dur, Tcie + 0.9); t += 0.111) if (t > 0.05) disparos.push(t);

// los agujeros: primero en el vidrio, después (con el vidrio roto) en la pared
const az = k.azar(41);
const AGUJEROS = [];
for (let i = 0; i < 90; i++) {
  const antes = i < 16;
  const ti = antes ? (i < 4 ? -1 : k.mez(0.1, Tfue - 0.1, az())) : k.mez(Tfue + 0.2, Tcie + 0.8, Math.pow(az(), 0.7));
  let x, y;
  if (antes) { x = 170 + az() * 740; y = 560 + az() * 560; }
  else {
    const zona = az();
    if (zona < 0.35) { x = 10 + az() * 100; y = 480 + az() * 820; } else if (zona < 0.7) { x = 970 + az() * 100; y = 480 + az() * 820; } else { x = 60 + az() * 960; y = 1205 + az() * 110; }
  }
  AGUJEROS.push({ x, y, ti, vidrio: antes, r: 7 + az() * 6, ang: az() * 6.283, n: 4 + Math.floor(az() * 4) });
}
// los trozos del ventanal
const azT = k.azar(43);
const TROZOS = Array.from({ length: 46 }, () => ({ x: 150 + azT() * 780, y: 560 + azT() * 580, vx: (azT() - 0.5) * 900, vy: -200 - azT() * 300, gira: (azT() - 0.5) * 9, tam: 30 + azT() * 70, sem: azT() * 6.283, acerca: 0.6 + azT() * 1.6 }));
// el polvo que cae después
const azP = k.azar(47);
const POLVO = Array.from({ length: 120 }, () => ({ x: azP() * 1080, y: azP() * 1900, v: 30 + azP() * 90, r: 1.5 + azP() * 3.5, a: 0.15 + azP() * 0.35 }));

function agujero(g, h, t) {
  const u = k.tramo(t, h.ti, h.ti + 0.05);
  if (u <= 0) return;
  g.save(); g.translate(h.x, h.y);
  if (h.vidrio) {
    g.strokeStyle = "rgba(240,245,250,0.55)"; g.lineWidth = 2;
    for (let j = 0; j < h.n; j++) { const a = h.ang + (j * 6.283) / h.n; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * h.r * 6 * u, Math.sin(a) * h.r * 6 * u); g.stroke(); }
    g.beginPath(); g.arc(0, 0, h.r * 2.2 * u, 0, 6.283); g.stroke();
  }
  g.fillStyle = "#0a0604"; g.beginPath(); g.arc(0, 0, h.r * 0.8, 0, 6.283); g.fill();
  g.fillStyle = "rgba(255,230,200,0.25)"; g.beginPath(); g.arc(-1, -1, h.r * 0.35, 0, 6.283); g.fill();
  if (!h.vidrio) { g.fillStyle = "rgba(200,170,130,0.35)"; g.beginPath(); g.arc(0, 0, h.r * 1.6, 0, 6.283); g.fill(); g.fillStyle = "#0a0604"; g.beginPath(); g.arc(0, 0, h.r * 0.8, 0, 6.283); g.fill(); }
  g.restore();
  // la chispa al entrar
  const ch = k.pulso(t, h.ti + 0.02, 0.04);
  if (ch > 0.05) k.brillo(g, h.x, h.y, 120, "255,220,160", ch);
}

function calleFuera(g, t) {
  // el cielo gris del mediodía y la fachada de enfrente
  const sk = g.createLinearGradient(0, 520, 0, 1180); sk.addColorStop(0, "#8d8b86"); sk.addColorStop(1, "#c2b6a4");
  g.fillStyle = sk; g.fillRect(0, 480, 1080, 720);
  g.fillStyle = "#5b4636"; g.fillRect(0, 600, 1080, 470);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.3; g.drawImage(k.manchas, 0, 600, 1080, 470); g.restore();
  for (let i = 0; i < 6; i++) { g.fillStyle = "#231a14"; g.fillRect(40 + i * 180, 660, 100, 150); g.fillStyle = "rgba(200,205,210,0.25)"; g.fillRect(46 + i * 180, 666, 88, 70); g.fillStyle = "#2a1f18"; g.fillRect(40 + i * 180, 880, 100, 130); }
  g.fillStyle = "#8f877c"; g.fillRect(0, 1035, 1080, 35);
  const cg = g.createLinearGradient(0, 1070, 0, 1200); cg.addColorStop(0, "#56514b"); cg.addColorStop(1, "#2c2925");
  g.fillStyle = cg; g.fillRect(0, 1070, 1080, 130);
  // la caravana
  for (const a of AUTOS) {
    const u = (t - a.t0) / a.dur;
    if (u < 0 || u > 1) continue;
    const x = xAuto(a, t);
    g.save(); g.translate(x, YC); g.scale(-1, 1);
    autoLado(g, 0, 0, S, { faros: 0.2, ventanilla: 1, rueda: -t * 14 });
    g.restore();
    const f = fuegoDe(a, t);
    if (f > 0.02) {
      const fx = x - 0.4 * S, fy = YC - 1.5 * S;
      k.brillo(g, fx, fy, 260 * f + 60, "255,214,150", 0.95 * f);
      g.fillStyle = `rgba(255,250,230,${f})`; g.beginPath(); g.moveTo(fx, fy - 10); g.lineTo(fx - 70 * f, fy); g.lineTo(fx, fy + 10); g.fill();
    }
  }
}

function sala(g, t) {
  const roto = k.tramo(t, Tfue, Tfue + 0.08);
  // la pared de madera oscura
  const wg = g.createLinearGradient(0, 0, 1080, 0); wg.addColorStop(0, "#1c120c"); wg.addColorStop(0.5, "#3a2418"); wg.addColorStop(1, "#1c120c");
  g.fillStyle = wg; g.fillRect(-200, -200, 1480, 2400);
  g.strokeStyle = "rgba(0,0,0,0.35)"; g.lineWidth = 4; for (let x = -200; x < 1300; x += 60) { g.beginPath(); g.moveTo(x, -200); g.lineTo(x, 2200); g.stroke(); }
  // fuera
  g.save(); g.beginPath(); g.rect(120, 520, 840, 660); g.clip();
  calleFuera(g, t);
  // el vidrio (hasta que estalla)
  if (roto < 1) {
    g.fillStyle = `rgba(200,215,225,${0.16 * (1 - roto)})`; g.fillRect(120, 520, 840, 660);
    g.fillStyle = `rgba(255,255,255,${0.1 * (1 - roto)})`; g.beginPath(); g.moveTo(160, 520); g.lineTo(420, 520); g.lineTo(240, 1180); g.lineTo(120, 1180); g.fill();
    fuente(); g.save(); g.translate(540, 690); g.scale(-1, 1); g.fillStyle = "rgba(255,225,170,0.6)"; g.font = "70px SofiaXC"; g.textAlign = "center"; g.textBaseline = "middle"; g.globalAlpha = 1 - roto; g.fillText("RESTAURANTE HAWTHORNE", 0, 0); g.restore();
  }
  g.restore();
  // el marco del ventanal y sus columnas
  g.fillStyle = "#140c08"; g.fillRect(100, 500, 880, 22); g.fillRect(100, 1178, 880, 26); g.fillRect(100, 500, 22, 700); g.fillRect(958, 500, 22, 700);
  if (roto < 1) { g.globalAlpha = 1 - roto; g.fillRect(531, 520, 18, 660); g.fillRect(120, 840, 840, 14); g.globalAlpha = 1; }
  else { g.fillStyle = "#140c08"; g.beginPath(); g.moveTo(531, 520); g.lineTo(549, 520); g.lineTo(546, 640); g.lineTo(534, 610); g.fill(); }
  // los agujeros
  for (const h of AGUJEROS) if (!h.vidrio || roto < 1) { if (h.vidrio) g.globalAlpha = 1 - roto; agujero(g, h, t); g.globalAlpha = 1; }
  // las lámparas de pared
  for (const x of [60, 1020]) { g.fillStyle = "#b08a4a"; g.fillRect(x - 12, 430, 24, 40); k.brillo(g, x, 420, 260, "255,190,110", 0.75); }
  // el zócalo, las mesas con mantel a los lados
  g.fillStyle = "#24160e"; g.fillRect(-200, 1320, 1480, 900);
  for (const [x, w] of [[-40, 330], [790, 330]]) {
    g.fillStyle = "#e8dfcf"; g.beginPath(); g.moveTo(x, 1470); g.lineTo(x + w, 1470); g.lineTo(x + w + 30, 1700); g.lineTo(x - 30, 1700); g.fill();
    g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(x - 30, 1660, w + 60, 40);
    g.fillStyle = "#f6f2ea"; g.beginPath(); g.ellipse(x + w / 2, 1478, 60, 12, 0, 0, 6.283); g.fill();
  }
}

export function dibuja(g, t) {
  // el temblor de la cámara con cada disparo
  let shx = 0, shy = 0;
  for (const d of disparos) { const p = k.pulso(t, d, 0.05); if (p > 0.02) { shx += Math.sin(d * 97) * 9 * p; shy += Math.cos(d * 71) * 7 * p; } }
  shx += k.pulso(t, Tfue + 0.03, 0.12) * 26; shy += k.pulso(t, Tfue + 0.03, 0.12) * -18;
  const baja = k.suave(k.tramo(t, Tcap - 0.2, Tden + 0.2)), sube = k.suave(k.tramo(t, Tile - 0.45, Tile + 0.35));
  const Z = k.mez(k.mez(k.mez(1.32, 1.08, k.entra(k.tramo(t, 0, 1.1))), 1.14, k.tramo(t, 1.1, Tcap)), 1.42, baja) - 0.06 * sube + 0.04 * k.tramo(t, Tile, Fin);
  const cy = k.mez(k.mez(960, 1390, baja), 1150, sube), cx = 540;
  g.save(); g.setTransform(Z, 0, 0, Z, 540 - cx * Z + shx, 960 - cy * Z + shy);
  sala(g, t);
  // Capone, detrás de la mesa volcada: asoma en «Capone» y se levanta en «ileso»
  const asoma = k.suave(k.tramo(t, Tcap - 0.1, Tden + 0.4));
  const yPies = k.mez(k.mez(2450, 2150, asoma), 1830, sube);
  if (asoma > 0) { g.save(); g.beginPath(); g.rect(0, 0, 1080, 1700); g.clip(); capone(g, 560, yPies, 520, { luz: 0.55, cicatriz: 0.35, giro: Math.sin(t * 1.6) * 0.25 * (1 - sube) }); g.restore(); }
  // la mesa volcada: el tablero redondo de canto, de cara a nosotros
  g.save(); g.translate(540, 1640);
  const mg = g.createRadialGradient(-60, -80, 40, 0, 0, 340); mg.addColorStop(0, "#7a4a2a"); mg.addColorStop(1, "#3a2012");
  g.fillStyle = "rgba(0,0,0,0.45)"; g.beginPath(); g.ellipse(10, 300, 360, 40, 0, 0, 6.283); g.fill();
  g.fillStyle = mg; g.beginPath(); g.ellipse(0, 0, 340, 310, 0, 0, 6.283); g.fill();
  g.strokeStyle = "rgba(20,10,4,0.4)"; g.lineWidth = 4; for (let r = 60; r < 330; r += 45) { g.beginPath(); g.ellipse(0, 0, r * 1.05, r * 0.95, 0, 0, 6.283); g.stroke(); }
  g.strokeStyle = "rgba(255,200,140,0.35)"; g.lineWidth = 8; g.beginPath(); g.ellipse(0, 0, 334, 304, 0, 3.6, 5.4); g.stroke();
  for (const h of AGUJEROS.slice(60, 66)) { const hh = { ...h, x: (h.x - 540) * 0.45, y: (h.y - 1260) * 2.2, vidrio: false }; agujero(g, hh, t); }
  g.restore();
  // los trozos de vidrio que vuelan hacia la cámara
  const u = t - Tfue;
  if (u > 0 && u < 1.6) {
    for (const p of TROZOS) {
      const esc = 1 + p.acerca * u * 1.4, x = 540 + (p.x - 540 + p.vx * u) * esc, y = 860 + (p.y - 860 + p.vy * u + 900 * u * u) * esc;
      const al = Math.max(0, 1 - u / 1.5);
      g.save(); g.translate(x, y); g.rotate(p.sem + p.gira * u); g.scale(esc, esc);
      g.fillStyle = `rgba(215,228,238,${0.35 * al})`; g.strokeStyle = `rgba(255,255,255,${0.8 * al})`; g.lineWidth = 2;
      g.beginPath(); g.moveTo(-p.tam / 2, -p.tam / 3); g.lineTo(p.tam / 2, -p.tam / 5); g.lineTo(0, p.tam / 2); g.closePath(); g.fill(); g.stroke();
      g.restore();
    }
  }
  // el polvo, después de los disparos
  const pa = k.tramo(t, Tfue, Tfue + 0.6);
  if (pa > 0) for (const p of POLVO) { const y = (p.y + t * p.v) % 1950 - 20; g.fillStyle = `rgba(230,200,160,${p.a * pa})`; g.beginPath(); g.arc(p.x + Math.sin(t + p.y) * 10, y, p.r, 0, 6.283); g.fill(); }
  g.restore();
  // la sala se ilumina con cada ráfaga
  let luz = 0; for (const a of AUTOS) luz = Math.max(luz, fuegoDe(a, t));
  luz = Math.max(luz, k.pulso(t, Tfue + 0.02, 0.08));
  if (luz > 0.02) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,225,180,${0.13 * luz})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  acabado(g, t, { velo: 0.5 });
  rotuloParte(g, t, 0.15, Tfue + 1.3, "PARTE 2");
}
