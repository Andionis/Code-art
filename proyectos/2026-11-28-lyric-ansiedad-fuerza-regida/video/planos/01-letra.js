// Lyric video «Ansiedad» (Fuerza Regida). Pedido del creador para este video:
// - el fondo a color y en su formato (horizontal, sin recortar): ocupa la franja FY..FY+FH del lienzo, y el render
//   final se recorta a esa franja (1080 × 806);
// - sin destellos ni latidos; la letra en blanco, sin color, con otro estilo: minúsculas, Figtree Medium, espaciada,
//   una palabra por pantalla que entra subiendo y se desvanece.
// El fondo, en bucle de ida y vuelta al 0,75. Al final, la letra se va y la música sigue mientras todo se funde a negro.
import * as k from "#kit";
import { v } from "#voz";
import { loadImage } from "@napi-rs/canvas";
import { existsSync, readdirSync, readFileSync } from "node:fs";

export const desde = 0;

const raiz = new URL("../../", import.meta.url);
const L = JSON.parse(readFileSync(new URL("guion.json", raiz), "utf8")).lyric || {};
const FUNDE = L.funde ?? v.duracion - 1.2;
const VEL = L.velocidad ?? 0.75;

// la franja del video (su formato original, 1566 × 1170 → 1080 × 806)
export const FW = 1080, FH = 806, FY = 556;

const carpeta = new URL("fondo/f/", raiz);
const cuadros = existsSync(carpeta)
  ? await Promise.all(readdirSync(carpeta).filter((f) => f.endsWith(".jpg")).sort().map((f) => loadImage(new URL(f, carpeta).pathname)))
  : [];
const FPS_FONDO = 30;

function fondo(g, t) {
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  if (!cuadros.length) return;
  // ida y vuelta, más lento; entre dos fotogramas, mezclados para que no dé tirones
  const N = cuadros.length, per = Math.max(1, 2 * (N - 1)), pos = t * FPS_FONDO * VEL;
  const idx = (q) => { q = ((q % per) + per) % per; return q < N ? q : per - q; };
  const q0 = Math.floor(pos), fr = pos - q0;
  g.drawImage(cuadros[idx(q0)], 0, FY, FW, FH);
  if (fr > 0.01) { g.globalAlpha = fr; g.drawImage(cuadros[idx(q0 + 1)], 0, FY, FW, FH); g.globalAlpha = 1; }
  // una sombra suave abajo, para que la letra se lea
  const s = g.createLinearGradient(0, FY + FH * 0.55, 0, FY + FH);
  s.addColorStop(0, "rgba(0,0,0,0)"); s.addColorStop(1, "rgba(0,0,0,0.55)");
  g.fillStyle = s; g.fillRect(0, FY, FW, FH);
}

// --- la letra: una palabra por pantalla, en minúsculas, blanca
const TAM = 64, Y = FY + FH - 150;
const fuente = `500 ${TAM}px Figtree`;
const ESP = 6; // espacio entre letras

function anchoCon(g, s) {
  let w = 0;
  for (const c of s) w += g.measureText(c).width + ESP;
  return w - ESP;
}
function escribe(g, s, x, y) {
  let cx = x - anchoCon(g, s) / 2;
  for (const c of s) { g.fillText(c, cx, y); cx += g.measureText(c).width + ESP; }
}

const palabras = v.palabras.map((w) => ({ w, texto: w.texto.replace(/[.,:"]/g, "").toLowerCase() }));

function letra(g, t) {
  g.font = fuente; g.textAlign = "left"; g.textBaseline = "alphabetic";
  palabras.forEach((p, i) => {
    const sig = palabras[i + 1];
    const a = p.w.inicio - 0.08;
    // se queda hasta la siguiente palabra (o, si hay un silencio largo, hasta 0,6 s después de cantarla)
    const z = sig ? Math.min(sig.w.inicio - 0.08, Math.max(p.w.fin + 0.6, a + 0.5)) : FUNDE + 0.6;
    if (t < a || t > z + 0.18) return;
    const ent = k.suave(k.tramo(t, a, a + 0.22));
    const sal = 1 - k.suave(k.tramo(t, z, z + 0.18));
    const al = ent * sal;
    if (al <= 0) return;
    g.save();
    g.globalAlpha = al;
    g.shadowColor = "rgba(0,0,0,0.75)"; g.shadowBlur = 14; g.shadowOffsetY = 3;
    g.fillStyle = "#ffffff";
    escribe(g, p.texto, 540, Y + 18 * (1 - ent));
    g.restore();
  });
}

export function dibuja(g, t) {
  fondo(g, t);
  if (process.env.SIN_LETRA !== "1") letra(g, t);
  const negro = k.suave(k.tramo(t, FUNDE, v.duracion - 0.05));
  if (negro > 0) { g.fillStyle = `rgba(0,0,0,${negro})`; g.fillRect(0, 0, 1080, 1920); }
}
