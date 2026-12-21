# Mejoras 27–31 (revisión completa de la app) — diseño corto

**Para qué:** arreglar lo que encontró la revisión de toda la app (17 puntos) para proteger el historial, que Progreso diga la verdad y que la app sea más cómoda en el gimnasio y aguante años de datos.
**Aprobado por el usuario el 21/12/2026** tal como se propuso en el chat.
**Fuera de alcance:** campana con la app en segundo plano (Mejora 14, anulada), Strong, aviso de duplicados (aplazado).
**Anti-objetivos:** perder o estropear datos; cambiar el aspecto de la app sin querer (Tailwind fijo); interrumpir en mitad del entreno.

## Enfoques
Un bloque por mejora, en orden de riesgo para los datos (27 → 31), cada uno con sus pruebas y su subida de caché, todo en la rama; `main` solo cuando el usuario lo pida. Alternativas descartadas: un solo cambio enorme (imposible de revisar o deshacer por partes); empezar por Tailwind (lo más arriesgado visualmente, mejor al final con capturas antes/después).

## Mejora 27 · Proteger tus datos
- Ajustes enseña la fecha del último Backup; aviso en la pantalla de inicio si han pasado > 14 días o > 10 entrenos desde el último (o nunca se hizo y hay ≥ 10 entrenos). `navigator.storage.persist()` al arrancar.
- Antes de restaurar un Backup o unir ejercicios: copia interna del estado (localStorage) y botón «Deshacer …» en Ajustes. No se descarga archivo.
- Entreno olvidado: la comprobación de 12 h también al volver a primer plano. Duración > 5 h → se calcula de la primera a la última serie marcada.
- Reiniciar el cronómetro de sesión pide confirmación.

## Mejora 28 · Errores
- Con y sin peso: el tipo del ejercicio se decide con las sesiones recientes, no con cualquier día del historial.
- Corregir el nombre con el lápiz: usar el nombre existente (sin mayúsculas/tildes) y recargar «Anterior».
- Restaurar plantillas de fábrica: nunca borra plantillas propias aunque se llamen igual.
- Fecha del entreno = hora de inicio.
- CSV: «;», decimales con coma, más duración y notas.

## Mejora 29 · En el gimnasio
- Botones de 44 px (check de serie, botones del ejercicio), papelera separada; sin menú «⋯».
- Pantalla encendida (Wake Lock) mientras hay entreno en curso; activado de serie, interruptor en Ajustes.
- Descanso propio opcional por ejercicio (campo al editar, guardado en la plantilla); vacío = general.

## Mejora 30 · Rendimiento
- Historial: últimos 30 + «Ver más» (también en «Repetir un entreno…»).
- Fechas con año cuando el periodo pasa de un año; «Volumen por sesión» con «Todo» agrupado por semanas.
- Tailwind compilado y guardado en el repo (sin CDN), con capturas antes/después de cada pantalla.

## Mejora 31 · Ideas
- Al finalizar: resumen con récords batidos y volumen frente a la última vez.
- «Hay una versión nueva · Actualizar» solo sin entreno en curso.
