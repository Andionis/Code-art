// «Por eso con guantes no funciona: la tela no se roba nada.»
// Sigue del plano anterior (el celular entero, la app abierta). El dedo se va y la app se cierra; llega un dedo con
// guante de lana roja y toca la misma app: no se abre (un anillo rojo). La cámara entra: el vidrio se vuelve
// transparente, el guante también, como una radiografía, y debajo las bolitas siguen todas encendidas; «nada»: el
// anillo rojo alrededor de la yema.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { APP, NC, NF, SW, celular, colX, dedo, encuadre, filaY, fondoNoche, guante, pantallaDeColores, red, veloSub } from "../mundo.js";

const f7 = v.frase(7);
export const desde = f7.inicio;
export const entrada = "sigue";

const { suave: su, tramo: tr, claves, entra, mez } = k;
const Tgua = f7.t("guantes"), Tno = f7.t("no"), Ttel = f7.t("tela"), Tnada = f7.t("nada");
const P = APP(9);
const Ttoca = Tno - 0.1;
export const momentos = { toca: Ttoca, nada: Tnada };

const escala = claves([[f7.inicio, 0.93], [Tno + 0.25, 0.93], [Ttel - 0.05, 3.0], [f7.fin + 0.6, 3.1]]);
const px = claves([[f7.inicio, SW / 2], [Tno + 0.25, SW / 2], [Ttel - 0.05, P.x + 30]]);
const py = claves([[f7.inicio, 700], [Tno + 0.25, 700], [Ttel - 0.05, P.y + 60]]);
const vista = (t) => encuadre(px(t), py(t), escala(t), 0, 540, 980);

const lejosG = claves([[Tgua - 0.35, 0.55], [Ttoca, 0]]);
const llegaG = (t) => entra(tr(t, Tgua - 0.35, Ttoca));

export function dibuja(g, t) {
  fondoNoche(g, 0.35);
  const V = vista(t);
  const cierra = 1 - su(tr(t, f7.inicio + 0.02, f7.inicio + 0.45));
  const vidrio = su(tr(t, Tno + 0.45, Ttel));
  const rayos = su(tr(t, Tno + 0.6, Ttel + 0.1));            // el guante, transparente
  const tira = Math.max(0, Math.sin(Math.PI * tr(t, Ttel, Tnada))) * 0.5; // las bolitas casi suben… y no
  const rojo = su(tr(t, Tnada - 0.1, Tnada + 0.25));
  celular(g, V, (gp) => {
    if (vidrio > 0) {
      red(gp, t, { carga: () => 1, late: 1 });
      // las de debajo del guante tiemblan hacia arriba y se quedan
      for (let j = 0; j < NF; j++) for (let i = 0; i < NC; i++) {
        const d = Math.hypot(colX(i) - P.x, filaY(j) - P.y);
        if (d < 85 && tira > 0.01) k.brillo(gp, colX(i), filaY(j) - 6 * tira, 60, "255,240,180", 0.6 * tira);
      }
    }
    if (vidrio < 1) { gp.save(); gp.globalAlpha *= 1 - vidrio; pantallaDeColores(gp, t, 9, cierra); gp.restore(); }
  }, (ge) => {
    // el dedo de antes se va
    const va = k.sale(tr(t, f7.inicio, f7.inicio + 0.45));
    if (va < 1) dedo(ge, P.x + 300 * va, P.y + 900 * va, 0.6 * va, -0.35);
    // el guante llega y toca
    if (t > Tgua - 0.4) {
      const u = llegaG(t);
      guante(ge, mez(P.x + 320, P.x + 14, u), mez(P.y + 950, P.y - 42, u), -0.35, lejosG(t), 1 - 0.6 * rayos);
    }
    // no funciona: un anillo rojo
    const no = k.pulso(t, Tno + 0.15, 0.5) * (1 - vidrio);
    if (no > 0.01) { ge.strokeStyle = `rgba(255,70,70,${0.9 * no})`; ge.lineWidth = 8; ge.beginPath(); ge.arc(P.x, P.y, 90 + 30 * (1 - no), 0, Math.PI * 1.98); ge.stroke(); }
    if (rojo > 0.01) {
      ge.save(); ge.globalAlpha *= rojo;
      ge.strokeStyle = "rgba(255,70,70,0.95)"; ge.lineWidth = 5; ge.beginPath(); ge.arc(P.x, P.y, 95 * (1.3 - 0.3 * entra(rojo)), 0, Math.PI * 1.98); ge.stroke();
      ge.strokeStyle = "rgba(255,70,70,0.3)"; ge.lineWidth = 18; ge.beginPath(); ge.arc(P.x, P.y, 95 * (1.3 - 0.3 * entra(rojo)), 0, Math.PI * 1.98); ge.stroke();
      ge.restore();
    }
  }, 1 - vidrio * 0.7);
  veloSub(g, vidrio);
  sombraSubtitulos(g, t);
}
