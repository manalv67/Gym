# IronLog - Mejoras apuntadas

Las mejoras 1 a 12 están en Google Drive, una nota por mejora («IronLog - Mejora N - …»).
Las nuevas se apuntan aquí, empezando por la 13.

## 13. Al mover un ejercicio, se pierde de vista
Apuntado: 07/12/2026. Estado: **hecho el 07/12/2026** (falta probarlo en el iPhone y publicarlo).

**Solución aplicada:**
- Cada tarjeta lleva el id del ejercicio (`data-ex-id`).
- `moveExercise` mide dónde está la tarjeta en la pantalla antes de moverla. Después de moverla, desplaza `#app-scroll` lo justo para que quede en el mismo sitio, con las flechas bajo el dedo. Así se puede tocar ↑ o ↓ varias veces seguidas.
- La tarjeta movida se marca con un borde verde que se apaga en 1,2 s (`.ex-moved`).
- Si el ejercicio llega arriba del todo y la pantalla ya no puede subir más, la tarjeta se ve igualmente, arriba.
- Queda para más adelante la opción 3 (llevarlo arriba o abajo del todo de golpe).

**Qué pasa (contado por el usuario):** al tocar la flecha ↑, el ejercicio sube, pero la pantalla se queda donde estaba y el ejercicio deja de verse. Para subirlo otro puesto hay que desplazar la pantalla, buscar otra vez su flecha y volver a tocarla, y así cada vez. Con la flecha ↓ pasa lo mismo. Llevar un ejercicio de abajo arriba del todo es muy pesado.

**Cómo funciona ahora (revisado el código, sin probar en el iPhone):**
- Las flechas ↑ y ↓ de cada tarjeta llaman a `moveExercise`. Esta función intercambia el ejercicio con el de al lado, guarda la rutina (`saveRoutine`) y repinta el día entero (`renderWorkoutDay`).
- El nuevo orden se guarda bien, y las series y los pesos se mueven con el ejercicio. Eso no falla.
- La pantalla no sigue al ejercicio. El desplazamiento (`#app-scroll`) se queda igual, pero el ejercicio ha cambiado de sitio, así que las flechas que quedan bajo el dedo son las del ejercicio de al lado.

**Arreglo propuesto:**
1. **Que la pantalla siga al ejercicio.** Después de moverlo, desplazar la pantalla lo justo para que su tarjeta y sus flechas queden en el mismo sitio de la pantalla que antes. Así se puede tocar ↑ varias veces seguidas sin mover el dedo.
2. **Resaltar un momento la tarjeta movida** (un borde verde que se apaga) para ver bien dónde ha quedado.
3. **Opcional, para mover de golpe:** al mantener pulsada una flecha (o con un botón «Mover a…»), mandar el ejercicio directamente arriba del todo o abajo del todo, o elegir la posición.

Con el 1 y el 2 se arregla lo que cuenta el usuario. El 3 es un extra.

## 14. La campana no suena si estás fuera de la app
Apuntado: 07/12/2026. Estado: **pendiente**.

**Qué pasa:** si sales de IronLog durante el descanso (por ejemplo, a WhatsApp o a la música, o si bloqueas la pantalla), la campana no suena al acabar. Suena solo al volver a entrar.

**Por qué pasa (revisado el código, sin probar en el iPhone):**
- El aviso depende de un reloj de la página (`setInterval(tickClocks, 250)`). Cuando la app pasa a segundo plano, iOS congela la página, así que no corre nada de código y la campana no puede sonar.
- Al volver, `visibilitychange` llama a `tickClocks`. La app ve que el descanso ya terminó y en ese momento toca la campana (`tickRest` → `playBellSound`) y avisa «El descanso terminó hace X». Por eso suena al entrar.
- No es un fallo de la Mejora 9 (la campana en sí funciona). Es un límite de iOS con las apps web.

**Opciones para arreglarlo:**
1. **Notificación programada (la más fiable).** Al empezar el descanso, la app avisa a un pequeño servidor y este manda una notificación push a la hora en que acaba. Suena con el sonido de notificaciones del iPhone aunque la app esté cerrada o la pantalla bloqueada.
   - Necesita iOS 16.4 o posterior, la app instalada en la pantalla de inicio y dar permiso de notificaciones.
   - Necesita un servidor (por ejemplo, un worker gratuito de Cloudflare). Ahora IronLog no tiene ninguno: es un solo `index.html` en GitHub Pages.
   - Es la más trabajosa.
2. **Audio largo que sigue sonando en segundo plano.** Al empezar el descanso se reproduce un audio que dura exactamente el descanso: silencio y la campana al final.
   - Si iOS deja que el audio siga en segundo plano, la campana suena fuera de la app. Habría que cambiar la sesión de audio de `ambient` a `playback`, lo que puede parar la música del usuario.
   - Hay que probarlo en el iPhone. iOS no siempre deja seguir el audio en las apps web y puede cortarlo al bloquear la pantalla.
3. **Recurso sin código:** poner a la vez un temporizador del reloj del iPhone o del Apple Watch. Es lo que se puede hacer ya mientras tanto.

**Propuesta:** probar primero la opción 2 en el iPhone porque es barata. Si iOS corta el audio, pasar a la 1.

## 15. Aperturas en polea: un ejercicio con tres variantes
Apuntado: 07/12/2026. Estado: **hecho el 07/12/2026** (falta probarlo en el iPhone y publicarlo).

**Decisiones del usuario:** opción A (tres ejercicios separados). Lo apuntado en Strong sin nota y el «Cable Crossover» del 27/10 eran la variante normal. Nombres: «Aperturas en polea», «Aperturas en polea alta» y «Aperturas en polea baja».

**Solución aplicada:**
- Catálogo: «Aperturas en polea» (con `Chest Fly (Band)` y `Cable Crossover` de Strong), «Aperturas en polea alta» y «Aperturas en polea baja». «Cruces en polea» y «Aperturas con banda/polea» desaparecen.
- Rutina por defecto (Días 1 y 6): «Aperturas en polea».
- `splitFlyVariants`: en unas aperturas, las series con la nota «Polea baja» o «Polea alta» (y las que siguen) pasan a esa variante, como un ejercicio aparte. Se aplica al convertir sesiones de Strong. El 30/11/2026 queda: 3 series normales y 3 en polea baja.
- Migración de datos v4 (`DATA_VERSION = 4`, `mergeFlyVariants`): en el iPhone, una sola vez, los nombres antiguos pasan a «Aperturas en polea» en el historial y en la rutina, y se separan las series de polea baja del 30/11. Los nombres antiguos se guardan como cambios de nombre (`settings.renames`), así una importación de Strong o una copia antigua también usan el nombre nuevo. Al restaurar una copia JSON antigua también se aplica.
- Dibujos: `aperturas-en-polea.webp` (el antiguo de aperturas) y `aperturas-en-polea-alta.webp` (el antiguo de cruces, que ya tenía las poleas arriba). **Falta el dibujo de polea baja**: de momento sale sin miniatura. En `sw.js` se actualiza la lista y `CACHE` pasa a `ironlog-v4`.
- Comprobado con un script de Node sobre el núcleo (`ironlog-core`): semilla de Strong, migración v3 → v4 con datos antiguos, que no repite la migración, catálogo y dibujos. No se ha probado en el navegador ni en el iPhone.

**Qué pasa:** «Cruces en polea» y «Aperturas con banda/polea» son el mismo ejercicio, pero la app los trata como dos distintos. Por eso las marcas, «Anterior», el historial y la gráfica de Progreso están partidos en dos.

**Lo que cuenta el usuario:** el ejercicio tiene **tres variantes**: **polea alta**, **polea baja** y **normal**. Los pesos cambian de una a otra, así que conviene no mezclarlas al comparar.

**De dónde viene (revisado el código):**
- En Strong se apuntó con dos nombres: «Chest Fly (Band)», en casi todas las sesiones de pecho, y «Cable Crossover», solo el 27/10/2026 (17 × 12, 23 × 12, 29 × 8).
- La variante solo quedó anotada una vez: el 30/11/2026, en «Chest Fly (Band)» hay 3 series normales y otras 3 con la nota «Polea baja» (15 × 15, 17 × 15, 23 × 7).
- El catálogo (`EXERCISE_CATALOG`) traduce cada nombre de Strong a uno distinto: «Chest Fly (Band)» → «Aperturas con banda/polea» y «Cable Crossover» → «Cruces en polea».
- La rutina (Días 1 y 6) usa «Aperturas con banda/polea». «Cruces en polea» solo sale en el historial, en las sugerencias al escribir y en «Ver todos mis ejercicios».
- Hay un dibujo para cada uno (`aperturas-con-banda-polea.webp` y `cruces-en-polea.webp`).

**Dos formas de hacerlo:**
- **A. Tres ejercicios separados:** «Aperturas en polea», «Aperturas en polea alta» y «Aperturas en polea baja». Cada uno tiene su «Anterior», sus marcas y su gráfica. Es lo más sencillo y encaja con lo que ya hace la app. Se pueden tener en la rutina los tres, o el que toque, y cambiar con el lápiz.
- **B. Un solo ejercicio con un selector de variante** (Normal / Alta / Baja) en la tarjeta. «Anterior» muestra los pesos de la última vez con esa misma variante. La gráfica puede separar o juntar las variantes. Es más cómodo de usar, pero da bastante más trabajo y cambia cómo se guardan los datos.

**Arreglo en el código (los dos casos):**
1. Catálogo: los dos nombres de Strong (`Chest Fly (Band)` y `Cable Crossover`) llevan a las aperturas. «Cruces en polea» desaparece.
2. Migración de datos (una sola vez, como la v3 de la Mejora 8): en el historial y en la rutina guardados en el iPhone, «Cruces en polea» y «Aperturas con banda/polea» pasan al nombre nuevo. Las 3 series del 30/11/2026 con la nota «Polea baja» pasan a la variante baja.
3. Dibujos: uno por variante, o uno para todas. Quitar los que sobren de `ejercicios/` y de `sw.js` (subir el número de `CACHE`).

**Preguntas para el usuario:**
1. ¿A (tres ejercicios) o B (uno con selector)?
2. Lo apuntado en Strong sin nota, ¿era la variante normal? Y el «Cable Crossover» del 27/10, ¿era polea alta?
3. ¿Qué nombres prefieres? Propuesta: «Aperturas en polea», «Aperturas en polea alta» y «Aperturas en polea baja».

## 16. Los ejercicios de jalón están liados
Apuntado: 07/12/2026. Estado: **06/11 y 11/10 corregidos el 07/12/2026** (falta probarlo en el iPhone y publicarlo). Falta saber si el usuario ve algún otro lío en la app.

**Lo que dice el usuario:** «los ejercicios de jalón también tienen lío».

**Cómo están ahora (revisado el código y el historial de Strong que trae la app):**
- Hay tres jalones en el catálogo:
  - «Jalón agarre neutro» (Strong: `Lat Pulldown (Cable) - Agarre Neutro`). Rutina: Día 3, el primero.
  - «Jalón agarre prono/abierto» (Strong: `Lat Pulldown (Cable) - Agarre Prono / Abierto`). Rutina: Día 3, el sexto, y Día 6.
  - «Jalón en máquina» (Strong: `Lat Pulldown (Machine)`). Solo aparece una vez, el 11/10/2026 (50 × 12, 65 × 12, 75 × 9). No está en la rutina.
- En Strong, los dos agarres en polea se apuntaban como un solo ejercicio, «Lat Pulldown (Cable)». La app los separó por las notas de la primera serie («Agarré neutro», «Neutro», «Agarré prono», «Agarré normal abierto»). Cuando un bloque no tenía nota, el agarre **se adivinó** (`applyV2SessionRules`): si el otro bloque decía neutro, este era prono, y al revés. Sin ninguna nota, prono/abierto.
- Sesiones en las que el agarre se adivinó, en todo o en parte:
  - 11/10: prono/abierto (y además el «Jalón en máquina»);
  - 14/10: el sexto ejercicio, prono/abierto;
  - 21/10 y 29/10: el sexto, neutro;
  - 06/11: ninguno de los dos tenía nota (prono/abierto el primero y neutro el último);
  - 13/11: el primero, prono/abierto;
  - 26/11: prono/abierto.
- En el Día 3 el orden de los dos jalones cambia de una semana a otra: unas veces el neutro va primero y otras el prono.

**Posibles líos (por confirmar):**
- Algún agarre adivinado está mal, y las marcas y la gráfica mezclan pesos de los dos agarres.
- El «Jalón en máquina» del 11/10 era en realidad otro jalón.
- Los nombres no son los que usa el usuario (por ejemplo, «Jalón en polea, agarre neutro»).
- Faltan variantes que el usuario hace (por ejemplo, agarre supino o estrecho).

**Lo que aclara el usuario:**
- El lío es el 1: hay agarres mal puestos.
- **Con agarre neutro se mueve más peso.**
- El agarre prono es con la barra normal; se puede coger normal o más abierto para trabajar más los dorsales. Es un solo ejercicio, «Jalón agarre prono/abierto».

**Las sesiones con los dos jalones** (peso máximo de cada uno):

| Fecha | 1.er jalón | Último jalón | Qué dice ahora la app | Con la regla «neutro = más peso» |
|---|---|---|---|---|
| 14/10 | 75 kg (nota «Agarré neutro») | 65 kg | neutro, prono | igual |
| 21/10 | 75 kg (nota «Agarré prono») | 65 kg | prono, neutro | **al revés** |
| 29/10 | 75 kg (nota «Agarré prono») | 65 kg | prono, neutro | **al revés** |
| 06/11 | 75 kg (sin nota) | 60 kg | prono, neutro | **al revés** |
| 13/11 | 70 kg (sin nota) | 60 kg (nota «Neutro») | prono, neutro | **al revés** |
| 22/11 | 75 kg (nota «Neutro») | 60 kg («Agarré normal abierto») | neutro, prono | igual |

En todas, el primer jalón del Día 3 es el de más peso, así que con la regla del usuario siempre sería el neutro, como en la rutina. Pero el 21/10, el 29/10 y el 13/11 las notas de Strong dicen lo contrario. Puede que la nota se copiara sola de una sesión anterior.

**Sesiones con un solo jalón (no cambian):** 11/10 (prono/abierto, 65 kg, más el «Jalón en máquina»), 26/11 (prono/abierto, 65 kg) y 01/12 (neutro con nota, 75 kg).

**Arreglo propuesto:**
1. En las sesiones de Strong con los dos jalones, el de más peso es el neutro y el otro el prono/abierto, diga lo que diga la nota (`applyV2SessionRules`).
2. Migración de datos v5: en el historial guardado en el iPhone, cambiar los agarres del 21/10, 29/10, 06/11 y 13/11. Las marcas, «Anterior» y la gráfica de los dos jalones quedan bien.

**Decisión del usuario: mandan las notas de Strong, no el peso.**

Con esa regla, los agarres que tiene ahora la app **ya son correctos** en todas las sesiones con nota:
- Los que llevan nota coinciden con ella: 14/10 (neutro), 21/10 y 29/10 (prono), 13/11 (neutro), 22/11 (los dos) y 01/12 (neutro).
- El otro jalón de esas sesiones se dedujo de la nota (si uno es prono, el otro es neutro), así que también está bien.
- Solo quedan sin ninguna nota:
  - **06/11**: dos jalones sin nota. La app puso prono el primero (75 kg) y neutro el último (60 kg).
  - 11/10 y 26/11: un solo jalón sin nota, puesto como prono/abierto.

Por tanto, no hay que cambiar nada por las notas. Queda por saber:
1. Qué agarre se hizo cada vez el 06/11 (y, si el usuario se acuerda, el 11/10 y el 26/11).
2. Qué lío ve el usuario en la app: en qué pantalla y con qué ejercicio. Puede estar en los entrenos apuntados ya en IronLog (después del 03/12), que no se han revisado porque solo están en el iPhone.

**Respuesta del usuario:** el 06/11 el primer jalón fue con agarre **neutro** y el último con **prono**.

**Solución aplicada:**
- `fixJalon0611`: en la sesión del 06/11/2026 (`strong_2026-11-06T16:14`), el primer jalón pasa a «Jalón agarre neutro» (75 kg) y el último a «Jalón agarre prono/abierto» (60 kg). Si el usuario cambió el nombre de algún jalón, se usa su nombre actual.
- Se aplica al convertir esa sesión de Strong (`convertStrongSession`): historial de fábrica e importaciones.
- Migración de datos v5 (`DATA_VERSION = 5`): en el iPhone se corrige una sola vez el 06/11 en el historial guardado. Las demás sesiones no se tocan.
- Comprobado con un script de Node sobre el núcleo: historial de fábrica, migración v4 → v5 y v3 → v5, con un nombre cambiado por el usuario, que la migración no se repite y que no cambia ninguna otra sesión. No se ha probado en el navegador ni en el iPhone.
- El 11/10 y el 26/11 (un solo jalón sin nota) siguen como prono/abierto.

**11/10/2026 (Día 6, Recuerdo Pecho + Espalda): el usuario dice que ese día hizo más jalones.**
- La app solo tiene dos ese día, tal como venían en el historial de Strong:
  - 4.º ejercicio, «Jalón en máquina» (Strong: `Lat Pulldown (Machine)`): 50 × 12, 65 × 12, 75 × 9;
  - 5.º ejercicio, «Jalón agarre prono/abierto»: 55 × 12, 60 × 11, 65 × 9 (sin nota; el agarre se adivinó).
- En Drive no está el texto original de esa sesión de Strong (sí están, por ejemplo, el del 26/11 y el del 01/12), así que no se puede comprobar si faltan series.
- **Respuesta del usuario:** ese «Jalón en máquina» fue un **jalón con agarre neutro**.
- **Solución aplicada:** `fixJalones` (antes `fixJalon0611`) también cambia, en la sesión del 11/10/2026 (`strong_2026-10-11T12:03`), «Jalón en máquina» por «Jalón agarre neutro» (75 kg). Igual que el 06/11: al convertir la sesión de Strong y una vez en el iPhone, con la misma migración v5. El otro jalón de ese día sigue como prono/abierto (65 kg).
- «Jalón en máquina» ya no sale en ninguna sesión del historial, pero sigue en el catálogo y con su dibujo, por si algún día se hace.
