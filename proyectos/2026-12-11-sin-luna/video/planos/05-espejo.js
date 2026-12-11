// «Los espejos que dejó el Apolo once lo miden con láser: se aleja casi cuatro centímetros al año,»
// Otro sitio: el suelo de la Luna, con la Tierra en el cielo negro. Se entra con un corte en «Los».
// - Fotograma 0: el panel de espejos del Apolo 11 sobre el polvo gris, brillando; la cámara se acerca despacio.
// - «Apolo once»: su etiqueta, «Apolo 11 · 1969».
// - «láser»: un rayo verde baja desde la Tierra, da en los espejos (destello) y vuelve por donde vino.
// - «casi cuatro centímetros al año»: la cifra, «3,8 cm al año». Se queda quieto antes del corte.
import * as k from "#kit";
import { v } from "#voz";

export const desde = "los";
export const entrada = "corte";

const { suave: su, tramo: tr, mez, azar, entra } = k;
const f11 = v.frase(11);
const Tapolo = f11.t("apolo"), Tlaser = f11.t("laser"), Tcuatro = f11.t("cuatro"), Tano = f11.t("ano");
export const momentos = { apolo: Tapolo, laser: Tlaser, golpe: Tlaser + 0.3, cifra: Tcuatro };

const T0 = f11.inicio;
const zoom = (t) => mez(1, 1.12, su(tr(t, T0, Tano)));
const TIERRA = [800, 640], PANEL = [540, 1180];
const T1 = Tlaser - 0.1, Tgolpe = Tlaser + 0.3, Tvuelve = Tgolpe + 0.45;

// el polvo y las piedras, una vez
const suelo = (() => {
  const l = k.lienzo(1400, 1100), c = l.getContext("2d"), r = azar(5151);
  const sg = c.createLinearGradient(0, 0, 0, 1100); sg.addColorStop(0, "#8d8a86"); sg.addColorStop(0.3, "#a8a5a0"); sg.addColorStop(1, "#5e5b58");
  c.fillStyle = sg; c.fillRect(0, 0, 1400, 1100);
  c.globalCompositeOperation = "multiply"; c.globalAlpha = 0.5; c.drawImage(k.manchas, 0, 0, 1400, 1100); c.globalAlpha = 0.35; c.drawImage(k.red, 0, 0, 1400, 1100);
  c.globalCompositeOperation = "source-over"; c.globalAlpha = 1;
  // cráteres pequeños aplastados por la perspectiva
  for (let i = 0; i < 40; i++) {
    const y = Math.pow(r(), 1.5) * 1100, x = r() * 1400, rr = (8 + r() * 50) * (0.3 + y / 1100);
    c.fillStyle = "rgba(40,38,36,0.35)"; c.beginPath(); c.ellipse(x, y, rr, rr * 0.3, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "rgba(220,216,210,0.35)"; c.lineWidth = 2; c.beginPath(); c.ellipse(x, y + rr * 0.05, rr, rr * 0.3, 0, 0.1, Math.PI - 0.1); c.stroke();
  }
  // huellas de botas junto al panel
  for (let i = 0; i < 9; i++) { const x = 300 + i * 70 + (i % 2) * 20, y = 820 + (i % 2) * 30 + i * 12; c.fillStyle = "rgba(50,48,46,0.45)"; k.redondo(c, x, y, 34, 14, 7); c.fill(); }
  return k.fijar(l);
})();

function panel(g, x, y, t) {
  g.save(); g.translate(x, y);
  // las patas y su sombra
  g.fillStyle = "rgba(10,10,12,0.55)"; g.beginPath(); g.ellipse(70, 150, 300, 46, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#9aa0a8"; g.lineWidth = 9;
  g.beginPath(); g.moveTo(-180, 40); g.lineTo(-200, 150); g.moveTo(180, 40); g.lineTo(200, 150); g.moveTo(0, 60); g.lineTo(0, 150); g.stroke();
  // el marco, inclinado hacia la Tierra
  g.beginPath(); g.moveTo(-250, -40); g.lineTo(230, -130); g.lineTo(270, 50); g.lineTo(-215, 120); g.closePath();
  k.metal(g, -250, 270, ["#6d737c", "#d8dde3", "#8f97a2", "#eef1f4", "#5c626a"]);
  // los espejos: 10 × 10 círculos de cristal
  const P = (u, w) => [mez(mez(-232, 220, u), mez(-200, 252, u), w), mez(mez(-30, -112, u), mez(100, 34, u), w)];
  const destello = k.pulso(t, Tgolpe, 0.18);
  for (let i = 0; i < 10; i++) for (let j = 0; j < 8; j++) {
    const [px, py] = P((i + 0.5) / 10, (j + 0.5) / 8);
    const cg = g.createRadialGradient(px - 5, py - 4, 1, px, py, 18);
    cg.addColorStop(0, `rgba(${k.mezRgb("230,240,255", "200,255,190", destello)},0.95)`); cg.addColorStop(0.5, "rgba(90,110,150,0.9)"); cg.addColorStop(1, "rgba(20,24,40,0.95)");
    g.fillStyle = cg; g.beginPath(); g.ellipse(px, py, 19, 15, -0.18, 0, Math.PI * 2); g.fill();
  }
  if (destello > 0.01) k.brillo(g, 10, -10, 900, "verde", destello);
  g.restore();
}

export function dibuja(g, t) {
  const z = zoom(t);
  g.save(); g.translate(540, 1100); g.scale(z, z); g.translate(-540, -1100);
  // el cielo negro con estrellas y la Tierra
  g.fillStyle = "#020306"; g.fillRect(-200, -200, 1500, 2400);
  const az = azar(3);
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(240,244,255,${0.25 + az() * 0.6})`; g.fillRect(az() * 1100 - 10, az() * 900, 1.6, 1.6); }
  k.tierra(g, TIERRA[0], TIERRA[1], 120, 0.3 + t * 0.01, -1, 0.2);
  // el suelo
  g.drawImage(suelo, -160, 880, 1400, 1100);
  const hz = g.createLinearGradient(0, 870, 0, 960); hz.addColorStop(0, "rgba(0,0,0,0)"); hz.addColorStop(1, "rgba(0,0,0,0.0)");
  panel(g, PANEL[0], PANEL[1], t);
  // el láser: baja de la Tierra al panel y vuelve
  if (t > T1 && t < Tvuelve + 0.9) {
    const baja = entra(tr(t, T1, Tgolpe)), sube = su(tr(t, Tgolpe + 0.05, Tvuelve + 0.5));
    const ax = TIERRA[0], ay = TIERRA[1] + 90, bx = PANEL[0], by = PANEL[1] - 20;
    const cola = sube, cabeza = baja;
    const x0 = mez(ax, bx, cola), y0 = mez(ay, by, cola), x1 = mez(ax, bx, cabeza), y1 = mez(ay, by, cabeza);
    const al = 1 - tr(t, Tvuelve + 0.3, Tvuelve + 0.85);
    g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round";
    for (const [w, a] of [[30, 0.12], [12, 0.35], [4, 1]]) { g.strokeStyle = `rgba(120,255,110,${a * al})`; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }
    // el pulso que vuelve
    if (t > Tgolpe) { const u = su(tr(t, Tgolpe, Tvuelve + 0.4)); k.brillo(g, mez(bx, ax, u), mez(by, ay, u), 140, "verde", al); }
    g.restore();
  }
  g.restore();
  // las etiquetas, fuera del zoom
  const ea = su(tr(t, Tapolo - 0.1, Tapolo + 0.25));
  if (ea > 0) k.etiqueta(g, 130, 1340, "Apolo 11 · 1969", "220,228,240", ea, 48);
  const ca = su(tr(t, Tcuatro - 0.15, Tcuatro + 0.15));
  if (ca > 0) k.pastilla(g, 400, 740, "3,8 cm", "al año", "255,226,140", ca, 110);
}
