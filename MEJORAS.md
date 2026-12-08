# IronLog - Mejoras apuntadas

Las mejoras 1 a 12 están en Google Drive, una nota por mejora («IronLog - Mejora N - …»).
Las 13 a 16 están hechas (ver el historial de git). Las nuevas se apuntan aquí, empezando por la 17.

## 17. Los dibujos de los ejercicios apenas se ven sobre el fondo negro
Apuntado: 08/12/2026. Estado: **estilo nuevo aplicado el 08/12/2026** convirtiendo los 50 dibujos actuales (fondo blanco, líneas negras gruesas, músculo en rojo, 400 × 400). Quitado el filtro `.ex-img`, fondo de la miniatura y del dibujo en grande en blanco, `CACHE` a `ironlog-v6`. Sin secundarios en verde (habría que rehacerlos). Publicado el 08/12/2026. Añadido `aperturas-en-polea-baja` (hecho con Gemini, con el deltoides en verde) y `CACHE` a `ironlog-v7`. Rehechos también con Gemini `aperturas-en-polea` y `aperturas-en-polea-alta` (`CACHE` a `ironlog-v8`). Rehecho con Gemini `jalon-agarre-neutro` (dorsal en rojo, deltoides en verde; `CACHE` a `ironlog-v9`). En el iPhone seguía el dibujo antiguo: al instalar, `sw.js` cogía los dibujos de la caché del navegador; ahora los baja con `cache: 'reload'` (`CACHE` a `ironlog-v10`). Falta probarlo en el iPhone.

**Arreglo rápido aplicado:**
- Clase `.ex-img` con `filter: brightness(1.8) contrast(1.2)`: aclara las líneas grises y el fondo sigue negro. Va en la miniatura de la tarjeta y en el dibujo en grande.
- La miniatura pasa de 44 a 56 px (`w-14 h-14`).
- `CACHE` en `sw.js` pasa a `ironlog-v5`, para que el iPhone baje la página nueva.
- Probado en Chromium con pantalla de iPhone 13: la tarjeta se ve bien y el dibujo en grande, claro. Se probó también engordar las líneas con un filtro SVG (`feMorphology`), pero quedaba pixelado y no es seguro que Safari lo pinte igual; se descartó.
- Lo que no arregla: `flexiones` sigue siendo una figura muy pequeña, y `prensa` y `fondos-de-triceps` tienen el fondo gris (ahora algo más claro).

**Nuevo estilo que pide el usuario (08/12/2026):** fondo blanco, líneas negras, músculos principales en rojo y músculos secundarios en verde.
- Prueba hecha (sin tocar `ejercicios/`): se pueden convertir los dibujos actuales con un script. Se invierten fondo y líneas, se engordan las líneas, se pasa el verde a rojo y se dejan todos a 400 × 400. En pequeño se ven mucho mejor.
- Los secundarios en verde no se pueden sacar así: los dibujos actuales solo marcan un músculo. Para eso hay que rehacerlos.
- Fallos de la conversión: en `flexiones` casi no sale el rojo (el verde del original es muy flojo) y en `prensa` el rojo sale oscuro.
- Si se aplica, quitar el filtro `.ex-img` (brillo y contraste), porque sobre fondo blanco empeora las líneas.

**Lo que dice el usuario:** los dibujos de los ejercicios apenas se ven sobre el fondo negro de la app. Hay que rehacerlos, porque en algunos no se distingue bien qué ejercicio es.

**Cómo están ahora (revisados los 50 dibujos de `ejercicios/`, sin probar en el iPhone):**
- Son siluetas de líneas finas grises sobre negro, con el músculo que trabaja en verde. Lo único que destaca es el verde; la persona y la máquina casi desaparecen.
- En la tarjeta del ejercicio se ven en una miniatura de 44 × 44 px (`w-11 h-11`, `object-cover`, fondo `bg-black`). Al reducir un dibujo de 200 px a 44 px, las líneas de 1 px se quedan en nada.
- En muchos la figura ocupa poco del cuadro y sobra mucho margen negro, así que en la miniatura sale todavía más pequeña.
- No son todos iguales:
  - Tamaños mezclados: casi todos de 200 × 200; los hechos con Gemini y la elíptica, de 400 × 400.
  - `prensa.webp` tiene fondo gris y otro estilo (la máquina en gris claro).
  - `fondos-de-triceps.webp` tiene el fondo gris oscuro, y en `curl-predicador-en-maquina`, `hiperextensiones-en-maquina` y `remo-a-una-mano-con-mancuerna` se nota el borde del cuadro.
- Los que peor se distinguen en la miniatura:
  - `flexiones`: la figura es una raya fina y pequeña; casi no se ve.
  - `elevacion-de-rodillas-silla`, `hiperextensiones-en-maquina`, `triceps-en-polea-barra-recta`, `curl-de-biceps-en-polea`, `jalon-agarre-neutro`, `jalon-en-maquina`, `press-banca-en-multipower`, `curl-femoral-sentado`, `remo-sentado-en-maquina`, `aperturas-en-polea-alta`, `extension-de-triceps-en-polea`: líneas muy tenues, solo se ve la mancha verde.
  - Los tres jalones y las dos aperturas se parecen mucho entre sí en pequeño.
- Sigue faltando el dibujo de `aperturas-en-polea-baja` (Mejora 15): sale sin miniatura.

**Arreglo propuesto:**
1. **Rehacer los 50 dibujos con un mismo estilo**, pensado para fondo negro y para verse en pequeño:
   - Líneas blancas o gris muy claro (por ejemplo `#e4e4e7`) y gruesas (unos 4 px a 400 px), en vez de gris fino.
   - El músculo que trabaja, en verde relleno, como ahora.
   - La figura llenando casi todo el cuadro, sin márgenes grandes.
   - Todos de 400 × 400, fondo negro puro (`#000`), sin bordes ni recuadros.
   - Que en cada uno se vea lo que lo distingue: el agarre en los jalones, la altura de la polea en las aperturas, barra o cuerda en los tríceps…
2. **Hacer el que falta:** `aperturas-en-polea-baja.webp`, y añadirlo a `EXERCISE_IMAGES`.
3. **Mientras tanto (arreglo rápido, opcional):** en la app, subir el brillo y el contraste de las miniaturas (`filter: brightness(1.8) contrast(1.2)`) y hacerlas algo más grandes (`w-14 h-14`). No sustituye a rehacerlos, pero ayuda.
4. Al cambiar los dibujos, subir `CACHE` en `sw.js` (ahora `ironlog-v4`) para que el iPhone los descargue de nuevo.

**Preguntas para el usuario:**
1. ¿Con qué los rehacemos? Los anteriores se hicieron con Gemini (los de 400 px) y con Canva (la elíptica).
2. ¿Te gusta el estilo de líneas claras sobre negro con el músculo en verde, o prefieres otro (por ejemplo, figura rellena en gris claro)?
3. ¿Hacemos ya el arreglo rápido del punto 3 mientras tanto?
4. ¿Hay algún dibujo que, además de verse mal, sea del ejercicio equivocado?

## 18. Al tocar dos veces seguidas, la pantalla hace zoom
Apuntado: 08/12/2026. Estado: **hecho el 08/12/2026 en la rama `claude/epic-newton-pmeuc5`** (falta publicarlo cuando el usuario lo diga, y probarlo en el iPhone).

**Respuestas del usuario:** pasa en cualquier sitio de la pantalla; usa la app desde el icono de la pantalla de inicio; solo quiere quitar el zoom del doble toque (el de dos dedos se queda).

**Solución aplicada:**
- CSS: `* { touch-action: manipulation; }`. Va en todos los elementos porque Safari mira el del elemento tocado y los de encima hasta la zona que se desplaza; con solo `html, body` podría no bastar.
- `CACHE` en `sw.js` ya estaba en `ironlog-v5` (Mejora 17, sin publicar), así que no se sube otra vez.
- Probado en Chromium con pantalla de iPhone 13: la regla llega a todos los elementos y deslizar el dedo sigue desplazando `#app-scroll` (0 → 354 px). El zoom del doble toque de Safari no se puede probar aquí: hay que comprobarlo en el iPhone.

**Lo que dice el usuario:** cuando toca dos veces seguidas («doble clic»), la pantalla se amplía.

**De dónde viene (revisado el código, sin probar en el iPhone):**
- La página ya pide que no se haga zoom: `<meta name="viewport" … maximum-scale=1.0, user-scalable=no …>`.
- Pero desde iOS 10, Safari no hace caso de `user-scalable=no` (por accesibilidad). El doble toque sigue ampliando, y en la app pasa a menudo: se toca rápido el ✓ de una serie, las flechas ↑ ↓, los botones del descanso…
- No hay ningún `touch-action` en el CSS, que es lo que sí respeta Safari.
- El zoom al tocar una casilla de texto (kg, reps, notas, de 14 px) no debería pasar, porque `maximum-scale=1.0` lo evita. Comprobarlo en el iPhone.

**Arreglo propuesto:**
1. En el CSS, `html, body { touch-action: manipulation; }`. Quita el zoom del doble toque en toda la app, y además los toques responden un poco más rápido. El zoom con dos dedos (pellizco) seguiría funcionando, por si alguna vez hace falta.
2. Si también se quiere quitar el pellizco: `touch-action: pan-x pan-y` y bloquear el evento `gesturestart`. No se recomienda (peor accesibilidad), salvo que el usuario lo pida.
3. Subir `CACHE` en `sw.js` para que el iPhone baje la página nueva. No afecta a los datos guardados (`localStorage`).

**Preguntas para el usuario:**
1. ¿Pasa en cualquier sitio de la pantalla o al tocar algo concreto (el ✓, las flechas, las casillas de kg y reps…)?
2. ¿Usas la app desde el icono de la pantalla de inicio o desde Safari?
3. ¿Quieres quitar también el zoom con dos dedos, o solo el del doble toque?

## 19. Sale «Deshacer texto escrito» mientras se entrena
Apuntado: 08/12/2026. Estado: **pendiente** (el usuario está usando la app: no tocar nada hasta que lo diga).

**Lo que pasa:** sale mucho, según el usuario. Manda una captura (`docs/capturas/mejora-19-deshacer-texto.png`). En plena serie de «Remo sentado en máquina» sale el aviso de iOS «Deshacer texto escrito», con «Cancelar» y «Deshacer».

**De dónde viene (revisado el código, sin probar en el iPhone):**
- Es la función de iOS «Agitar para deshacer». Al mover o agitar el iPhone (al entrenar pasa sin querer), iOS ofrece deshacer lo último que se escribió.
- Sale porque la casilla de kg o reps sigue activa después de escribir. Al tocar el ✓ la app no cierra el teclado a propósito (R13, `toggleSetComplete`), así que la casilla sigue con su historial de escritura.
- **Peligro:** si se toca «Deshacer», el número escrito vuelve al anterior. Eso dispara `oninput` → `updateSetField` → `saveRoutine`, y el peso o las reps cambian sin que se note.
- Una web no puede quitar «Agitar para deshacer». Solo se puede desactivar en los ajustes del iPhone.

**Arreglo propuesto:**
1. **Ya, sin tocar la app:** en el iPhone, Ajustes → Accesibilidad → Tocar → «Agitar para deshacer», desactivado. Quita el aviso en todo el iPhone.
2. **En la app (opcional):** al tocar el ✓, quitar el foco de la casilla (`document.activeElement.blur()`), así no queda nada que deshacer. Esto cierra el teclado al marcar la serie y va contra la R13: hay que decidir si compensa. Comprobar en el iPhone si después de quitar el foco el aviso deja de salir.

**Preguntas para el usuario:**
1. ¿Tocaste «Deshacer» alguna vez? Si sí, revisar los pesos de esa serie.
2. ¿Te vale con desactivarlo en los ajustes del iPhone (punto 1), o prefieres también el cambio en la app (punto 2), aunque se cierre el teclado al marcar el ✓?

## 20. Bloquear peso y repeticiones de una serie marcada
Apuntado: 08/12/2026. Estado: **hecho el 08/12/2026**, sin probar en el iPhone. `CACHE` a `ironlog-v11`.

**Lo que pide el usuario:** al marcar el ✓ de una serie, que no se puedan cambiar su peso ni sus repeticiones. Solo al volver a pulsar el ✓ (desmarcarla) para corregirla.

**Cómo queda:**
- Serie marcada: las casillas de peso y repeticiones (o la de minutos en el cardio) quedan bloqueadas (`disabled`), con el texto en verde y sin recuadro.
- Para corregir: se pulsa el ✓, la serie se desmarca y las casillas se pueden editar.
- Descanso (opción 2 que eligió el usuario): si el descanso de esa serie sigue en marcha, desmarcar no lo para y volver a marcar no lo reinicia. Si ya había terminado, al volver a marcar empieza uno nuevo, como antes.
- Probado en Chromium por código (casillas bloqueadas y desbloqueadas, descanso que sigue con el mismo tiempo). No se pudo ver el aspecto: la vista previa no carga Tailwind sin servidor.
