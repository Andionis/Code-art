// «Envíaselo a un amigo que le pueda interesar.»
// Otro sitio: el celular de quien lo envió, de noche frente al mar (el mar del principio). La burbuja verde baja desde
// arriba y se coloca en el chat; en «amigo», el doble check se pone azul: llegó y lo leyó. La cámara se acerca un poco.
import * as k from "#kit";
import { v } from "#voz";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { telefono, PW, PH, BISEL, SW, SH } from "#piezas/celular.js";
import { burbuja, noche, mar, velo, VERDE } from "../mundo.js";

const f11 = v.frase(11);
export const desde = (vz) => vz.frase(11).inicio;
const { suave: su, tramo: tr, mez, pulso } = k;
const T0 = f11.inicio, Tami = f11.t("amigo");
const Tllega = T0 + 0.45;
export const momentos = { llega: Tllega, leido: Tami };

const BX = SW - 40 - 230, BY = SH - 300, BW = 460; // dónde queda la burbuja en la pantalla
function chat(g, t, conBurbuja) {
  g.fillStyle = "#0b141a"; g.fillRect(0, 0, SW, SH);
  g.save(); g.globalAlpha = 0.06; g.drawImage(k.red, 0, 0, SW, SH); g.restore();
  g.fillStyle = "#1f2c34"; g.fillRect(0, 0, SW, 170);
  g.fillStyle = "#6a7f8c"; g.beginPath(); g.arc(80, 110, 34, 0, 6.2832); g.fill();
  g.fillStyle = "#cfd8dc"; g.beginPath(); g.arc(80, 100, 13, 0, 6.2832); g.fill(); g.beginPath(); g.ellipse(80, 132, 22, 13, 0, Math.PI, 0); g.fill();
  g.fillStyle = "#e9edef"; g.font = "600 34px Figtree"; g.textBaseline = "middle"; g.fillText("Mi amigo", 132, 98);
  g.fillStyle = "#8696a0"; g.font = "500 24px Figtree"; g.fillText("en línea", 132, 132);
  // un mensaje suyo de antes
  g.fillStyle = "#202c33"; k.redondo(g, 30, SH - 560, 330, 92, 22); g.fill();
  g.fillStyle = "#e9edef"; g.font = "500 30px Figtree"; g.fillText("¿Ya viste esto?", 56, SH - 524);
  g.fillStyle = "#8696a0"; g.font = "500 20px Figtree"; g.fillText("9:40", 300, SH - 488);
  // la barra de escribir
  g.fillStyle = "#1f2c34"; k.redondo(g, 20, SH - 120, SW - 140, 84, 42); g.fill();
  g.fillStyle = "#8696a0"; g.font = "500 28px Figtree"; g.fillText("Mensaje", 60, SH - 78);
  g.fillStyle = "#00a884"; g.beginPath(); g.arc(SW - 66, SH - 78, 42, 0, 6.2832); g.fill();
  if (conBurbuja) burbuja(g, BX, BY, BW, { leido: su(tr(t, Tami - 0.05, Tami + 0.15)), brillo: 0.4 + 1.2 * pulso(t, Tami + 0.05, 0.25) });
}

const cam = k.mira([0, 2.2, 0], [0, 1.4, -40]);
export function dibuja(g, t) {
  noche(g, cam); mar(g, cam, t);
  const esc = mez(0.86, 0.93, su(tr(t, T0, T0 + 2.8))), cx = 540, cy = 1060;
  const llego = t >= Tllega;
  telefono(g, cx, cy, esc, 0, (pg) => chat(pg, t, llego));
  // la burbuja que baja desde arriba hasta su sitio en el chat
  if (!llego) {
    const u = k.entra(tr(t, T0, Tllega));
    const gx = cx + (BX + BISEL - PW / 2) * esc, gy = cy + (BY + BISEL - PH / 2) * esc;
    burbuja(g, mez(560, gx, u), mez(-250, gy, u), mez(560, BW * esc, u), { brillo: 1.2, giro: 0.2 * (1 - u) });
  }
  k.brillo(g, cx + (BX + BISEL - PW / 2) * esc, cy + (BY + BISEL - PH / 2) * esc, 600, VERDE, 0.35 * pulso(t, Tami + 0.05, 0.3));
  velo(g, 0.35);
  if (process.env.SIN_MARCA !== "1") marcaDeAgua(g); // SIN_MARCA=1: para la portada
}
