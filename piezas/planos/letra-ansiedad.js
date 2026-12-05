// PLANTILLA: lyric video «estilo Ansiedad» (plantillas.md). La copia y prepara piezas/lyric/estilo-ansiedad.mjs.
// - El fondo, a color y en su formato, sin recortar: ocupa en el lienzo el rectángulo de fondo/formato.json
//   ({ x, y, w, h }), y el render se recorta luego a ese rectángulo (el video final queda en el formato del fondo).
// - En bucle de ida y vuelta, lento (al 28 %, "velocidad" en guion.json → "lyric"), en onda: frena y arranca suave en
//   cada extremo, sin tope y sin transparencias; más oscuro y opaco (brillo 0,72, color 0,8). Como en Amanece.
// - La marca de agua del creador (#piezas/marca-agua.js: «2000 LYRICS» en círculo, girando, arriba a la derecha),
//   salvo "marcaDeAgua": false en guion.json → "lyric". Sin destellos, sin latidos; solo una sombra suave abajo para que se lea la letra.
// - La letra: Sofia Sans Extra Condensed Black (letra/), mayúsculas, blanca, sin brillo ni color, 60 px; una sola
//   línea de 3 palabras como mucho, y cada palabra sale cuando se canta, siempre centrada en lo que ya salió.
// - Al final, la letra se va y la música sigue mientras todo se funde a negro ("funde" en guion.json → "lyric").
import * as k from "#kit";
import { v } from "#voz";
import { loadImage, GlobalFonts } from "@napi-rs/canvas";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { existsSync, readdirSync, readFileSync } from "node:fs";

export const desde = 0;

const raiz = new URL("../../", import.meta.url);
const L = JSON.parse(readFileSync(new URL("guion.json", raiz), "utf8")).lyric || {};
const FUNDE = L.funde ?? v.duracion - 1.2;
const VEL = L.velocidad ?? 0.28;

// dónde va el video en el lienzo (lo calcula estilo-ansiedad.mjs según su formato)
const R = existsSync(new URL("fondo/formato.json", raiz)) ? JSON.parse(readFileSync(new URL("fondo/formato.json", raiz), "utf8")) : { x: 0, y: 556, w: 1080, h: 806 };
const FX = R.x, FY = R.y, FW = R.w, FH = R.h, CX = FX + FW / 2;

const carpeta = new URL("fondo/f/", raiz);
const cuadros = existsSync(carpeta)
  ? await Promise.all(readdirSync(carpeta).filter((f) => f.endsWith(".jpg")).sort().map((f) => loadImage(new URL(f, carpeta).pathname)))
  : [];
const FPS_FONDO = R.fps ?? 96; // fondo/f: sin los repetidos y con intermedios (minterpolate), para que no haya imagen doble

function fondo(g, t) {
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  if (!cuadros.length) return;
  // ida y vuelta suave, sin tope ni transparencias (Amanece): el ir y volver sigue una onda (coseno), así que
  // frena y arranca poco a poco en cada extremo; sin mezclar fotogramas (fondo/f ya trae los intermedios).
  const N = cuadros.length, M = Math.max(1, N - 1), pos = t * FPS_FONDO * VEL;
  // "lineal": true → a velocidad real, sin frenar en los extremos (Instagram: un clip de concierto); al acabar, vuelve
  const k = pos % (2 * M), f = L.lineal ? (k <= M ? k : 2 * M - k) : (M / 2) * (1 - Math.cos((Math.PI * pos) / M));
  const q0 = Math.min(M, Math.round(f)); // el más cercano: sin imagen doble
  // más oscuro y más opaco (Amanece): menos brillo y menos color
  g.filter = "brightness(0.72) saturate(0.8)";
  g.drawImage(cuadros[q0], FX, FY, FW, FH);
  g.filter = "none";
  // una sombra suave abajo, para que la letra se lea
  const s = g.createLinearGradient(0, FY + FH * 0.55, 0, FY + FH);
  s.addColorStop(0, "rgba(0,0,0,0)"); s.addColorStop(1, "rgba(0,0,0,0.6)");
  g.fillStyle = s; g.fillRect(FX, FY, FW, FH);
}

// --- la letra: gruesa y estrecha, esquinas algo redondeadas (un trazo fino), blanca, sin brillo;
// una sola línea de 3 palabras como mucho, y cada palabra sale cuando se canta, centrada.
GlobalFonts.registerFromPath(new URL("../../../../letra/SofiaSansExtraCondensed-Black.ttf", import.meta.url).pathname, "SofiaXC");
const GRIS = "#ffffff" /* blanca (lo pidió) */, TAM = 60, ESP = 2, Y = FY + FH * 0.62;
const fuente = `${TAM}px SofiaXC`;
const limpia = (s) => s.replace(/[.,:"¡!¿?]/g, "").toUpperCase();

// los trozos: cada frase, en grupos de 3 palabras como mucho, repartidos por igual
// las marcas o palabras que se nombran (guion.json → "lyric" → "destaca": ["Instagram", "WhatsApp"]): solas, más
// grandes y en rojo cuando se cantan (lo pidió en Instagram, para todos sus videos)
const DESTACA = (L.destaca || []).length ? new RegExp(L.destaca.map((d) => d.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "i") : /$^/, ROJO = "#FF3B30", GRANDE = 1.7;
const trozos = [];
for (const f of v.frases) {
  const todas = v.palabras.filter((w) => w.frase === f.n);
  const reparte = (ws) => {
    const n = Math.max(1, Math.ceil(ws.length / 3)); // como mucho 3 palabras por línea
    for (let j = 0, i0 = 0; j < n; j++) {
      const c = Math.ceil((ws.length - i0) / (n - j));
      trozos.push({ ps: ws.slice(i0, i0 + c).map((w) => ({ w, texto: limpia(w.texto) })) }); i0 += c;
    }
  };
  let run = [];
  for (const w of todas) {
    if (DESTACA.test(w.texto)) {
      if (run.length) reparte(run); run = [];
      trozos.push({ grande: true, ps: [{ w, texto: limpia(w.texto) }] });
    } else run.push(w);
  }
  if (run.length) reparte(run);
}
const anchoDe = (g, s) => { let w = 0; for (const ch of s) w += g.measureText(ch).width + ESP; return w - ESP; };
function escribe(g, s, x, y) {
  for (const ch of s) { g.fillText(ch, x, y); g.strokeText(ch, x, y); x += g.measureText(ch).width + ESP; }
}
let colocado = false;
function coloca(g) {
  g.font = fuente;
  const hueco = g.measureText(" ").width + ESP * 2;
  for (const tr of trozos) {
    for (const p of tr.ps) p.ancho = anchoDe(g, p.texto);
    const total = tr.ps.reduce((s, p) => s + p.ancho, 0) + hueco * (tr.ps.length - 1);
    tr.esc = Math.min(tr.grande ? GRANDE : 1, (FW * 0.9) / total); // si la línea no cabe en el ancho del video, un poco más chica
    let x = 0;
    for (const p of tr.ps) { p.rel = x; x += p.ancho + hueco; }
    tr.hueco = hueco;
    tr.inicio = tr.ps[0].w.inicio; tr.fin = tr.ps[tr.ps.length - 1].w.fin;
  }
  colocado = true;
}

function letra(g, t) {
  if (!colocado) coloca(g);
  g.font = fuente; g.textAlign = "left"; g.textBaseline = "middle";
  g.fillStyle = GRIS; g.strokeStyle = GRIS; g.lineWidth = 1.6; g.lineJoin = "round";
  trozos.forEach((tr, i) => {
    const sig = trozos[i + 1];
    const z = sig ? Math.min(sig.inicio - 0.1, Math.max(tr.fin + 0.8, tr.inicio + 0.8)) : FUNDE + 0.4;
    if (t < tr.inicio - 0.08 || t > z + 0.15) return;
    const sal = 1 - k.suave(k.tramo(t, z, z + 0.15));
    g.save(); const color = tr.grande ? ROJO : GRIS; g.fillStyle = color; g.strokeStyle = color;
    g.translate(CX, Y); g.scale(tr.esc, tr.esc); g.translate(-CX, -Y);
    // centrada siempre en lo que ya ha salido: una palabra sola va en el medio, y la línea se recoloca suave
    const ents = tr.ps.map((p) => k.suave(k.tramo(t, p.w.inicio - 0.06, p.w.inicio + 0.12)));
    let W = 0;
    tr.ps.forEach((p, j) => { W += ents[j] * (p.ancho + (j ? tr.hueco : 0)); });
    const x0 = CX - W / 2;
    tr.ps.forEach((p, j) => {
      if (t < p.w.inicio - 0.06) return;
      g.globalAlpha = ents[j] * sal;
      escribe(g, p.texto, x0 + p.rel, Y + 6 * (1 - ents[j]));
    });
    g.restore();
    g.globalAlpha = 1;
  });
}

export function dibuja(g, t) {
  fondo(g, t);
  if (process.env.SIN_LETRA !== "1") letra(g, t);
  if (L.marcaDeAgua !== false && process.env.SIN_LETRA !== "1") marcaDeAgua(g, { t, zona: R });
  const negro = k.suave(k.tramo(t, FUNDE, v.duracion - 0.05));
  if (negro > 0) { g.fillStyle = `rgba(0,0,0,${negro})`; g.fillRect(0, 0, 1080, 1920); }
}
