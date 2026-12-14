// PLANTILLA: lyric video «estilo Ansiedad» (plantillas.md). La copia y prepara piezas/lyric/estilo-ansiedad.mjs.
// - El fondo, a color y en su formato, sin recortar: ocupa en el lienzo el rectángulo de fondo/formato.json
//   ({ x, y, w, h }), y el render se recorta luego a ese rectángulo (el video final queda en el formato del fondo).
// - Tal cual (Diosa Remix, «guarda este look para todos los lyrics»): a su velocidad real, claro, sin bajarle el
//   brillo ni el color; si la canción dura más que el video, sigue en ida y vuelta, también a su velocidad.
// - La marca de agua del creador (#piezas/marca-agua.js: «2000 LYRICS» en círculo, girando, arriba a la derecha),
//   salvo "marcaDeAgua": false en guion.json → "lyric". Sin destellos, sin latidos; solo una sombra suave abajo para que se lea la letra.
// - La letra: Sofia Sans Extra Condensed Black (letra/), mayúsculas, blanca, 84 px, al 70 % (dentro de cada letra se
//   ve un poco el video); una sola palabra cada vez, en el centro, cuando se canta, hasta que se canta la siguiente.
// - Al final, la letra se va y la música sigue mientras todo se funde a negro ("funde" en guion.json → "lyric").
import * as k from "#kit";
import { v } from "#voz";
import { loadImage, GlobalFonts, createCanvas } from "@napi-rs/canvas";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { existsSync, readdirSync, readFileSync } from "node:fs";

export const desde = 0;

const raiz = new URL("../../", import.meta.url);
const L = JSON.parse(readFileSync(new URL("guion.json", raiz), "utf8")).lyric || {};
const FUNDE = L.funde ?? v.duracion - 1.2;

// dónde va el video en el lienzo (lo calcula estilo-ansiedad.mjs según su formato)
const R = existsSync(new URL("fondo/formato.json", raiz)) ? JSON.parse(readFileSync(new URL("fondo/formato.json", raiz), "utf8")) : { x: 0, y: 556, w: 1080, h: 806 };
const FX = R.x, FY = R.y, FW = R.w, FH = R.h, CX = FX + FW / 2;

const carpeta = new URL("fondo/f/", raiz);
const cuadros = existsSync(carpeta)
  ? await Promise.all(readdirSync(carpeta).filter((f) => f.endsWith(".jpg")).sort().map((f) => loadImage(new URL(f, carpeta).pathname)))
  : [];
const FPS_FONDO = R.fps ?? 30; // fondo/f: los fotogramas del video, a su velocidad

function fondo(g, t) {
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  if (!cuadros.length) return;
  // tal cual: a su velocidad real; si se acaba antes que la canción, ida y vuelta a la misma velocidad
  // Dile: «más lento, fluido, que no tenga reverso sino que se repita»: fondo/f ya va lento (0,5x, interpolado) y
  // es un bucle sin costura (fundido de 0,6 s del final al principio): se repite siempre hacia delante.
  const q0 = Math.round(t * FPS_FONDO) % cuadros.length;
  g.drawImage(cuadros[q0], FX, FY, FW, FH);
  // Dile: «un poco azulejo y un poco oscuro, solo un poco»: un velo azul multiplicado sobre el fondo
  g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = "#b9c9e8"; g.fillRect(FX, FY, FW, FH); g.restore();
  g.filter = "none";
  // una sombra suave abajo, para que la letra se lea
  const s = g.createLinearGradient(0, FY + FH * 0.55, 0, FY + FH);
  s.addColorStop(0, "rgba(0,0,0,0)"); s.addColorStop(1, "rgba(0,0,0,0.35)");
  g.fillStyle = s; g.fillRect(FX, FY, FW, FH);
}

// --- la letra: gruesa y estrecha, esquinas algo redondeadas (un trazo fino), blanca, sin brillo;
// una sola línea de 3 palabras como mucho, y cada palabra sale cuando se canta, centrada.
GlobalFonts.registerFromPath(new URL("../../../../letra/SofiaSansExtraCondensed-Black.ttf", import.meta.url).pathname, "SofiaXC");
const GRIS = "#ffffff" /* blanca (lo pidió) */, TAM = 84, ESP = 3, Y = FY + FH * 0.62;
const fuente = `${TAM}px SofiaXC`;
const limpia = (s) => s.replace(/[.,:"¡!¿?]/g, "").toUpperCase();

// los trozos: una palabra cada uno
const trozos = [];
for (const f of v.frases) {
  const ws = v.palabras.filter((w) => w.frase === f.n);
  const n = ws.length; // una sola palabra cada vez
  for (let j = 0, i0 = 0; j < n; j++) {
    const c = Math.ceil((ws.length - i0) / (n - j));
    trozos.push({ ps: ws.slice(i0, i0 + c).map((w) => ({ w, texto: limpia(w.texto) })) }); i0 += c;
  }
}
const anchoDe = (g, s) => { let w = 0; for (const ch of s) w += g.measureText(ch).width + ESP; return w - ESP; };
function escribe(g, s, x, y) {
  for (const ch of s) { g.fillText(ch, x, y); g.strokeText(ch, x, y); x += g.measureText(ch).width + ESP; }
}
let colocado = false;
const capa = (() => { const cv = createCanvas(1080, 1920); return { cv, ctx: cv.getContext("2d") }; })();
function coloca(g) {
  g.font = fuente;
  const hueco = g.measureText(" ").width + ESP * 2;
  for (const tr of trozos) {
    for (const p of tr.ps) p.ancho = anchoDe(g, p.texto);
    const total = tr.ps.reduce((s, p) => s + p.ancho, 0) + hueco * (tr.ps.length - 1);
    tr.esc = Math.min(1, (FW * 0.9) / total); // si la línea no cabe en el ancho del video, un poco más chica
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
  g.fillStyle = GRIS; g.strokeStyle = GRIS; g.lineWidth = 2.2; g.lineJoin = "round";
  trozos.forEach((tr, i) => {
    const sig = trozos[i + 1];
    // una palabra cada vez: se queda hasta que se canta la siguiente (o 0,8 s si hay pausa) y se cambia en seco
    const z = sig ? Math.max(tr.inicio + 0.06, Math.min(sig.inicio - 0.06, Math.max(tr.fin + 0.8, tr.inicio + 0.8))) : FUNDE + 0.4;
    if (t < tr.inicio - 0.06 || t > z + 0.06) return;
    const sal = 1 - k.suave(k.tramo(t, z, z + 0.06));
    g.save(); g.translate(CX, Y); g.scale(tr.esc, tr.esc); g.translate(-CX, -Y);
    // centrada siempre en lo que ya ha salido: una palabra sola va en el medio, y la línea se recoloca suave
    const ents = tr.ps.map((p) => k.suave(k.tramo(t, p.w.inicio - 0.06, p.w.inicio)));
    let W = 0;
    tr.ps.forEach((p, j) => { W += ents[j] * (p.ancho + (j ? tr.hueco : 0)); });
    const x0 = CX - W / 2;
    // la letra con transparencia : se dibuja entera en una capa aparte y se pone al 70 %,
    // para que dentro de cada letra se vea un poco el video
    tr.ps.forEach((p, j) => {
      if (t < p.w.inicio - 0.06) return;
      capa.ctx.clearRect(0, 0, 1080, 1920);
      const c = capa.ctx;
      c.font = fuente; c.textAlign = "left"; c.textBaseline = "middle";
      c.fillStyle = GRIS; c.strokeStyle = GRIS; c.lineWidth = 2.2; c.lineJoin = "round";
      c.setTransform(g.getTransform());
      escribe(c, p.texto, x0 + p.rel, Y + 6 * (1 - ents[j]));
      c.resetTransform();
      g.save(); g.resetTransform(); g.globalAlpha = ents[j] * sal; g.drawImage(capa.cv, 0, 0); g.restore();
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
