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
