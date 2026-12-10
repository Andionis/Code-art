// Dentro de la sopa: un líquido rojo anaranjado lleno de moléculas de agua, con una molécula protagonista en medio.
// Lo usan el plano del agua (frases 5-7), el del calor (frase 8) y el del baile (frase 12).
import * as k from "#kit";
import { molecula, ONDA } from "./mundo.js";

const { azar, F } = k;
export const HEROE = [0.15, -0.2, -10];
const az = azar(3131);
export const MOLS = Array.from({ length: 90 }, (_, i) => ({
  p: i === 0 ? HEROE : [(az() - 0.5) * 12, (az() - 0.5) * 20, -2 - az() * 26],
  a: az() * 6.2832, gira: (az() - 0.5) * 0.8, f: az() * 6.28, f2: az() * 6.28, rnd: az(),
}));
const BRUMA = k.tenir(k.ruido(256, 41, 3, 3, "manchas"), "rgb(255,150,90)");

// El fondo del líquido: rojo anaranjado, más claro arriba (de donde viene la luz), con la luz que se mueve.
export function liquido(g, t, calor = 0) {
  const bg = g.createLinearGradient(0, 0, 0, 1920);
  bg.addColorStop(0, k.mezColor("#c2461c", "#ff7a2a", calor)); bg.addColorStop(0.5, k.mezColor("#7a1e0c", "#b8320e", calor)); bg.addColorStop(1, "#2e0804");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "screen"; g.globalAlpha = 0.16;
  g.drawImage(k.causticas, -300 + 40 * Math.sin(t * 0.4), -300 - 5 * t, 1700, 2700);
  g.globalAlpha = 0.25; g.drawImage(BRUMA, -400 + 20 * Math.sin(t * 0.3), -200, 1900, 2300);
  g.restore();
  g.save(); g.globalCompositeOperation = "lighter"; k.rayos(g, t, 1500, 0.35, 6, "255,200,150"); g.restore();
}

// Las moléculas. o: { cam, ang(m, i, t) → hacia dónde apuntan, mas, menos (carga de todas), masH, menosH (carga de la
// protagonista), calor, tiembla (0-1: cuánto se agitan y chocan) }
export function moleculas(g, t, o) {
  const { cam } = o, cosas = [];
  MOLS.forEach((m, i) => {
    const tb = o.tiembla || 0;
    const X = [m.p[0] + tb * 0.22 * Math.sin(t * 9 + m.f), m.p[1] + tb * 0.22 * Math.sin(t * 7.3 + m.f2), m.p[2] + tb * 0.15 * Math.sin(t * 8.1 + m.f * 2)];
    const P = k.proyecta(cam, X);
    if (!P || P.z < 0.6) return;
    const r = (F * 0.45) / P.z;
    if (P.x < -r * 3 || P.x > 1080 + r * 3 || P.y < -r * 3 || P.y > 1920 + r * 3) return;
    const lejos = Math.min(1, Math.max(0, (P.z - 6) / 18));
    const heroe = i === 0;
    cosas.push({ z: P.z, dibuja: () => {
      molecula(g, P.x, P.y, r, o.ang(m, i, t), {
        mas: heroe ? o.masH ?? o.mas : o.mas, menos: heroe ? o.menosH ?? o.menos : o.menos,
        calor: o.calor || 0, al: 1 - 0.85 * lejos,
      });
      // la bruma del líquido sobre lo lejano
      if (lejos > 0.05) { g.save(); g.globalAlpha *= 0.6 * lejos; g.fillStyle = "rgb(140,40,16)"; g.beginPath(); g.arc(P.x, P.y, r * 1.25, 0, 6.2832); g.fill(); g.restore(); }
    } });
  });
  k.deLejosACerca(cosas);
}

// Las ondas que pasan por el líquido: líneas cian onduladas, de lado a lado; dir: +1 hacia la derecha, -1 a la izquierda.
export function ondasLiquido(g, t, al, rapido = 0) {
  if (al <= 0) return;
  g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round";
  for (let i = 0; i < 7; i++) {
    const y0 = 560 + i * 170, fase = t * (6 + 30 * rapido) + i * 1.7;
    g.strokeStyle = `rgba(${ONDA},${0.22 * al})`; g.lineWidth = 16;
    g.beginPath();
    for (let x = -20; x <= 1100; x += 20) { const y = y0 + Math.sin(x * 0.012 - fase) * 34; x === -20 ? g.moveTo(x, y) : g.lineTo(x, y); }
    g.stroke();
    g.strokeStyle = `rgba(220,250,255,${0.35 * al})`; g.lineWidth = 3; g.stroke();
  }
  g.restore();
}
