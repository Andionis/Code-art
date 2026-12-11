// Lo que comparten los planos de este vídeo: la misma Luna, el mismo mar de noche y el mismo cielo, para que de un
// plano al siguiente sea siempre la misma cosa, del mismo tamaño.
import * as k from "#kit";

const { azar, lienzo, fijar, ruido, mez } = k;

// ---------------------------------------------------------------- la Luna
// Su disco (1024 × 1024), hecho una vez: los mares oscuros, las tierras altas claras, cráteres con su borde de luz,
// los rayos de un cráter joven (como Tico) y el borde un poco más oscuro. Va ya con su sombreado: así aparece y se va
// entera con una sola transparencia.
const N = 2048;
export const discoLuna = (() => {
  const mares = ruido(512, 91, 2.6, 5, "crudo"), fino = ruido(1024, 93, 60, 3, "crudo"), medio = ruido(512, 97, 9, 3, "crudo");
  const l = lienzo(N), cx = l.getContext("2d"), img = cx.createImageData(N, N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = (x - N / 2) / (N / 2), dy = (y - N / 2) / (N / 2), r2 = dx * dx + dy * dy, q = (y * N + x) * 4;
    if (r2 > 1) { img.data[q + 3] = 0; continue; }
    const sx = Math.floor((x / N) * 511), sy = Math.floor((y / N) * 511), i = sy * 512 + sx, i2 = Math.floor((y / N) * 1023) * 1024 + Math.floor((x / N) * 1023);
    // los mares: manchas grandes, más en la mitad de arriba (como la cara que vemos)
    const m = mares.crudo[i] + 0.06 * (0.1 - dy);
    const mar = Math.max(0, Math.min(1, (m - 0.585) * 9));
    let b = mez(0.95, 0.5, mar) * (0.9 + 0.16 * (medio.crudo[i] - 0.5) * 2) * (0.9 + 0.16 * fino.crudo[i2]);
    // el borde, un poco más oscuro
    const mu = Math.sqrt(1 - r2);
    b *= 0.74 + 0.26 * Math.pow(mu, 0.45);
    // gris cálido en las tierras altas, gris azulado en los mares
    const R = 255 * b * mez(1.0, 0.92, mar), G = 255 * b * mez(0.97, 0.94, mar), B = 255 * b * mez(0.9, 1.0, mar);
    img.data[q] = Math.min(255, R); img.data[q + 1] = Math.min(255, G); img.data[q + 2] = Math.min(255, B); img.data[q + 3] = 255;
  }
  cx.putImageData(img, 0, 0);
  // los cráteres: el fondo un poco oscuro hacia la luz, el borde claro al otro lado
  cx.save(); cx.beginPath(); cx.arc(N / 2, N / 2, N / 2 - 1, 0, Math.PI * 2); cx.clip();
  const az = azar(404);
  for (let c = 0; c < 260; c++) {
    const rr = 4 + Math.pow(az(), 3.5) * 80, a = az() * Math.PI * 2, d = Math.sqrt(az()) * (N / 2 - rr);
    const x = N / 2 + Math.cos(a) * d, y = N / 2 + Math.sin(a) * d, al = 0.12 + az() * 0.14;
    // la hondonada: sombra hacia arriba a la izquierda (de donde viene la luz no llega dentro), luz al otro lado
    const os = cx.createRadialGradient(x - rr * 0.25, y - rr * 0.25, 0, x - rr * 0.15, y - rr * 0.15, rr);
    os.addColorStop(0, `rgba(45,42,52,${al})`); os.addColorStop(1, "rgba(45,42,52,0)");
    cx.fillStyle = os; cx.beginPath(); cx.arc(x - rr * 0.15, y - rr * 0.15, rr, 0, Math.PI * 2); cx.fill();
    const cl = cx.createRadialGradient(x + rr * 0.35, y + rr * 0.35, 0, x + rr * 0.3, y + rr * 0.3, rr * 0.7);
    cl.addColorStop(0, `rgba(255,252,240,${al * 0.9})`); cl.addColorStop(1, "rgba(255,252,240,0)");
    cx.fillStyle = cl; cx.beginPath(); cx.arc(x + rr * 0.3, y + rr * 0.3, rr * 0.7, 0, Math.PI * 2); cx.fill();
  }
  // un cráter joven con sus rayos claros, abajo
  const tx = N * 0.45, ty = N * 0.82, E = N / 1024;
  cx.globalCompositeOperation = "screen";
  for (let r = 0; r < 18; r++) {
    const a = az() * Math.PI * 2, L = (120 + az() * 330) * E, w = (2 + az() * 4) * E;
    const rg = cx.createLinearGradient(tx, ty, tx + Math.cos(a) * L, ty + Math.sin(a) * L);
    rg.addColorStop(0, "rgba(255,255,250,0.1)"); rg.addColorStop(1, "rgba(255,255,250,0)");
    cx.strokeStyle = rg; cx.lineWidth = w; cx.beginPath(); cx.moveTo(tx, ty); cx.lineTo(tx + Math.cos(a) * L, ty + Math.sin(a) * L); cx.stroke();
  }
  cx.globalCompositeOperation = "source-over";
  cx.fillStyle = "rgba(255,255,248,0.5)"; cx.beginPath(); cx.arc(tx, ty, 7 * E, 0, Math.PI * 2); cx.fill();
  cx.restore();
  return fijar(l);
})();

// La Luna llena en (x, y), de radio rad, con su halo de luz. al: transparencia (para que se vaya entera); luz: cuánto
// halo (0 a 1). gira: un giro del disco (radianes), por si rueda.
export function luna(g, x, y, rad, al = 1, luz = 1, gira = 0) {
  if (al <= 0.003 || rad < 0.5) return;
  g.save();
  // el halo, sumado
  if (luz > 0) {
    g.globalCompositeOperation = "lighter";
    const h = g.createRadialGradient(x, y, rad * 0.9, x, y, rad * 3.2);
    h.addColorStop(0, `rgba(200,215,255,${0.32 * al * luz})`); h.addColorStop(0.35, `rgba(150,175,240,${0.12 * al * luz})`); h.addColorStop(1, "rgba(120,150,230,0)");
    g.fillStyle = h; g.fillRect(x - rad * 3.2, y - rad * 3.2, rad * 6.4, rad * 6.4);
    g.globalCompositeOperation = "source-over";
  }
  g.globalAlpha *= al;
  g.translate(x, y); g.rotate(gira);
  g.drawImage(discoLuna, -rad, -rad, rad * 2, rad * 2);
  g.restore();
}

// La Luna vista en el espacio, con su lado de noche (la luz llega desde (lx, ly) de la pantalla).
export function lunaEspacio(g, x, y, rad, lx = -1, ly = -0.2, al = 1) {
  if (rad < 0.5 || al <= 0.003) return;
  g.save(); g.globalAlpha *= al;
  g.drawImage(discoLuna, x - rad, y - rad, rad * 2, rad * 2);
  const l = Math.hypot(lx, ly) || 1;
  const s = g.createLinearGradient(x + (lx / l) * rad, y + (ly / l) * rad, x - (lx / l) * rad, y - (ly / l) * rad);
  s.addColorStop(0, "rgba(0,0,0,0)"); s.addColorStop(0.45, "rgba(0,0,0,0.05)"); s.addColorStop(0.62, "rgba(2,3,8,0.75)"); s.addColorStop(1, "rgba(2,3,8,0.95)");
  g.fillStyle = s; g.beginPath(); g.arc(x, y, rad + 0.5, 0, Math.PI * 2); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- el cielo de noche y el mar
// Estrellas fijas de pantalla (un cielo lejano): x, y en un lienzo de 1080 × 2600 (se desplaza al bajar la cámara).
export const estrellasNoche = (() => {
  const az = azar(707), l = [];
  for (let i = 0; i < 900; i++) l.push({ x: az() * 1080, y: az() * 2600, r: 0.7 + Math.pow(az(), 4) * 2.6, b: 0.3 + az() * 0.7, c: az() < 0.15 ? "255,220,190" : az() < 0.3 ? "190,210,255" : "240,244,255", fase: az() * 6.28 });
  return l;
})();

// La Vía Láctea: una banda en diagonal de polvo de colores y miles de estrellas, la que se ve en una noche sin Luna
// (1080 × 2600, se pone sumada).
export const viaLactea = (() => {
  const W = 1080, H = 2600, l = lienzo(W, H), cx = l.getContext("2d");
  const n1 = ruido(256, 131, 4, 5, "manchas"), n2 = ruido(256, 137, 9, 4, "manchas");
  // la banda: de abajo a la izquierda a arriba a la derecha, por el centro del cielo
  cx.save(); cx.translate(W / 2, 1250); cx.rotate(-1.15);
  const band = (ancho, color, al, tex, sem) => {
    const tmp = lienzo(2600, ancho * 2), tc = tmp.getContext("2d");
    tc.drawImage(k.tenir(tex, color), 0, -(1300 - ancho), 2600, 2600);
    tc.globalCompositeOperation = "destination-in";
    const gr = tc.createLinearGradient(0, 0, 0, ancho * 2); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(0.5, "rgba(0,0,0,1)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    tc.fillStyle = gr; tc.fillRect(0, 0, 2600, ancho * 2);
    cx.globalAlpha = al; cx.globalCompositeOperation = "lighter"; cx.drawImage(tmp, -1300, -ancho);
  };
  band(620, "#2a1f58", 0.8, n1); band(380, "#25507e", 0.6, n2); band(200, "#b98aa8", 0.4, n1); band(90, "#ffe8d0", 0.3, n2);
  // la franja oscura de polvo por el medio
  cx.globalCompositeOperation = "source-over"; cx.globalAlpha = 0.45;
  const dark = lienzo(2600, 80), dc = dark.getContext("2d"); dc.drawImage(k.tenir(n2, "#05040a"), 0, 0, 2600, 80);
  dc.globalCompositeOperation = "destination-in"; const dg = dc.createLinearGradient(0, 0, 0, 80); dg.addColorStop(0, "rgba(0,0,0,0)"); dg.addColorStop(0.5, "rgba(0,0,0,1)"); dg.addColorStop(1, "rgba(0,0,0,0)"); dc.fillStyle = dg; dc.fillRect(0, 0, 2600, 80);
  cx.drawImage(dark, -1300, -30);
  // sus estrellas, muy juntas en el centro
  cx.globalAlpha = 1; cx.globalCompositeOperation = "lighter";
  const az = azar(141);
  for (let i = 0; i < 5000; i++) {
    const x = (az() - 0.5) * 2600, y = (az() + az() + az() - 1.5) * 300, r = 0.5 + Math.pow(az(), 5) * 2.2;
    cx.fillStyle = `rgba(${az() < 0.2 ? "255,215,190" : "235,240,255"},${0.25 + az() * 0.6})`; cx.fillRect(x, y, r, r);
  }
  cx.restore();
  return fijar(l);
})();

// El cielo de noche, del borde de arriba al horizonte hy. luz: cuánta luz de Luna (0: noche negra). estr: cuánto se
// ven las estrellas. sube: cuánto se ha movido el cielo hacia arriba (px).
export function cieloNoche(g, hy, luz, estr, sube = 0, t = 0, via = 0) {
  const top = Math.min(hy, 0) - 10;
  const cg = g.createLinearGradient(0, hy - 1500, 0, hy);
  cg.addColorStop(0, k.mezColor("#04060d", "#070d20", luz));
  cg.addColorStop(0.7, k.mezColor("#070b18", "#142650", luz));
  cg.addColorStop(1, k.mezColor("#0e1630", "#2c4680", luz));
  g.fillStyle = cg; g.fillRect(0, top, 1080, hy - top + 1);
  if (via > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha *= via;
    g.drawImage(viaLactea, 0, -600 + sube * 0.4);
    g.restore();
  }
  if (estr > 0.01) {
    g.save();
    for (const s of estrellasNoche) {
      const y = s.y - 600 + sube * 0.4;
      if (y > hy - 8 || y < -10) continue;
      const tw = 0.85 + 0.15 * Math.sin(t * 2 + s.fase);
      g.fillStyle = `rgba(${s.c},${s.b * estr * tw})`;
      g.beginPath(); g.arc(s.x, y, s.r, 0, Math.PI * 2); g.fill();
    }
    g.restore();
  }
}

// Las olas: filas de crestas a lo ancho, más juntas y finas hacia el horizonte. Hechas una vez.
const olas = (() => {
  const az = azar(808), l = [];
  for (let f = 0; f < 70; f++) {
    const p = Math.pow((f + az() * 0.8) / 70, 2.1);      // 0 junto al horizonte, 1 abajo del todo
    for (let j = 0; j < 5 + f * 0.5; j++) l.push({ p: p + (az() - 0.5) * 0.012, x: az() * 1400 - 160, w: 20 + Math.pow(az(), 2) * 220, a: 0.4 + az() * 0.6, fase: az() * 6.28, vel: 0.6 + az() * 0.8 });
  }
  return l;
})();

// El mar, del horizonte hy hacia abajo, con el camino de luz de la Luna bajo mx. luz: cuánta luz de Luna (0 a 1).
// prof: cuánto mar hay de horizonte a borde (px en pantalla; para escalar las olas).
export function mar(g, hy, t, mx, luz, color = ["#0c1a33", "#06101f", "#020610"]) {
  const bottom = 1930;
  if (hy > bottom) return;
  const mg = g.createLinearGradient(0, hy, 0, bottom);
  mg.addColorStop(0, k.mezColor(color[0], "#2a4378", luz * 0.8));
  mg.addColorStop(0.35, k.mezColor(color[1], "#112448", luz * 0.8));
  mg.addColorStop(1, color[2]);
  g.fillStyle = mg; g.fillRect(0, hy, 1080, bottom - hy);
  const H = bottom - hy;
  g.save();
  for (const o of olas) {
    const y = hy + o.p * Math.max(H, 600) * 1.05;
    if (y > bottom + 10) continue;
    const esc = 0.15 + o.p * 1.6, x = ((o.x + Math.sin(t * o.vel + o.fase) * 18 * esc) % 1400 + 1400) % 1400 - 160;
    // la cresta oscura y su borde con algo de cielo
    const w = o.w * esc, hh = Math.max(1, 3.2 * esc);
    g.fillStyle = `rgba(2,6,14,${0.35 * o.a})`; g.fillRect(x - w / 2, y, w, hh * 1.6);
    g.fillStyle = `rgba(${k.mezRgb("60,80,120", "150,175,230", luz)},${(0.1 + 0.16 * luz) * o.a})`; g.fillRect(x - w / 2, y - hh * 0.4, w, Math.max(1, hh * 0.5));
    // el camino de luz de la Luna: destellos en las crestas que caen cerca de mx
    if (luz > 0.01) {
      const ancho = 70 + o.p * 360, d = Math.abs(x - mx);
      if (d < ancho) {
        const brillo = luz * (1 - d / ancho) * (0.55 + 0.45 * Math.sin(t * 3 * o.vel + o.fase * 3));
        g.fillStyle = `rgba(235,240,255,${Math.max(0, brillo)})`; g.fillRect(x - w * 0.35, y - hh * 0.5, w * 0.7, Math.max(1.2, hh * 0.7));
      }
    }
  }
  g.restore();
  // bruma en el horizonte
  const hz = g.createLinearGradient(0, hy - 40, 0, hy + 60);
  hz.addColorStop(0, "rgba(60,80,130,0)"); hz.addColorStop(0.45, `rgba(${k.mezRgb("40,55,95", "110,135,200", luz)},0.35)`); hz.addColorStop(1, "rgba(60,80,130,0)");
  g.fillStyle = hz; g.fillRect(0, hy - 40, 1080, 100);
  // un reflejo suave bajo la Luna
  if (luz > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    const rg = g.createLinearGradient(mx - 260, 0, mx + 260, 0);
    rg.addColorStop(0, "rgba(120,150,220,0)"); rg.addColorStop(0.5, `rgba(120,150,220,${0.16 * luz})`); rg.addColorStop(1, "rgba(120,150,220,0)");
    g.fillStyle = rg; g.fillRect(mx - 260, hy, 520, bottom - hy);
    g.restore();
  }
}
