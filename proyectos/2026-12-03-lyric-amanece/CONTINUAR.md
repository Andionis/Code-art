# Lyric video lyric-amanece: todo lo necesario para continuar

Este archivo es la memoria del proyecto. En una conversación nueva basta con leerlo, junto con METODO.md y lo que este
pida. Al terminar cada paso, márcalo y apunta lo que haya cambiado.

## Lo decidido (con las palabras del creador)

-

## Pendiente del creador

-

## Pasos (METODO.md; marca cada uno al terminarlo)

- [ ] 1. La idea y los datos → idea.md
- [ ] 2. El guion → guion.json, **aprobado por el creador**
- [ ] 3. La voz (una sola vez, con el guion cerrado)
- [ ] 4. El plan → plan.md, con sus escenas
- [ ] 5. Escena por escena (cada una, su borrador aprobado):
  - [ ] escena 1 (el hook)
- [ ] 6. El sonido y el video entero: el borrador completo, **aprobado por el creador** (mientras lo mira: la
      miniatura y las descripciones)
- [ ] 7. El render final, la miniatura (flyer.jpg) y las descripciones (descripciones.md), entregados; lo aprendido,
      propuesto

## Para seguir en un chat nuevo

Abre una conversación nueva en la carpeta CODE ART y escribe: **«continúa el proyecto 2026-12-03-lyric-amanece»**.

## Este video (estilo Ansiedad)
- Canción: Anuel AA, Haze – Amanece (mp3), del 26,0 («Quieres volver») al 57,4; la última palabra («amanece») acaba en 56,7 y ahí se funde (justo después entra «Yo sé que tú tiene' un novio»).
- Fondo: su grabación de pantalla (1,3 s), en bucle de ida y vuelta.
- Letra: la que mandó el creador.
- [x] Borrador v1: revisar/Amanece v1 (borrador).mp4
- [x] Borrador v2 (pidió): quitar lo que se veía al repetirse (la imagen doble) y que se repita suave, sin tope; el video más oscuro y opaco. Hecho en video/planos/01-letra.js: ida y vuelta en onda (coseno), sin transparencias ni mezcla; fondo/f sin repetidos y con intermedios (minterpolate a 96 fps); brillo 0,72 y color 0,8.
- [x] Borrador v3 (pidió «más al paso»): fondo más lento, velocidad 0,45 (guion.json → lyric).
- [x] Borrador v4 (pidió «más lento»): velocidad 0,28.
- [x] Aprobado v4. Final: salida/2026-12-03-lyric-amanece/Anuel AA, Haze - Amanece (letra).mp4
- [x] Corrección (pidió): al final se oía «Yo sé que tú» de la siguiente estrofa. Audio rehecho a mano (audio/cancion-estereo.wav y voz/voz.wav): se funde de 56,45 a 56,73 y luego silencio mientras la imagen se va a negro. Final re-renderizado.
- [x] Corrección (pidió): entre «bien» y «Si tú no estás» (4,3-4,74 s del video) se oía algo (el «bebé» de fondo que sube y baja). Se bajó todo lo de arriba de 1100 Hz en ese trozo (unos 20 dB), sin tocar la música grave. Final re-renderizado.
- [x] Borrador v5 (pidió): marca de agua «2000 LYRICS», chiquita, con un círculo que gira, arriba a la derecha (función marca() en video/planos/01-letra.js). Pendiente: si la quiere en todos sus videos → preferencias.md y la plantilla.
- [x] Borrador v6 (pidió): que giren las letras: «2000 LYRICS • 2000 LYRICS •» en círculo (radio 34, 21 px), una vuelta cada 8 s, con un puntito en el centro.
- [x] Aprobada la marca (v6), para todos sus videos: ahora es #piezas/marca-agua.js (preferencias.md, plantillas.md, piezas/LEEME.md). Final re-renderizado con ella.
- [x] Borrador v7 (pidió): el fondo en blanco y negro (solo este video; el estilo Ansiedad sigue a color).
- [x] Aprobado v7 (blanco y negro). Final re-renderizado: salida/2026-12-03-lyric-amanece/Anuel AA, Haze - Amanece (letra).mp4
