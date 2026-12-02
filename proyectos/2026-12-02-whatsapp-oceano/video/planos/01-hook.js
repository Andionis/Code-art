// «¿Cómo llega tu WhatsApp al otro lado del océano en menos de un segundo? No va por el cielo ni por un satélite: va
// por el fondo del mar.»
// - Fotograma 0: la burbuja verde del mensaje corre a ras de las olas, de noche, y la cámara la persigue pegada.
// - «océano»: la cámara frena y sube: el mar inmenso con la luna; la burbuja, una luz verde que corre a la costa.
// - «cielo»: la cámara mira arriba, a las estrellas; «satélite»: pasa un satélite enorme. La burbuja no sube.
// - «va por el fondo»: la cámara baja a la burbuja, que se clava en el agua (salpicadura) y la cámara se hunde tras
//   ella. Sigue bajo el agua en el plano 02.
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { burbuja, noche, mar, bajoAgua, burbujitas, satelite, velo, ola, VERDE } from "../mundo.js";

export const desde = 0;
const { suave: su, tramo: tr, claves, azar, proyecta, F } = k;

const f1 = v.frase(1), f2 = v.frase(2);
const Twa = f1.t("whatsapp"), Toc = f1.t("oceano"), Tseg = f1.t("segundo");
const Tcie = f2.t("cielo"), Tsat = f2.t("satelite"), Tva = f2.t("va", 2), Tfon = f2.t("fondo"), Tmar = f2.t("mar");

// la burbuja: corre a 22 u/s; en «fondo» se clava en el agua y sigue bajando
const VEL = 22;
const Tzambu = Tfon + 0.02;
export function burbujaEn(t) {
  const z = -VEL * t;
  let y = 1.0 + 0.08 * Math.sin(t * 5);
  if (t > Tfon - 0.35) { const u = t - (Tfon - 0.35); y = 1.0 + 1.2 * u - 9 * u * u; }   // un saltito y cae
  return [0, Math.max(y, -14), z];
}
// el momento en que toca el agua
const Tagua = (() => { for (let t = Tfon - 0.35; t < Tfon + 1; t += 0.002) if (burbujaEn(t)[1] < 0) return t; return Tfon; })();
export const momentos = { whatsapp: Twa, oceano: Toc, satelite: Tsat, zambullida: Tagua };

const gap = claves([[0, 4.5], [Toc - 0.25, 4.5], [Tseg - 0.3, 30], [Tseg + 0.8, 100], [Tva, 104], [Tmar + 0.35, 6.5]]);
const alto = claves([[0, 1.5], [Toc - 0.25, 1.5], [Tseg, 12], [Tva, 13], [Tagua + 0.05, 3], [Tmar + 0.35, -2.4]]);
const mirarArriba = (t) => su(tr(t, Tcie - 0.35, Tcie + 0.35)) * (1 - su(tr(t, Tva - 0.15, Tva + 0.45)));
const zCam = (t) => burbujaEn(t)[2] + gap(t);
export function camHook(t) {
  const b = burbujaEn(t), P = [0, alto(t), zCam(t)];
  // mira a la burbuja (y un poco por delante); arriba, al cielo
  const delante = t < Toc ? [0, 0.9, b[2] - 30] : [b[0], b[1] - 1, b[2] - 6];
  const sigue = su(tr(t, Toc - 0.3, Toc + 0.6));
  const base = k.mezV([0, 0.9, b[2] - 30], [b[0], Math.max(b[1], -6) - 1, b[2] - 6], sigue);
  const cielo = k.sum(P, [0.15 * 30, 0.95 * 30, -1 * 30]);
  return k.mira(P, k.mezV(base, cielo, mirarArriba(t)));
}
// el momento en que la cámara entra en el agua
const Tcam0 = (() => { for (let t = Tagua; t < 9; t += 0.002) if (alto(t) < 0) return t; return 8.2; })();

// el satélite: en el cielo, por donde mira la cámara en «satélite»; cruza despacio
const SAT = [0.15 * 13, 0.95 * 13, -13]; // respecto a la cámara (va tan lejos que parece quieto)

// la estela de espuma bajo la burbuja
const azE = azar(818);
const ESPUMA = Array.from({ length: 160 }, () => ({ f: azE(), x: (azE() - 0.5) * 1.6, vy: 0.3 + azE() * 0.8, r: 0.008 + azE() * 0.018 }));
function espuma(g, cam, t, b, al) {
  if (al <= 0.01) return;
  g.save(); g.globalCompositeOperation = "lighter";
  for (const p of ESPUMA) {
    const a = (p.f + t * 2.2) % 1, X = [b[0] + p.x * (0.4 + a), Math.max(0, ola(b[0], b[2], t)) + p.vy * a - 1.6 * a * a, b[2] + 0.3 + a * 5];
    const P = proyecta(cam, X); if (!P) continue;
    const r = Math.max(1, (F * p.r) / P.z);
    g.fillStyle = `rgba(220,255,235,${al * 0.7 * (1 - a)})`; g.beginPath(); g.arc(P.x, P.y, Math.min(r, 7), 0, 6.2832); g.fill();
  }
  g.restore();
}
// la salpicadura al clavarse: una corona de gotas y un anillo
const azS = azar(3131);
const GOTAS = Array.from({ length: 260 }, () => { const a = azS() * 6.2832, v0 = 1 + azS() * 3; return { vx: Math.cos(a) * v0, vz: Math.sin(a) * v0, vy: 4 + azS() * 6, r: 0.012 + azS() * 0.03 }; });
function salpica(g, cam, t, X0) {
  const u = t - Tagua; if (u < 0 || u > 1.2) return;
  g.save();
  // el anillo en el agua
  const n = 40, R = 0.5 + u * 4, pts = [];
  for (let i = 0; i <= n; i++) { const a = (i / n) * 6.2832; const P = proyecta(cam, [X0[0] + Math.cos(a) * R, 0.02, X0[2] + Math.sin(a) * R]); if (P) pts.push(P); }
  if (pts.length > 2) { g.strokeStyle = `rgba(220,240,255,${0.7 * (1 - u / 1.2)})`; g.lineWidth = 4; g.beginPath(); g.moveTo(pts[0].x, pts[0].y); for (const p of pts) g.lineTo(p.x, p.y); g.stroke(); }
  g.globalCompositeOperation = "lighter";
  for (const d of GOTAS) {
    const y = d.vy * u - 9 * u * u; if (y < -0.1) continue;
    const u0 = Math.max(0, u - 0.04), y0 = d.vy * u0 - 9 * u0 * u0;
    const P = proyecta(cam, [X0[0] + d.vx * u, y, X0[2] + d.vz * u]), Q = proyecta(cam, [X0[0] + d.vx * u0, y0, X0[2] + d.vz * u0]); if (!P || !Q) continue;
    g.strokeStyle = `rgba(215,240,255,${0.8 * (1 - u / 1.2)})`; g.lineWidth = Math.min(9, Math.max(1.5, (F * d.r) / P.z)); g.lineCap = "round";
    g.beginPath(); g.moveTo(Q.x, Q.y); g.lineTo(P.x, P.y); g.stroke();
  }
  g.restore();
}

// la estela verde en el agua: el camino que ya hizo la burbuja (lo último, 1,4 s)
function estela(g, cam, t) {
  const fin = Math.min(t, Tagua), pts = [];
  const L = 3.2; for (let s = fin; s > fin - L && s > -0.6; s -= 0.02) { const b = burbujaEn(Math.max(s, 0)); const P = proyecta(cam, [b[0] + 0.1 * Math.sin(s * 6), 0.03, -VEL * s]); if (P) pts.push({ ...P, a: 1 - (fin - s) / L }); }
  if (pts.length < 2) return;
  const al = 1 - su(tr(t, Tagua, Tagua + 0.5));
  g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round";
  // lejos: una línea fina; cerca: manchas de luz suaves sobre el agua
  for (let i = 1; i < pts.length; i++) {
    const p = pts[i], q = pts[i - 1];
    g.strokeStyle = `rgba(${VERDE},${0.5 * p.a * al})`; g.lineWidth = Math.max(3, Math.min(14, (F * 0.12) / p.z));
    g.beginPath(); g.moveTo(q.x, q.y); g.lineTo(p.x, p.y); g.stroke();
  }
  g.restore();
  for (let i = 0; i < pts.length; i += 3) { const p = pts[i]; const r = Math.min(260, (F * 1.1) / p.z); if (r > 12) k.brillo(g, p.x, p.y, r, VERDE, 0.22 * p.a * al); }
}

export function dibuja(g, t) {
  const cam = camHook(t), b = burbujaEn(t), dentro = cam.p[1] < 0;
  if (!dentro) {
    noche(g, cam);
    // el satélite
    const S = proyecta(cam, k.sum(cam.p, [SAT[0] + 1.3 * (Tsat + 0.35 - t), SAT[1], SAT[2]]));
    const alS = su(tr(t, Tcie, Tsat - 0.1));
    if (S && alS > 0) satelite(g, S.x, S.y, (F * 0.9) / S.z, -0.25 + 0.05 * (t - Tcie), alS);
    mar(g, cam, t);
    salpica(g, cam, t, [b[0], 0, -VEL * Tagua]);
    estela(g, cam, t);
    if (b[1] > -0.2) {
      const P = proyecta(cam, b);
      if (P) {
        const w = (F * 2.2) / P.z;
        // su reflejo verde en el agua
        const R = proyecta(cam, [b[0], 0, b[2]]);
        if (R) k.brillo(g, R.x, R.y, w * 1.6, VERDE, 0.4);
        espuma(g, cam, t, b, b[1] > 0.3 ? 1 : 0);
        burbuja(g, P.x, P.y, Math.max(w, 26), { brillo: 1 + 0.6 * k.pulso(t, Twa, 0.15) + (w < 60 ? 1 : 0), giro: -0.04 + 0.03 * Math.sin(t * 4) });
      }
    }
  } else {
    // bajo el agua: la burbuja baja delante, soltando burbujitas
    bajoAgua(g, t, Math.max(0, -cam.p[1]));
    const P = proyecta(cam, b);
    if (P) {
      const w = (F * 2.2) / P.z;
      burbujitas(g, t, P.x, P.y - w * 0.4, w * 0.9, w * 1.3, 1, 40);
      burbuja(g, P.x, P.y, w, { brillo: 1.2 });
    }
    burbujitas(g, t + 3, 540, 1200, 1100, 1800, 0.8 * (1 - su(tr(t, Tcam0, Tcam0 + 0.6))), 90);
  }
  // el golpe de espuma al cruzar la superficie
  const cruza = k.pulso(t, Tcam0 + 0.03, 0.06);
  if (cruza > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(200,235,255,${0.55 * cruza})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  velo(g, 0.35);
  if (process.env.SIN_MARCA !== "1") marcaDeAgua(g); // SIN_MARCA=1: para la portada
}
