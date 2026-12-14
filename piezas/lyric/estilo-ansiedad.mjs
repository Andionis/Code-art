// Lyric video «estilo Ansiedad» (plantillas.md), de principio a fin: prepara el proyecto (canción, letra
// sincronizada, fondo a color en su formato, sin destellos) y hace el borrador o el final ya recortados al formato
// del fondo y con la canción en estéreo.
import { execFileSync, spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { RAIZ, argumentos, ayuda, escribirJson, fallo, ffmpeg, leerJson } from "../../motor/lib/comun.mjs";

ayuda(`
1) Preparar:
node piezas/lyric/estilo-ansiedad.mjs lyric-<nombre> --cancion cancion.mp3 --desde 8 --hasta 56.3 --letra letra.txt
                                     --fondo video.mp4 [--funde 55]
2) Borrador (revisar/<Título> vN (borrador).mp4):
node piezas/lyric/estilo-ansiedad.mjs <proyecto> --borrador [--titulo "Ansiedad"]
3) Final (salida/<carpeta del proyecto>/<salida>):
node piezas/lyric/estilo-ansiedad.mjs <proyecto> --final --salida "Fuerza Regida - Ansiedad (letra).mp4"

--cancion   un mp3 o un video (se usa su audio). --desde/--hasta: el tramo, en segundos de la canción (--desde: donde
            el creador diga que empiece; --hasta: antes de lo que no se quiere, como el cierre de TikTok).
--letra     un .txt, una línea por frase tal cual la escribió; lo que va entre paréntesis (ad-libs) no sale.
--fondo     el video de fondo: a color, en su formato, sin recortar; lento y fluido (0,5x), en bucle hacia delante
            sin costura; el plano le pone un velo azul suave.
--funde     el segundo de la canción en que acaba la última palabra (ahí la letra se va y todo se funde a negro).
`);

const { sueltos, op } = argumentos();
if (!sueltos[0]) fallo("Falta el proyecto.");
const node = (args) => execFileSync("node", args, {
  cwd: RAIZ, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"],
  env: { ...process.env, ...(process.env.HTTPS_PROXY || process.env.https_proxy ? { NODE_USE_ENV_PROXY: "1" } : {}) },
});
const buscar = (p) => [p, join(RAIZ, p), join(RAIZ, "proyectos", p)].find((d) => existsSync(join(d, "guion.json")))
  || (existsSync(join(RAIZ, "proyectos")) && readdirSync(join(RAIZ, "proyectos")).filter((d) => d.endsWith(p) || d.includes(p)).map((d) => join(RAIZ, "proyectos", d)).find((d) => existsSync(join(d, "guion.json"))));

// --- borrador o final: render, recorte al formato del fondo y la canción en estéreo
if (op.borrador || op.final) {
  const dir = buscar(sueltos[0]);
  if (!dir) fallo(`No encuentro el proyecto ${sueltos[0]}.`);
  const R = leerJson(join(dir, "fondo", "formato.json"));
  const recorta = (ent, sal, fps) => {
    ffmpeg(["-i", ent, "-vf", `crop=${R.w}:${R.h}:${R.x}:${R.y}`, "-c:v", "libx264", "-crf", op.final ? "16" : "20", "-preset", op.final ? "slow" : "medium", "-pix_fmt", "yuv420p", "-r", String(fps), "-an", sal]);
    rmSync(ent);
  };
  if (op.borrador) {
    const titulo = op.titulo || leerJson(join(dir, "guion.json")).titulo.replace(/^Lyric video /, "");
    let n = 1;
    while (existsSync(join(dir, "revisar", `${titulo} v${n} (borrador).mp4`))) n++;
    node([join(RAIZ, "motor", "render.mjs"), dir, "--borrador", "--salida", "tmp-ansiedad.mp4", "--sobrescribir"]);
    recorta(join(dir, "revisar", "tmp-ansiedad.mp4"), join(dir, "revisar", "tmp-ansiedad-c.mp4"), 30);
    console.log(node([join(RAIZ, "piezas", "lyric", "preparar.mjs"), dir, "--poner-audio", "revisar/tmp-ansiedad-c.mp4", "--salida", `revisar/${titulo} v${n} (borrador).mp4`]).trim());
  } else {
    if (!op.salida || op.salida === true) fallo("Falta --salida \"Artista - Canción (letra).mp4\".");
    const carpeta = join(RAIZ, "salida", basename(dir));
    mkdirSync(carpeta, { recursive: true });
    node([join(RAIZ, "motor", "render.mjs"), dir, "--salida", "tmp-ansiedad.mp4", "--sobrescribir"]);
    recorta(join(carpeta, "tmp-ansiedad.mp4"), join(carpeta, "tmp-ansiedad-c.mp4"), 60);
    console.log(node([join(RAIZ, "piezas", "lyric", "preparar.mjs"), dir, "--poner-audio", `../../salida/${basename(dir)}/tmp-ansiedad-c.mp4`, "--salida", `../../salida/${basename(dir)}/${op.salida}`]).trim());
  }
  process.exit(0);
}

// --- preparar
for (const k of ["cancion", "desde", "hasta", "letra", "fondo"]) if (!op[k] || op[k] === true) fallo(`Falta --${k}.`);
const args = [join(RAIZ, "piezas", "lyric", "preparar.mjs"), sueltos[0], "--cancion", op.cancion, "--desde", op.desde, "--hasta", op.hasta, "--letra", op.letra, "--sin-marca", "--color"];
if (op.funde) args.push("--funde", op.funde);
const salida = node(args);
const lineas = salida.trim().split(/\r?\n/);
const dir = lineas[0].trim();
if (!existsSync(join(dir, "guion.json"))) fallo(`preparar.mjs no dejó el proyecto:\n${salida}`);

// sin latidos
if (existsSync(join(dir, "audio", "golpes.json"))) renameSync(join(dir, "audio", "golpes.json"), join(dir, "audio", "golpes-sin-usar.json"));

// el plano y el guion
for (const f of readdirSync(join(dir, "video", "planos"))) rmSync(join(dir, "video", "planos", f));
copyFileSync(join(RAIZ, "piezas", "planos", "letra-ansiedad.js"), join(dir, "video", "planos", "01-letra.js"));
const guion = leerJson(join(dir, "guion.json"));
guion.lyric = { ...guion.lyric, bn: false, marca: false };
escribirJson(join(dir, "guion.json"), guion);

// el fondo: a color, en su formato, sin recortar (cabe entero en 1080 × 1920), tal cual (Diosa Remix)
const ext = (op.fondo.match(/\.[a-z0-9]+$/i) || [".mp4"])[0];
copyFileSync(op.fondo, join(dir, "fondo", "original" + ext));
const prueba = join(dir, "fondo", "prueba.png");
ffmpeg(["-i", op.fondo, "-frames:v", "1", prueba]); // ffmpeg ya aplica el giro del video
const dims = execFileSync("ffprobe", ["-v", "error", "-select_streams", "v", "-show_entries", "stream=width,height", "-of", "csv=p=0", prueba], { encoding: "utf8" }).trim().split(",").map(Number);
rmSync(prueba);
const par = (x) => 2 * Math.round(x / 2);
const a = dims[0] / dims[1];
const w = a >= 1080 / 1920 ? 1080 : par(1920 * a), h = a >= 1080 / 1920 ? par(1080 / a) : 1920;
const R = { x: par((1080 - w) / 2), y: par((1920 - h) / 2), w, h };
const cf = join(dir, "fondo", "f");
rmSync(cf, { recursive: true, force: true }); mkdirSync(cf, { recursive: true });
const [fn, fd] = execFileSync("ffprobe", ["-v", "error", "-select_streams", "v", "-show_entries", "stream=r_frame_rate", "-of", "csv=p=0", op.fondo], { encoding: "utf8" }).trim().split("/").map(Number);
// los fotogramas distintos por segundo (una grabación de pantalla repite fotogramas: se quitan antes de ralentizar)
const durF = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", op.fondo], { encoding: "utf8" }).trim()) || 1;
const unicos = spawnSync("ffmpeg", ["-hide_banner", "-i", op.fondo, "-vf", "mpdecimate", "-f", "null", "-"], { encoding: "utf8", maxBuffer: 1 << 26 }).stderr || "";
const nU = Number([...unicos.matchAll(/frame=\s*(\d+)/g)].pop()?.[1] || 0);
const FPSF = Math.max(12, Math.min(60, Math.round(nU / durF) || Math.round(fn / (fd || 1)) || 30));
// Dile («guárdalo para todos mis lyrics»): lento y fluido (0,5x, interpolado a 30 fps) y en bucle hacia delante sin
// costura: el final se funde 0,6 s con el principio (sin reversa ni negro). Solo lo que haga falta del video.
const lento = join(dir, "fondo", "lento.mp4"), bucle = join(dir, "fondo", "bucle.mp4");
const dura = Math.min(Number(op.hasta) - Number(op.desde) + 1, 300);
ffmpeg(["-i", op.fondo, "-t", String(dura / 2 + 0.5), "-vf", `mpdecimate,setpts=N/${FPSF}/TB,fps=${FPSF},setpts=2*PTS,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,scale=${w}:${h}`, "-an", "-c:v", "libx264", "-crf", "12", lento]);
const L = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", lento], { encoding: "utf8" }).trim());
const XF = Math.min(0.6, L / 4);
ffmpeg(["-i", lento, "-filter_complex", `[0]trim=start=${XF},setpts=PTS-STARTPTS[a];[0]trim=end=${XF},setpts=PTS-STARTPTS[b];[a][b]xfade=transition=fade:duration=${XF}:offset=${(L - 2 * XF).toFixed(3)},fps=30`, "-c:v", "libx264", "-crf", "12", bucle]);
ffmpeg(["-i", bucle, "-q:v", "2", join(cf, "f%04d.jpg")]);
rmSync(lento); rmSync(bucle);
writeFileSync(join(dir, "fondo", "formato.json"), JSON.stringify({ ...R, fps: 30 }) + "\n");

// sin destellos: los fotogramas casi blancos que trae el video (un corte con flash) se cambian por el de antes
const est = execFileSync("ffmpeg", ["-hide_banner", "-i", join(cf, "f%04d.jpg"), "-vf", "signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-", "-f", "null", "-"], { encoding: "utf8", maxBuffer: 1 << 26, stdio: ["ignore", "pipe", "ignore"] });
const luz = [...est.matchAll(/YAVG=([\d.]+)/g)].map((m) => Number(m[1]));
const fotos = readdirSync(cf).filter((f) => f.endsWith(".jpg")).sort();
let quitados = 0;
for (let i = 0; i < luz.length && i < fotos.length; i++) {
  const vec = [luz[i - 1], luz[i + 1]].filter((x) => x !== undefined);
  const base = vec.length ? Math.min(...vec) : luz[i];
  if (luz[i] > 150 && luz[i] - base > 80) {
    const otro = fotos[i > 0 ? i - 1 : i + 1];
    copyFileSync(join(cf, otro), join(cf, fotos[i])); quitados++;
  }
}

console.log(dir);
console.log(lineas.slice(1).join("\n"));
console.log(`Fondo: ${fotos.length} fotogramas, ${w} × ${h} (formato del video final)${quitados ? `, ${quitados} destello(s) quitado(s)` : ""}.`);
console.log(`Ahora: ver.mjs para mirar y node piezas/lyric/estilo-ansiedad.mjs ${basename(dir)} --borrador`);
