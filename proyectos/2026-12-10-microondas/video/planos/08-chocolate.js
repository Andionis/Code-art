// «Se descubrió cuando a un ingeniero se le derritió un chocolate en el bolsillo, al lado de un radar.»
// El bolsillo de una bata blanca, de cerca, con una barra de chocolate asomando.
// - «Se descubrió»: el bolsillo con el chocolate; por la derecha llegan las ondas cian.
// - «derritió»: la barra se ablanda y se dobla; el chocolate chorrea y mancha la tela.
// - «radar»: la cámara se aleja y a su lado aparece la antena del radar, girando, de donde salen las ondas.
import * as k from "#kit";
import { v } from "#voz";
import { remate, velo, ONDA } from "../mundo.js";

export const desde = (v) => v.frase(11).inicio;
export const entrada = "corte";

const { suave: su, tramo: tr, mez, azar } = k;
const f11 = v.frase(11);
const T0 = f11.inicio, Ting = f11.t("ingeniero"), Tder = f11.t("derritio"), Tcho = f11.t("chocolate"), Tbol = f11.t("bolsillo"), Tlado = f11.t("lado"), Trad = f11.t("radar"), Tfin = f11.fin;
export const momentos = { derrite: Tder, gotea: Tcho + 0.2, radar: Trad };

// la cámara 2D: escala y centro (en el mundo del dibujo)
const ESC = k.claves([[T0, 1.4], [Tbol, 1.25], [Tlado - 0.1, 1.25], [Trad + 0.4, 0.5]]);
const CXw = k.claves([[T0, 0], [Tlado - 0.1, 0], [Trad + 0.4, 700]]);
const CYw = k.claves([[T0, -20], [Tlado - 0.1, 20], [Trad + 0.4, 150]]);
const RADAR = [1450, -60];

export function dibuja(g, t) {
  const s = ESC(t), cx = CXw(t), cy = CYw(t);
  // el fondo: un laboratorio oscuro
  const bg = g.createLinearGradient(0, 0, 0, 1920);
  bg.addColorStop(0, "#1a2230"); bg.addColorStop(1, "#0a0d13"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  g.save();
  g.translate(540, 960); g.scale(s, s); g.translate(-cx, -cy);
  radar(g, t);
  bata(g, t);
  ondasDelRadar(g, t, s);
  g.restore();
  velo(g, 0.4);
  remate(g, t);
}

function bata(g, t) {
  // la tela blanca de la bata (pasa por arriba y por abajo de la imagen)
  g.save();
  g.beginPath(); g.moveTo(-760, -2600); g.lineTo(620, -2600); g.quadraticCurveTo(700, 0, 640, 2600); g.lineTo(-760, 2600); g.closePath();
  const tg = g.createLinearGradient(-760, 0, 680, 0);
  tg.addColorStop(0, "#c9d0da"); tg.addColorStop(0.45, "#f4f6f9"); tg.addColorStop(1, "#aab3c0");
  g.fillStyle = tg; g.fill();
  g.save(); g.clip(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.1; g.drawImage(k.manchas, -900, -1400, 1800, 2800);
  // pliegues suaves de la tela
  g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
  for (const [x, w] of [[-300, 90], [380, 120], [100, 60]]) { const fg = g.createLinearGradient(x - w, 0, x + w, 0); fg.addColorStop(0, "rgba(0,0,0,0)"); fg.addColorStop(0.5, "rgba(90,105,125,0.12)"); fg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = fg; g.fillRect(x - w, -2600, 2 * w, 5200); }
  // la costura de la solapa y los botones
  g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
  g.strokeStyle = "rgba(120,130,145,0.6)"; g.lineWidth = 5; g.setLineDash([16, 12]);
  g.beginPath(); g.moveTo(-480, -2600); g.lineTo(-480, 2600); g.stroke(); g.setLineDash([]);
  for (const y of [-700, 500, 1700]) { g.fillStyle = "#dfe3ea"; g.beginPath(); g.arc(-520, y, 34, 0, 6.2832); g.fill(); g.strokeStyle = "rgba(100,110,125,0.6)"; g.lineWidth = 3; g.stroke(); }
  g.restore();
  // el chocolate: la barra que asoma del bolsillo (por detrás de la tela del bolsillo)
  const blando = su(tr(t, Tder - 0.1, Tcho + 0.5));
  barra(g, t, blando);
  // el bolsillo
  g.beginPath(); k.redondo(g, -230, -90, 460, 470, 30);
  const bg2 = g.createLinearGradient(0, -90, 0, 380); bg2.addColorStop(0, "#ffffff"); bg2.addColorStop(1, "#d9dee6");
  g.fillStyle = bg2; g.fill();
  g.strokeStyle = "rgba(120,130,145,0.7)"; g.lineWidth = 5; g.setLineDash([16, 12]);
  g.beginPath(); k.redondo(g, -210, -70, 420, 430, 22); g.stroke(); g.setLineDash([]);
  g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(-230, -90, 460, 26);
  // la mancha y los chorros de chocolate sobre la tela
  chorros(g, t, blando);
  g.restore();
}

// La barra: envoltorio rojo abajo, el chocolate al aire arriba, con sus cuadritos; al derretirse se dobla y se ablanda.
function barra(g, t, blando) {
  g.save();
  g.translate(-40, -90);
  g.rotate(-0.12 - 0.5 * blando);
  const alto = 380, ancho = 170;
  // el envoltorio
  g.fillStyle = "#c62828"; g.fillRect(-ancho / 2, -40, ancho, 240);
  g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(-ancho / 2, -40, 40, 240);
  g.fillStyle = "#ffcf3a"; g.font = "800 46px Figtree"; g.textAlign = "center"; g.save(); g.translate(0, 70); g.rotate(-Math.PI / 2); g.fillText("CHOCO", 0, 16); g.restore();
  // el chocolate al aire, que se dobla
  const dobla = 0.6 * blando;
  g.beginPath();
  g.moveTo(-ancho / 2 + 6, -40);
  g.quadraticCurveTo(-ancho / 2 + 6 - 60 * dobla, -alto * 0.45, -ancho / 2 + 10 - 160 * dobla, -alto * (0.75 - 0.2 * dobla));
  g.quadraticCurveTo(-10 - 140 * dobla, -alto * (0.8 - 0.25 * dobla) - 20 * (1 - blando), ancho / 2 - 10 - 150 * dobla, -alto * (0.74 - 0.24 * dobla));
  g.quadraticCurveTo(ancho / 2 - 6 - 40 * dobla, -alto * 0.45, ancho / 2 - 6, -40);
  g.closePath();
  const cg = g.createLinearGradient(-ancho / 2, 0, ancho / 2, 0);
  cg.addColorStop(0, "#6b3a1c"); cg.addColorStop(0.4, k.mezColor("#8a4e26", "#7a4220", blando)); cg.addColorStop(1, "#3e200e");
  g.fillStyle = cg; g.fill();
  // los cuadritos (se borran al derretirse)
  g.save(); g.clip(); g.globalAlpha *= 1 - blando; g.strokeStyle = "rgba(40,18,6,0.7)"; g.lineWidth = 5;
  for (let y = -80; y > -alto; y -= 70) { g.beginPath(); g.moveTo(-ancho, y); g.lineTo(ancho, y); g.stroke(); }
  g.beginPath(); g.moveTo(0, -40); g.lineTo(0, -alto); g.stroke();
  g.restore();
  // el brillo del chocolate derretido
  g.save(); g.globalAlpha *= 0.25 + 0.45 * blando; g.fillStyle = "#fff";
  g.beginPath(); g.ellipse(-30 - 120 * dobla, -alto * (0.5 - 0.1 * dobla), 16, 70, 0.2, 0, 6.2832); g.fill(); g.restore();
  g.restore();
}

const azG = azar(5150);
const GOTAS = Array.from({ length: 5 }, (_, i) => ({ x: -160 + i * 75 + azG() * 25, l: 60 + azG() * 260, w: 20 + azG() * 14, d: azG() * 0.6 }));
function chorros(g, t, blando) {
  const u = su(tr(t, Tcho - 0.1, Trad));
  if (u <= 0) return;
  g.save();
  // el chocolate que se sale por el borde del bolsillo y chorrea por la tela
  g.fillStyle = "#5e3016";
  g.beginPath(); g.moveTo(-200, -90);
  for (let i = 0; i <= 20; i++) { const x = -200 + i * 20, y = -90 - 18 * u * (1 - Math.pow((i - 10) / 10, 2)) + 10 * Math.sin(i * 1.7); g.lineTo(x, y); }
  g.lineTo(200, -60); g.lineTo(-200, -60); g.closePath(); g.fill();
  for (const c of GOTAS) {
    const ug = su(tr(t, Tcho - 0.1 + c.d, Trad + c.d * 0.5)), largo = c.l * ug;
    if (largo < 2) continue;
    const w = c.w * 0.7;
    g.fillStyle = "#5e3016";
    g.beginPath(); g.moveTo(c.x - w, -70);
    g.bezierCurveTo(c.x - w * 0.4, -70 + largo * 0.3, c.x - w * 0.7, -70 + largo * 0.7, c.x - w * 0.45, -70 + largo);
    g.arc(c.x, -70 + largo, w * 0.6, Math.PI, 0, true);
    g.bezierCurveTo(c.x + w * 0.5, -70 + largo * 0.6, c.x + w * 0.3, -70 + largo * 0.3, c.x + w, -70);
    g.closePath(); g.fill();
    g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.ellipse(c.x - w * 0.2, -70 + largo * 0.85, w * 0.15, w * 0.35, 0, 0, 6.2832); g.fill();
  }
  g.restore();
}

// La antena del radar: un plato que gira sobre su pie; desde dentro sale la luz de las ondas.
function radar(g, t) {
  const [x, y] = RADAR, R = 620, giro = Math.sin(t * 0.9) * 0.55;
  g.save();
  // el pie
  const pg = g.createLinearGradient(x - 90, 0, x + 90, 0);
  pg.addColorStop(0, "#4b525c"); pg.addColorStop(0.5, "#aab2bd"); pg.addColorStop(1, "#3a4048");
  g.fillStyle = pg; g.fillRect(x - 80, y + 200, 160, 2400);
  g.fillStyle = "#59616c"; g.beginPath(); g.ellipse(x, y + 210, 190, 70, 0, 0, 6.2832); g.fill();
  // el plato, visto de canto según gira
  const rx = R * (0.28 + 0.22 * Math.abs(Math.sin(giro + 0.9)));
  const dg = g.createRadialGradient(x - rx * 0.3, y - R * 0.3, 30, x, y, R * 1.05);
  dg.addColorStop(0, "#e9edf2"); dg.addColorStop(0.6, "#9aa3ae"); dg.addColorStop(1, "#4c535d");
  g.fillStyle = dg; g.beginPath(); g.ellipse(x, y, rx, R, 0, 0, 6.2832); g.fill();
  g.strokeStyle = "rgba(40,45,52,0.6)"; g.lineWidth = 6;
  for (const f of [0.35, 0.65]) { g.beginPath(); g.ellipse(x, y, rx * f, R * f, 0, 0, 6.2832); g.stroke(); }
  for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.2832; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * rx, y + Math.sin(a) * R); g.stroke(); }
  g.strokeStyle = "#d8dde4"; g.lineWidth = 14; g.beginPath(); g.ellipse(x, y, rx, R, 0, 0, 6.2832); g.stroke();
  // los brazos y la bocina del centro, que apuntan al bolsillo
  g.strokeStyle = "#6d7580"; g.lineWidth = 16;
  const hx = x - 330 * Math.cos(giro) - 10;
  for (const dy of [-R * 0.8, R * 0.8]) { g.beginPath(); g.moveTo(x + (dy > 0 ? 0 : 0), y + dy); g.lineTo(hx, y); g.stroke(); }
  g.fillStyle = "#808894"; g.beginPath(); g.moveTo(hx - 50, y - 45); g.lineTo(hx + 30, y - 25); g.lineTo(hx + 30, y + 25); g.lineTo(hx - 50, y + 45); g.closePath(); g.fill();
  g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, hx - 40, y, 420, ONDA, 0.8); g.restore();
  g.restore();
}

// Ondas cian del radar hacia el bolsillo: siempre (vienen de fuera de la imagen hasta que se ve el radar).
function ondasDelRadar(g, t, s) {
  g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round";
  const x0 = RADAR[0] - 380, x1 = -60;
  for (let i = 0; i < 6; i++) {
    const u = ((t * 0.75 + i / 6) % 1), x = mez(x0, x1, u), y = RADAR[1] + mez(0, 10 + (i - 2.5) * 55, u);
    const al = Math.min(1, u * 6) * Math.min(1, (1 - u) * 5);
    for (const [w, c] of [[44, `rgba(${ONDA},${0.2 * al})`], [15, `rgba(${ONDA},${0.8 * al})`], [5, `rgba(235,255,255,${al})`]]) {
      g.strokeStyle = c; g.lineWidth = w; g.beginPath();
      for (let j = 0; j <= 24; j++) { const xx = x + j * 16, yy = y + Math.sin(j * 0.8 - t * 22) * 22 * Math.min(1, j / 4); j ? g.lineTo(xx, yy) : g.moveTo(xx, yy); }
      g.stroke();
    }
    k.brillo(g, x, y, 170, ONDA, al);
  }
  g.restore();
}
