// Lo que comparten los planos: la gorra (en 3D, con sus 6 paneles, la visera, los ojales y el botón), la naranja (el
// mismo dibujo, en esfera) y el estudio (fondo azul oscuro con foco).
//
// gorra(g, cam, op) dibuja la gorra vista por la cámara. op (todo opcional):
//   pos: dónde está [x,y,z] · giro: radianes alrededor del eje vertical · esc: tamaño
//   abre: 0..1 los paneles se separan hacia fuera · plano: 0..1 los paneles caen planos en estrella
//   visera: { off:[x,y,z], gira: radianes (alrededor de x), dobla: 0..1, pela: 0..1, al } · sinVisera: true
//   boton: { sube: altura, al } · sinBoton: true · agujero: 0..1 · nudo: 0..1
//   color / sombra / forro: colores · brilloPanel: [i, intensidad] · ojales: intensidad de su luz
import * as k from "#kit";

const { sum, res, por, pto, cruz, uni, mez } = k;

export const R = 1, H = 0.9;            // radio de la base y alto de la copa
let NA = 12, NB = 22;                   // divisiones de cada panel
const LUZ = uni([-0.55, 0.85, 0.75]);

// ---------------------------------------------------------------- el estudio
export function estudio(g, t, tinte = "40,70,140") {
  g.fillStyle = "#060a16"; g.fillRect(0, 0, 1080, 1920);
  const bg = g.createRadialGradient(540, 900, 60, 540, 1000, 1250);
  bg.addColorStop(0, `rgba(${tinte},0.75)`); bg.addColorStop(0.5, `rgba(${tinte},0.25)`); bg.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "screen"; g.globalAlpha = 0.07; g.drawImage(k.manchas, -300, -300, 1700, 2500); g.restore();
}
export function vineta(g, al = 0.55) {
  const vg = g.createRadialGradient(540, 960, 500, 540, 960, 1250);
  vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, `rgba(0,0,0,${al})`);
  g.fillStyle = vg; g.fillRect(0, 0, 1080, 1920);
}
export function velo(g, al = 0.5) {
  if (al <= 0.01) return;
  const vg = g.createLinearGradient(0, 200, 0, 680);
  vg.addColorStop(0, `rgba(4,6,14,${al})`); vg.addColorStop(0.6, `rgba(4,6,14,${al * 0.6})`); vg.addColorStop(1, "rgba(4,6,14,0)");
  g.fillStyle = vg; g.fillRect(0, 0, 1080, 680);
}

// ---------------------------------------------------------------- utilidades
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const rgb = (c, f, add = 0) => `rgb(${Math.min(255, Math.round(c[0] * f + add))},${Math.min(255, Math.round(c[1] * f + add))},${Math.min(255, Math.round(c[2] * f + add))})`;
const rotY = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c]; };
const rotX = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c]; };
let VISTA = [0, 0, 1];
const sombreado = (n, color, extra = 0) => {
  const d = Math.max(0, pto(n, LUZ)), esp = Math.pow(Math.max(0, d), 14) * 0.22;
  const borde = Math.pow(1 - Math.abs(pto(n, VISTA)), 3) * 0.55;
  const f = 0.36 + 0.7 * d + extra;
  return `rgb(${Math.min(255, Math.round(color[0] * f + 255 * esp + 60 * borde))},${Math.min(255, Math.round(color[1] * f + 255 * esp + 90 * borde))},${Math.min(255, Math.round(color[2] * f + 255 * esp + 160 * borde))})`;
};

// La capa donde se dibuja la gorra (para poder ponerle textura y transparencia entera).
let capa, tela, turno = 0;
const hacerTela = () => {
  const c = k.lienzo(1080, 1920), x = c.getContext("2d");
  x.globalAlpha = 0.6; x.strokeStyle = "#000"; x.lineWidth = 1.2;
  for (let i = -1920; i < 1080; i += 7) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 1920, 1920); x.stroke(); }
  return k.fijar(c);
};

// Un punto de un panel. i: el panel (0 = delante a la derecha), a: -1..1 de lado a lado, b: 0 (base) .. 1 (punta).
// abre: se separa; plano: 0 en la copa, 1 tumbado en estrella.
export function puntoPanel(i, a, b, abre = 0, plano = 0, esfera = false) {
  const fc = (i + 0.5) * Math.PI / 3, f = fc + a * Math.PI / 6;
  let P;
  if (esfera) { // la naranja: de polo a polo
    const th = (b - 0.5) * Math.PI;
    P = [R * Math.cos(th) * Math.sin(f), R * Math.sin(th), R * Math.cos(th) * Math.cos(f)];
  } else {
    const th = b * Math.PI / 2, r = R * Math.pow(Math.cos(th), 0.8);
    P = [r * Math.sin(f), H * Math.pow(Math.sin(th), 1.1) * (1 + 0.06 * Math.cos(f) * (1 - b)), r * Math.cos(f)];
  }
  if (plano > 0) {
    const th = b * Math.PI / 2, L = 1.5;
    const dir = [Math.sin(fc), 0, Math.cos(fc)], perp = [Math.cos(fc), 0, -Math.sin(fc)];
    const w = a * R * Math.cos(th) * Math.PI / 6 * 1.05;
    const Q = sum(sum(por(dir, 0.18 + L * (1 - b)), por(perp, w)), [0, 0.02, 0]);
    P = k.mezV(P, Q, plano);
  }
  if (abre) P = sum(P, por([Math.sin(fc), esfera ? 0 : 0.15, Math.cos(fc)], abre));
  return P;
}
const normalPanel = (i, a, b, abre, plano, esfera) => {
  const e = 0.01;
  const p = puntoPanel(i, a, b, abre, plano, esfera);
  const pa = puntoPanel(i, Math.min(1, a + e), b, abre, plano, esfera), pb = puntoPanel(i, a, Math.min(0.995, b + e), abre, plano, esfera);
  return uni(cruz(res(pa, p), res(pb, p)));
};

// La visera: f de -1 a 1 (de lado a lado), s de 0 (pegada a la copa) a 1 (el borde).
const FV = 1.25; // media apertura (rad)
function puntoVisera(f, s, op, abajo = 0) {
  const a = f * FV, fo = f * Math.PI / 2;
  const lv = op.largo ?? 1;
  const x = k.mez(R * 0.99 * Math.sin(a), 1.0 * Math.sin(fo), s), zz = k.mez(R * 0.99 * Math.cos(a), k.mez(R * 0.99 * Math.cos(a), 0.3 + 1.45 * Math.cos(fo), lv), s);
  let y = 0.02 - 0.07 * s - 0.2 * f * f * s - abajo;
  y -= (op.dobla || 0) * 0.9 * s * s * (1 - 0.3 * Math.abs(f));
  let P = [x, y, zz];
  if (op.gira) { const piv = [0, 0, R]; P = sum(rotX(res(P, piv), op.gira), piv); }
  if (op.off) P = sum(P, op.off);
  return P;
}

// Elipse de un disco en 3D: centro C, ejes u, w (radios ya incluidos).
function disco(g, cam, C, u, w) {
  const c = k.proyecta(cam, C), a = k.proyecta(cam, sum(C, u)), b = k.proyecta(cam, sum(C, w));
  if (!c || !a || !b) return null;
  g.save(); g.transform(a.x - c.x, a.y - c.y, b.x - c.x, b.y - c.y, c.x, c.y);
  return c;
}

// ---------------------------------------------------------------- la gorra
export function gorra(g, cam, op = {}) {
  NA = op.detalle ? 7 : 12; NB = op.detalle ? 11 : 22;
  const pos = op.pos || [0, 0, 0], giro = op.giro || 0, esc = op.esc || 1;
  const abre = op.abre || 0, plano = op.plano || 0, esfera = !!op.esfera;
  const color = hex(op.color || "#d92626"), forro = hex(op.forro || "#3a0c10"), abajoC = hex(op.bajoVisera || "#2b3a2f");
  const mundo = (P) => sum(por(rotY(P, giro), esc), pos);
  const nMundo = (n) => rotY(n, giro);
  const P2 = (P) => k.proyecta(cam, mundo(P));
  const cosas = [];
  const camLocal = cam.p;

  // los paneles
  const nPan = op.paneles ?? 6;
  for (let i = 0; i < 6; i++) {
    if (i >= nPan) continue;
    const brill = op.brilloPanel ? op.brilloPanel(i) : 0;
    const colP = op.colores ? hex(op.colores[i]) : color;
    for (let jb = 0; jb < NB; jb++) for (let ja = 0; ja < NA; ja++) {
      const a0 = -1 + 2 * ja / NA, a1 = -1 + 2 * (ja + 1) / NA, b0 = jb / NB, b1 = (jb + 1) / NB;
      const q = [[a0, b0], [a1, b0], [a1, b1], [a0, b1]].map(([a, b]) => mundo(puntoPanel(i, a, Math.min(b, esfera ? 1 : 0.999), abre, plano, esfera)));
      const cen = por(q.reduce((s, p) => sum(s, p), [0, 0, 0]), 0.25);
      const n = nMundo(normalPanel(i, (a0 + a1) / 2, (b0 + b1) / 2, abre, plano, esfera));
      const pr = q.map((p) => k.proyecta(cam, p));
      if (pr.some((p) => !p)) continue;
      const delante = pto(n, res(camLocal, cen)) > 0;
      if (!delante && op.sinDorso) continue;
      const z = pto(res(cen, cam.p), cam.e.f);
      const vista = uni(res(camLocal, cen));
      cosas.push({ z, dibuja: () => {
        VISTA = vista;
        g.fillStyle = delante ? sombreado(n, colP, brill) : sombreado(por(n, -1), op.esfera ? hex("#f4e3b0") : forro, 0.05);
        g.beginPath(); g.moveTo(pr[0].x, pr[0].y); for (let m = 1; m < 4; m++) g.lineTo(pr[m].x, pr[m].y); g.closePath();
        g.fill(); g.strokeStyle = g.fillStyle; g.lineWidth = 1.2; g.stroke();
      } });
    }
    // las costuras de este panel (dos pespuntes a los lados), solo si se ven
    if (!esfera || true) {
      const cose = op.cose ?? 1;
      for (const lado of [-0.9, 0.9]) {
        for (let jb = 0; jb < 24; jb++) {
          const b0 = jb / 24, b1 = (jb + 1) / 24;
          if (b1 > cose + 0.001) continue;
          if (esfera) continue;
          const p0 = mundo(puntoPanel(i, lado, b0, abre, plano)), p1 = mundo(puntoPanel(i, lado, Math.min(b1, 0.985), abre, plano));
          const n = nMundo(normalPanel(i, lado, (b0 + b1) / 2, abre, plano));
          const cen = por(sum(p0, p1), 0.5);
          if (pto(n, res(camLocal, cen)) <= 0) continue;
          const a = k.proyecta(cam, p0), b = k.proyecta(cam, p1);
          if (!a || !b) continue;
          const z = pto(res(cen, cam.p), cam.e.f) - 0.004;
          cosas.push({ z, dibuja: () => {
            const ancho = Math.max(1, Math.min(4, k.F * 0.004 * esc / a.z));
            g.strokeStyle = rgb(color, 0.5); g.lineWidth = ancho * 1.4; g.setLineDash([ancho * 3, ancho * 2.2]);
            g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); g.setLineDash([]);
          } });
        }
      }
      // la junta entre paneles (un surco), con el panel ya cerrado
      if (!esfera && abre < 0.02 && plano < 0.02) {
        for (let jb = 0; jb < 24; jb++) {
          const b0 = jb / 24, b1 = (jb + 1) / 24;
          const p0 = mundo(puntoPanel(i, 1, b0)), p1 = mundo(puntoPanel(i, 1, Math.min(b1, 0.99)));
          const n = nMundo(normalPanel(i, 0.99, (b0 + b1) / 2));
          const cen = por(sum(p0, p1), 0.5);
          if (pto(n, res(camLocal, cen)) <= 0) continue;
          const a = k.proyecta(cam, p0), b = k.proyecta(cam, p1);
          if (!a || !b) continue;
          const z = pto(res(cen, cam.p), cam.e.f) - 0.005;
          cosas.push({ z, dibuja: () => {
            const ancho = Math.max(1, Math.min(5, k.F * 0.006 * esc / a.z));
            g.strokeStyle = rgb(color, 0.28); g.lineWidth = ancho * 1.5;
            g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
          } });
        }
      }
    }
    // el ojal de este panel
    if (!esfera) {
      const bo = 0.6, C = mundo(puntoPanel(i, 0, bo, abre, plano)), n = nMundo(normalPanel(i, 0, bo, abre, plano));
      if (pto(n, res(camLocal, C)) > 0) {
        const tA = uni(res(mundo(puntoPanel(i, 0.1, bo, abre, plano)), C)), tB = uni(cruz(n, tA));
        const z = pto(res(C, cam.p), cam.e.f) - 0.006, rr = 0.045 * esc, luz = op.ojales ? op.ojales(i) : 0;
        cosas.push({ z, dibuja: () => {
          if (!disco(g, cam, C, por(tA, rr), por(tB, rr))) return;
          g.fillStyle = rgb(color, 0.45); g.beginPath(); g.arc(0, 0, 1, 0, 6.2832); g.fill();
          g.strokeStyle = rgb(color, 1.15, 25); g.lineWidth = 0.18; g.beginPath(); g.arc(0, 0, 0.82, 0, 6.2832); g.stroke();
          g.fillStyle = luz > 0 ? `rgb(${Math.round(30 + 225 * luz)},${Math.round(20 + 200 * luz)},${Math.round(15 + 140 * luz)})` : "#120406";
          g.beginPath(); g.arc(0, 0, 0.5, 0, 6.2832); g.fill();
          g.restore();
        } });
      }
    }
  }

  // la visera
  const vo = op.visera || {};
  if (!op.sinVisera && !esfera) {
    const NF = 16, NS = 6;
    for (const lado of ["abajo", "arriba"]) {
      for (let jf = 0; jf < NF; jf++) for (let js = 0; js < NS; js++) {
        const f0 = -1 + 2 * jf / NF, f1 = -1 + 2 * (jf + 1) / NF, s0 = js / NS, s1 = (js + 1) / NS;
        const ab = lado === "abajo" ? 0.035 : 0;
        const q = [[f0, s0], [f1, s0], [f1, s1], [f0, s1]].map(([f, s]) => mundo(puntoVisera(f, s, vo, ab)));
        const pr = q.map((p) => k.proyecta(cam, p));
        if (pr.some((p) => !p)) continue;
        const cen = por(q.reduce((s, p) => sum(s, p), [0, 0, 0]), 0.25);
        let n = uni(cruz(res(q[3], q[0]), res(q[1], q[0])));
        if (lado === "abajo") n = por(n, -1);
        const delante = pto(n, res(camLocal, cen)) > 0;
        if (!delante) continue;
        const z = pto(res(cen, cam.p), cam.e.f) - (lado === "arriba" ? 0.002 : 0);
        const fm = (f0 + f1) / 2, pela = vo.pela || 0, vista = uni(res(camLocal, cen));
        const plastico = lado === "arriba" && (fm + 1) / 2 < pela;
        cosas.push({ z, dibuja: () => {
          VISTA = vista;
          const c = lado === "abajo" ? abajoC : plastico ? [238, 240, 236] : color;
          g.fillStyle = sombreado(n, c, plastico ? 0.15 : 0);
          g.beginPath(); g.moveTo(pr[0].x, pr[0].y); for (let m = 1; m < 4; m++) g.lineTo(pr[m].x, pr[m].y); g.closePath();
          g.fill(); g.strokeStyle = g.fillStyle; g.lineWidth = 1.2; g.stroke();
        } });
      }
    }
    // el canto de la visera (su grosor)
    for (let jf = 0; jf < 24; jf++) {
      const f0 = -1 + 2 * jf / 24, f1 = -1 + 2 * (jf + 1) / 24;
      const q = [mundo(puntoVisera(f0, 1, vo)), mundo(puntoVisera(f1, 1, vo)), mundo(puntoVisera(f1, 1, vo, 0.035)), mundo(puntoVisera(f0, 1, vo, 0.035))];
      const pr = q.map((p) => k.proyecta(cam, p));
      if (pr.some((p) => !p)) continue;
      const cen = por(q.reduce((s, p) => sum(s, p), [0, 0, 0]), 0.25);
      const z = pto(res(cen, cam.p), cam.e.f) - 0.003;
      cosas.push({ z, dibuja: () => {
        g.fillStyle = rgb(color, 0.55); g.beginPath(); g.moveTo(pr[0].x, pr[0].y); for (let m = 1; m < 4; m++) g.lineTo(pr[m].x, pr[m].y); g.closePath(); g.fill();
      } });
    }
    // los pespuntes de la visera (filas paralelas al borde)
    const pela = vo.pela || 0;
    for (const s of [0.3, 0.42, 0.54, 0.66, 0.78, 0.9]) {
      for (let jf = 0; jf < 20; jf++) {
        const f0 = -0.92 + 1.84 * jf / 20, f1 = -0.92 + 1.84 * (jf + 1) / 20;
        if ((f0 + 1) / 2 < pela) continue;
        const p0 = mundo(puntoVisera(f0, s, vo)), p1 = mundo(puntoVisera(f1, s, vo));
        const q3 = mundo(puntoVisera(f0, s + 0.05, vo));
        const n = uni(cruz(res(q3, p0), res(p1, p0)));
        const cen = por(sum(p0, p1), 0.5);
        if (pto(n, res(camLocal, cen)) <= 0) continue;
        const a = k.proyecta(cam, p0), b = k.proyecta(cam, p1);
        if (!a || !b) continue;
        const z = pto(res(cen, cam.p), cam.e.f) - 0.006;
        cosas.push({ z, dibuja: () => {
          const ancho = Math.max(0.8, k.F * 0.005 * esc / a.z);
          g.strokeStyle = rgb(color, 0.5); g.lineWidth = ancho * 1.5; g.setLineDash([ancho * 3, ancho * 2]);
          g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); g.setLineDash([]);
        } });
      }
    }
  }

  // la punta: el nudo de costuras y el agujerito (debajo del botón)
  const punta = mundo([0, H, 0]);
  if (!esfera && (op.nudo || op.agujero) && plano < 0.05 && abre < 0.05) {
    const zc = cam.p[1] > punta[1] + 0.05 ? -1e8 : pto(res(punta, cam.p), cam.e.f) - 0.02;
    cosas.push({ z: zc, dibuja: () => nudo(g, cam, punta, esc, op.nudo || 0, op.agujero || 0, color) });
  }

  // el botón
  const bo = op.boton || {};
  if (!op.sinBoton && !esfera && (bo.al ?? 1) > 0) {
    const sube = bo.sube || 0, rb = 0.095 * esc, hb = 0.045 * esc;
    const base = sum(sum(punta, [0, sube * esc - 0.012 * esc, 0]), por(bo.off || [0, 0, 0], esc));
    const arriba = cam.p[1] > punta[1] + 0.05;
    const z = arriba ? -1e9 : pto(res(base, cam.p), cam.e.f) - 0.03;
    cosas.push({ z, dibuja: () => boton(g, cam, base, rb, hb, color, bo.brillo || 0) });
  }

  deLejosACerca(cosas);
}
function deLejosACerca(cosas) { cosas.sort((a, b) => b.z - a.z); for (const c of cosas) c.dibuja(); }

// El botón: un cilindro chato con la tapa abombada, de la misma tela.
export function boton(g, cam, base, rb, hb, color, brillo = 0) {
  const c = Array.isArray(color) ? color : hex(color);
  const pasos = 7;
  for (let s = 0; s <= pasos; s++) {
    const C = sum(base, [0, hb * s / pasos, 0]);
    if (!disco(g, cam, C, [rb, 0, 0], [0, 0, rb])) return;
    g.fillStyle = rgb(c, s === pasos ? 0.95 : 0.42 + 0.06 * s / pasos);
    g.beginPath(); g.arc(0, 0, 1, 0, 6.2832); g.fill();
    if (s === pasos) {
      const gr = g.createRadialGradient(-0.35, -0.35, 0.05, 0, 0, 1.05);
      gr.addColorStop(0, `rgba(255,220,210,${0.55 + 0.4 * brillo})`); gr.addColorStop(0.45, rgb(c, 1.05 + 0.4 * brillo)); gr.addColorStop(1, rgb(c, 0.6));
      g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 0.98, 0, 6.2832); g.fill();
      g.strokeStyle = rgb(c, 0.55); g.lineWidth = 0.05; g.setLineDash([0.12, 0.08]);
      g.beginPath(); g.arc(0, 0, 0.72, 0, 6.2832); g.stroke(); g.setLineDash([]);
      g.globalAlpha *= 0.12; g.globalCompositeOperation = "multiply"; g.drawImage(k.red2, -1, -1, 2, 2);
    }
    g.restore();
  }
}

// El nudo de hilos donde se juntan las seis costuras, y el agujerito en medio (todo en el plano de la punta).
const azN = k.azar(808);
const HILOS = Array.from({ length: 46 }, () => ({ a: azN() * 6.2832, r0: 0.05 + azN() * 0.08, r1: 0.01 + azN() * 0.05, c: azN() * 1.2 - 0.6, w: 0.6 + azN() * 0.8 }));
function nudo(g, cam, P, esc, n, ag, color) {
  if (!disco(g, cam, P, [esc, 0, 0], [0, 0, esc])) return;
  // el surco oscuro donde llegan las costuras
  if (n > 0) {
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, 0.2);
    gr.addColorStop(0, `rgba(40,4,8,${0.85 * n})`); gr.addColorStop(1, "rgba(40,4,8,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 0.2, 0, 6.2832); g.fill();
    g.lineCap = "round";
    for (const h of HILOS) {
      const x0 = Math.cos(h.a) * h.r0, y0 = Math.sin(h.a) * h.r0, x1 = Math.cos(h.a + h.c * 3) * h.r1, y1 = Math.sin(h.a + h.c * 3) * h.r1;
      g.strokeStyle = `rgba(${color[0] > 150 ? "120,20,26" : "60,50,40"},${n})`; g.lineWidth = 0.008 * h.w;
      g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(Math.cos(h.a + h.c) * 0.09, Math.sin(h.a + h.c) * 0.09, x1, y1); g.stroke();
      g.strokeStyle = `rgba(255,140,140,${0.35 * n})`; g.lineWidth = 0.003 * h.w;
      g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(Math.cos(h.a + h.c) * 0.09, Math.sin(h.a + h.c) * 0.09, x1, y1); g.stroke();
    }
  }
  if (ag > 0) {
    const r = 0.035 * ag;
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, r * 1.6);
    gr.addColorStop(0, "#000"); gr.addColorStop(0.6, "#050102"); gr.addColorStop(1, "rgba(5,1,2,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r * 1.6, 0, 6.2832); g.fill();
  }
  g.restore();
}

// La gorra con textura de tela, en su capa (al: transparencia de toda la gorra).
export function gorraConTela(g, cam, op = {}, al = 1) {
  // varias capas: el lienzo dibujado se lee al final del fotograma, así que cada gorra del mismo fotograma va en la suya
  capa ??= Array.from({ length: 4 }, () => k.lienzo(1080, 1920)); tela ??= hacerTela();
  turno = (turno + 1) % capa.length;
  const lz = capa[turno], c = lz.getContext("2d");
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = "source-over";
  c.clearRect(0, 0, 1080, 1920);
  const lista = Array.isArray(op) ? op : [op];
  const d = (o) => k.largo(res(o.pos || [0, 0, 0], cam.p));
  for (const o of lista.slice().sort((a, b) => d(b) - d(a))) {
    if (o.sombra !== false) sombraSuelo(c, cam, [(o.pos || [0, 0, 0])[0], o.suelo ?? -0.04, (o.pos || [0, 0, 0])[2] + 0.2 * (o.esc || 1)], 1.5 * (o.esc || 1), 0.45 * (o.alSombra ?? 1));
    gorra(c, cam, o);
  }
  c.globalCompositeOperation = "source-atop"; c.globalAlpha = 0.07; c.drawImage(tela, 0, 0);
  c.globalAlpha = 1; c.globalCompositeOperation = "source-over";
  // sombra suave en el suelo
  g.save(); g.globalAlpha *= al; g.drawImage(lz, 0, 0); g.restore();
}

// La sombra de contacto en el suelo (y = suelo), debajo de algo de radio r en (x, z).
export function sombraSuelo(g, cam, C, r, al = 0.5) {
  if (!disco(g, cam, C, [r, 0, 0], [0, 0, r])) return;
  const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1);
  gr.addColorStop(0, `rgba(0,0,0,${al})`); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 1, 0, 6.2832); g.fill(); g.restore();
}
