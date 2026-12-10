// Lo que comparten los planos: el celular con su pantalla de colores, la red de hilos que hay debajo del vidrio (con
// una bolita de electricidad en cada cruce), el dedo y cómo se pone la «cámara» sobre un punto de la pantalla.
import * as k from "#kit";
import { telefono, pulgar, SW, SH, PW, PH, BISEL } from "#piezas/celular.js";

export { SW, SH };
const { suave: su, tramo: tr } = k;

// ------------------------------------------------------------------ la red
// En coordenadas de la pantalla (0..SW, 0..SH): 12 hilos de arriba abajo y 24 de lado a lado.
export const PASO = 54, NC = 12, NF = 24;
export const colX = (i) => PASO / 2 + PASO * i;
export const filaY = (j) => PASO / 2 + PASO * j;
export const CIAN = "90,220,255", MAGENTA = "255,90,210", AMARILLO = "255,214,90";

// La pantalla de colores (lo que se ve con el celular encendido): un fondo de pantalla y sus apps.
const APPS = [["#ff5f6d", "#ffc371"], ["#36d1dc", "#5b86e5"], ["#43e97b", "#38f9d7"], ["#f857a6", "#ff5858"],
  ["#7f7fd5", "#91eae4"], ["#f7971e", "#ffd200"], ["#00c6ff", "#0072ff"], ["#ee0979", "#ff6a00"],
  ["#a18cd1", "#fbc2eb"], ["#11998e", "#38ef7d"], ["#fc466b", "#3f5efb"], ["#fdbb2d", "#22c1c3"],
  ["#ff9a9e", "#fad0c4"], ["#4facfe", "#00f2fe"], ["#f093fb", "#f5576c"], ["#5ee7df", "#b490ca"]];
export const APP = (i) => ({ x: 96 + 152 * (i % 4), y: 300 + 170 * Math.floor(i / 4) });
export function pantallaDeColores(g, t, abre = -1, u = 0) {
  const fg = g.createLinearGradient(0, 0, SW, SH);
  fg.addColorStop(0, "#3a1c71"); fg.addColorStop(0.45, "#d76d77"); fg.addColorStop(1, "#ffaf7b");
  g.fillStyle = fg; g.fillRect(0, 0, SW, SH);
  g.save(); g.globalCompositeOperation = "lighter";
  k.brillo(g, 140, 980, 900, "255,120,200", 0.35); k.brillo(g, 520, 260, 800, "120,160,255", 0.35);
  g.restore();
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.12; g.drawImage(k.manchas, 0, 0, SW, SH); g.restore();
  // la hora
  g.fillStyle = "rgba(255,255,255,0.95)"; g.font = "700 30px Figtree"; g.textAlign = "left"; g.fillText("10:24", 46, 52);
  for (let i = 0; i < 16; i++) {
    const { x, y } = APP(i), a = APPS[i];
    g.save(); g.shadowColor = "rgba(0,0,0,0.3)"; g.shadowBlur = 16; g.shadowOffsetY = 6;
    k.redondo(g, x - 52, y - 52, 104, 104, 28);
    const ig = g.createLinearGradient(x - 52, y - 52, x + 52, y + 52); ig.addColorStop(0, a[0]); ig.addColorStop(1, a[1]);
    g.fillStyle = ig; g.fill(); g.restore();
    g.fillStyle = "rgba(255,255,255,0.28)"; k.redondo(g, x - 46, y - 48, 92, 40, 20); g.fill();
    g.fillStyle = "rgba(255,255,255,0.92)";
    g.beginPath();
    if (i % 3 === 0) g.arc(x, y + 4, 22, 0, Math.PI * 2);
    else if (i % 3 === 1) { k.redondo(g, x - 24, y - 18, 48, 40, 9); }
    else { g.moveTo(x, y - 26); g.lineTo(x + 24, y + 20); g.lineTo(x - 24, y + 20); g.closePath(); }
    g.fill();
  }
  // la app que se abre: crece desde su icono hasta llenar la pantalla
  if (abre >= 0 && u > 0) {
    const { x, y } = APP(abre), e = k.entra(u), a = APPS[abre];
    const x0 = k.mez(x - 52, 0, e), y0 = k.mez(y - 52, 0, e), w = k.mez(104, SW, e), h = k.mez(104, SH, e);
    k.redondo(g, x0, y0, w, h, k.mez(28, 60, e));
    const ig = g.createLinearGradient(x0, y0, x0 + w, y0 + h); ig.addColorStop(0, a[0]); ig.addColorStop(1, a[1]);
    g.fillStyle = ig; g.fill();
    g.fillStyle = `rgba(255,255,255,${0.92})`; g.beginPath(); g.arc(x0 + w / 2, y0 + h / 2, k.mez(22, 90, e), 0, Math.PI * 2); g.fill();
  }
}

// El fondo de la red: el vidrio oscuro por dentro, azul noche, con su textura.
function fondoRed(g, al) {
  if (al <= 0) return;
  g.save(); g.globalAlpha *= al;
  const fg = g.createLinearGradient(0, 0, SW, SH);
  fg.addColorStop(0, "#071430"); fg.addColorStop(0.5, "#0b1f4a"); fg.addColorStop(1, "#070f26");
  g.fillStyle = fg; g.fillRect(0, 0, SW, SH);
  g.globalCompositeOperation = "screen"; g.globalAlpha *= 0.08; g.drawImage(k.manchas, 0, 0, SW, SH);
  g.restore();
}

// La red. o:
//   al: lo que se ve (0..1); fondo: lo opaco del fondo azul (0..1)
//   ola: { x, y, r } la red se enciende dentro de ese círculo (con borde brillante)
//   filas(j) / cols(i): lo encendido de cada hilo (0..1); pulsoF(j, x) / pulsoC(i, y): luz extra que corre por el hilo
//   carga(i, j): la bolita del cruce (0..1); late: lo que laten las bolitas; oscuro(i, j): el cruce robado (0..1)
//   esc: la escala a la que se ve (para el grosor de la luz)
export function red(g, t, o = {}) {
  const al = o.al ?? 1; if (al <= 0) return;
  fondoRed(g, (o.fondo ?? 1) * al);
  const ola = o.ola, dentro = (x, y) => (!ola ? 1 : su(Math.max(0, Math.min(1, (ola.r - Math.hypot(x - ola.x, y - ola.y)) / 120))));
  const filas = o.filas || (() => 1), cols = o.cols || (() => 1);
  g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round";
  const hilo = (x0, y0, x1, y1, rgb, a) => {
    if (a <= 0.01) return;
    // la luz que corre por el hilo: un degradado
    const anch = [26, 11, 4.2];
    const als = [0.12, 0.32, 0.95];
    for (let q = 0; q < 3; q++) {
      g.strokeStyle = `rgba(${rgb},${a * als[q]})`;
      g.lineWidth = anch[q]; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    }
    g.strokeStyle = `rgba(255,255,255,${a * 0.55})`; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
  };
  // la ola, con su máscara: se dibuja en trozos para que se encienda de dentro afuera
  const tramos = 16;
  for (let j = 0; j < NF; j++) {
    const y = filaY(j), a = filas(j) * al;
    for (let s = 0; s < tramos; s++) {
      const x0 = (SW * s) / tramos, x1 = (SW * (s + 1)) / tramos, d = dentro((x0 + x1) / 2, y);
      hilo(x0 - (s ? 0 : 20), y, x1 + (s === tramos - 1 ? 20 : 0), y, CIAN, a * d * 0.85);
    }
    if (o.pulsoF) { const px = o.pulsoF(j); if (px != null) pulsoLuz(g, px, y, CIAN, a, true); }
  }
  for (let i = 0; i < NC; i++) {
    const x = colX(i), a = cols(i) * al;
    for (let s = 0; s < tramos * 2; s++) {
      const y0 = (SH * s) / (tramos * 2), y1 = (SH * (s + 1)) / (tramos * 2), d = dentro(x, (y0 + y1) / 2);
      hilo(x, y0 - (s ? 0 : 20), x, y1 + (s === tramos * 2 - 1 ? 20 : 0), MAGENTA, a * d * 0.85);
    }
    if (o.pulsoC) { const py = o.pulsoC(i); if (py != null) pulsoLuz(g, x, py, MAGENTA, a, false); }
  }
  // el borde de la ola
  if (ola && ola.r > 0 && ola.r < 1700) {
    g.strokeStyle = `rgba(200,245,255,${0.5 * al})`; g.lineWidth = 10; g.beginPath(); g.arc(ola.x, ola.y, ola.r, 0, Math.PI * 1.98); g.stroke();
    g.strokeStyle = `rgba(120,220,255,${0.18 * al})`; g.lineWidth = 46; g.beginPath(); g.arc(ola.x, ola.y, ola.r - 10, 0, Math.PI * 1.98); g.stroke();
  }
  g.restore();
  // las bolitas de los cruces
  if (o.carga) {
    for (let j = 0; j < NF; j++) for (let i = 0; i < NC; i++) {
      const c = o.carga(i, j) * al; if (c <= 0.01) continue;
      const x = colX(i), y = filaY(j);
      const late = 1 + (o.late || 0) * 0.12 * Math.sin(t * 3.2 + i * 0.7 + j * 0.45);
      bolita(g, x, y, 9.5 * late * (0.4 + 0.6 * c), c, o.oscuro ? o.oscuro(i, j) : 0);
    }
  }
}

// Luz que corre por un hilo (un destello alargado).
function pulsoLuz(g, x, y, rgb, a, horizontal) {
  if (a <= 0.01) return;
  g.save(); g.translate(x, y); if (!horizontal) g.rotate(Math.PI / 2);
  const gr = g.createLinearGradient(-90, 0, 30, 0);
  gr.addColorStop(0, `rgba(${rgb},0)`); gr.addColorStop(0.75, `rgba(${rgb},${0.8 * a})`); gr.addColorStop(1, `rgba(255,255,255,${a})`);
  g.fillStyle = gr; k.redondo(g, -90, -7, 120, 14, 7); g.fill();
  g.restore();
  k.brillo(g, x, y, 70, "255,255,255", 0.7 * a);
  k.brillo(g, x, y, 150, rgb, 0.45 * a);
}

// Una bolita de electricidad: amarilla con brillo, con volumen. oscuro: 1 = robada (se queda un anillo apagado).
export function bolita(g, x, y, r, c = 1, oscuro = 0) {
  const vivo = c * (1 - oscuro);
  if (oscuro > 0.01) {
    g.save(); g.globalAlpha *= Math.min(1, oscuro) * c;
    g.fillStyle = "rgba(4,8,20,0.92)"; g.beginPath(); g.arc(x, y, r * 2.2, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "rgba(255,214,90,0.4)"; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r * 1.2, 0, Math.PI * 1.98); g.stroke();
    g.restore();
  }
  if (vivo <= 0.01) return;
  k.brillo(g, x, y, r * 9, AMARILLO, 0.55 * vivo);
  g.save(); g.globalAlpha *= Math.min(1, vivo * 1.2);
  const bg = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
  bg.addColorStop(0, "#fffbe6"); bg.addColorStop(0.45, "#ffd75a"); bg.addColorStop(1, "#e08a10");
  g.fillStyle = bg; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  g.restore();
  k.brillo(g, x, y, r * 3, "255,255,230", 0.6 * vivo);
}

// ------------------------------------------------------------------ la cámara sobre el celular
// Dónde poner el celular para que el punto (px, py) de su pantalla quede en (X, Y) de la imagen, a escala esc y girado.
export function encuadre(px, py, esc, giro = 0, X = 540, Y = 960) {
  const dx = (px + BISEL - PW / 2) * esc, dy = (py + BISEL - PH / 2) * esc, c = Math.cos(giro), s = Math.sin(giro);
  return { cx: X - (dx * c - dy * s), cy: Y - (dx * s + dy * c), esc, giro };
}
export function celular(g, v, pantalla, encima = null, reflejo = 1) {
  telefono(g, v.cx, v.cy, v.esc, v.giro, pantalla, reflejo, encima);
}

// El fondo de todo lo del celular: azul noche, con una luz cian detrás.
export function fondoNoche(g, luz = 0.35) {
  const fg = g.createLinearGradient(0, 0, 0, 1920);
  fg.addColorStop(0, "#060a1c"); fg.addColorStop(0.5, "#10163a"); fg.addColorStop(1, "#050817");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter";
  const l = g.createRadialGradient(540, 980, 60, 540, 980, 1000);
  l.addColorStop(0, `rgba(80,170,255,${luz})`); l.addColorStop(0.5, `rgba(150,80,255,${luz * 0.35})`); l.addColorStop(1, "rgba(150,80,255,0)");
  g.fillStyle = l; g.fillRect(0, 0, 1080, 1920);
  g.restore();
}

// ------------------------------------------------------------------ el dedo
// El dedo que toca (la uña hacia la cámara), en coordenadas de la pantalla: la yema en (x, y). lejos: 0 = tocando;
// 1 = cerca de la cámara (más grande y con la sombra lejos). ang: hacia dónde sale el resto del dedo.
export function dedo(g, x, y, lejos = 0, ang = -0.35, al = 1) {
  if (al <= 0.01) return;
  const s = 1 + 1.6 * lejos;
  g.save(); g.globalAlpha *= al;
  g.translate(x, y); g.scale(s, s); g.translate(-x, -y);
  pulgar(g, x, y, ang, 1 - Math.min(1, lejos * 3), 1300);
  g.restore();
}

// Una onda de luz que sale de donde toca la yema (u: segundos desde el toque).
export function ondaToque(g, x, y, u, tam = 1, rgb = "160,240,255") {
  if (u < 0 || u > 1.2) return;
  g.save(); g.globalCompositeOperation = "lighter";
  for (let q = 0; q < 2; q++) {
    const uu = u - q * 0.16; if (uu < 0) continue;
    const r = (40 + 380 * k.entra(Math.min(1, uu / 0.9))) * tam, a = Math.max(0, 1 - uu / 0.9);
    g.strokeStyle = `rgba(${rgb},${0.85 * a})`; g.lineWidth = 9 * tam; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 1.98); g.stroke();
    g.strokeStyle = `rgba(${rgb},${0.25 * a})`; g.lineWidth = 34 * tam; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 1.98); g.stroke();
  }
  g.restore();
  k.brillo(g, x, y, 420 * tam, rgb, 0.9 * Math.exp(-u * 4));
}

// ------------------------------------------------------------------ el dedo por dentro (translúcido)
// Un dedo de vidrio rosado: la yema en (x, y); el resto sale hacia ang (0 = hacia abajo, π = hacia arriba). W: ancho.
// o.nivel: cuánta electricidad lleva dentro (0..1, se llena desde la base hacia la yema; con o.desdeYema, al revés).
// o.agua: lo que ondula (0..1). o.al: lo que se ve. o.corre: la luz corre hacia la yema (1) o hacia la base (-1).
// el dedo que apunta (la yema en 0,0 y el resto hacia +y), y si mano, el puño y el pulgar por encima
const soloDedo = (g, W, L) => {
  g.moveTo(-W / 2, W / 2);
  g.arc(0, W / 2, W / 2, Math.PI, 0);
  g.bezierCurveTo(W * 0.52, L * 0.35, W * 0.6, L * 0.7, W * 0.62, L); g.lineTo(-W * 0.62, L);
  g.bezierCurveTo(-W * 0.6, L * 0.7, -W * 0.52, L * 0.35, -W / 2, W / 2); g.closePath();
};
const puno = (g, W, L) => {
  k.redondo(g, -W * 0.7, L - W * 0.35, W * 2.35, W * 2.4, W * 0.85);
};
const pulgarMano = (g, W, L) => { g.moveTo(-W * 0.62 + W * 0.4, L + W * 0.7); g.ellipse(-W * 0.62, L + W * 0.7, W * 0.4, W * 0.9, -0.3, 0, Math.PI * 2); };
const formaDedo = (g, W, L, mano = false) => {
  g.beginPath();
  if (mano) { puno(g, W, L); pulgarMano(g, W, L); }
  soloDedo(g, W, L);
};
// los bordes sin las líneas de dentro: cada parte se perfila solo por fuera de las otras
function perfila(g, W, L, mano) {
  if (!mano) { formaDedo(g, W, L); g.stroke(); return; }
  const fuera = (dibujaOtras) => { g.save(); g.beginPath(); g.rect(-5000, -5000, 10000, 10000); dibujaOtras(); g.clip("evenodd"); };
  fuera(() => { puno(g, W, L); pulgarMano(g, W, L); }); g.beginPath(); soloDedo(g, W, L); g.stroke(); g.restore();
  fuera(() => { soloDedo(g, W, L); pulgarMano(g, W, L); }); g.beginPath(); puno(g, W, L); g.stroke(); g.restore();
  fuera(() => { soloDedo(g, W, L); }); g.beginPath(); pulgarMano(g, W, L); g.stroke(); g.restore();
}
export function dedoDeVidrio(g, x, y, ang, W, L, t, o = {}) {
  const al = o.al ?? 1; if (al <= 0.01) return;
  const nivel = o.nivel ?? 0, agua = o.agua ?? 0, corre = o.corre ?? 1;
  g.save(); g.translate(x, y); g.rotate(ang); g.globalAlpha *= al;
  // sombra suave detrás
  g.save(); g.translate(W * 0.08, W * 0.12); g.filter = "blur(30px)"; formaDedo(g, W, L, o.mano); g.fillStyle = "rgba(0,0,0,0.35)"; g.fill(); g.restore();
  // el cuerpo: piel translúcida, más clara en los bordes
  formaDedo(g, W, L, o.mano);
  const piel = g.createLinearGradient(-W * 0.62, 0, W * 0.62, 0);
  piel.addColorStop(0, "rgba(255,150,140,0.42)"); piel.addColorStop(0.25, "rgba(255,190,175,0.16)"); piel.addColorStop(0.5, "rgba(255,205,190,0.10)");
  piel.addColorStop(0.75, "rgba(255,190,175,0.16)"); piel.addColorStop(1, "rgba(255,150,140,0.42)");
  g.fillStyle = piel; g.fill();
  g.save(); formaDedo(g, W, L, o.mano); g.clip();
  // la electricidad de dentro, como un líquido de luz con su superficie ondulada
  if (nivel > 0.001) {
    g.globalCompositeOperation = "lighter";
    const base = o.mano ? L + W * 2.1 : L, largo = base + W * 0.1;
    const borde = o.desdeYema ? nivel * largo : base - nivel * largo;
    const amp = W * (0.025 + 0.06 * agua);
    g.beginPath();
    const y0 = o.desdeYema ? -10 : base + 10;
    g.moveTo(-2 * W, y0);
    for (let q = 0; q <= 40; q++) {
      const xx = -2 * W + (4 * W * q) / 40;
      g.lineTo(xx, borde + amp * Math.sin(xx / W * 7 + t * 6) + amp * 0.6 * Math.sin(xx / W * 13 - t * 9));
    }
    g.lineTo(2 * W, y0); g.closePath();
    const lg = g.createLinearGradient(0, 0, 0, L);
    lg.addColorStop(0, "rgba(255,225,120,0.55)"); lg.addColorStop(1, "rgba(255,170,50,0.4)");
    g.fillStyle = lg; g.fill();
    // la luz que corre por dentro
    g.save(); g.clip();
    g.lineCap = "round";
    for (let q = 0; q < 9; q++) {
      const xx = -W * 0.42 + (W * 0.84 * q) / 8;
      for (let r = 0; r < 3; r++) {
        const fase = ((t * 1.1 * corre + q * 0.37 + r / 3) % 1 + 1) % 1;
        const yy = corre > 0 ? L - fase * (L + W) : fase * (L + W) - W * 0.2;
        g.strokeStyle = `rgba(255,250,210,0.2)`; g.lineWidth = W * 0.022;
        g.beginPath(); g.moveTo(xx + Math.sin(yy / 90 + q) * W * 0.04, yy); g.lineTo(xx + Math.sin((yy + W * 0.35) / 90 + q) * W * 0.04, yy + W * 0.35 * corre); g.stroke();
      }
    }
    // como el agua: la red de luz de una piscina, en amarillo
    if (agua > 0.01) {
      g.globalAlpha *= 0.3 * agua;
      const tam = W * 2.2, dx = (t * 60) % tam, dy = (t * 40) % tam;
      for (let a = -2; a < 3; a++) for (let b = -1; b < Math.ceil((L + 2.5 * W) / tam) + 1; b++) g.drawImage(k.causticas, a * tam - dx, b * tam - dy, tam, tam);
    }
    g.restore();
  }
  g.restore();
  // el borde de luz y la uña, apenas
  g.save(); g.globalCompositeOperation = "lighter";
  g.strokeStyle = "rgba(255,215,200,0.55)"; g.lineWidth = Math.max(3, W * 0.018); perfila(g, W, L, o.mano);
  g.strokeStyle = "rgba(255,160,150,0.18)"; g.lineWidth = W * 0.08; perfila(g, W, L, o.mano);
  if (o.mano) {
    // los nudillos de los dedos doblados
    g.strokeStyle = "rgba(255,215,200,0.3)"; g.lineWidth = Math.max(2, W * 0.014);
    for (let q = 0; q < 3; q++) { const xx = W * (0.75 + 0.42 * q); g.beginPath(); g.moveTo(xx - W * 0.17, L + W * 0.05); g.quadraticCurveTo(xx, L - W * 0.12, xx + W * 0.17, L + W * 0.05); g.stroke(); }
  }
  g.strokeStyle = "rgba(255,215,200,0.3)"; g.lineWidth = Math.max(2, W * 0.014);
  for (const yy of [L * 0.42, L * 0.46, L * 0.8, L * 0.84]) { g.beginPath(); g.moveTo(-W * 0.28, yy); g.quadraticCurveTo(0, yy + W * 0.06, W * 0.28, yy); g.stroke(); }
  k.redondo(g, -W * 0.3, W * 0.1, W * 0.6, W * 0.78, W * 0.26); g.strokeStyle = "rgba(255,235,225,0.35)"; g.lineWidth = Math.max(2, W * 0.012); g.stroke();
  g.restore();
  g.restore();
}

// Un velo oscuro suave detrás del subtítulo, cuando detrás hay algo claro.
export function veloSub(g, a = 1) {
  if (a <= 0) return;
  const vg = g.createLinearGradient(0, 230, 0, 600);
  vg.addColorStop(0, "rgba(3,6,18,0)"); vg.addColorStop(0.35, `rgba(3,6,18,${0.55 * a})`); vg.addColorStop(0.65, `rgba(3,6,18,${0.55 * a})`); vg.addColorStop(1, "rgba(3,6,18,0)");
  g.fillStyle = vg; g.fillRect(0, 230, 1080, 370);
}

// ------------------------------------------------------------------ el guante de lana
// Un dedo con guante de lana roja, como el dedo de verdad: la yema en (x, y), el resto hacia ang. lejos: 0 = tocando.
// ver: lo que se ve el guante (menos de 1 deja ver lo de debajo, como una radiografía).
const formaGuante = (g, W, L) => {
  g.beginPath(); g.moveTo(-W / 2, W / 2);
  g.arc(0, W / 2, W / 2, Math.PI, 0);
  g.bezierCurveTo(W * 0.54, L * 0.35, W * 0.64, L * 0.7, W * 0.68, L); g.lineTo(-W * 0.68, L);
  g.bezierCurveTo(-W * 0.64, L * 0.7, -W * 0.54, L * 0.35, -W / 2, W / 2); g.closePath();
};
export function guante(g, x, y, ang = -0.35, lejos = 0, ver = 1, L = 1300) {
  const W = 172, s = 1 + 1.6 * lejos;
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(ang); g.translate(0, -W * 0.3);
  if (ver >= 0.99) { g.save(); g.translate(18 + 30 * lejos, 26 + 40 * lejos); g.filter = "blur(18px)"; formaGuante(g, W, L); g.fillStyle = "rgba(0,0,0,0.4)"; g.fill(); g.restore(); }
  g.globalAlpha *= ver;
  formaGuante(g, W, L);
  const lana = g.createLinearGradient(-W * 0.68, 0, W * 0.68, 0);
  lana.addColorStop(0, "#5e0d12"); lana.addColorStop(0.25, "#b3202a"); lana.addColorStop(0.5, "#d93a3f"); lana.addColorStop(0.75, "#a81c25"); lana.addColorStop(1, "#4f0a0f");
  g.fillStyle = lana; g.fill();
  // el tejido: filas de puntos en V
  g.save(); formaGuante(g, W, L); g.clip();
  g.strokeStyle = "rgba(255,150,150,0.28)"; g.lineWidth = 3.2; g.lineCap = "round";
  for (let yy = 6; yy < L; yy += 20) for (let xx = -W * 0.7; xx < W * 0.7; xx += 22) {
    g.beginPath(); g.moveTo(xx - 7, yy - 6); g.lineTo(xx, yy + 5); g.lineTo(xx + 7, yy - 6); g.stroke();
  }
  g.strokeStyle = "rgba(60,0,5,0.35)"; g.lineWidth = 2;
  for (let yy = 16; yy < L; yy += 20) { g.beginPath(); g.moveTo(-W, yy); g.lineTo(W, yy); g.stroke(); }
  g.globalCompositeOperation = "multiply"; g.globalAlpha *= 0.3; g.drawImage(k.manchas, -W, 0, W * 2, L);
  g.restore();
  // la pelusa del borde
  formaGuante(g, W, L); g.strokeStyle = "rgba(255,170,170,0.35)"; g.lineWidth = 5; g.setLineDash([3, 5]); g.stroke(); g.setLineDash([]);
  g.restore();
}
