# ¿Cómo sabe tu celular dónde estás?

Sigue al video viral del creador («¿Cómo llega tu WhatsApp?», cables submarinos): misma familia, tecnología de todos
los días que nadie sabe cómo funciona.

En una frase: tu celular sabe dónde estás escuchando la hora de satélites, y solo funciona porque se corrige la
relatividad de Einstein.

## Datos
- GPS: satélites en órbita media a ~20.200 km de altura, dan dos vueltas a la Tierra al día. https://www.gps.gov/systems/gps/space
- 31 operativos (gps.gov, 2023); mínimo comprometido 24. → «unos 30». Fuente: gps.gov archive.
- Velocidad ~3,9 km/s (~14.000 km/h). Navipedia (ESA) https://gssc.esa.int/navipedia/index.php/GPS_Space_Segment
- Cada satélite lleva relojes atómicos y emite su hora y posición; el receptor solo recibe (no transmite). Con 4
  satélites resuelve posición (3) + error de su propio reloj (1). Penn State GEOG 862.
- Relatividad: por gravedad más débil los relojes van +45 µs/día; por velocidad −7 µs/día; neto +38 µs/día.
  https://courses.ems.psu.edu/geog862/node/1714 · https://www.astronomy.ohio-state.edu/pogge.1/Ast162/Unit5/gps
- 38 µs × velocidad de la luz ≈ 11,4 km de error acumulado por día → «más de 10 kilómetros». Cuidado: es la cifra
  derivada que usan las fuentes divulgativas; no decir «exactamente».
- Los relojes se ajustan antes del lanzamiento para ir un poco más lentos (10,22999999543 MHz en vez de 10,23 MHz).
  Ohio State (Pogge). Cuidado: «atrasados a propósito» = calibrados para ir más lento, no puestos con hora atrasada.
- El GPS funciona sin datos móviles (la ubicación sí; el mapa puede no cargar). Cuidado: no decir que el mapa funciona
  sin internet.

## Comparaciones de casa
- El reloj de la cocina que se adelanta un poquito cada día.
- Gritar en un estadio / eco: por cuánto tarda, sabes lo lejos que está.
