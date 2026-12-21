# Mejoras pendientes

## 1. Fusionar «Elevaciones laterales máquina» con «Elevaciones laterales en máquina»

**Problema:** el mismo ejercicio está dos veces con historiales separados:

- «Elevaciones laterales máquina»: lo creó el usuario a mano, seguramente antes de la Mejora 24.
- «Elevaciones laterales en máquina»: viene en el catálogo desde la Mejora 24, con dibujo.

Por eso Progreso, los récords y la flecha de sobrecarga lo cuentan como dos ejercicios distintos.

**Arreglo ya posible sin tocar código:** en un entreno en curso que tenga «Elevaciones laterales máquina», editar el ejercicio, cambiar el nombre a «Elevaciones laterales en máquina» y elegir **En todo**. La app une los dos historiales (`renameEverywhere`). Así se queda el nombre del catálogo, con su dibujo.

## 2. ~~Unir dos ejercicios desde Progreso~~ — hecha (Mejora 26)

En Progreso → «Evolución por ejercicio» → «Unir con otro…». La mejora 1 ya se puede hacer desde ahí.

## 3. Avisar de ejercicios duplicados que ya existen

**Problema:** al crear un ejercicio nuevo ya se pregunta «¿Querías decir…?» (`similarExercise`), pero no se revisan los ejercicios propios creados antes de que existiera el del catálogo. Así se coló el duplicado de la mejora 1.

**Idea:** buscar en el historial nombres que casi coinciden con otro (p. ej. «máquina» frente a «en máquina») y ofrecer unirlos con un toque. Si el usuario dice que no, no volver a preguntar por esa pareja.

**Estado:** aplazada por el usuario el 21/12/2026. Lo hablado al proponerla:

- **La unión ya existe** (Mejora 26: `confirmMerge` → `renameEverywhere`). Esta mejora solo tiene que encontrar las parejas y abrir ese mismo aviso.
- **Qué se compara:** solo los ejercicios propios (los que no están en el catálogo) con el resto, incluidos los del catálogo que aún no se han usado. Nunca dos del catálogo entre sí: comparar solo por letras daría falsos avisos, como «Aperturas en polea alta» frente a «… baja» (3 letras de diferencia, igual que el duplicado de la mejora 1).
- **Cuándo son el mismo:** al quitar tildes, mayúsculas y palabras de unión («en», «con», «de», «del», «la», «el», «a», «al», «y»), quedan las mismas palabras en cualquier orden. También vale una errata pequeña, con la misma regla que `similarExercise`.
- **Qué nombre se queda:** el del catálogo, que tiene dibujo. Si los dos son propios, el que tiene más entrenos.
- **«No son el mismo»:** quita la pareja para siempre. Se guarda en los ajustes, así que también va en el Backup.
- **Duda abierta, dónde avisar:**
  - Al abrir la app: se ve seguro, pero interrumpe en mitad del entreno.
  - Tarjeta «Posibles duplicados» en Progreso, encima de «Evolución por ejercicio», solo cuando hay alguno: no molesta mientras entrenas. Era la opción propuesta.
- Al hacerla, subir la caché a la siguiente versión (`ironlog-v20` si no ha cambiado antes).
