// Lo que comparten los planos de este video: el mapa del celular (con su zoom de la Tierra a la calle), el punto azul,
// el celular con el mapa dentro y el cielo.
//
// El zoom del mapa va por un solo número, L (logarítmico): L = 0, la calle (las cuadras se ven como en el celular);
// L ≈ 3, la ciudad entera; L ≈ 9, la Tierra entera dentro de la pantalla del celular.
import * as k from "#kit";
import { telefono, SW, SH, LLENA } from "#piezas/celular.js";

export { SW, SH, LLENA };
export const cielo = k.cielo(7, 900, [0, 0, 0], 900, 60);
const camFija = k.mira([0, 0, 0], [0, 0, -1]);

// ---------------------------------------------------------------- el mapa
const LG = 9, RG = 380; // a L = LG, la Tierra mide RG px de radio en la pantalla del celular
const radioTierra = (L) => RG * Math.exp(LG - L);

// una cuadrícula girada con curvas suaves: las calles (cada 140) y las avenidas (cada 700)
const ANG = 0.32, ca = Math.cos(ANG), sa = Math.sin(ANG);
const onda = (x, f, a, fase) => a * Math.sin(x * f + fase) + a * 0.5 * Math.sin(x * f * 2.3 + fase * 1.7);
// las nubes: blancas y suaves, que se apagan hacia el borde (sin costuras al soltarlas sobre el mapa)
let laNube = null;
const nubesTex = () => laNube ??= (() => {
  const N = 1024, l = k.lienzo(N), c = l.getContext("2d");
  c.globalAlpha = 0.9; c.drawImage(k.manchas, 0, 0, N, N);
  c.globalCompositeOperation = "multiply"; c.globalAlpha = 1; c.fillStyle = "#cfe0ff"; c.fillRect(0, 0, N, N);
  c.globalCompositeOperation = "destination-in";
  const gr = c.createRadialGradient(N / 2, N / 2, N * 0.2, N / 2, N / 2, N / 2);
  gr.addColorStop(0, "rgba(0,0,0,1)"); gr.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = gr; c.fillRect(0, 0, N, N);
  return k.fijar(l);
})();
const hash = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };

// Dibuja el mapa en un rectángulo w × h (su centro, el punto azul), a zoom L. t: el segundo (para el agua).
export function mapa(g, w, h, L, t = 0, ox = 0, oy = 0) {
  const cx = w / 2, cy = h / 2, s = Math.exp(-L);
  // el fondo: tierra de noche
  g.fillStyle = "#161d2b"; g.fillRect(0, 0, w, h);
  // de lejos (L 2,4 a 7): las nubes y la luz de la ciudad. Zoom sin costuras: dos capas de nubes, cada una el doble de
  // grande que la otra, que se van relevando.
  const lejos = k.suave(k.tramo(L, 2.4, 3.6));
  if (lejos > 0) {
    const rc = 2600 * s + 40; // la ciudad: luz cálida
    g.save(); g.globalAlpha *= lejos;
    k.brillo(g, cx, cy, rc * 3.2, "255,170,90", 0.55);
    k.brillo(g, cx, cy, rc * 1.4, "255,200,140", 0.4);
    const nubes = k.suave(k.tramo(L, 3.4, 4.6)) * (1 - k.suave(k.tramo(L, 7.0, 7.8)));
    if (nubes > 0) {
      const oct = (L - 3) / Math.LN2, f = oct - Math.floor(oct);
      for (let j = 0; j < 2; j++) {
        // cada capa es siempre la misma (n): al pasar de octava, la grande pasa a ser la pequeña sin salto
        const n = Math.floor(oct) + j, tam = 3000 * Math.pow(2, j - f), w = j === 0 ? Math.sin((Math.PI / 2) * (1 - f)) : Math.sin((Math.PI / 2) * f);
        g.save(); g.globalCompositeOperation = "screen"; g.globalAlpha *= nubes * 0.55 * w;
        g.translate(cx, cy); g.rotate(n * 0.7);
        g.drawImage(nubesTex(), -tam / 2, -tam / 2, tam, tam);
        g.restore();
      }
    }
    g.restore();
  }
  // el río
  const cerca = 1 - k.suave(k.tramo(L, 3.0, 4.2));
  if (cerca <= 0) return;
  g.save(); g.globalAlpha *= cerca;
  g.translate(cx, cy); g.scale(s, s); g.translate(-ox, -oy);
  const VIS = Math.max(w, h) / s + Math.hypot(ox, oy); // lo que se ve, en unidades del mapa
  g.lineCap = "round"; g.lineJoin = "round";
  g.beginPath();
  for (let y = -VIS; y <= VIS; y += VIS / 60) { const x = -900 + onda(y, 0.0016, 380, 0.5); y === -VIS ? g.moveTo(x, y) : g.lineTo(x, y); }
  g.strokeStyle = "#1c3d63"; g.lineWidth = Math.max(110, 6 / s); g.stroke();
  g.strokeStyle = "rgba(90,150,220,0.25)"; g.lineWidth = Math.max(30, 2 / s); g.stroke();
  // las cuadras: parques (verde) donde toca
  g.rotate(ANG);
  const P = 700, i0 = Math.floor(-VIS / P) - 1, i1 = Math.ceil(VIS / P) + 1;
  const calleAl = 1 - k.suave(k.tramo(L, 1.0, 2.2));
  g.save(); g.globalAlpha *= calleAl; g.fillStyle = "#1c2436";
  for (let i = i0; i <= i1; i++) for (let j = i0; j <= i1; j++) if (hash(j + 9, i) < 0.5) g.fillRect(i * P, j * P, P, P);
  g.restore();
  for (let i = i0; i <= i1; i++) for (let j = i0; j <= i1; j++) {
    if (hash(i, j) > 0.14 || (i === 0 && j === 0)) continue;
    g.fillStyle = `rgba(31,70,54,${1 - k.suave(k.tramo(L, 1.8, 2.8))})`; k.redondo(g, i * P + 60, j * P + 60, P - 120, P - 120, 40); g.fill();
  }
  // las calles (solo de cerca), luego las avenidas, luego la autopista
  const calle = 1 - k.suave(k.tramo(L, 1.0, 2.2));
  const linea = (paso, ancho, color, al) => {
    if (al <= 0.01) return;
    g.save(); g.globalAlpha *= al; g.strokeStyle = color; g.lineWidth = ancho;
    const a0 = Math.floor(-VIS / paso) - 1, a1 = Math.ceil(VIS / paso) + 1;
    for (let a = a0; a <= a1; a++) {
      g.beginPath();
      for (let b = -VIS; b <= VIS; b += paso / 2) { const x = a * paso + onda(b, 0.0009, 40, a); b === -VIS ? g.moveTo(x, b) : g.lineTo(x, b); }
      g.stroke();
      g.beginPath();
      for (let b = -VIS; b <= VIS; b += paso / 2) { const y = a * paso + onda(b, 0.0011, 40, a + 3); b === -VIS ? g.moveTo(b, y) : g.lineTo(b, y); }
      g.stroke();
    }
    g.restore();
  };
  linea(140, Math.max(14, 1.2 / s), "#2c3750", calle);
  linea(700, Math.max(34, 2.4 / s), "#46557a", 1);
  // la autopista: naranja, en diagonal
  g.beginPath();
  for (let b = -VIS; b <= VIS; b += VIS / 40) { const x = 1150 + onda(b, 0.0007, 220, 1.2); b === -VIS ? g.moveTo(x, b) : g.lineTo(x, b); }
  g.strokeStyle = "#a8742e"; g.lineWidth = Math.max(52, 3.4 / s); g.stroke();
  g.strokeStyle = "#e0a54b"; g.lineWidth = Math.max(26, 1.8 / s); g.stroke();
  g.restore();
}

// La Tierra en la pantalla del celular (L de 5 en adelante), con el punto de la ciudad en el centro.
export function tierraEnMapa(g, w, h, L, t = 0, gira = 0.18) {
  const R = radioTierra(L), al = k.suave(k.tramo(L, 5.6, 6.6));
  if (al <= 0 || R > 40000) return;
  g.save(); g.globalAlpha *= al;
  g.fillStyle = "#03050a"; g.fillRect(0, 0, w, h);
  g.translate(w / 2, h / 2); g.scale(w / 1080, w / 1080); g.translate(-540, -960);
  k.estrellas(g, camFija, null, cielo, 1);
  g.restore();
  g.save(); g.globalAlpha *= al;
  g.filter = `blur(${Math.min(10, Math.max(1.5, R / 400))}px)`;
  k.tierra(g, w / 2, h / 2, R, gira, -0.7, -0.5);
  g.restore();
  // tú, en la Tierra: un puntito azul que late
  const p = k.suave(k.tramo(L, 6.6, 7.4)) * al;
  if (p > 0) { g.save(); g.globalAlpha *= p; puntoAzul(g, w / 2, h / 2, 0.45, t); g.restore(); k.brillo(g, w / 2, h / 2, 160, "120,190,255", 0.6 * p); }
}

// El punto azul: su halo de precisión, el anillo blanco y el latido. esc: su tamaño (1 = normal). t: el segundo.
export function puntoAzul(g, x, y, esc = 1, t = 0, fuerte = 0) {
  const r = 26 * esc;
  g.save();
  // el latido: un anillo que sale cada 1,2 s
  const fase = (t % 1.2) / 1.2;
  g.globalAlpha *= 1;
  g.beginPath(); g.arc(x, y, r * (1.2 + 4.5 * fase), 0, Math.PI * 2);
  g.fillStyle = `rgba(60,150,255,${0.32 * (1 - fase)})`; g.fill();
  // el halo fijo
  g.beginPath(); g.arc(x, y, r * 3.2, 0, Math.PI * 2);
  g.fillStyle = "rgba(60,150,255,0.16)"; g.fill();
  g.strokeStyle = "rgba(90,170,255,0.45)"; g.lineWidth = 2.5 * esc; g.stroke();
  // la sombra, el borde blanco y el punto
  g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 14 * esc; g.shadowOffsetY = 4 * esc;
  g.beginPath(); g.arc(x, y, r * 1.28, 0, Math.PI * 2); g.fillStyle = "#ffffff"; g.fill();
  g.shadowColor = "transparent";
  const gr = g.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r);
  gr.addColorStop(0, "#7cc0ff"); gr.addColorStop(0.6, "#2a86ff"); gr.addColorStop(1, "#1560d8");
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = gr; g.fill();
  g.restore();
  if (fuerte > 0) k.brillo(g, x, y, r * 14, "120,190,255", fuerte);
}

// La pantalla del celular con el mapa: zoom L; extra(g) dibuja encima (en coordenadas de la pantalla).
export function pantallaMapa(g, L, t, extra) {
  mapa(g, SW, SH, L, t);
  tierraEnMapa(g, SW, SH, L, t);
  const al = 1 - k.suave(k.tramo(L, 6.4, 7.4));
  if (al > 0) { g.save(); g.globalAlpha *= al; puntoAzul(g, SW / 2, SH / 2, Math.min(1, 1.15 - 0.03 * L), t); g.restore(); }
  if (extra) extra(g);
}

// El celular con el mapa, su pantalla centrada en (cx, cy), a escala esc.
export function celularMapa(g, cx, cy, esc, L, t, extra, giro = 0) {
  telefono(g, cx, cy, esc, giro, (gp) => pantallaMapa(gp, L, t, extra), esc > 1.5 ? 0 : 1);
}

// El fondo del espacio, visto desde una cámara fija (para detrás del celular).
export function espacio(g, brillo = 1) {
  k.fondo(g, camFija, brillo);
  k.estrellas(g, camFija, null, cielo, brillo);
}

// La etiqueta de la señal: las barras (encendidas: barras, de 0 a 4) y, con rojo de 0 a 1, se vuelve roja, tachada y
// dice «SIN DATOS». En (x, y), con transparencia al y escala esc.
export function sinDatos(g, x, y, al = 1, esc = 1, barras = 0, rojo = 1) {
  if (al <= 0.003) return;
  g.save(); g.globalAlpha *= al; g.translate(x, y); g.scale(esc, esc);
  g.font = "800 50px Figtree";
  const tw = g.measureText("SIN DATOS").width, W = tw + 150, H = 92;
  g.shadowColor = "rgba(0,0,0,0.55)"; g.shadowBlur = 24; g.shadowOffsetY = 8;
  k.redondo(g, -W / 2, -H / 2, W, H, H / 2); g.fillStyle = k.mezColor("#2b3346", "#e5322b", rojo); g.fill();
  g.shadowColor = "transparent";
  const bg = g.createLinearGradient(0, -H / 2, 0, H / 2); bg.addColorStop(0, "rgba(255,255,255,0.22)"); bg.addColorStop(1, "rgba(255,255,255,0)");
  k.redondo(g, -W / 2, -H / 2, W, H, H / 2); g.fillStyle = bg; g.fill();
  // las barras
  const bx = -W / 2 + 36;
  for (let i = 0; i < 4; i++) {
    const on = Math.max(0, Math.min(1, barras - i));
    g.fillStyle = `rgba(255,255,255,${0.3 + 0.65 * Math.max(on, rojo)})`; k.redondo(g, bx + i * 15, 18 - (i + 1) * 10, 10, (i + 1) * 10, 3); g.fill();
  }
  if (rojo > 0) {
    g.save(); g.globalAlpha *= rojo;
    g.strokeStyle = "#fff"; g.lineWidth = 6; g.lineCap = "round";
    g.beginPath(); g.moveTo(bx - 6, -26); g.lineTo(bx + 62, 24); g.stroke();
    g.strokeStyle = "#e5322b"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(bx - 2, -28); g.lineTo(bx + 66, 22); g.stroke();
    g.fillStyle = "#fff"; g.textAlign = "left"; g.textBaseline = "middle";
    g.fillText("SIN DATOS", -W / 2 + 112, 3);
    g.restore();
  }
  if (rojo < 1) {
    g.save(); g.globalAlpha *= 1 - rojo;
    g.fillStyle = "#fff"; g.textAlign = "left"; g.textBaseline = "middle";
    g.fillText("DATOS", -W / 2 + 112, 3);
    g.restore();
  }
  g.restore();
}

// Un haz de señal que baja del cielo hasta (x1, y1) desde (x0, y0); u de 0 a 1: hasta dónde ha llegado. al: brillo.
export function senal(g, x0, y0, x1, y1, u, al = 1, color = "120,230,255") {
  if (u <= 0 || al <= 0.003) return;
  const xe = k.mez(x0, x1, u), ye = k.mez(y0, y1, u);
  g.save(); g.globalCompositeOperation = "lighter";
  const gr = g.createLinearGradient(x0, y0, xe, ye);
  gr.addColorStop(0, `rgba(${color},0)`); gr.addColorStop(0.6, `rgba(${color},${0.35 * al})`); gr.addColorStop(1, `rgba(${color},${0.95 * al})`);
  g.strokeStyle = gr; g.lineCap = "round";
  g.lineWidth = 16; g.globalAlpha *= 0.35; g.beginPath(); g.moveTo(x0, y0); g.lineTo(xe, ye); g.stroke();
  g.globalAlpha /= 0.35; g.lineWidth = 5; g.beginPath(); g.moveTo(x0, y0); g.lineTo(xe, ye); g.stroke();
  g.restore();
  k.brillo(g, xe, ye, 90, color, al);
}

// ---------------------------------------------------------------- los satélites
// La Tierra (radio 1) en el centro del mundo 3D. Treinta satélites en seis órbitas inclinadas (55°), a 4,17 radios de
// la Tierra (20.200 km de altura), cinco en cada una, dando vueltas sin parar.
export const RORB = 4.17, NSAT = 30, VEL = 0.3; // VEL: radianes por segundo (de mentira: para que se vea girar)
const INC = (55 * Math.PI) / 180;
export function satPos(i, t) {
  const p = Math.floor(i / 5), j = i % 5, raan = (p * Math.PI) / 3, a = (j / 5) * Math.PI * 2 + p * 0.45 + t * VEL;
  // en su plano: (cos a, sin a); inclinado INC sobre el eje x, luego girado raan sobre el eje y
  const x0 = Math.cos(a), y0 = Math.sin(a) * Math.sin(INC), z0 = Math.sin(a) * Math.cos(INC);
  const x = x0 * Math.cos(raan) + z0 * Math.sin(raan), z = -x0 * Math.sin(raan) + z0 * Math.cos(raan);
  return [x * RORB, y0 * RORB, z * RORB];
}
// la órbita entera de un plano, como lista de puntos (para dibujar su línea)
export function orbita(p) {
  const pts = [];
  for (let s = 0; s <= 96; s++) { const a = (s / 96) * Math.PI * 2, x0 = Math.cos(a), y0 = Math.sin(a) * Math.sin(INC), z0 = Math.sin(a) * Math.cos(INC), raan = (p * Math.PI) / 3;
    pts.push([(x0 * Math.cos(raan) + z0 * Math.sin(raan)) * RORB, y0 * RORB, (-x0 * Math.sin(raan) + z0 * Math.cos(raan)) * RORB]); }
  return pts;
}

// Un satélite GPS, de frente, centrado en (x, y), con su cuerpo de L px de ancho (los paneles salen a los lados).
// ang: su giro. luz: el brillo de su antena (0 a 1).
export function satelite(g, x, y, L, ang = 0, luz = 0) {
  if (L < 1.5) return;
  g.save(); g.translate(x, y); g.rotate(ang);
  const b = L / 2, pw = L * 1.55, ph = L * 0.62;
  // el brazo de los paneles
  g.fillStyle = "#9aa3b0"; g.fillRect(-b - L * 0.35, -L * 0.04, L * 2 + L * 0.7, L * 0.08);
  // los paneles solares: azul profundo con su rejilla y un reflejo
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? -b - L * 0.3 - pw : b + L * 0.3;
    const pg = g.createLinearGradient(x0, -ph / 2, x0 + pw, ph / 2);
    pg.addColorStop(0, "#2a5bd0"); pg.addColorStop(0.45, "#173a96"); pg.addColorStop(0.55, "#4f86ff"); pg.addColorStop(1, "#122c70");
    g.fillStyle = pg; g.fillRect(x0, -ph / 2, pw, ph);
    if (L > 14) {
      g.strokeStyle = "rgba(170,205,255,0.45)"; g.lineWidth = Math.max(1, L * 0.012);
      for (let c = 1; c < 6; c++) { g.beginPath(); g.moveTo(x0 + (pw * c) / 6, -ph / 2); g.lineTo(x0 + (pw * c) / 6, ph / 2); g.stroke(); }
      for (let r = 1; r < 3; r++) { g.beginPath(); g.moveTo(x0, -ph / 2 + (ph * r) / 3); g.lineTo(x0 + pw, -ph / 2 + (ph * r) / 3); g.stroke(); }
    }
    g.strokeStyle = "#c9d2de"; g.lineWidth = Math.max(1, L * 0.025); g.strokeRect(x0, -ph / 2, pw, ph);
  }
  // el cuerpo: lámina dorada
  const cg = g.createLinearGradient(-b, -b, b, b);
  cg.addColorStop(0, "#fff0a8"); cg.addColorStop(0.3, "#e9b53c"); cg.addColorStop(0.65, "#a8721c"); cg.addColorStop(1, "#5c3a0c");
  k.redondo(g, -b, -b * 1.1, L, L * 1.1, L * 0.08); g.fillStyle = cg; g.fill();
  if (L > 14) {
    g.save(); k.redondo(g, -b, -b * 1.1, L, L * 1.1, L * 0.08); g.clip();
    g.globalCompositeOperation = "multiply"; g.globalAlpha *= 0.22; g.drawImage(k.manchas, -b, -b * 1.1, L, L * 1.1);
    g.globalCompositeOperation = "source-over"; g.globalAlpha = 0.35; g.strokeStyle = "#7a4f12"; g.lineWidth = Math.max(1, L * 0.012);
    for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(-b, -b * 1.1 + (L * 1.1 * i) / 4); g.lineTo(b, -b * 1.1 + (L * 1.1 * i) / 4 + L * 0.03); g.stroke(); }
    g.restore();
  }
  // las antenas, abajo (miran a la Tierra)
  g.fillStyle = "#d9dee6"; k.redondo(g, -b * 0.55, b * 1.1, b * 1.1, L * 0.18, L * 0.05); g.fill();
  g.fillStyle = "#8f97a3"; for (let i = -2; i <= 2; i++) { g.beginPath(); g.arc(i * b * 0.22, b * 1.1 + L * 0.2, L * 0.05, 0, Math.PI * 2); g.fill(); }
  g.restore();
  // la luz de la antena
  k.brillo(g, x - Math.sin(ang) * b * 1.3, y + Math.cos(ang) * b * 1.3, L * 1.3, "120,230,255", 0.35 + 0.65 * luz);
}

// El reloj atómico: la hora con las millonésimas corriendo, en (x, y). t: el segundo del video.
export function relojAtomico(g, x, y, t, al = 1, tam = 92, color = "120,230,255") {
  const s = 7 + Math.floor(t), us = Math.floor((t * 1e6 * 7.31 + t * t * 913) % 1e6);
  const hh = "10:42:" + String(s % 60).padStart(2, "0"), frac = "," + String(us).padStart(6, "0");
  k.pastilla(g, x, y, hh, frac, color, al, tam);
}

// La Tierra de noche vista de lado: un arco enorme con el centro en (x, y) y radio R, azul oscuro con su atmósfera y las
// luces de las ciudades.
const luces = (() => { const az = k.azar(77), l = []; for (let i = 0; i < 260; i++) { const a = -Math.PI / 2 + (az() - 0.5) * 1.3, d = 1 - Math.pow(az(), 2) * 0.25; l.push([a, d, 0.4 + az() * 1.2, az()]); } return l; })();
export function tierraNoche(g, x, y, R) {
  g.save();
  // la atmósfera
  const at = g.createRadialGradient(x, y, R * 0.985, x, y, R * 1.06);
  at.addColorStop(0, "rgba(90,180,255,0.75)"); at.addColorStop(0.35, "rgba(60,140,255,0.25)"); at.addColorStop(1, "rgba(40,100,255,0)");
  g.fillStyle = at; g.beginPath(); g.arc(x, y, R * 1.06, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(x, y, R, 0, Math.PI * 2); g.clip();
  const gr = g.createRadialGradient(x, y - R * 0.6, R * 0.1, x, y, R);
  gr.addColorStop(0, "#1a4c8c"); gr.addColorStop(0.55, "#0c2a57"); gr.addColorStop(1, "#04112a");
  g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2);
  g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.55; g.drawImage(k.manchas, x - R, y - R, R * 2, R * 2);
  g.globalAlpha = 1; g.globalCompositeOperation = "lighter";
  for (const [a, d, tam, c] of luces) {
    const px = x + Math.cos(a) * R * d, py = y + Math.sin(a) * R * d;
    if (py > y - R * 0.55 + 600) continue;
    k.brillo(g, px, py, 18 * tam + 6, c > 0.3 ? "255,190,110" : "255,230,170", 0.55);
  }
  // el borde iluminado
  g.globalCompositeOperation = "source-over";
  g.strokeStyle = "rgba(150,210,255,0.6)"; g.lineWidth = 5; g.beginPath(); g.arc(x, y, R - 2, 0, Math.PI * 2); g.stroke();
  g.restore();
}

// Un reloj de agujas que brilla, en (x, y), de radio r. ang: el ángulo de su aguja (0 = las 12). color: "r,g,b" del
// borde. cuña: [desde, hasta] ángulos de una cuña roja (lo que se adelanta), o null. al: transparencia.
export function reloj(g, x, y, r, ang, color = "120,230,255", cuna = null, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.globalAlpha *= al;
  k.brillo(g, x, y, r * 3.2, color, 0.35);
  // el aro de metal
  g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 30; g.shadowOffsetY = 12;
  g.beginPath(); g.arc(x, y, r * 1.1, 0, Math.PI * 2);
  const aro = g.createLinearGradient(x - r, y - r, x + r, y + r);
  aro.addColorStop(0, "#e9edf3"); aro.addColorStop(0.5, "#7d8592"); aro.addColorStop(1, "#cfd5de");
  g.fillStyle = aro; g.fill(); g.shadowColor = "transparent";
  // la esfera
  const es = g.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r);
  es.addColorStop(0, "#1d2a45"); es.addColorStop(1, "#070b16");
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = es; g.fill();
  g.strokeStyle = `rgba(${color},0.9)`; g.lineWidth = r * 0.035; g.beginPath(); g.arc(x, y, r * 0.97, 0, Math.PI * 2); g.stroke();
  // la cuña
  if (cuna && Math.abs(cuna[1] - cuna[0]) > 0.005) {
    const [a0, a1] = cuna[0] < cuna[1] ? cuna : [cuna[1], cuna[0]];
    g.beginPath(); g.moveTo(x, y); g.arc(x, y, r * 0.9, a0 - Math.PI / 2, a1 - Math.PI / 2); g.closePath();
    g.fillStyle = "rgba(255,59,48,0.55)"; g.fill();
  }
  // las marcas
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2, lar = i % 5 === 0 ? 0.16 : 0.07;
    g.strokeStyle = i % 5 === 0 ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.45)"; g.lineWidth = r * (i % 5 === 0 ? 0.035 : 0.015);
    g.beginPath(); g.moveTo(x + Math.sin(a) * r * 0.9, y - Math.cos(a) * r * 0.9); g.lineTo(x + Math.sin(a) * r * (0.9 - lar), y - Math.cos(a) * r * (0.9 - lar)); g.stroke();
  }
  // la aguja
  g.save(); g.shadowColor = `rgba(${color},0.9)`; g.shadowBlur = 18;
  g.strokeStyle = `rgb(${color})`; g.lineWidth = r * 0.05; g.lineCap = "round";
  g.beginPath(); g.moveTo(x - Math.sin(ang) * r * 0.15, y + Math.cos(ang) * r * 0.15); g.lineTo(x + Math.sin(ang) * r * 0.82, y - Math.cos(ang) * r * 0.82); g.stroke();
  g.restore();
  g.beginPath(); g.arc(x, y, r * 0.07, 0, Math.PI * 2); g.fillStyle = "#fff"; g.fill();
  // el cristal
  const cr = g.createLinearGradient(x - r, y - r, x + r * 0.2, y + r * 0.2);
  cr.addColorStop(0, "rgba(255,255,255,0.16)"); cr.addColorStop(1, "rgba(255,255,255,0)");
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = cr; g.fill();
  g.restore();
}

// Un pin rojo de mapa (dónde estás de verdad), con la punta en (x, y).
export function pin(g, x, y, esc = 1, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.globalAlpha *= al; g.translate(x, y); g.scale(esc, esc);
  g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.ellipse(0, 4, 22, 8, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-18, -30, -46, -52, -46, -84); g.arc(0, -84, 46, Math.PI, 0); g.bezierCurveTo(46, -52, 18, -30, 0, 0); g.closePath();
  const gr = g.createLinearGradient(-46, -130, 46, 0); gr.addColorStop(0, "#ff7a6e"); gr.addColorStop(0.5, "#ff3b30"); gr.addColorStop(1, "#a3170f");
  g.fillStyle = gr; g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 16; g.fill(); g.shadowColor = "transparent";
  g.beginPath(); g.arc(0, -84, 17, 0, Math.PI * 2); g.fillStyle = "#7a0f09"; g.fill();
  g.restore();
}
