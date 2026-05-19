# Spec: Arquitectura y Deploy

## Stack

| Capa | Decisión | Razón |
|---|---|---|
| UI | React 18 + JSX | Componentes reutilizables, estado declarativo |
| Build | Vite 5 | Zero-config, HMR rápido, output optimizado |
| Estilos | CSS3 vanilla + variables CSS (global) | Sin preprocesador, sin CSS Modules |
| Fuentes | Google Fonts vía `<link>` en `index.html` | Sin instalación local |
| Deploy | Vercel (auto-detect Vite) | Gratis, CI/CD desde GitHub |
| Persistencia | `localStorage` | Sin servidor, sin DB |

---

## Estructura de archivos

```
/
├── index.html              ← entry point de Vite
├── vite.config.js          ← configura el plugin de React
├── package.json
├── vercel.json
├── src/
│   ├── main.jsx            ← monta <App /> en #root
│   ├── App.jsx             ← estado global (useReducer), timer, navegación
│   ├── index.css           ← todos los estilos globales
│   ├── data/
│   │   └── tablas.js       ← export de TRUCOS, obtenerTruco, generarPreguntas
│   └── components/
│       ├── ScreenInicio.jsx
│       ├── ScreenPractica.jsx
│       ├── ScreenResultados.jsx
│       └── ModalTabla.jsx
└── docs/
```

### `vercel.json`
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```
Vercel auto-detecta Vite; no es necesario `buildCommand` ni `outputDirectory`.

---

## Arquitectura de estado — `App.jsx`

### useReducer
Todo el estado del juego vive en un único reducer:

```
{ screen, tabla, modo, preguntas, indiceActual, respuestas,
  paraRepaso, feedback, inputDisabled, modalAbierto, records }
```

Acciones: `SELECT_TABLA`, `SELECT_MODO`, `INICIAR_SESION`, `RESPUESTA_VACIA`,
`RESPUESTA`, `TIMER_AGOTADO`, `SIGUIENTE_PREGUNTA`, `ABRIR_MODAL`,
`CERRAR_MODAL`, `SET_RECORDS`, `RESET_AL_INICIO`

### Timer (refs)
El timer usa `useRef` para evitar stale closures en el `setInterval`:

| Ref | Uso |
|---|---|
| `timerIntervalRef` | ID del intervalo activo |
| `timerRestanteRef` | Segundos restantes (leído dentro del intervalo) |
| `timerPausadoRef` | Flag de pausa (modal abierto) |
| `modalAbiertoRef` | Copia sincronizada de `state.modalAbierto` |
| `advanceTimeoutRef` | ID del setTimeout de avance entre preguntas |

`timerDisplay` (useState) dispara re-renders en cada tick para actualizar la barra.

### Efectos clave

| `useEffect` deps | Propósito |
|---|---|
| `[screen, indiceActual]` | Inicia/detiene timer al cambiar pregunta o pantalla |
| `[screen]` | Guarda récord y computa `resultadoInfo` al llegar a resultados |
| `[]` (unmount) | Limpia interval y timeout al desmontar |

---

## Navegación entre pantallas

Con React se usa **renderizado condicional** en lugar de `display:none`:

```jsx
{state.screen === 'inicio'     && <ScreenInicio ... />}
{state.screen === 'practica'   && <ScreenPractica ... />}
{state.screen === 'resultados' && <ScreenResultados ... />}
{state.screen === 'practica' && state.modalAbierto && <ModalTabla ... />}
```

Cada componente de pantalla siempre aplica `className="screen screen--active"`.

---

## Módulo `data/tablas.js`

Igual que en la versión vanilla. Re-exporta:
- `TRUCOS` — objeto con trucos por tabla y factor
- `obtenerTruco(tabla, factor)` — retorna truco específico o general
- `generarPreguntas(modo)` — array de 10 factores, con shuffle Fisher-Yates si `modo === 'aleatorio'`

---

## Checklist pre-deploy

- [ ] `npm run build` sin errores ni warnings
- [ ] `vercel.json` en la raíz
- [ ] Las 3 pantallas navegan correctamente
- [ ] Timer se pausa al abrir modal y reanuda al cerrar
- [ ] `Enter` responde la pregunta (laptop)
- [ ] Input no hace zoom en iOS (font-size ≥ 16px)
- [ ] `localStorage` falla silenciosamente
- [ ] Sin errores en consola (modo privado)
- [ ] Responsive: 375px (iPhone SE) y 1280px (laptop)
