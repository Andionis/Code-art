// La burbuja verde de un mensaje enviado (estilo WhatsApp, sin su marca) y la pantalla de un chat para dentro del
// celular. Para videos de mensajes, redes, notificaciones.
//   import { burbuja, chat, VERDE } from "#piezas/burbuja-chat.js";
//   burbuja(g, x, y, w, { texto: "¡Hola! ¿Cómo estás?", hora: "9:41", leido: 0..1, brillo: 0..2, al, giro })
//     x, y: el centro; w: el ancho en px (el alto sale solo). leido: el doble check de gris a azul. brillo: el halo verde.
//   chat(g, { nombre: "Mi amigo", estado: "en línea", recibido: "¿Ya viste esto?", horaRecibido: "9:40" })
//     dibuja la pantalla del chat (oscura) en coordenadas de la pantalla del celular (SW × SH de #piezas/celular.js),
//     dentro del callback de telefono(...). Devuelve { bx, by, bw }: dónde va la burbuja enviada (su centro y ancho),
//     para dibujarla encima con burbuja(...) o hacerla llegar desde fuera.
// El texto se dibuja al llamarlas, nunca al cargar el módulo (así no se pierden las tildes de los subtítulos).
import * as k from "#kit";
import { SW, SH } from "#piezas/celular.js";

export const VERDE = "37,211,102";

export function burbuja(g, x, y, w, { brillo = 1, al = 1, leido = 0, texto = "¡Hola! ¿Cómo estás?", hora = "9:41", giro = 0 } = {}) {
  if (al <= 0.003 || w < 2) return;
  const h = w * 0.36, r = h * 0.32, A = g.globalAlpha;
  g.save(); g.globalAlpha = A * al;
  if (brillo > 0) k.brillo(g, x, y, w * 2.1, VERDE, 0.55 * brillo);
  g.translate(x, y); g.rotate(giro);
  const x0 = -w / 2, y0 = -h / 2;
  const forma = () => {
    g.beginPath();
    g.moveTo(x0 + r, y0); g.lineTo(x0 + w - r, y0); g.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + r);
    g.lineTo(x0 + w, y0 + h - r * 0.2); g.quadraticCurveTo(x0 + w + h * 0.04, y0 + h + h * 0.02, x0 + w + h * 0.22, y0 + h + h * 0.04);
    g.lineTo(x0 + w - r * 0.6, y0 + h); g.lineTo(x0 + r, y0 + h); g.quadraticCurveTo(x0, y0 + h, x0, y0 + h - r);
    g.lineTo(x0, y0 + r); g.quadraticCurveTo(x0, y0, x0 + r, y0); g.closePath();
  };
  g.save(); g.shadowColor = `rgba(${VERDE},0.9)`; g.shadowBlur = w * 0.09;
  forma();
  const gr = g.createLinearGradient(0, y0, 0, y0 + h);
  gr.addColorStop(0, "#f2fff0"); gr.addColorStop(0.5, "#d4fbc9"); gr.addColorStop(1, "#a9eb9a");
  g.fillStyle = gr; g.fill(); g.restore();
  forma(); g.strokeStyle = `rgba(${VERDE},0.95)`; g.lineWidth = Math.max(1.5, w * 0.012); g.stroke();
  g.save(); forma(); g.clip();
  const br = g.createLinearGradient(0, y0, 0, y0 + h * 0.5);
  br.addColorStop(0, "rgba(255,255,255,0.7)"); br.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = br; g.fillRect(x0, y0, w, h * 0.45);
  g.restore();
  g.textBaseline = "middle"; g.fillStyle = "#0d2a18";
  let fs = h * 0.3; g.font = `600 ${fs}px Figtree`;
  const mw = g.measureText(texto).width; if (mw > w * 0.86) { fs *= (w * 0.86) / mw; g.font = `600 ${fs}px Figtree`; }
  g.fillText(texto, x0 + w * 0.07, y0 + h * 0.38);
  g.fillStyle = "#4f6f58"; g.font = `500 ${h * 0.17}px Figtree`;
  g.fillText(hora, x0 + w * 0.68, y0 + h * 0.76);
  const cx = x0 + w * 0.86, cy = y0 + h * 0.77, s = h * 0.12;
  g.strokeStyle = leido > 0 ? k.mezColor("#7a8f80", "#2fa7f0", leido) : "#7a8f80"; g.lineWidth = Math.max(1.5, h * 0.045); g.lineCap = "round"; g.lineJoin = "round";
  for (const dx of [0, s * 0.9]) { g.beginPath(); g.moveTo(cx + dx - s, cy); g.lineTo(cx + dx - s * 0.45, cy + s * 0.55); g.lineTo(cx + dx + s * 0.6, cy - s * 0.6); g.stroke(); }
  g.restore();
}

export function chat(g, { nombre = "Mi amigo", estado = "en línea", recibido = "¿Ya viste esto?", horaRecibido = "9:40" } = {}) {
  g.fillStyle = "#0b141a"; g.fillRect(0, 0, SW, SH);
  g.save(); g.globalAlpha = 0.06; g.drawImage(k.red, 0, 0, SW, SH); g.restore();
  g.fillStyle = "#1f2c34"; g.fillRect(0, 0, SW, 170);
  g.fillStyle = "#6a7f8c"; g.beginPath(); g.arc(80, 110, 34, 0, 6.2832); g.fill();
  g.fillStyle = "#cfd8dc"; g.beginPath(); g.arc(80, 100, 13, 0, 6.2832); g.fill(); g.beginPath(); g.ellipse(80, 132, 22, 13, 0, Math.PI, 0); g.fill();
  g.fillStyle = "#e9edef"; g.font = "600 34px Figtree"; g.textBaseline = "middle"; g.fillText(nombre, 132, 98);
  g.fillStyle = "#8696a0"; g.font = "500 24px Figtree"; g.fillText(estado, 132, 132);
  if (recibido) {
    g.font = "500 30px Figtree"; const w = Math.max(220, g.measureText(recibido).width + 70);
    g.fillStyle = "#202c33"; k.redondo(g, 30, SH - 560, w, 92, 22); g.fill();
    g.fillStyle = "#e9edef"; g.fillText(recibido, 56, SH - 524);
    g.fillStyle = "#8696a0"; g.font = "500 20px Figtree"; g.fillText(horaRecibido, 30 + w - 60, SH - 488);
  }
  g.fillStyle = "#1f2c34"; k.redondo(g, 20, SH - 120, SW - 140, 84, 42); g.fill();
  g.fillStyle = "#8696a0"; g.font = "500 28px Figtree"; g.fillText("Mensaje", 60, SH - 78);
  g.fillStyle = "#00a884"; g.beginPath(); g.arc(SW - 66, SH - 78, 42, 0, 6.2832); g.fill();
  return { bx: SW - 40 - 230, by: SH - 300, bw: 460 };
}
