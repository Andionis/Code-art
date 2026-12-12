// «Así que fueron por sus impuestos. Desde 1927, la justicia podía exigir impuestos incluso por ingresos ilegales.»
// Corte en «Así»: una mesa del Tesoro bajo una lámpara verde. En «impuestos» llega deslizándose una declaración de
// impuestos con su nombre, en blanco. «Desde 1927»: un mazo cae sobre la mesa y todo salta. «ingresos ilegales»:
// entran fajos de billetes junto a botellas de whisky y dados, y la declaración se posa encima.
import * as k from "#kit";
import { v } from "#voz";
import { acabado, fuente } from "../mundo.js";

const f9 = v.frase(9), f10 = v.frase(10);
export const desde = "asi";
const T0 = f9.t("asi"), Timp = f9.t("impuestos"), Tdes = f10.inicio, T27 = f10.t("1927"), Tjus = f10.t("justicia"), Texi = f10.t("exigir"), Ting = f10.t("ingresos"), Tile = f10.t("ilegales"), Fin = v.frase(11).inicio;
export const momentos = { papel: Timp - 0.2, mazo: T27 + 0.25, billetes: Ting - 0.1, botellas: Ting + 0.1, posa: Tile + 0.35 };

function formulario(g, x, y, ang, esc = 1) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(esc, esc);
  g.shadowColor = "rgba(0,0,0,0.55)"; g.shadowBlur = 40; g.shadowOffsetY = 20;
  g.fillStyle = "#ece6d4"; g.fillRect(-300, -390, 600, 780); g.shadowColor = "rgba(0,0,0,0)";
  g.fillStyle = "#1e3a2a"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = "62px SofiaXC"; g.fillText("DECLARACIÓN DE IMPUESTOS", 0, -320);
  g.font = "44px SofiaXC"; g.fillText("AÑO 1928", 0, -262);
  g.fillRect(-260, -230, 520, 5);
  g.textAlign = "left"; g.font = "38px SofiaXC"; g.fillText("NOMBRE:", -260, -180);
  g.fillStyle = "#2a2a6a"; g.font = "italic 46px Figtree"; g.fillText("Alphonse Capone", -100, -182);
  g.fillStyle = "#1e3a2a"; g.font = "34px SofiaXC";
  const filas = ["INGRESOS", "NEGOCIOS", "BIENES", "TOTAL"];
  filas.forEach((r, i) => { const yy = -90 + i * 110; g.fillText(r, -260, yy); g.strokeStyle = "rgba(30,58,42,0.6)"; g.lineWidth = 3; g.strokeRect(20, yy - 34, 240, 66); });
  g.restore();
}

function billetes(g, x, y, n) {
  for (let i = 0; i < n; i++) {
    g.save(); g.translate(x + (i % 3) * 150, y - Math.floor(i / 3) * 34); g.rotate(((i * 37) % 10 - 5) * 0.02);
    g.fillStyle = "#7da068"; g.fillRect(-120, -55, 240, 110); g.strokeStyle = "#3e5a30"; g.lineWidth = 4; g.strokeRect(-108, -44, 216, 88);
    g.fillStyle = "#c8b890"; g.fillRect(-20, -55, 40, 110);
    g.fillStyle = "#3e5a30"; g.beginPath(); g.ellipse(0, 0, 30, 36, 0, 0, 6.283); g.fill();
    g.restore();
  }
}

function botella(g, x, y) {
  g.save(); g.translate(x, y);
  const bg = g.createLinearGradient(-60, 0, 60, 0); bg.addColorStop(0, "#3a1e08"); bg.addColorStop(0.4, "#c07a28"); bg.addColorStop(1, "#4a2408");
  g.fillStyle = bg; k.redondo(g, -60, -300, 120, 300, 24); g.fill(); g.fillRect(-20, -400, 40, 110);
  g.fillStyle = "#1a0e06"; g.fillRect(-24, -420, 48, 30);
  g.fillStyle = "#e8dcc0"; g.fillRect(-54, -210, 108, 90); g.fillStyle = "#5a1a18"; g.font = "30px SofiaXC"; g.textAlign = "center"; g.fillText("WHISKY", 0, -160);
  g.fillStyle = "rgba(255,255,255,0.3)"; g.fillRect(-44, -290, 12, 250);
  g.restore();
}

export function dibuja(g, t) {
  fuente();
  // la mesa de madera bajo la lámpara verde
  const salto = k.pulso(t, T27 + 0.27, 0.06);
  const Z = k.mez(1.0, 1.1, k.tramo(t, T0, Fin)), sh = salto * 14;
  g.save(); g.setTransform(Z, 0, 0, Z, 540 - 540 * Z + sh, 960 - 1100 * Z - sh);
  const mg = g.createLinearGradient(0, 0, 0, 2200); mg.addColorStop(0, "#1a0f08"); mg.addColorStop(1, "#4a2c18");
  g.fillStyle = mg; g.fillRect(-300, -300, 1700, 2600);
  g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 5; for (let y = -300; y < 2300; y += 70) { g.beginPath(); g.moveTo(-300, y + Math.sin(y) * 10); g.bezierCurveTo(300, y + 30, 700, y - 20, 1400, y + 10); g.stroke(); }
  const lg = g.createRadialGradient(540, 900, 100, 540, 1000, 1200); lg.addColorStop(0, "rgba(255,230,160,0.3)"); lg.addColorStop(1, "rgba(0,0,0,0.7)");
  g.fillStyle = lg; g.fillRect(-300, -300, 1700, 2600);
  // los billetes, el whisky y los dados («ingresos ilegales»)
  const ui = k.entra(k.tramo(t, Ting - 0.25, Ting + 0.3));
  if (ui > 0) {
    g.save(); g.translate(k.mez(-900, 0, ui), 0); billetes(g, 230, 1650, 12); g.restore();
    g.save(); g.translate(k.mez(900, 0, k.entra(k.tramo(t, Ting - 0.05, Ting + 0.45))), 0); botella(g, 880, 1560); botella(g, 760, 1640);
    for (const [x, y, a] of [[560, 1700, 0.3], [660, 1760, -0.4]]) { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = "#f2ece0"; k.redondo(g, -40, -40, 80, 80, 14); g.fill(); g.fillStyle = "#1a1a1a"; for (const [dx, dy] of [[-18, -18], [18, 18], [0, 0]]) { g.beginPath(); g.arc(dx, dy, 8, 0, 6.283); g.fill(); } g.restore(); }
    g.restore();
  }
  // la declaración: llega en «impuestos»; salta con el mazo; se posa sobre el dinero en «ilegales»
  const uf = k.entra(k.tramo(t, T0 + 0.05, Timp + 0.1));
  const pos = k.suave(k.tramo(t, Tile, Tile + 0.45));
  const fx = k.mez(k.mez(-500, 520, uf), 600, pos), fy = k.mez(1100, 1450, pos) - salto * 40, fa = k.mez(k.mez(-0.5, -0.04, uf), 0.08, pos);
  formulario(g, fx, fy, fa, k.mez(1, 0.75, pos));
  // el mazo de la justicia: cae en «1927»
  const um = k.tramo(t, T27 - 0.05, T27 + 0.27), sube = k.tramo(t, T27 + 0.5, Texi);
  if (um > 0 && sube < 1) {
    const ang = k.mez(-1.2, 0, um * um) - 0.9 * k.suave(sube);
    g.save(); g.translate(900, 700); g.rotate(ang);
    const wg = g.createLinearGradient(0, -60, 0, 60); wg.addColorStop(0, "#8a5a32"); wg.addColorStop(0.5, "#c08a52"); wg.addColorStop(1, "#4a2a14");
    g.fillStyle = wg; k.redondo(g, -420, -14, 400, 28, 12); g.fill();
    g.fillStyle = wg; k.redondo(g, -560, -100, 180, 200, 30); g.fill();
    g.fillStyle = "#d8b070"; g.fillRect(-560, -100, 22, 200); g.fillRect(-402, -100, 22, 200);
    g.restore();
    if (salto > 0.05) k.brillo(g, 400, 820, 600, "255,230,180", 0.5 * salto);
  }
  g.restore();
  // la lámpara verde (arriba, fuera de los subtítulos)
  g.fillStyle = "#1d4a30"; g.beginPath(); g.moveTo(300, 560); g.lineTo(780, 560); g.lineTo(680, 470); g.lineTo(400, 470); g.fill();
  g.fillStyle = "#c8a050"; g.fillRect(300, 556, 480, 10);
  k.brillo(g, 540, 600, 600, "255,230,160", 0.5);
  acabado(g, t, { velo: 0.45 });
}
