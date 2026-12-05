// «La señal viaja a la velocidad de la luz, pero aun así tarda un poquito en llegar. Con ese retraso, tu celular
// calcula lo lejos que está cada satélite. Con cuatro, sabe exactamente dónde estás.»
// Corte (otro sitio): de lado, la curva de la Tierra abajo con el punto azul en ella, y un satélite arriba.
// - «La señal viaja»: sale de él una onda, un círculo de luz que crece hacia la Tierra; un cronómetro corre de 0 a
//   0,067 s; en «llegar», la onda toca el punto y el cronómetro se para.
// - «Con ese retraso... lo lejos»: la línea del satélite al punto, con «20.200 km».
// - «cada satélite»: la cámara se aleja; otros dos satélites mandan su onda y sus círculos llegan al punto.
// - «Con cuatro»: el cuarto; los cuatro círculos se cruzan en un solo sitio. En «exactamente», destellan y una mira
//   se cierra sobre el punto; en «estás», late.
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { espacio, satelite, puntoAzul, tierraNoche } from "../mundo.js";

const f6 = v.frase(6), f7 = v.frase(7), f8 = v.frase(8);
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "corte";

const DOT = [540, 1300];
const SATS = [[700, 760], [150, 640], [965, 990], [115, 1050]].map(([x, y]) => ({ x, y, d: Math.hypot(x - DOT[0], y - DOT[1]) }));
const Tsale = f6.t("viaja"), Tllega = f6.t("llegar") + 0.1;
const Tlejos = f7.t("lejos"), Tcada = f7.t("cada");
const Tcuatro = f8.t("cuatro"), Texac = f8.t("exactamente"), Testas = f8.t("estas");
// cuándo sale y llega la onda de cada uno
const ONDA = [[Tsale, Tllega], [Tcada + 0.1, Tcada + 0.75], [Tcada + 0.45, Tcada + 1.1], [Tcuatro - 0.35, Tcuatro + 0.3]];
export const llegadas = ONDA.map((o) => o[1]);

// la escala: de cerca (solo el primero) a lejos (los cuatro), alrededor del punto
const escala = (t) => k.mez(1.38, 1.0, k.suave(k.tramo(t, Tcada - 0.2, Tcada + 0.7))) * k.mez(1, 1.12, k.suave(k.tramo(t, Texac + 0.2, f8.fin + 0.1)));

export function dibuja(g, t) {
  espacio(g);
  const E = escala(t);
  g.save(); g.translate(DOT[0], DOT[1]); g.scale(E, E); g.translate(-DOT[0], -DOT[1]);
  // la Tierra, abajo
  tierraNoche(g, DOT[0], DOT[1] + 1500, 1500);
  // las ondas: un círculo que crece desde cada satélite; al llegar al punto se queda, fino
  const flash = k.pulso(t, Texac + 0.05, 0.2);
  SATS.forEach((s, i) => {
    const [a, b] = ONDA[i], u = k.tramo(t, a, b);
    if (u <= 0) return;
    const r = s.d * k.mez(0.02, 1, u), llegada = u >= 1;
    g.save(); g.globalCompositeOperation = "lighter";
    const al = llegada ? 0.55 + 0.45 * flash : 0.9;
    for (const [w, aa] of [[26 / E, 0.18], [7 / E, 1]]) {
      g.strokeStyle = `rgba(120,230,255,${aa * al})`; g.lineWidth = w + (llegada ? 0 : 6 * (1 - u));
      g.beginPath(); g.arc(s.x, s.y, r, 0, Math.PI * 1.98); g.stroke();
    }
    g.restore();
    if (llegada) k.brillo(g, DOT[0], DOT[1], 260, "120,230,255", 0.8 * k.pulso(t, b, 0.12));
  });
  // la línea de la distancia (del primero al punto)
  const lin = k.entra(k.tramo(t, Tlejos - 0.3, Tlejos + 0.2)) * (1 - k.suave(k.tramo(t, Tcada - 0.1, Tcada + 0.3)));
  if (lin > 0) {
    const s = SATS[0], ex = k.mez(s.x, DOT[0], lin), ey = k.mez(s.y, DOT[1], lin);
    g.save(); g.setLineDash([22, 16]); g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 6; g.lineCap = "round";
    g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(ex, ey); g.stroke(); g.restore();
  }
  // los satélites (aparecen al entrar en la imagen; ya están ahí)
  SATS.forEach((s, i) => {
    // el primero ya está; los otros llegan desde fuera justo antes de mandar su onda
    const ll = i === 0 ? 1 : k.entra(k.tramo(t, ONDA[i][0] - 0.55, ONDA[i][0] - 0.05)), fx = (s.x - DOT[0]) * 0.9, fy = (s.y - DOT[1]) * 0.9;
    if (ll <= 0) return;
    satelite(g, s.x + fx * (1 - ll), s.y + fy * (1 - ll), 84, (i - 1.5) * 0.12, k.pulso(t, ONDA[i][0] + 0.05, 0.15));
  });
  // el punto
  puntoAzul(g, DOT[0], DOT[1], 1.15 + 0.35 * k.pulso(t, Testas + 0.1, 0.18), t, 0.4 * flash);
  // la mira que se cierra sobre el punto
  const m = k.entra(k.tramo(t, Texac - 0.1, Texac + 0.35));
  if (m > 0) {
    const R = k.mez(260, 78, m);
    g.save(); g.globalAlpha *= m; g.strokeStyle = "#ffffff"; g.lineWidth = 7; g.lineCap = "round";
    g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 14;
    for (let q = 0; q < 4; q++) { const a = (q * Math.PI) / 2 + Math.PI / 4; g.beginPath(); g.arc(DOT[0], DOT[1], R, a - 0.42, a + 0.42); g.stroke(); }
    g.restore();
  }
  g.restore();
  // el cronómetro y la distancia (en la pantalla, no en el mundo)
  const cr = k.entra(k.tramo(t, Tsale - 0.15, Tsale + 0.1)) * (1 - k.suave(k.tramo(t, Tlejos - 0.4, Tlejos - 0.1)));
  const seg = 0.067 * k.tramo(t, Tsale, Tllega);
  k.pastilla(g, 300, 760, seg.toFixed(3).replace(".", ","), "s", t >= Tllega ? "255,231,140" : "255,255,255", cr, 104);
  const dl = k.entra(k.tramo(t, Tlejos - 0.1, Tlejos + 0.15)) * (1 - k.suave(k.tramo(t, Tcada - 0.1, Tcada + 0.3)));
  k.pastilla(g, 330, 760, "20.200", "km", "255,255,255", dl, 104);
  marcaDeAgua(g, { t });
}
