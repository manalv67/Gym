# IronLog - Mejoras apuntadas

Las mejoras 1 a 12 están en Google Drive, una nota por mejora («IronLog - Mejora N - …»).
Las nuevas se apuntan aquí, empezando por la 13.

## 13. Mover un ejercicio arriba o abajo en la rutina del día
Apuntado: 07/12/2026. Estado: **pendiente de concretar**. Falta saber qué falla o qué debería pasar al moverlo.

**Cómo funciona ahora (revisado el código, sin probar en el iPhone):**
- Cada tarjeta de ejercicio tiene dos flechas, ↑ y ↓, junto a editar y borrar (`renderWorkoutDay`).
- La flecha ↑ está apagada en el primer ejercicio y la ↓ en el último.
- `moveExercise` intercambia el ejercicio con el de al lado, guarda la rutina (`saveRoutine`) y vuelve a pintar el día.
- **El nuevo orden se guarda.** Se mantiene la semana siguiente y al cerrar la app.
- **Las series y los pesos se mueven con el ejercicio**, porque se mueve el ejercicio entero.
- Solo afecta al día activo, no a los demás días.

**Posibles fallos o mejoras (por confirmar con el usuario):**
- Al mover un ejercicio se repinta toda la lista (`container.innerHTML = ''`). Puede que la pantalla dé un salto o que el ejercicio movido se pierda de vista.
  - Arreglo: después de moverlo, desplazar la pantalla hasta el ejercicio y resaltarlo un momento.
- Para llevar un ejercicio del último puesto al primero hay que tocar la flecha muchas veces.
  - Arreglo: arrastrar el ejercicio con el dedo, o un menú «Mover a…» con la posición.
- Las flechas son pequeñas (16 px) y están pegadas a editar y borrar, así que es fácil tocar la que no es.
- Si hay un descanso en marcha, comprobar que su línea sigue bajo la serie correcta después de mover.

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
