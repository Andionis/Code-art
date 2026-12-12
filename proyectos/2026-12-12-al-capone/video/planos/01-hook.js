// «¿Cómo el hijo de un barbero de Brooklyn se convirtió en el criminal más temido de Estados Unidos? Se llamaba Al Capone.»
// Chicago de noche, bajo la lluvia. Fotograma 0: la cámara corre a ras del asfalto mojado entre faros, farolas y
// edificios; entra «PARTE 1». «barbero»: pasa el poste de barbero, encendido. «criminal»: la cámara sube y frena ante
// un hombre de pie en medio de la calle, a contraluz. «temido»: un relámpago lo ilumina entero. «Se llamaba Al
// Capone»: la cámara llega a su cara; un faro le cruza la cara y brillan las tres cicatrices.
import * as k from "#kit";
import { v } from "#voz";
import { calle, capone, lluvia, acabado, rotuloParte } from "../mundo.js";
import { marcaDeAgua } from "#piezas/marca-agua.js";

export const desde = 0;
const f1 = v.frase(1), f2 = v.frase(2);
const Tbar = f1.t("barbero"), Tcri = f1.t("criminal"), Ttem = f1.t("temido"), Tcap = f2.t("capone"), Fin = f2.fin;
export const momentos = { rayo: Ttem - 0.02, barbero: Tbar, faro: Tcap - 0.35 };

const ZC = 110; // dónde está Capone
const Tcap0 = f2.t("al");
const cam = k.ruta([
  [0, { pos: [0.8, 0.7, 0], mira: [0.4, 1.2, 40] }],
  [Tcri, { pos: [0.3, 1.0, 84], mira: [0, 1.4, 140] }],
  [Ttem + 0.3, { pos: [0, 1.1, ZC - 3.1], mira: [0, 0.95, ZC] }],
  [f2.inicio, { pos: [0, 1.2, ZC - 2.7], mira: [0, 1.05, ZC] }],
  [Tcap, { pos: [0, 1.6, ZC - 1.05], mira: [0, 1.56, ZC] }],
  [Fin + 0.3, { pos: [0, 1.6, ZC - 0.92], mira: [0, 1.57, ZC] }],
]);

// el tráfico: los que vienen (faros) y los que van delante (luces rojas)
const autos = (t) => [
  { x: -2.6, z: 70 - 16 * t, dir: -1 },
  { x: -2.4, z: 150 - 16 * t, dir: -1 },
  { x: 2.6, z: 20 + 18 * t, dir: 1 },
  { x: 2.4, z: 58 + 12 * t, dir: 1 },
].filter((a) => a.z < ZC - 3 || (a.dir > 0 && a.z > ZC + 4));

export function dibuja(g, t) {
  const c = cam(t);
  const rayo = Math.max(k.pulso(t, Ttem, 0.07), 0.6 * k.pulso(t, Ttem + 0.22, 0.05));
  const llega = k.suave(k.tramo(t, Tcri - 0.2, Ttem + 0.3));
  const faro = k.pulso(t, Tcap + 0.05, 0.45);
  const extra = [{ z: ZC, dibuja: () => {
    const p = k.proyecta(c, [0, 0, ZC]);
    if (!p) return;
    const s = k.F / p.z;
    capone(g, p.x, p.y, s, {
      silueta: Math.max(0, 1 - llega * 0.55 - rayo - 0.45 * k.suave(k.tramo(t, f2.inicio - 0.4, Tcap0))),
      luz: 0.25 + 0.6 * rayo + 0.5 * faro + 0.55 * k.suave(k.tramo(t, f2.inicio, Tcap)),
      cicatriz: 0.3 + 0.7 * faro,
      giro: -0.6 * (1 - k.suave(k.tramo(t, f2.inicio, Tcap))),
    });
  } }];
  calle(g, c, t, { rayo, autos: autos(t), barberia: k.pulso(t, Tbar + 0.1, 0.35), extra });
  // el faro que le cruza la cara (de izquierda a derecha)
  if (faro > 0.02) {
    const x = k.mez(-200, 1300, k.tramo(t, Tcap - 0.45, Tcap + 0.6));
    g.save(); g.globalCompositeOperation = "lighter";
    const hg = g.createLinearGradient(x - 260, 0, x + 260, 0);
    hg.addColorStop(0, "rgba(255,230,180,0)"); hg.addColorStop(0.5, `rgba(255,230,180,${0.28 * faro})`); hg.addColorStop(1, "rgba(255,230,180,0)");
    g.fillStyle = hg; g.fillRect(0, 0, 1080, 1920); g.restore();
  }
  lluvia(g, t, 1);
  if (rayo > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(200,215,255,${0.35 * rayo})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  acabado(g, t);
  rotuloParte(g, t, -0.4, Tcri - 0.15, "PARTE 1");
  marcaDeAgua(g, { t });
}
