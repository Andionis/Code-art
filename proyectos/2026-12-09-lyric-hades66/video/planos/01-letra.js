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
import { isMainThread, workerData } from "node:worker_threads";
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
// los fotogramas: cada hilo del render abre solo los que va a usar (701 abiertos de golpe no caben en memoria)
const FPS_FONDO = R.fps ?? 96;
const nombres = existsSync(carpeta) ? readdirSync(carpeta).filter((f) => f.endsWith(".jpg")).sort() : [];
function indice(t) {
  const N = nombres.length, M = Math.max(1, N - 1), pos = t * FPS_FONDO * VEL;
  const f = L.normal ? (Math.floor(pos / M) % 2 ? M - (pos % M) : pos % M) : (M / 2) * (1 - Math.cos((Math.PI * pos) / M));
  return Math.min(M, Math.round(f));
}
const cuadros = [];
if (nombres.length) {
  const tramo = !isMainThread && workerData && workerData.fps ? [workerData.primero, workerData.ultimo, workerData.fps] : null;
  const usa = new Set();
  if (tramo) for (let f = tramo[0]; f < tramo[1]; f++) usa.add(indice(f / tramo[2]));
  else if (!/render\.mjs$/.test(process.argv[1] || "")) for (let q = 0; q < nombres.length; q++) usa.add(q); // ver.mjs: todos; render: solo sus hilos
  await Promise.all([...usa].map(async (q) => { cuadros[q] = await loadImage(new URL(nombres[q], carpeta).pathname); }));
}

function fondo(g, t) {
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  const q0 = indice(t);
  if (!cuadros[q0]) return;
  // a su velocidad (lo pidió en Hades66: «al video no le cambies la velocidad»): seguido, sin onda (indice())
  // más oscuro y más opaco (Amanece): menos brillo y menos color
  g.filter = "brightness(0.72) saturate(0.8)";
  // recortado al formato que pidió (1080 × 848): se dibuja entero, centrado, y el render se recorta a R
  g.drawImage(cuadros[q0], FX, R.iy ?? FY, FW, R.ih ?? FH);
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
const limpia = (s) => s.replace(/(?<!\d):|:(?!\d)/g, "").replace(/[.,"¡!¿?]/g, "").toUpperCase();

// los trozos (Hades66, lo pidió): «Oye» del inicio solo, grande y en rojo; luego cada frase en grupos de hasta
// 6 palabras, en dos líneas (3 y 3 como mucho), y detrás el mismo trozo más grande y desvanecido.
const ROJO = "#FF3B30", TAM_OYE = 170, TAM_FONDO = 150, ALFA_FONDO = 0.13, ENTRE = 74;
const trozos = [];
for (const f of v.frases) {
  let ws = v.palabras.filter((w) => w.frase === f.n);
  if (!trozos.length && ws.length && limpia(ws[0].texto) === "OYE") {
    trozos.push({ oye: true, lineas: [[{ w: ws[0], texto: "OYE" }]] }); ws = ws.slice(1);
  }
  const n = Math.max(1, Math.ceil(ws.length / 6));
  for (let j = 0, i0 = 0; j < n; j++) {
    const c = Math.ceil((ws.length - i0) / (n - j));
    const ps = ws.slice(i0, i0 + c).map((w) => ({ w, texto: limpia(w.texto) })); i0 += c;
    const a = Math.ceil(ps.length / 2);
    trozos.push({ lineas: ps.length > 3 ? [ps.slice(0, a), ps.slice(a)] : [ps] });
  }
}
const anchoDe = (g, s) => { let w = 0; for (const ch of s) w += g.measureText(ch).width + ESP; return w - ESP; };
function escribe(g, s, x, y) {
  for (const ch of s) { g.fillText(ch, x, y); g.strokeText(ch, x, y); x += g.measureText(ch).width + ESP; }
}
let colocado = false;
function coloca(g) {
  for (const tr of trozos) {
    g.font = tr.oye ? `${TAM_OYE}px SofiaXC` : fuente;
    const hueco = g.measureText(" ").width + ESP * 2;
    tr.hueco = hueco;
    let mayor = 0;
    for (const ln of tr.lineas) {
      let x = 0;
      for (const p of ln) { p.ancho = anchoDe(g, p.texto); p.rel = x; x += p.ancho + hueco; }
      mayor = Math.max(mayor, x - hueco);
    }
    tr.esc = Math.min(1, (FW * 0.9) / mayor);
    const todas = tr.lineas.flat();
    tr.inicio = todas[0].w.inicio; tr.fin = todas[todas.length - 1].w.fin;
    // detrás: el mismo trozo, más grande y desvanecido, en sus líneas
    g.font = `${TAM_FONDO}px SofiaXC`;
    tr.grande = tr.lineas.map((ln) => ln.map((p) => p.texto).join(" "));
    tr.escG = Math.min(1, (FW * 0.98) / Math.max(...tr.grande.map((s) => anchoDe(g, s))));
  }
  colocado = true;
}

function letra(g, t) {
  if (!colocado) coloca(g);
  g.textAlign = "left"; g.textBaseline = "middle"; g.lineJoin = "round";
  trozos.forEach((tr, i) => {
    const sig = trozos[i + 1];
    const z = sig ? Math.min(sig.inicio - 0.1, Math.max(tr.fin + 0.8, tr.inicio + 0.8)) : FUNDE + 0.4;
    if (t < tr.inicio - 0.08 || t > z + 0.15) return;
    const sal = 1 - k.suave(k.tramo(t, z, z + 0.15));
    const col = tr.oye ? ROJO : GRIS;
    // detrás, grande y desvanecido (no en el «Oye», que ya va solo y grande)
    if (!tr.oye) {
      const ent = k.suave(k.tramo(t, tr.inicio - 0.05, tr.inicio + 0.35));
      g.save(); g.font = `${TAM_FONDO}px SofiaXC`; g.textAlign = "center";
      g.fillStyle = "#ffffff"; g.globalAlpha = ALFA_FONDO * ent * sal;
      const altoG = TAM_FONDO * 0.95 * tr.escG, n = tr.grande.length;
      tr.grande.forEach((s, j) => {
        const y = Y + (j - (n - 1) / 2) * altoG;
        g.save(); g.translate(CX, y); g.scale(tr.escG * (1.04 - 0.04 * ent), tr.escG * (1.04 - 0.04 * ent));
        g.fillText(s, 0, 0); g.restore();
      });
      g.restore(); g.textAlign = "left";
    }
    g.font = tr.oye ? `${TAM_OYE}px SofiaXC` : fuente;
    g.fillStyle = col; g.strokeStyle = col; g.lineWidth = 1.6;
    const n = tr.lineas.length;
    tr.lineas.forEach((ln, li) => {
      const y = Y + (li - (n - 1) / 2) * ENTRE;
      g.save(); g.translate(CX, y); g.scale(tr.esc, tr.esc); g.translate(-CX, -y);
      // cada línea, centrada siempre en lo que ya ha salido
      const ents = ln.map((p) => k.suave(k.tramo(t, p.w.inicio - 0.06, p.w.inicio + 0.12)));
      let W = 0;
      ln.forEach((p, j) => { W += ents[j] * (p.ancho + (j ? tr.hueco : 0)); });
      const x0 = CX - W / 2;
      ln.forEach((p, j) => {
        if (t < p.w.inicio - 0.06) return;
        g.globalAlpha = ents[j] * sal;
        escribe(g, p.texto, x0 + p.rel, y + 6 * (1 - ents[j]));
      });
      g.restore();
    });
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
