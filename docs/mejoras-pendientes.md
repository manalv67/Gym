# Mejoras pendientes

## 1. Fusionar «Elevaciones laterales máquina» con «Elevaciones laterales en máquina»

**Problema:** el mismo ejercicio está dos veces con historiales separados:

- «Elevaciones laterales máquina»: lo creó el usuario a mano, seguramente antes de la Mejora 24.
- «Elevaciones laterales en máquina»: viene en el catálogo desde la Mejora 24, con dibujo.

Por eso Progreso, los récords y la flecha de sobrecarga lo cuentan como dos ejercicios distintos.

**Arreglo ya posible sin tocar código:** en un entreno en curso que tenga «Elevaciones laterales máquina», editar el ejercicio, cambiar el nombre a «Elevaciones laterales en máquina» y elegir **En todo**. La app une los dos historiales (`renameEverywhere`). Así se queda el nombre del catálogo, con su dibujo.

## 2. Unir dos ejercicios desde Progreso o desde el editor de plantillas

**Problema:** hoy solo se pueden unir dos ejercicios renombrando uno dentro de un entreno en curso. Si el ejercicio no está en el entreno, primero hay que añadirlo.

**Idea:** en Progreso (y en el editor de plantillas), una opción «Unir con…» que deje elegir otro ejercicio y junte los dos historiales. Usaría el mismo `renameEverywhere`: renombra en el historial, el entreno en curso y las plantillas, y guarda el desvío en `settings.renames` para que las copias antiguas también usen el nombre nuevo.

## 3. Avisar de ejercicios duplicados que ya existen

**Problema:** al crear un ejercicio nuevo ya se pregunta «¿Querías decir…?» (`similarExercise`), pero no se revisan los ejercicios propios creados antes de que existiera el del catálogo. Así se coló el duplicado de la mejora 1.

**Idea:** al abrir la app, buscar en el historial nombres que casi coinciden con uno del catálogo (p. ej. «máquina» frente a «en máquina») y ofrecer unirlos con un toque. Si el usuario dice que no, no volver a preguntar por esa pareja.
