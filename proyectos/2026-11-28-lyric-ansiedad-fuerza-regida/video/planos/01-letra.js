// Lyric video «Ansiedad» (Fuerza Regida). Pedido del creador para este video:
// - el fondo a color y en su formato (horizontal, sin recortar): ocupa la franja FY..FY+FH del lienzo, y el render
//   final se recorta a esa franja (1080 × 806);
// - sin destellos ni latidos; la letra como la imagen que mandó: Anton, mayúsculas, gris claro, sin brillo,
//   una sola línea de 3 palabras o más.
// El fondo, en bucle de ida y vuelta al 0,75. Al final, la letra se va y la música sigue mientras todo se funde a negro.
import * as k from "#kit";
import { v } from "#voz";
import { loadImage, GlobalFonts } from "@napi-rs/canvas";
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

// --- la letra: Anton (gruesa y estrecha), en mayúsculas, gris claro y sin brillo; una sola línea de 3 palabras o más
GlobalFonts.registerFromPath(new URL("letra/Anton-Regular.ttf", raiz).pathname, "Anton");
const GRIS = "#d4d4d6", TAM0 = 120, MAXW = 960, Y = FY + FH * 0.6;
const limpia = (s) => s.replace(/[.,:"¡!¿?]/g, "").toUpperCase();

// los trozos: cada frase, en grupos de 3 palabras (si sobran 1 o 2, van con el último grupo)
const trozos = [];
for (const f of v.frases) {
  const ws = v.palabras.filter((w) => w.frase === f.n);
  const n = Math.max(1, Math.floor(ws.length / 3));
  for (let j = 0, i0 = 0; j < n; j++) {
    const c = Math.ceil((ws.length - i0) / (n - j));
    const ps = ws.slice(i0, i0 + c); i0 += c;
    trozos.push({ texto: ps.map((w) => limpia(w.texto)).join(" "), inicio: ps[0].inicio, fin: ps[ps.length - 1].fin });
  }
}

function letra(g, t) {
  trozos.forEach((tr, i) => {
    const sig = trozos[i + 1];
    const a = tr.inicio - 0.1;
    const z = sig ? Math.min(sig.inicio - 0.1, Math.max(tr.fin + 0.8, a + 0.8)) : FUNDE + 0.4;
    if (t < a || t > z + 0.15) return;
    const ent = k.suave(k.tramo(t, a, a + 0.12)), sal = 1 - k.suave(k.tramo(t, z, z + 0.15));
    if (ent * sal <= 0) return;
    let tam = TAM0; g.font = `${tam}px Anton`;
    while (g.measureText(tr.texto).width > MAXW && tam > 60) { tam -= 4; g.font = `${tam}px Anton`; }
    g.save();
    g.globalAlpha = ent * sal;
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillStyle = GRIS;
    g.fillText(tr.texto, 540, Y);
    g.restore();
  });
}

export function dibuja(g, t) {
  fondo(g, t);
  if (process.env.SIN_LETRA !== "1") letra(g, t);
  const negro = k.suave(k.tramo(t, FUNDE, v.duracion - 0.05));
  if (negro > 0) { g.fillStyle = `rgba(0,0,0,${negro})`; g.fillRect(0, 0, 1080, 1920); }
}
