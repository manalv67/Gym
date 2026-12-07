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
