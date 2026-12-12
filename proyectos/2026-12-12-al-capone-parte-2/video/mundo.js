// Lo que comparten los planos de Al Capone: el mismo Capone (siempre el mismo dibujo), la calle de Chicago bajo la
// lluvia (3D, con la cámara del kit), los autos de los años 20, la lluvia, el rótulo «PARTE N» y el acabado de
// película (viñeta, grano y tono sepia). Ilustración 2D noir: tinta, sepia y un acento de color por sitio.
import * as k from "#kit";
import { GlobalFonts } from "@napi-rs/canvas";

const { azar, suave: su, tramo: tr, mez } = k;

// ---------------------------------------------------------------- la letra de época (se registra al usarla)
let fuenteLista = false;
export function fuente() {
  if (fuenteLista) return;
  GlobalFonts.registerFromPath(new URL("../../../letra/SofiaSansExtraCondensed-Black.ttf", import.meta.url).pathname, "SofiaXC");
  fuenteLista = true;
}

// ---------------------------------------------------------------- el acabado de película
// Viñeta, un poco de grano que cambia con t, y un velo arriba para el subtítulo (al).
export function acabado(g, t, { vineta = 0.75, grano = 0.07, velo = 0.45 } = {}) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
  const vg = g.createRadialGradient(540, 980, 430, 540, 980, 1250);
  vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, `rgba(0,0,0,${vineta})`);
  g.fillStyle = vg; g.fillRect(0, 0, 1080, 1920);
  if (velo > 0) {
    const vv = g.createLinearGradient(0, 150, 0, 720);
    vv.addColorStop(0, `rgba(5,4,3,${velo})`); vv.addColorStop(0.6, `rgba(5,4,3,${velo * 0.6})`); vv.addColorStop(1, "rgba(5,4,3,0)");
    g.fillStyle = vv; g.fillRect(0, 0, 1080, 720);
  }
  // grano: la textura fina del kit, movida a saltos de 1/12 s (como película)
  const f = Math.floor(t * 12), az = azar(1000 + f);
  g.globalCompositeOperation = "overlay"; g.globalAlpha = grano;
  g.drawImage(k.red, -az() * 300, -az() * 300, 1500, 2400);
  g.restore();
}

// ---------------------------------------------------------------- la lluvia
const azL = azar(77);
const GOTAS = Array.from({ length: 260 }, () => ({ x: azL() * 1300 - 110, y: azL() * 2100, l: 40 + azL() * 90, v: 2400 + azL() * 1400, a: 0.12 + azL() * 0.28, w: 1 + azL() * 2 }));
export function lluvia(g, t, al = 1, viento = 0.22) {
  if (al <= 0.01) return;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.lineCap = "round";
  for (const d of GOTAS) {
    const y = ((d.y + t * d.v) % 2200) - 140, x = d.x + (y * viento) % 1300;
    g.strokeStyle = `rgba(200,215,230,${d.a * al})`; g.lineWidth = d.w;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + d.l * viento, y + d.l); g.stroke();
  }
  g.restore();
}

// ---------------------------------------------------------------- la calle de Chicago (3D)
// La calle va a lo largo de z (de 0 a 420 m), x de -6 a 6; el suelo en y = 0. Edificios a los lados, farolas, la
// barbería (con su poste) y los autos. cam: una cámara del kit (k.mira / k.ruta).
const azE = azar(31);
const EDIF = [];
for (const lado of [-1, 1]) {
  let z = -10;
  while (z < 430) {
    const w = 9 + azE() * 12, h = 14 + azE() * 34, retro = azE() * 2;
    const tono = ["58,44,36", "72,52,40", "46,40,38", "80,62,46", "52,46,52"][Math.floor(azE() * 5)];
    const vent = [];
    const cols = Math.max(2, Math.floor(w / 3.2)), filas = Math.floor((h - 5) / 3.6);
    for (let r = 0; r < filas; r++) for (let c = 0; c < cols; c++) {
      const on = azE() < 0.32;
      vent.push({ u: (c + 0.5) / cols, y: 5 + r * 3.6, on, cal: azE(), par: azE() * 6 });
    }
    EDIF.push({ lado, z0: z, z1: z + w, h, x: lado * (9.5 + retro), tono, vent, cols });
    z += w + 0.4;
  }
}
const FAROLAS = [];
for (let z = 6; z < 420; z += 16) for (const lado of [-1, 1]) FAROLAS.push({ x: lado * 6.6, z: z + (lado > 0 ? 8 : 0) });
export const BARBERIA = { x: -9.3, z: 26 };   // el poste de barbero, a la izquierda, en la primera manzana

// Un polígono de puntos del mundo; devuelve false si alguno queda detrás.
function poli(g, cam, pts) {
  const P = pts.map((p) => k.proyecta(cam, p));
  if (P.some((p) => !p)) return false;
  g.beginPath(); g.moveTo(P[0].x, P[0].y); for (let i = 1; i < P.length; i++) g.lineTo(P[i].x, P[i].y); g.closePath();
  return P;
}

// El cielo de tormenta y el resplandor de la ciudad. rayo: 0..1 (el relámpago lo aclara todo).
export function cielo(g, rayo = 0) {
  const bg = g.createLinearGradient(0, 0, 0, 1920);
  bg.addColorStop(0, k.mezColor("#0b0f16", "#9fb2c8", rayo * 0.8)); bg.addColorStop(0.45, k.mezColor("#1d2230", "#c9d6e6", rayo * 0.7));
  bg.addColorStop(0.62, k.mezColor("#4a3a30", "#e8e0d0", rayo * 0.5)); bg.addColorStop(1, "#0d0a08");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "screen"; g.globalAlpha = 0.1; g.drawImage(k.manchas, -300, -200, 1700, 1500); g.restore();
}

// La calle entera. op: { rayo, autos: [{ z, x, dir, faros }], barberia: 0..1 (brillo del poste) }
export function calle(g, cam, t, op = {}) {
  const rayo = op.rayo || 0;
  cielo(g, rayo);
  const cosas = [];
  // el suelo mojado
  const suelo = poli(g, cam, [[-60, 0, cam.p[2] + 1], [60, 0, cam.p[2] + 1], [60, 0, 600], [-60, 0, 600]]);
  if (suelo) {
    const top = Math.min(...suelo.map((p) => p.y));
    const sg = g.createLinearGradient(0, top, 0, 1920);
    sg.addColorStop(0, "#2a2420"); sg.addColorStop(0.25, "#15110f"); sg.addColorStop(1, "#060505");
    g.fillStyle = sg; g.fill();
    g.save(); g.clip(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.5; g.drawImage(k.red, 0, top, 1080, 1920 - top + 10); g.restore();
  }
  // las aceras
  for (const lado of [-1, 1]) {
    const a = poli(g, cam, [[lado * 6, 0.18, cam.p[2] + 1], [lado * 9.6, 0.18, cam.p[2] + 1], [lado * 9.6, 0.18, 600], [lado * 6, 0.18, 600]]);
    if (a) { g.fillStyle = "#1d1916"; g.fill(); }
  }
  // edificios
  for (const e of EDIF) {
    const zc = (e.z0 + e.z1) / 2;
    if (zc < cam.p[2] - 15 || zc > cam.p[2] + 420) continue;
    cosas.push({ z: zc - cam.p[2] + 6, dibuja: () => edificio(g, cam, e, t, rayo) });
  }
  // farolas
  for (const f of FAROLAS) {
    if (f.z < cam.p[2] - 3 || f.z > cam.p[2] + 260) continue;
    cosas.push({ z: f.z - cam.p[2], dibuja: () => farola(g, cam, f, t) });
  }
  // el poste de barbero
  cosas.push({ z: BARBERIA.z - cam.p[2] + 0.5, dibuja: () => posteBarbero(g, cam, BARBERIA, t, op.barberia || 0) });
  // los autos
  for (const a of op.autos || []) cosas.push({ z: a.z - cam.p[2], dibuja: () => auto3D(g, cam, a, t) });
  for (const x of op.extra || []) cosas.push({ z: x.z - cam.p[2], dibuja: x.dibuja });
  // la niebla del fondo
  cosas.push({ z: 1e5, dibuja: () => {
    const h = k.proyecta(cam, [0, 0, cam.p[2] + 400]);
    if (!h) return;
    const ng = g.createLinearGradient(0, h.y - 500, 0, h.y + 120);
    ng.addColorStop(0, "rgba(70,60,52,0)"); ng.addColorStop(0.75, "rgba(110,92,74,0.55)"); ng.addColorStop(1, "rgba(60,50,42,0)");
    g.fillStyle = ng; g.fillRect(0, h.y - 500, 1080, 620);
  } });
  k.deLejosACerca(cosas);
}

function edificio(g, cam, e, t, rayo) {
  const xF = e.x - e.lado * 0.0, dentro = e.x; // fachada en x = e.x
  const P = poli(g, cam, [[dentro, 0, e.z0], [dentro, e.h, e.z0], [dentro, e.h, e.z1], [dentro, 0, e.z1]]);
  if (!P) return;
  const xs = P.map((p) => p.x), x0 = Math.min(...xs), x1 = Math.max(...xs);
  const fg = g.createLinearGradient(x0, 0, x1, 0);
  const base = e.tono, osc = k.mezRgb(base, "0,0,0", 0.55), cla = k.mezRgb(base, "255,220,180", 0.12 + rayo * 0.4);
  if (e.lado < 0) { fg.addColorStop(0, `rgb(${osc})`); fg.addColorStop(1, `rgb(${cla})`); } else { fg.addColorStop(0, `rgb(${cla})`); fg.addColorStop(1, `rgb(${osc})`); }
  g.fillStyle = fg; g.fill();
  // ladrillo / piedra
  g.save(); g.clip(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.35;
  const ys = P.map((p) => p.y), y0 = Math.min(...ys), y1 = Math.max(...ys);
  g.drawImage(k.red2, x0, y0, Math.max(4, x1 - x0), Math.max(4, y1 - y0)); g.restore();
  // la cornisa
  const c = poli(g, cam, [[dentro, e.h, e.z0], [dentro - e.lado * 0.6, e.h + 0.6, e.z0], [dentro - e.lado * 0.6, e.h + 0.6, e.z1], [dentro, e.h, e.z1]]);
  if (c) { g.fillStyle = `rgb(${k.mezRgb(base, "0,0,0", 0.3)})`; g.fill(); }
  // ventanas
  const dz = e.z1 - e.z0;
  for (const w of e.vent) {
    const z = e.z0 + w.u * dz;
    const q = poli(g, cam, [[dentro - e.lado * 0.05, w.y, z - 0.6], [dentro - e.lado * 0.05, w.y + 1.9, z - 0.6], [dentro - e.lado * 0.05, w.y + 1.9, z + 0.6], [dentro - e.lado * 0.05, w.y, z + 0.6]]);
    if (!q) continue;
    if (w.on) {
      const parp = 0.85 + 0.15 * Math.sin(t * 1.3 + w.par);
      g.fillStyle = `rgba(${k.mezRgb("255,170,80", "255,220,150", w.cal)},${0.9 * parp})`; g.fill();
    } else { g.fillStyle = `rgba(12,12,16,${0.85 - rayo * 0.3})`; g.fill(); }
  }
  // la planta baja: escaparate con luz cálida
  const s = poli(g, cam, [[dentro - e.lado * 0.05, 0.6, e.z0 + 1], [dentro - e.lado * 0.05, 3.6, e.z0 + 1], [dentro - e.lado * 0.05, 3.6, e.z1 - 1], [dentro - e.lado * 0.05, 0.6, e.z1 - 1]]);
  if (s) { g.fillStyle = e.vent.length % 3 ? "rgba(210,140,70,0.55)" : "rgba(20,16,14,0.9)"; g.fill(); }
}

function farola(g, cam, f, t) {
  const pie = k.proyecta(cam, [f.x, 0.18, f.z]), cab = k.proyecta(cam, [f.x, 5.2, f.z]);
  if (!pie || !cab) return;
  const w = Math.max(1.5, k.F * 0.09 / pie.z);
  g.strokeStyle = "#0c0b0a"; g.lineWidth = w; g.beginPath(); g.moveTo(pie.x, pie.y); g.lineTo(cab.x, cab.y); g.stroke();
  const r = k.F * 0.28 / cab.z;
  g.fillStyle = "#ffe2a8"; g.beginPath(); g.arc(cab.x, cab.y, Math.max(1, r), 0, 6.283); g.fill();
  k.brillo(g, cab.x, cab.y, r * 16, "255,196,120", 0.85);
  // el reflejo en el suelo mojado: una estela vertical temblorosa
  const ref = k.proyecta(cam, [f.x * 0.9, 0, f.z - 0.6]);
  if (ref) {
    const L = Math.min(900, k.F * 3.2 / ref.z), W = r * 2.4;
    const rg = g.createLinearGradient(0, ref.y, 0, ref.y + L);
    rg.addColorStop(0, "rgba(255,190,110,0.3)"); rg.addColorStop(1, "rgba(255,190,110,0)");
g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = rg;
    g.beginPath(); const N = 10;
    for (let i = 0; i <= N; i++) { const yy = ref.y + (L * i) / N, o = Math.sin(t * 6 + i * 1.3 + f.z) * W * 0.1; g.lineTo(ref.x - W / 2 + o, yy); }
    for (let i = N; i >= 0; i--) { const yy = ref.y + (L * i) / N, o = Math.sin(t * 6 + i * 1.3 + f.z) * W * 0.1; g.lineTo(ref.x + W / 2 + o, yy); }
    g.fill(); g.restore();
  }
}

function posteBarbero(g, cam, b, t, br) {
  const a = k.proyecta(cam, [b.x + 0.6, 2.6, b.z]), p = k.proyecta(cam, [b.x + 0.6, 1.0, b.z]);
  if (!a || !p) return;
  const w = k.F * 0.22 / a.z, x = a.x, y0 = a.y, y1 = p.y;
  g.save();
  g.beginPath(); g.rect(x - w / 2, y0, w, y1 - y0); g.clip();
  g.fillStyle = "#f4efe6"; g.fillRect(x - w / 2, y0, w, y1 - y0);
  const paso = w * 1.1, off = (t * w * 1.6) % (paso * 2);
  for (let yy = y0 - paso * 4 + off; yy < y1 + paso * 2; yy += paso * 2) {
    g.fillStyle = "#c8282e"; g.beginPath(); g.moveTo(x - w / 2, yy); g.lineTo(x + w / 2, yy - w * 0.9); g.lineTo(x + w / 2, yy - w * 0.9 + paso * 0.5); g.lineTo(x - w / 2, yy + paso * 0.5); g.fill();
    g.fillStyle = "#2a4fa8"; g.beginPath(); g.moveTo(x - w / 2, yy + paso); g.lineTo(x + w / 2, yy + paso - w * 0.9); g.lineTo(x + w / 2, yy + paso - w * 0.9 + paso * 0.5); g.lineTo(x - w / 2, yy + paso * 1.5); g.fill();
  }
  const sg = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
  sg.addColorStop(0, "rgba(0,0,0,0.45)"); sg.addColorStop(0.4, "rgba(255,255,255,0.25)"); sg.addColorStop(1, "rgba(0,0,0,0.6)");
  g.fillStyle = sg; g.fillRect(x - w / 2, y0, w, y1 - y0);
  g.restore();
  g.fillStyle = "#b9b1a4"; g.fillRect(x - w * 0.65, y0 - w * 0.35, w * 1.3, w * 0.35); g.fillRect(x - w * 0.65, y1, w * 1.3, w * 0.35);
  k.brillo(g, x, (y0 + y1) / 2, w * 8, "255,120,110", 0.25 + 0.6 * br);
}

// ---------------------------------------------------------------- el auto de los años 20
// De frente, en 3D: { x, z, dir (+1 se aleja, -1 viene), faros 0..1 }. Ancho 1,8 m, alto 1,7 m.
function auto3D(g, cam, a, t) {
  const c = k.proyecta(cam, [a.x, 0.9, a.z]);
  if (!c || c.z < 0.4) return;
  const s = k.F / c.z; // px por metro
  autoFrente(g, c.x, c.y, s, a.faros ?? 1, a.dir || -1, t);
  // reflejos de los faros en el suelo
  if ((a.dir || -1) < 0) {
    const r = k.proyecta(cam, [a.x, 0, a.z - 0.5]);
    if (r) {
      g.save(); g.globalCompositeOperation = "lighter";
      for (const sx of [-0.62, 0.62]) {
        const L = Math.min(1400, s * 6), rg = g.createLinearGradient(0, r.y, 0, r.y + L);
        rg.addColorStop(0, `rgba(255,236,190,${0.55 * (a.faros ?? 1)})`); rg.addColorStop(1, "rgba(255,236,190,0)");
        g.fillStyle = rg; g.fillRect(r.x + sx * s - s * 0.18, r.y, s * 0.36, L);
      }
      g.restore();
    }
  }
}

// Un sedán negro de 1925 visto de frente, centro (x, y) a media altura, s px por metro.
export function autoFrente(g, x, y, s, faros = 1, dir = -1, t = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  // sombra en el suelo
  g.fillStyle = "rgba(0,0,0,0.55)"; g.beginPath(); g.ellipse(0, 0.92, 1.25, 0.14, 0, 0, 6.283); g.fill();
  // ruedas
  g.fillStyle = "#070707";
  for (const sx of [-0.78, 0.78]) { k.redondo(g, sx - 0.13, 0.35, 0.26, 0.58, 0.1); g.fill(); }
  // guardabarros
  g.fillStyle = "#0d0d0f";
  for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(sx * 0.78, 0.32, 0.26, 0.2, 0, Math.PI, 0); g.fill(); }
  // la cabina (alta y cuadrada)
  const cg = g.createLinearGradient(-0.8, 0, 0.8, 0);
  cg.addColorStop(0, "#050506"); cg.addColorStop(0.5, "#24242a"); cg.addColorStop(1, "#050506");
  g.fillStyle = cg; k.redondo(g, -0.82, -0.85, 1.64, 0.95, 0.12); g.fill();
  // el parabrisas
  g.fillStyle = dir < 0 ? "rgba(70,80,95,0.9)" : "rgba(25,22,24,0.95)"; k.redondo(g, -0.7, -0.75, 1.4, 0.42, 0.05); g.fill();
  g.fillStyle = "rgba(255,255,255,0.12)"; g.beginPath(); g.moveTo(-0.6, -0.74); g.lineTo(-0.2, -0.74); g.lineTo(-0.45, -0.34); g.lineTo(-0.7, -0.34); g.fill();
  // el capó y la parrilla
  g.fillStyle = "#121216"; k.redondo(g, -0.42, 0.05, 0.84, 0.55, 0.06); g.fill();
  const pg = g.createLinearGradient(-0.3, 0, 0.3, 0); pg.addColorStop(0, "#6b6f78"); pg.addColorStop(0.5, "#e8ecf2"); pg.addColorStop(1, "#5a5e66");
  g.fillStyle = pg; k.redondo(g, -0.3, 0.1, 0.6, 0.45, 0.05); g.fill();
  g.strokeStyle = "rgba(20,20,24,0.8)"; g.lineWidth = 0.025;
  for (let i = -5; i <= 5; i++) { g.beginPath(); g.moveTo(i * 0.05, 0.14); g.lineTo(i * 0.05, 0.52); g.stroke(); }
  // el parachoques
  g.fillStyle = pg; k.redondo(g, -1.0, 0.62, 2.0, 0.08, 0.04); g.fill();
  g.restore();
  // los faros (redondos, fuera del capó)
  for (const sx of [-0.62, 0.62]) {
    const fx = x + sx * s, fy = y + 0.12 * s, r = 0.15 * s;
    if (dir < 0) {
      g.fillStyle = "#c9ccd2"; g.beginPath(); g.arc(fx, fy, r * 1.15, 0, 6.283); g.fill();
      g.fillStyle = k.mezColor("#3a3a30", "#fff6dc", faros); g.beginPath(); g.arc(fx, fy, r, 0, 6.283); g.fill();
      k.brillo(g, fx, fy, r * 22, "255,232,180", 0.9 * faros);
    } else {
      g.fillStyle = `rgba(255,40,30,${0.9})`; g.beginPath(); g.arc(fx, fy - 0.5 * s, r * 0.45, 0, 6.283); g.fill();
      k.brillo(g, fx, fy - 0.5 * s, r * 8, "255,60,40", 0.7);
    }
  }
}

// Un sedán de 1925 de lado (mira a la derecha), apoyado en (x, y = el suelo), s px por metro. Largo ~4,4 m.
// op: { faros, ventanilla (0 subida .. 1 bajada), rueda (giro en rad), color }
export function autoLado(g, x, y, s, op = {}) {
  const faros = op.faros ?? 1, rueda = op.rueda || 0;
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "rgba(0,0,0,0.6)"; g.beginPath(); g.ellipse(0, 0, 2.5, 0.12, 0, 0, 6.283); g.fill();
  const cuerpo = op.color || ["#0a0a0c", "#2a2b31", "#08080a"];
  // guardabarros largos y estribo
  g.fillStyle = "#0b0b0d";
  g.beginPath(); g.moveTo(-2.3, -0.45); g.quadraticCurveTo(-2.1, -1.05, -1.4, -0.95); g.lineTo(1.35, -0.95); g.quadraticCurveTo(2.05, -1.05, 2.3, -0.45); g.lineTo(2.3, -0.38); g.lineTo(-2.3, -0.38); g.fill();
  // cuerpo: capó delante, cabina alta detrás
  const cg = g.createLinearGradient(0, -2, 0, -0.4); cg.addColorStop(0, cuerpo[1]); cg.addColorStop(0.5, cuerpo[0]); cg.addColorStop(1, cuerpo[2]);
  g.fillStyle = cg;
  g.beginPath(); g.moveTo(-2.05, -0.55); g.lineTo(-2.05, -1.75); g.quadraticCurveTo(-2.0, -1.95, -1.75, -1.95); g.lineTo(0.55, -1.95); g.quadraticCurveTo(0.75, -1.95, 0.78, -1.7);
  g.lineTo(0.82, -1.25); g.lineTo(2.05, -1.18); g.quadraticCurveTo(2.2, -1.1, 2.2, -0.9); g.lineTo(2.2, -0.55); g.closePath(); g.fill();
  // brillo del barniz
  g.strokeStyle = "rgba(255,255,255,0.18)"; g.lineWidth = 0.03; g.beginPath(); g.moveTo(-1.9, -1.88); g.lineTo(0.55, -1.88); g.moveTo(0.85, -1.2); g.lineTo(2.05, -1.13); g.stroke();
  // ventanillas
  const vb = op.ventanilla || 0;
  g.fillStyle = "#1c2530"; k.redondo(g, -1.85, -1.8, 1.05, 0.62, 0.05); g.fill(); k.redondo(g, -0.7, -1.8, 1.3, 0.62, 0.05); g.fill();
  // el vidrio de la ventanilla delantera baja con vb (dentro, oscuro)
  g.fillStyle = "rgba(120,140,160,0.35)"; g.fillRect(-0.7, -1.8 + 0.62 * vb, 1.3, 0.62 * (1 - vb));
  g.fillStyle = "rgba(255,255,255,0.12)"; g.beginPath(); g.moveTo(-0.6, -1.78 + 0.62 * vb); g.lineTo(-0.35, -1.78 + 0.62 * vb); g.lineTo(-0.55, -1.2); g.lineTo(-0.7, -1.2); g.fill();
  // la puerta y la manija
  g.strokeStyle = "rgba(0,0,0,0.7)"; g.lineWidth = 0.025; g.strokeRect(-0.72, -1.82, 1.34, 1.27);
  g.fillStyle = "#b8bcc4"; g.fillRect(0.4, -1.1, 0.14, 0.04);
  // el radiador cromado y el faro
  const pg = g.createLinearGradient(0, -1.3, 0, -0.55); pg.addColorStop(0, "#e9edf3"); pg.addColorStop(1, "#555960");
  g.fillStyle = pg; g.fillRect(2.12, -1.25, 0.12, 0.72);
  g.fillStyle = "#c9ccd2"; g.beginPath(); g.arc(2.2, -1.0, 0.13, 0, 6.283); g.fill();
  g.fillStyle = k.mezColor("#3a3a30", "#fff6dc", faros); g.beginPath(); g.ellipse(2.27, -1.0, 0.05, 0.11, 0, 0, 6.283); g.fill();
  // ruedas de radios
  for (const rx of [-1.5, 1.45]) {
    g.save(); g.translate(rx, -0.38);
    g.fillStyle = "#050505"; g.beginPath(); g.arc(0, 0, 0.38, 0, 6.283); g.fill();
    g.fillStyle = "#2a2622"; g.beginPath(); g.arc(0, 0, 0.26, 0, 6.283); g.fill();
    g.strokeStyle = "#8f8a82"; g.lineWidth = 0.025; g.rotate(rueda);
    for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); g.beginPath(); g.moveTo(0, 0); g.lineTo(0.25, 0); g.stroke(); }
    g.fillStyle = "#c9ccd2"; g.beginPath(); g.arc(0, 0, 0.07, 0, 6.283); g.fill();
    g.restore();
  }
  g.restore();
  if (faros > 0.01) {
    const fx = x + 2.3 * s, fy = y - 1.0 * s;
    k.brillo(g, fx, fy, s * 1.6, "255,232,180", 0.9 * faros);
    g.save(); g.globalCompositeOperation = "lighter";
    const hg = g.createLinearGradient(fx, 0, fx + s * 6, 0); hg.addColorStop(0, `rgba(255,236,190,${0.35 * faros})`); hg.addColorStop(1, "rgba(255,236,190,0)");
    g.fillStyle = hg; g.beginPath(); g.moveTo(fx, fy - s * 0.1); g.lineTo(fx + s * 6, fy - s * 0.9); g.lineTo(fx + s * 6, fy + s * 1.1); g.lineTo(fx, fy + s * 0.1); g.fill();
    g.restore();
  }
}

// ---------------------------------------------------------------- Al Capone (siempre el mismo)
// De pie, de frente, los pies en (x, y); s: px por metro (mide 1,70 m con el sombrero ~1,82).
// op: { giro (-1..1: la cabeza hacia su derecha/izquierda), luz (0..1: la luz que le da en la cara),
//       silueta (0..1: a contraluz, solo el borde), cicatriz (0..1: brillo de las cicatrices), rim ("r,g,b") }
// Dibujado en unidades de 1/1000 m: el sombrero llega a -1820.
export function capone(g, x, y, s, op = {}) {
  const giro = op.giro || 0, luz = op.luz ?? 0.6, sil = op.silueta || 0, cic = op.cicatriz ?? 0.5, rim = op.rim || "255,200,140";
  const ropa = { sombrero: ["#4c4a48", "#a7a29a", "#55524e"], traje: ["#0e0e12", "#2c2b33", "#121116"], corbata: "#7a1a1e", cinta: "#0c0b0b", ...(op.ropa || {}) };
  const cicVis = op.cicatrices ?? 1;
  g.save(); g.translate(x, y); g.scale(s / 1000, s / 1000);
  const osc = (c, u) => k.mezColor(c, "#050403", u);
  // ---- el abrigo largo y las piernas
  g.fillStyle = osc("#16151a", sil);
  g.beginPath(); g.moveTo(-150, 0); g.lineTo(-130, -520); g.lineTo(-20, -520); g.lineTo(-40, 0); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(150, 0); g.lineTo(130, -520); g.lineTo(20, -520); g.lineTo(40, 0); g.closePath(); g.fill();
  g.fillStyle = "#050505"; g.beginPath(); g.ellipse(-100, -8, 85, 30, 0, 0, 6.283); g.ellipse(100, -8, 85, 30, 0, 0, 6.283); g.fill();
  const abrigo = () => {
    g.beginPath();
    g.moveTo(-275, -1360); g.quadraticCurveTo(-330, -1300, -330, -1150);
    g.lineTo(-300, -470); g.quadraticCurveTo(-150, -440, 0, -450); g.quadraticCurveTo(150, -440, 300, -470);
    g.lineTo(330, -1150); g.quadraticCurveTo(330, -1300, 275, -1360);
    g.quadraticCurveTo(140, -1430, 70, -1440); g.lineTo(-70, -1440); g.quadraticCurveTo(-140, -1430, -275, -1360); g.closePath();
  };
  abrigo();
  const ag = g.createLinearGradient(-330, 0, 330, 0);
  ag.addColorStop(0, osc(ropa.traje[0], sil)); ag.addColorStop(0.55, osc(ropa.traje[1], sil)); ag.addColorStop(1, osc(ropa.traje[2], sil));
  g.fillStyle = ag; g.fill();
  // raya diplomática
  g.save(); abrigo(); g.clip();
  g.strokeStyle = `rgba(200,200,210,${0.1 * (1 - sil)})`; g.lineWidth = 3;
  for (let i = -330; i < 340; i += 34) { g.beginPath(); g.moveTo(i, -1450); g.lineTo(i * 0.92, -440); g.stroke(); }
  g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.15; g.drawImage(k.manchas, -340, -1450, 680, 1010);
  g.restore();
  // los brazos (líneas de las mangas) y las solapas
  g.strokeStyle = `rgba(0,0,0,0.7)`; g.lineWidth = 10;
  g.beginPath(); g.moveTo(-230, -1250); g.quadraticCurveTo(-250, -900, -215, -640); g.moveTo(230, -1250); g.quadraticCurveTo(250, -900, 215, -640); g.stroke();
  // camisa y corbata
  g.fillStyle = osc("#e9e2d4", Math.max(sil, 0.25 - luz * 0.25));
  g.beginPath(); g.moveTo(-95, -1430); g.lineTo(0, -1180); g.lineTo(95, -1430); g.closePath(); g.fill();
  g.fillStyle = osc(ropa.corbata, sil);
  g.beginPath(); g.moveTo(-26, -1420); g.lineTo(26, -1420); g.lineTo(16, -1380); g.lineTo(34, -1200); g.lineTo(0, -1165); g.lineTo(-34, -1200); g.lineTo(-16, -1380); g.closePath(); g.fill();
  // solapas anchas
  g.fillStyle = osc("#0b0b0e", sil);
  for (const sx of [-1, 1]) {
    g.beginPath(); g.moveTo(sx * 95, -1435); g.lineTo(sx * 190, -1380); g.lineTo(sx * 140, -1290); g.lineTo(sx * 175, -1250); g.lineTo(sx * 10, -1040); g.lineTo(sx * 30, -1170); g.closePath(); g.fill();
  }
  // botones
  g.fillStyle = osc("#3a3640", sil); for (const by of [-980, -860]) for (const bx of [-60, 60]) { g.beginPath(); g.arc(bx, by, 11, 0, 6.283); g.fill(); }
  // ---- el cuello y la cabeza (cara ancha, mandíbula fuerte)
  const hx = giro * 26;
  g.fillStyle = osc("#6e4a36", Math.max(sil, 0.35));
  g.beginPath(); g.moveTo(-62 + hx * 0.4, -1500); g.lineTo(62 + hx * 0.4, -1500); g.lineTo(80, -1425); g.lineTo(-80, -1425); g.fill();
  // el cuello de la camisa, encima
  g.fillStyle = osc("#ece5d6", Math.max(sil, 0.2 - luz * 0.2));
  for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(sx * 8, -1418); g.lineTo(sx * 78, -1452); g.lineTo(sx * 95, -1432); g.lineTo(sx * 40, -1385); g.closePath(); g.fill(); }
  const cara = () => {
    g.beginPath();
    g.moveTo(hx - 112, -1650);
    g.quadraticCurveTo(hx - 125, -1560, hx - 98, -1505);
    g.quadraticCurveTo(hx - 60, -1452, hx, -1448);
    g.quadraticCurveTo(hx + 60, -1452, hx + 98, -1505);
    g.quadraticCurveTo(hx + 125, -1560, hx + 112, -1650);
    g.quadraticCurveTo(hx, -1700, hx - 112, -1650); g.closePath();
  };
  cara();
  const piel = g.createLinearGradient(hx - 120, 0, hx + 120, 0);
  const lz = Math.min(1, Math.max(0, luz)) * (1 - sil);
  piel.addColorStop(0, osc("#8a5f45", 1 - lz * 0.85)); piel.addColorStop(0.5, osc("#e0aa82", 1 - lz)); piel.addColorStop(1, osc("#9c6a4c", 1 - lz * 0.9));
  g.fillStyle = piel; g.fill();
  g.save(); cara(); g.clip();
  g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.1; g.drawImage(k.manchas, hx - 140, -1710, 280, 280); g.globalAlpha = 1;
  g.globalCompositeOperation = "source-over";
  // la sombra del ala del sombrero sobre los ojos
  const sinS = !!op.sinSombrero, ssA = sinS ? 0.35 : 1;
  const sb = g.createLinearGradient(0, -1700, 0, -1560); sb.addColorStop(0, `rgba(5,4,3,${0.95 * ssA})`); sb.addColorStop(0.75, `rgba(5,4,3,${0.75 * ssA * (sinS ? 0.4 : 1)})`); sb.addColorStop(1, "rgba(5,4,3,0)");
  g.fillStyle = sb; g.fillRect(hx - 140, -1710, 280, 160);
  if (sinS) { g.strokeStyle = "rgba(30,18,12,0.8)"; g.lineWidth = 9; for (const ex of [-42, 42]) { g.beginPath(); g.moveTo(hx * 1.3 + ex - 26, -1626); g.lineTo(hx * 1.3 + ex + 24, -1630); g.stroke(); } }
  // ojos: dos brillos bajo la sombra
  g.fillStyle = `rgba(255,236,210,${0.55 * lz + 0.15})`;
  for (const ex of [-42, 42]) { g.beginPath(); g.ellipse(hx * 1.3 + ex, -1604, 6, 3, 0, 0, 6.283); g.fill(); }
  // nariz, boca y papada
  g.strokeStyle = `rgba(40,22,14,${0.5 + 0.3 * lz})`; g.lineWidth = 6; g.lineCap = "round";
  g.beginPath(); g.moveTo(hx * 1.4 + 4, -1590); g.quadraticCurveTo(hx * 1.4 + 16, -1548, hx * 1.4 - 6, -1540); g.stroke();
  g.lineWidth = 7; g.beginPath(); g.moveTo(hx * 1.3 - 34, -1503); g.quadraticCurveTo(hx * 1.3, -1510, hx * 1.3 + 34, -1501); g.stroke();
  g.fillStyle = "rgba(30,16,10,0.18)"; g.beginPath(); g.ellipse(hx, -1458, 60, 10, 0, 0, 6.283); g.fill();
  // las tres cicatrices, en su mejilla izquierda (a la derecha de quien mira)
  const cx0 = hx * 1.2 + 52;
  g.globalAlpha *= cicVis;
  g.strokeStyle = `rgba(${k.mezRgb("150,80,70", "255,225,200", cic)},${0.55 + 0.45 * cic})`;
  for (const [a, b, c, d, w] of [[cx0, -1585, cx0 + 40, -1520, 6], [cx0 + 18, -1560, cx0 + 48, -1505, 5], [cx0 - 6, -1535, cx0 + 22, -1490, 4]]) {
    g.lineWidth = w; g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2 + 8, (b + d) / 2, c, d); g.stroke();
  }
  g.restore();
  if (cic > 0.05 && cicVis > 0.05) k.brillo(g, cx0 + 22, -1540, 220 * cic, "255,210,180", 0.35 * cic * cicVis);
  // orejas
  g.fillStyle = osc("#7a523c", Math.max(sil, 1 - lz * 0.8));
  for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(hx + sx * 118, -1580, 18, 34, 0, 0, 6.283); g.fill(); }
  // ---- sin sombrero (en prisión): el pelo negro peinado hacia atrás
  if (op.sinSombrero) {
    g.fillStyle = "#16110e";
    g.beginPath(); g.moveTo(hx - 118, -1630); g.quadraticCurveTo(hx - 130, -1745, hx, -1752); g.quadraticCurveTo(hx + 130, -1745, hx + 118, -1630);
    g.quadraticCurveTo(hx + 90, -1690, hx, -1694); g.quadraticCurveTo(hx - 90, -1690, hx - 118, -1630); g.fill();
    g.strokeStyle = "rgba(255,255,255,0.12)"; g.lineWidth = 6; g.beginPath(); g.moveTo(hx - 60, -1735); g.quadraticCurveTo(hx, -1745, hx + 70, -1728); g.stroke();
    g.restore();
    return;
  }
  // ---- el sombrero fedora gris perla con cinta negra
  const ala = () => { g.beginPath(); g.moveTo(hx - 250, -1655); g.quadraticCurveTo(hx - 200, -1700, hx, -1708); g.quadraticCurveTo(hx + 200, -1700, hx + 250, -1655); g.quadraticCurveTo(hx + 200, -1640, hx, -1648); g.quadraticCurveTo(hx - 200, -1640, hx - 250, -1655); g.closePath(); };
  const copa = () => { g.beginPath(); g.moveTo(hx - 140, -1690); g.quadraticCurveTo(hx - 150, -1790, hx - 100, -1815); g.quadraticCurveTo(hx - 40, -1790, hx, -1800); g.quadraticCurveTo(hx + 40, -1790, hx + 100, -1815); g.quadraticCurveTo(hx + 150, -1790, hx + 140, -1690); g.closePath(); };
  const hg = g.createLinearGradient(hx - 250, 0, hx + 250, 0);
  hg.addColorStop(0, osc(ropa.sombrero[0], sil)); hg.addColorStop(0.5, osc(ropa.sombrero[1], sil * 0.9 + (1 - luz) * 0.3)); hg.addColorStop(1, osc(ropa.sombrero[2], sil));
  copa(); g.fillStyle = hg; g.fill();
  g.strokeStyle = `rgba(0,0,0,0.45)`; g.lineWidth = 5; g.beginPath(); g.moveTo(hx, -1800); g.quadraticCurveTo(hx + 6, -1750, hx, -1712); g.stroke();
  g.fillStyle = osc(ropa.cinta, sil); g.fillRect(hx - 141, -1712, 282, 30);
  ala(); g.fillStyle = hg; g.fill();
  g.save(); ala(); g.clip(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.12; g.drawImage(k.manchas, hx - 260, -1830, 520, 200); g.restore();
  g.restore();
  // ---- el borde de luz (contraluz)
  if (sil > 0.05) {
    g.save(); g.translate(x, y); g.scale(s / 1000, s / 1000);
    g.strokeStyle = `rgba(${rim},${0.75 * sil})`; g.lineWidth = 9;
    g.beginPath(); g.moveTo(hx + 250, -1655); g.quadraticCurveTo(hx + 200, -1700, hx + 140, -1700); g.lineTo(hx + 140, -1790);
    g.moveTo(240, -1385); g.quadraticCurveTo(330, -1300, 330, -1150); g.stroke();
    g.restore();
  }
}

// ---------------------------------------------------------------- el rótulo «PARTE N»
export function rotuloParte(g, t, t0, t1, texto = "PARTE 1") {
  const al = su(tr(t, t0, t0 + 0.35)) * (1 - su(tr(t, t1 - 0.35, t1)));
  if (al <= 0.01) return;
  fuente();
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = al;
  const y = 1250, esc = mez(1.25, 1, k.entra(tr(t, t0, t0 + 0.5)));
  g.translate(540, y); g.scale(esc, esc);
  g.font = "190px SofiaXC"; g.textAlign = "center"; g.textBaseline = "middle";
  g.shadowColor = "rgba(0,0,0,0.85)"; g.shadowBlur = 40;
  g.fillStyle = "#f3e9d6"; g.fillText(texto, 0, 0);
  g.shadowBlur = 0;
  g.fillStyle = "#c8282e"; g.fillRect(-250, 105, 500, 12);
  g.restore();
}

// ---------------------------------------------------------------- un chico de la calle (gorra plana, chaqueta)
// De pie en (x, y = los pies), s px por metro (mide 1,45 m). op: { color, agachado (0..1), brazo (0..1, extiende la mano), luz }
export function chico(g, x, y, s, op = {}) {
  const ag = op.agachado || 0, luz = op.luz ?? 0.5, col = op.color || "#3b2f27", br = op.brazo || 0;
  g.save(); g.translate(x, y); g.scale(s / 1000, s / 1000);
  const h = mez(1450, 980, ag);
  g.fillStyle = "rgba(0,0,0,0.45)"; g.beginPath(); g.ellipse(0, 0, 230, 40, 0, 0, 6.283); g.fill();
  // piernas
  g.fillStyle = "#1f1a17";
  if (ag > 0.5) { g.beginPath(); g.moveTo(-140, 0); g.lineTo(-90, -330); g.lineTo(60, -330); g.lineTo(140, 0); g.lineTo(60, 0); g.lineTo(0, -220); g.lineTo(-60, 0); g.fill(); }
  else { g.fillRect(-95, -h * 0.47, 75, h * 0.47); g.fillRect(20, -h * 0.47, 75, h * 0.47); }
  g.fillStyle = "#0c0a09"; g.beginPath(); g.ellipse(-60, -12, 70, 24, 0, 0, 6.283); g.ellipse(60, -12, 70, 24, 0, 0, 6.283); g.fill();
  // chaqueta
  const top = -h + 250, cg = g.createLinearGradient(-200, 0, 200, 0);
  cg.addColorStop(0, k.mezColor(col, "#000000", 0.6)); cg.addColorStop(0.6, k.mezColor(col, "#ffffff", 0.08 * luz)); cg.addColorStop(1, k.mezColor(col, "#000000", 0.5));
  g.fillStyle = cg;
  g.beginPath(); g.moveTo(-175, top + 60); g.quadraticCurveTo(-190, top + 10, -120, top); g.lineTo(120, top); g.quadraticCurveTo(190, top + 10, 175, top + 60);
  g.lineTo(165, -h * 0.45); g.lineTo(-165, -h * 0.45); g.closePath(); g.fill();
  // brazo derecho que se extiende
  g.save(); g.translate(150, top + 60); g.rotate(mez(0.15, -1.25, br));
  g.fillStyle = k.mezColor(col, "#000000", 0.3); k.redondo(g, -35, 0, 70, 330, 30); g.fill();
  g.fillStyle = "#b98a68"; g.beginPath(); g.arc(0, 345, 34, 0, 6.283); g.fill();
  g.restore();
  // cabeza y gorra plana
  const hy = top - 120;
  g.fillStyle = "#6b4a36"; g.fillRect(-35, top - 40, 70, 50);
  const pg = g.createLinearGradient(-90, 0, 90, 0); pg.addColorStop(0, "#7d5640"); pg.addColorStop(0.55, k.mezColor("#d3a07c", "#7d5640", 1 - luz)); pg.addColorStop(1, "#8a5f45");
  g.fillStyle = pg; g.beginPath(); g.ellipse(0, hy, 88, 112, 0, 0, 6.283); g.fill();
  const sb = g.createLinearGradient(0, hy - 110, 0, hy - 10); sb.addColorStop(0, "rgba(5,4,3,0.85)"); sb.addColorStop(1, "rgba(5,4,3,0)");
  g.fillStyle = sb; g.fillRect(-90, hy - 110, 180, 100);
  g.fillStyle = "#2a2420"; g.beginPath(); g.ellipse(0, hy - 78, 112, 50, 0, Math.PI, 0); g.fill();
  g.beginPath(); g.ellipse(40, hy - 72, 105, 20, -0.08, 0, 6.283); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- el periódico de 1920
// Centro (x, y), ancho w, girado ang. titular: en grande; sub: debajo.
export function periodico(g, x, y, w, ang, titular, sub, al = 1, cabecera = "CHICAGO DAILY") {
  fuente();
  const h = w * 1.3;
  g.save(); g.globalAlpha *= al; g.translate(x, y); g.rotate(ang);
  g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 50; g.shadowOffsetY = 25;
  g.fillStyle = "#e4d8bf"; g.fillRect(-w / 2, -h / 2, w, h); g.shadowColor = "rgba(0,0,0,0)";
  g.globalCompositeOperation = "multiply"; g.globalAlpha *= 0.35; g.drawImage(k.manchas, -w / 2, -h / 2, w, h); g.globalAlpha /= 0.35; g.globalCompositeOperation = "source-over";
  g.fillStyle = "#1b1712"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = `${w * 0.075}px SofiaXC`; g.fillText(cabecera, 0, -h / 2 + w * 0.08);
  g.fillRect(-w * 0.44, -h / 2 + w * 0.13, w * 0.88, w * 0.008); g.fillRect(-w * 0.44, -h / 2 + w * 0.145, w * 0.88, w * 0.004);
  g.font = `${w * 0.24}px SofiaXC`; g.fillText(titular, 0, -h / 2 + w * 0.32);
  g.font = `${w * 0.075}px SofiaXC`; g.fillText(sub, 0, -h / 2 + w * 0.5);
  // columnas de texto: rayitas grises
  const az = azar(5);
  g.fillStyle = "rgba(40,34,28,0.55)";
  for (let c = 0; c < 3; c++) for (let r = 0; r < 26; r++) {
    const cx = -w * 0.44 + c * w * 0.3, cy = -h / 2 + w * 0.6 + r * w * 0.025;
    if (cy > h / 2 - w * 0.05) break;
    g.fillRect(cx, cy, w * (0.24 + az() * 0.03), w * 0.009);
  }
  g.restore();
}

// Un fondo de papel / pared oscura con luz cálida desde (lx, ly). tinte: "r,g,b".
export function fondoCalido(g, lx = 540, ly = 700, tinte = "200,130,70", base = "#0d0907", al = 0.55) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = base; g.fillRect(0, 0, 1080, 1920);
  const gr = g.createRadialGradient(lx, ly, 50, lx, ly, 1300); gr.addColorStop(0, `rgba(${tinte},${al})`); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
  g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.35; g.drawImage(k.manchas, -200, -200, 1500, 2400);
  g.restore();
}
