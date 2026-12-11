// «Pero lo más peligroso no se vería: la Luna sujeta el eje de la Tierra, como una mano que sostiene un trompo. Por eso
// nuestra inclinación casi no cambia, y las estaciones son estables. Sin ella, en millones de años, la Tierra podría
// bambolearse mucho más, y con ella, todo el clima. Y casi no existió: según la teoría más aceptada, nació de un
// choque gigante contra la Tierra. Lo inquietante es que no hace falta imaginarlo: la Luna ya se está yendo.»
// El espacio: la Tierra, grande, y la Luna girando a su alrededor. Una sola cámara. Se entra con un corte en «Pero».
// - Fotograma 0: la Tierra inclinada, girando como un trompo; la Luna da la vuelta a su alrededor (por delante y por
//   detrás). La cámara se acerca despacio.
// - «la Luna»: la Luna brilla un momento. «eje»: el eje de la Tierra se dibuja de polo a polo. «trompo»: el eje traza
//   su cono estrecho, firme.
// - «inclinación»: la vertical y el ángulo, «23°». «estaciones»: los hielos de cada polo crecen y menguan por turnos.
// - «Sin ella»: la Luna sale disparada y se pierde. «bambolearse»: el eje cabecea cada vez más (en rojo), el ángulo
//   corre; «clima»: el hielo cubre medio planeta.
// - «Y casi no existió»: la Tierra gira hacia atrás y vuelve a cuando era joven, roja de lava, sin Luna. Un planeta
//   del tamaño de Marte llega desde arriba y en «choque» choca: fogonazo, y los trozos forman un anillo que se junta
//   en la Luna.
// - «Lo inquietante»: la Tierra vuelve a ser la de hoy, con su Luna. «ya se está yendo»: la Luna se aleja despacio
//   mientras la cámara se aparta; se para antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { lunaEspacio } from "../mundo.js";

export const desde = "pero";
export const entrada = "corte";

const { suave: su, tramo: tr, mez, claves, entra, sale, pulso, azar } = k;
const f6 = v.frase(6), f7 = v.frase(7), f8 = v.frase(8), f9 = v.frase(9), f10 = v.frase(10);
const T0 = f6.inicio, Tluna = f6.t("luna"), Teje = f6.t("eje"), Ttrompo = f6.t("trompo");
const Tincl = f7.t("inclinacion"), Testa = f7.t("estaciones");
const Tsin = f8.inicio, Tbam = f8.t("bambolearse"), Tclima = f8.t("clima");
const Tcasi = f9.inicio, Tteo = f9.t("teoria"), Tchoque = f9.t("choque"), Tf9 = f9.fin;
const Tinq = f10.inicio, Tyendo = f10.t("yendo"), Tfin = f10.fin;
export const momentos = { luna: Tluna, eje: Teje, sale: Tsin + 0.15, bambolea: Tbam, atras: Tcasi, choque: Tchoque, junta: Tf9 - 0.3, yendo: Tyendo };

// ---------------------------------------------------------------- la cámara: el centro y el tamaño de la Tierra
const radio = claves([[T0, 300], [Ttrompo, 345], [Tsin, 345], [Tsin + 1.4, 300], [Tclima, 320], [Tcasi + 0.6, 300], [Tchoque - 0.3, 270], [Tinq + 0.6, 290], [Tyendo - 0.6, 290], [Tfin - 0.2, 210]]);
const cy = claves([[T0, 1020], [Tsin, 1020], [Tteo, 1080], [Tinq + 0.6, 1020], [Tfin - 0.2, 1080]]);
const cx = claves([[T0, 540], [Tyendo - 0.6, 540], [Tfin - 0.2, 640]]);

// ---------------------------------------------------------------- la inclinación (grados desde la vertical)
const amp = (t) => 34 * su(tr(t, Tbam - 0.5, Tclima - 0.2));
const incl = (t) => {
  let a = 23.4 + 0.6 * Math.sin(t * 2.2) * (1 - tr(t, Tsin, Tsin + 0.3));
  a += amp(t) * Math.sin((t - Tbam + 0.5) * 3.2) * (1 - su(tr(t, Tcasi, Tcasi + 0.7)));
  return a;
};
// el giro de la Tierra (vueltas): hacia delante; hacia atrás y deprisa en «Y casi no existió»
const giro = (() => { const P = []; for (let tt = T0 - 0.1, x = 0; tt < Tfin + 1; tt += 1 / 120) { P.push(x); const atras = pulso(tt, Tcasi + 0.35, 0.3); x += (0.22 - 2.2 * atras) / 120; } return (t) => P[Math.max(0, Math.min(P.length - 1, Math.round((t - T0 + 0.1) * 120)))]; })();

// ---------------------------------------------------------------- la Luna
// presente hasta «Sin ella» (sale disparada); vuelve a nacer del anillo al final de la frase 9
const Tjunta = Tf9 - 0.45;
const ang = (t) => 0.6 + (t - (Tyendo - 54.84)) * 0.85;   // dónde va en su órbita (a la izquierda, a la vista, en «yendo»)
const distL = (t) => {
  if (t < Tsin + 0.1) return 1.55;
  if (t < Tjunta) return 1.55 + 14 * sale(tr(t, Tsin + 0.1, Tsin + 1.4));
  return 1.55 + 0.6 * su(tr(t, Tyendo - 0.6, Tfin - 0.25));
};
const lunaAl = (t) => (t < Tsin + 1.5 ? 1 : su(tr(t, Tjunta, Tjunta + 0.35)));

// ---------------------------------------------------------------- el choque
const TL = Tteo - 0.3;                                     // llega Tea desde arriba a la derecha
const impacto = [0.62, -0.78];                             // dónde choca (dirección desde el centro)
const az = azar(4747);
const TROZOS = Array.from({ length: 260 }, () => ({ a: az() * Math.PI * 2, d: 1.6 + az() * 0.9, s: 3 + az() * 9, w: 0.7 + az() * 0.6, e: az() * 6.28 }));

// el hielo de cada polo (0 a 1: hasta el ecuador)
const hielo = (t) => {
  const est = su(tr(t, Testa - 0.6, Testa)) * (1 - su(tr(t, Tsin, Tsin + 0.6)));
  const ola = Math.sin((t - Testa) * 3.4);
  const base = 0.16, clima = 0.55 * su(tr(t, Tbam + 0.6, Tclima + 0.2)) * (1 - su(tr(t, Tcasi, Tcasi + 0.6)));
  const fuera = 1 - su(tr(t, Tcasi, Tcasi + 0.6)) + su(tr(t, Tinq, Tinq + 0.8));
  const n = (base + 0.12 * est * ola + clima) * Math.min(1, fuera), s = (base - 0.12 * est * ola + clima) * Math.min(1, fuera);
  return [Math.max(0, n), Math.max(0, s)];
};
const lava = (t) => su(tr(t, Tcasi + 0.1, Tcasi + 0.8)) * (1 - su(tr(t, Tinq - 0.2, Tinq + 0.6)));

// el cielo
const cam = k.mira([0, 0, 30], [0, 0, 0]);
const cielo = k.cielo(919, 2500, [0, 0, -200], 520, 40);
const lavaTex = (() => {
  const l = k.lienzo(512, 512), c = l.getContext("2d");
  c.fillStyle = "#3a0a04"; c.fillRect(0, 0, 512, 512);
  c.globalCompositeOperation = "lighter";
  c.drawImage(k.tenir(k.ruido(256, 611, 8, 4, "luz"), "#ff7a1a"), 0, 0, 512, 512);
  c.globalAlpha = 0.6; c.drawImage(k.tenir(k.ruido(256, 613, 4, 4, "manchas"), "#a02a08"), 0, 0, 512, 512);
  return k.fijar(l);
})();

function tierraInclinada(g, x, y, R, t) {
  const th = (incl(t) * Math.PI) / 180;
  g.save(); g.translate(x, y); g.rotate(th);
  // la luz viene de la izquierda de la pantalla: en el marco girado, girada al revés
  const lx = -Math.cos(-th) * 1 + 0, ly = -Math.sin(-th) * 1 - 0.15;
  k.tierra(g, 0, 0, R, giro(t), lx, ly);
  // el hielo de los polos
  const [hn, hs] = hielo(t);
  g.save(); g.beginPath(); g.arc(0, 0, R, 0, Math.PI * 2); g.clip();
  for (const [h, s] of [[hn, -1], [hs, 1]]) {
    if (h <= 0.005) continue;
    const yy = s * R, alto = R * h * 1.05;
    const ig = g.createLinearGradient(0, yy, 0, yy - s * alto);
    ig.addColorStop(0, "rgba(245,250,255,0.98)"); ig.addColorStop(0.85, "rgba(230,242,255,0.9)"); ig.addColorStop(1, "rgba(230,242,255,0)");
    g.fillStyle = ig; g.beginPath(); g.ellipse(0, yy, R * 1.1, alto, 0, 0, Math.PI * 2); g.fill();
  }
  // la lava
  const lv = lava(t);
  if (lv > 0.01) {
    g.globalAlpha = lv; const off = ((giro(t) % 1) + 1) % 1;
    g.drawImage(lavaTex, -R - off * 2 * R * 2, -R, R * 4, R * 2); g.drawImage(lavaTex, -R - off * 2 * R * 2 + R * 4, -R, R * 4, R * 2);
    g.globalAlpha = 1;
  }
  // otra vez el lado de noche, encima del hielo y la lava
  const sm = g.createLinearGradient(lx * R, ly * R, -lx * R, -ly * R);
  sm.addColorStop(0, "rgba(0,0,0,0)"); sm.addColorStop(0.5, "rgba(0,0,0,0.08)"); sm.addColorStop(1, "rgba(0,0,10,0.8)");
  g.fillStyle = sm; g.fillRect(-R, -R, R * 2, R * 2);
  g.restore();
  // el brillo de la lava alrededor
  if (lv > 0.01) { g.globalCompositeOperation = "lighter"; const hg = g.createRadialGradient(0, 0, R * 0.95, 0, 0, R * 1.35); hg.addColorStop(0, `rgba(255,110,40,${0.45 * lv})`); hg.addColorStop(1, "rgba(255,110,40,0)"); g.fillStyle = hg; g.beginPath(); g.arc(0, 0, R * 1.35, 0, Math.PI * 2); g.fill(); g.globalCompositeOperation = "source-over"; }
  g.restore();
}

// el eje: de polo a polo y algo más, que se dibuja desde el centro en «eje»
function eje(g, x, y, R, t) {
  const crece = su(tr(t, Teje - 0.25, Teje + 0.35)) * (1 - su(tr(t, Tcasi, Tcasi + 0.4)));
  if (crece <= 0.01) return;
  const th = (incl(t) * Math.PI) / 180, L = R * 1.45 * crece, dx = Math.sin(th), dy = -Math.cos(th);
  const rojo = su(tr(t, Tbam - 0.3, Tbam + 0.3));
  const col = k.mezRgb("140,230,255", "255,80,70", rojo);
  g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round";
  for (const [w, a] of [[22, 0.15], [9, 0.4], [4, 1]]) { g.strokeStyle = `rgba(${col},${a})`; g.lineWidth = w; g.beginPath(); g.moveTo(x - dx * L, y - dy * L); g.lineTo(x + dx * L, y + dy * L); g.stroke(); }
  g.restore();
}

// la vertical y el ángulo
function angulo(g, x, y, R, t) {
  const al = su(tr(t, Tincl - 0.2, Tincl + 0.3)) * (1 - su(tr(t, Tcasi - 0.4, Tcasi)));
  if (al <= 0.01) return;
  const th = (incl(t) * Math.PI) / 180, L = R * 1.42;
  g.save(); g.globalAlpha *= al;
  g.setLineDash([14, 12]); g.strokeStyle = "rgba(255,255,255,0.75)"; g.lineWidth = 4;
  g.beginPath(); g.moveTo(x, y - L); g.lineTo(x, y - R * 0.2); g.stroke(); g.setLineDash([]);
  const rojo = su(tr(t, Tbam - 0.3, Tbam + 0.3)), col = k.mezRgb("255,230,140", "255,110,90", rojo);
  g.strokeStyle = `rgba(${col},0.95)`; g.lineWidth = 6;
  g.beginPath(); g.arc(x, y, R * 1.22, -Math.PI / 2, -Math.PI / 2 + th, th < 0); g.stroke();
  g.restore();
  k.pastilla(g, x + R * 0.95, y - R * 1.28 - 20, String(Math.round(Math.abs(incl(t)))), "°", col, al, 92);
}

export function dibuja(g, t) {
  k.fondo(g, cam);
  k.estrellas(g, cam, null, cielo);
  const R = radio(t), X = cx(t), Y = cy(t);
  // la Luna en su órbita (inclinada un poco: por delante cuando sin > 0)
  const a = ang(t), D = distL(t) * R, mx = X + Math.cos(a) * D, my = Y + Math.sin(a) * D * 0.24 - Math.cos(a) * D * 0.05, delante = Math.sin(a) > 0;
  const rm = R * 0.3 * (1 + 0.08 * Math.sin(a)), lal = lunaAl(t);
  const brillaL = pulso(t, Tluna + 0.15, 0.22);
  const pintaLuna = () => {
    if (lal <= 0.01) return;
    if (brillaL > 0.01) k.brillo(g, mx, my, rm * 6, "azul", 0.8 * brillaL);
    lunaEspacio(g, mx, my, rm, X - 2000 - mx, -0.2 * 2000, lal);
  };
  // la órbita, muy suave
  const orb = 0.25 * (t < Tsin ? 1 : 0) + 0.2 * su(tr(t, Tinq, Tinq + 0.6));
  if (orb > 0.01) { g.save(); g.strokeStyle = `rgba(180,200,255,${orb})`; g.lineWidth = 2; g.setLineDash([6, 10]); g.beginPath(); g.ellipse(X, Y - D * 0.0, D * 1.0, D * 0.245, -0.05, 0, Math.PI * 2); g.stroke(); g.restore(); }
  if (!delante) pintaLuna();
  // Tea, que llega y choca
  if (t > TL && t < Tchoque + 0.05) {
    const u = Math.pow(tr(t, TL, Tchoque), 1.7), rt = R * 0.52;
    const px = X + impacto[0] * (R + rt * 0.6) + mez(560, 0, u), py = Y + impacto[1] * (R + rt * 0.6) + mez(-560, 0, u);
    k.planeta(g, px, py, rt, t * 0.3, -1, 0.1, ["#c99a6a", "#7a5236", "#2a1a10"]);
  }
  tierraInclinada(g, X, Y, R, t);
  eje(g, X, Y, R, t);
  angulo(g, X, Y, R, t);
  if (delante) pintaLuna();
  // el choque: fogonazo y los trozos que forman el anillo y se juntan en la Luna
  const ix = X + impacto[0] * R * 0.95, iy = Y + impacto[1] * R * 0.95;
  if (t >= Tchoque && t < Tchoque + 1.2) k.fogonazo(g, ix, iy, t - Tchoque, 1500, "255,200,140");
  if (t >= Tchoque && t < Tjunta + 0.4) { g.save(); g.globalAlpha *= 1 - su(tr(t, Tjunta - 0.6, Tjunta + 0.35)); k.estallido(g, ix, iy, tr(t, Tchoque, Tchoque + 1.1), "fuego", 1.6); g.restore(); }
  if (t >= Tchoque && t < Tjunta + 0.35) {
    const sal = entra(tr(t, Tchoque, Tchoque + 0.7)), junta = su(tr(t, Tjunta - 0.55, Tjunta + 0.2));
    const am = ang(Tjunta), lunaX = X + Math.cos(am) * 1.55 * R, lunaY = Y + Math.sin(am) * 1.55 * R * 0.24 - Math.cos(am) * 1.55 * R * 0.05;
    for (const q of TROZOS) {
      const aa = q.a + (t - Tchoque) * q.w * 1.6, rr = q.d * R;
      const ox = X + Math.cos(aa) * rr, oy = Y + Math.sin(aa) * rr * 0.24;
      let px = mez(ix, ox, sal), py = mez(iy, oy, sal);
      px = mez(px, lunaX, junta); py = mez(py, lunaY, junta);
      if (Math.sin(aa) < 0 && sal > 0.9 && junta < 0.5 && Math.hypot(px - X, py - Y) < R) continue;
      const cal = 1 - tr(t, Tchoque, Tjunta);
      k.roca(g, px, py, q.s * (1 - 0.6 * junta) * (1 - su(tr(t, Tjunta - 0.1, Tjunta + 0.33))), q.e + t, Math.floor(q.e * 10), -1, -0.2, cal * 0.9);
    }
  }
  // «ya se está yendo»: la raya entre las dos que se estira
  const ray = su(tr(t, Tyendo - 0.8, Tyendo - 0.3)) * (1 - su(tr(t, Tfin, Tfin + 0.3)));
  if (ray > 0.01) {
    g.save(); g.globalAlpha *= ray; g.setLineDash([12, 10]); g.strokeStyle = "rgba(255,220,140,0.9)"; g.lineWidth = 4;
    g.beginPath(); g.moveTo(X + (mx - X) * (R * 1.08) / Math.hypot(mx - X, my - Y), Y + (my - Y) * (R * 1.08) / Math.hypot(mx - X, my - Y)); g.lineTo(mx - (mx - X) * (rm * 1.3) / Math.hypot(mx - X, my - Y), my - (my - Y) * (rm * 1.3) / Math.hypot(mx - X, my - Y)); g.stroke();
    g.restore();
  }
}
