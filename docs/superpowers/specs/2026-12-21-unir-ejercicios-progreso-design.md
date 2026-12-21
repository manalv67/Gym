# Mejora 26: unir ejercicios desde Progreso — diseño corto

**Para qué:** limpiar ejercicios duplicados (p. ej. «Elevaciones laterales máquina» y «… en máquina») para que Progreso, récords y la flecha de sobrecarga los cuenten como uno, sin tener que añadirlos antes a un entreno en curso.

**Objetivo:** botón «Unir con otro…» en «Evolución por ejercicio» de Progreso.
**Fuera de alcance:** avisos automáticos de duplicados (mejora pendiente 3), unir desde el editor de plantillas, combinar dos entradas del mismo entreno en una.
**Anti-objetivo:** perder datos o unir sin que el usuario lo vea claro.

## Enfoques
1. **Reusar `renameEverywhere` (elegido).** Ya renombra en historial, entreno en curso y plantillas y guarda el desvío en `settings.renames`. Solo falta la interfaz.
2. Función de unión nueva que además combine las entradas repetidas en un mismo entreno: más trabajo y otra regla distinta a la de renombrar; descartado.
3. Unir desde el selector nativo (`<select>`) con un segundo selector: sin buscador y sin orden por grupo; descartado.

## Diseño
- Bajo el selector `#pg-exercise`, un botón «Unir con otro…».
- Abre una lista con los demás ejercicios de **todo** el historial (no solo el periodo), los del mismo grupo primero, con buscador y nº de entrenos de cada uno.
- Se elige el ejercicio que **se queda**. Confirmación: «“A” (n entrenos) pasará a llamarse “B” (m entrenos). Se unirán los dos historiales. No se puede deshacer; haz un Backup antes si quieres».
- Al confirmar: `renameEverywhere(A, B, grupo de B)`; Progreso pasa a mostrar B y se vuelve a pintar.
- Queda el nombre, grupo y dibujo de B.
- Caché del service worker a `ironlog-v19`.
- Lógica pura nueva en IronCore (`mergeCandidates`) con prueba en Node.
