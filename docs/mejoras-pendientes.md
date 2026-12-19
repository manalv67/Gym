# Mejoras pendientes

## Fusionar «Elevaciones laterales máquina» con «Elevaciones laterales en máquina»

**Problema:** el mismo ejercicio está dos veces con historiales separados:

- «Elevaciones laterales máquina»: lo creó el usuario a mano, seguramente antes de la Mejora 24.
- «Elevaciones laterales en máquina»: viene en el catálogo desde la Mejora 24, con dibujo.

Por eso Progreso, los récords y la flecha de sobrecarga lo cuentan como dos ejercicios distintos.

**Arreglo ya posible sin tocar código:** en un entreno en curso que tenga «Elevaciones laterales máquina», editar el ejercicio, cambiar el nombre a «Elevaciones laterales en máquina» y elegir **En todo**. La app une los dos historiales (`renameEverywhere`). Así se queda el nombre del catálogo, con su dibujo.

**Mejora a valorar:**

1. Poder unir dos ejercicios desde Progreso o desde el editor de plantillas, sin tener que añadirlo antes a un entreno en curso.
2. Al arrancar, avisar de ejercicios propios que casi coinciden con uno del catálogo (p. ej. «máquina» frente a «en máquina») y ofrecer unirlos.
   Al crear un ejercicio nuevo ya se pregunta «¿Querías decir…?», pero no se revisan los que se crearon antes de que existiera el del catálogo.
