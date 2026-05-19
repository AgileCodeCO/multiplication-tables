# CLAUDE.md — Tablas de Multiplicar

Aplicación web para que una niña de 8 años practique las tablas de multiplicar.
Lee todos los docs en `docs/` antes de escribir cualquier código.

---

## Stack

React 18 + Vite 5. Sin CSS Modules; un solo `src/index.css` global.
Lógica del juego en `src/App.jsx` (useReducer + refs para el timer).
Deploy a Vercel con `npm run build` → carpeta `dist/`.

---

## Índice de documentos

| Archivo | Contenido |
|---|---|
| `docs/architecture.md` | Stack, estructura de archivos, estado, efectos, deploy |
| `docs/screens.md` | Las 3 pantallas: IDs/clases HTML, flujos, casos borde |
| `docs/logic.md` | Estado de sesión, timer, localStorage, generación de preguntas |
| `docs/design.md` | CSS variables, tipografía, componentes, responsive, animaciones |
| `docs/data.md` | Objeto `TRUCOS` y funciones en `src/data/tablas.js` |

---

## Comandos

```bash
npm run dev      # servidor de desarrollo en localhost:5173
npm run build    # compila a dist/
npm run preview  # sirve dist/ localmente
```

## Reglas de implementación

1. **React + Vite únicamente.** Sin otros frameworks ni librerías de UI.
2. **Sin base de datos.** `localStorage` solo para récords.
3. **CSS global en `src/index.css`.** No usar CSS Modules ni styled-components.
4. **Todo en español.** Cero strings en inglés visibles al usuario.
5. **Mobile-first.** Breakpoints en `src/index.css`; ver `docs/design.md`.
6. **Estado del juego en `App.jsx`.** Componentes de pantalla solo reciben props.
