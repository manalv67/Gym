# Mejora 26: unir ejercicios desde Progreso — plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** botón «Unir con otro…» en Progreso que une dos ejercicios en todo el historial.
**Architecture:** lógica pura en IronCore (`mergeCandidates`), interfaz con la hoja `sheet-modal` y `showConfirmModal` ya existentes, y la unión con `renameEverywhere` ya existente.
**Tech Stack:** HTML + JS sin build (index.html), Tailwind CDN, service worker (sw.js). Pruebas: Node (IronCore extraído de index.html) y Playwright con Chromium preinstalado.
**Spec:** `docs/superpowers/specs/2026-12-21-unir-ejercicios-progreso-design.md`

## Global Constraints
- Textos de la interfaz en español, mismo estilo que el resto (zinc/emerald).
- Unión sobre **todo** `appState.history`, no sobre el periodo filtrado.
- Queda el nombre, grupo y dibujo del ejercicio elegido (destino).
- `const CACHE = 'ironlog-v19';` en sw.js.
- Las pruebas viven en el scratchpad (el repo no tiene carpeta de pruebas).

## Review Focus
- Solo hay un ejercicio en el historial → el botón no se muestra (no hay con qué unir).
- Nombres con comillas o `<` → la lista y el aviso no rompen el HTML (`escapeHtml`, `data-*`).
- El destino ya existe en las plantillas o en el entreno en curso → también quedan con el nombre destino (lo hace `renameEverywhere`).
- Buscar con tildes o mayúsculas («maquina») → encuentra «máquina» (`normalizeName`).
- Tras unir, el ejercicio de origen desaparece del selector y Progreso muestra el destino.

---

### Task 1: `IronCore.mergeCandidates`

**Files:** Modify `index.html` (IronCore, junto a `exerciseOptions`; exportar). Test: scratchpad `test-merge.js`.

**Interfaces:**
- Produces: `mergeCandidates(history, name) -> [{ name, group, sessions }]` — todos los ejercicios de `history` salvo `name`; primero los del mismo grupo que `name`, luego el resto; dentro de cada bloque, por `sessions` desc y nombre (`localeCompare 'es'`). `sessions` cuenta entrenos (no entradas) en que aparece.
- Produces: `exerciseSessionCount(history, name) -> number`.

- [ ] Prueba: con historial de 3 entrenos (A Hombro ×2, B Hombro ×1, C Pecho ×2, y uno con A dos veces), `mergeCandidates(h,'A')` = `[{B,Hombro,1},{C,Pecho,2}]`; `exerciseSessionCount(h,'A') === 2`.
- [ ] Ejecutar → falla (no existe).
- [ ] Implementar con `exGroup`.
- [ ] Ejecutar → pasa.
- [ ] Commit.

### Task 2: Botón, hoja con buscador y confirmación en Progreso

**Files:** Modify `index.html` (sección `#pg-ex-section`, funciones junto a `renderProgress`), `sw.js` (caché).

**Interfaces:** Consumes `IronCore.mergeCandidates`, `IronCore.exerciseSessionCount`, `IronCore.normalizeName` (exportar si no lo está), `openSheet/closeSheet`, `showConfirmModal`, `renameEverywhere(oldName,newName,group)`.

- [ ] Prueba Playwright (scratchpad `test-merge-ui.js`): cargar index.html con `localStorage` sembrado (v6) con «Elevaciones laterales máquina» (1 entreno) y «Elevaciones laterales en máquina» (2); ir a Progreso, periodo «todo», elegir el primero, pulsar «Unir con otro…», buscar «en maquina», elegir, confirmar. Esperar: el selector ya no tiene «Elevaciones laterales máquina», muestra «… en máquina», y `localStorage` historial no contiene el nombre viejo; `settings.renames['Elevaciones laterales máquina'] === 'Elevaciones laterales en máquina'`. Además: con un solo ejercicio el botón está oculto.
- [ ] Ejecutar → falla (no hay botón).
- [ ] Implementar: botón `#pg-merge-btn` bajo el selector (oculto si `mergeCandidates` vacío); `openMergeSheet()` con input de búsqueda y lista de botones `data-name`; `confirmMerge(target)` con el texto del diseño; al confirmar `renameEverywhere(src, target, group)`, `progressExercise = target`, `renderProgress()`.
- [ ] Ejecutar → pasa. Captura del móvil para revisar a ojo.
- [ ] sw.js a `ironlog-v19`; quitar la mejora 2 de `docs/mejoras-pendientes.md` (hecha).
- [ ] Commit y push.
