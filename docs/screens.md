# Spec: Pantallas

Tres pantallas implementadas como `<section>` en `index.html`. Solo una visible a la vez vía clase `.screen--active`.

---

## Pantalla 1 — Inicio (`#screen-inicio`)

### HTML IDs y clases requeridos

| ID / Clase | Elemento | Uso en JS |
|---|---|---|
| `#screen-inicio` | `<section>` | Raíz de la pantalla |
| `#grid-tablas` | `<div>` | Contenedor del grid de botones |
| `.btn-tabla` | `<button>` | Botón de cada tabla (×9, del 2 al 10) |
| `.btn-tabla[data-tabla="N"]` | `<button>` | Atributo con el número de tabla |
| `.btn-tabla__numero` | `<span>` | Número grande dentro del botón |
| `.btn-tabla__record` | `<span>` | "Récord: X/10" (hidden si no hay récord) |
| `#toggle-orden` | `<div>` | Contenedor del toggle En orden/Aleatorio |
| `.toggle-opcion[data-modo="orden"]` | `<button>` | Opción "En orden" |
| `.toggle-opcion[data-modo="aleatorio"]` | `<button>` | Opción "Aleatorio" |
| `.toggle-opcion--activo` | clase | La opción seleccionada actualmente |
| `#btn-empezar` | `<button>` | Botón "¡Empezar!" |

### Estructura HTML de referencia

```html
<section id="screen-inicio" class="screen screen--active">
  <div class="inicio-container">
    <header class="inicio-header">
      <h1 class="titulo-app">✏️ Tablas de Multiplicar</h1>
      <p class="subtitulo">¡Elige tu tabla y a practicar!</p>
    </header>

    <div id="grid-tablas" class="grid-tablas">
      <!-- Repetir para tablas 2–10 -->
      <button class="btn-tabla" data-tabla="2">
        <span class="btn-tabla__numero">2</span>
        <span class="btn-tabla__record" hidden>⭐ Récord: 8/10</span>
      </button>
      <!-- ... -->
    </div>

    <div id="toggle-orden" class="toggle-orden">
      <button class="toggle-opcion toggle-opcion--activo" data-modo="orden">En orden</button>
      <button class="toggle-opcion" data-modo="aleatorio">Aleatorio</button>
    </div>

    <button id="btn-empezar" disabled>¡Empezar!</button>
  </div>
</section>
```

### Comportamiento JS

- Al cargar: leer `localStorage` → poblar `.btn-tabla__record` de cada botón con récord guardado; mostrar `.btn-tabla__record` solo si existe récord.
- Click en `.btn-tabla`: deseleccionar todos, aplicar `.btn-tabla--seleccionado` al clickeado, habilitar `#btn-empezar` (`disabled = false`).
- Click en `.toggle-opcion`: quitar `.toggle-opcion--activo` de ambos, aplicar al clickeado.
- `#btn-empezar` por defecto: `disabled = true` hasta que se seleccione una tabla.
- Click en `#btn-empezar` (si no está disabled): guardar `state.tabla` y `state.modo`, llamar `iniciarSesion()` → ir a pantalla práctica.

---

## Pantalla 2 — Práctica (`#screen-practica`)

### HTML IDs y clases requeridos

| ID / Clase | Elemento | Uso en JS |
|---|---|---|
| `#screen-practica` | `<section>` | Raíz de la pantalla |
| `#practica-tabla-label` | `<span>` | "Tabla del X" — se actualiza al inicio |
| `#practica-progreso` | `<span>` | "Pregunta 3/10" — se actualiza por pregunta |
| `#btn-ver-tabla` | `<button>` | Abre el modal de tabla completa |
| `#tarjeta-pregunta` | `<div>` | Tarjeta central con la operación |
| `#pregunta-texto` | `<p>` | Texto "7 × 3 = ?" — se actualiza por pregunta |
| `#input-respuesta` | `<input>` | Input numérico del usuario |
| `#btn-responder` | `<button>` | Botón "✓ Responder" |
| `#feedback` | `<div>` | Área de feedback ✅/❌ (hidden hasta responder) |
| `#feedback-icono` | `<span>` | "✅" o "❌" |
| `#feedback-texto` | `<span>` | "¡Correcto!" o "La respuesta es X" |
| `#timer-barra` | `<div>` | Barra de progreso del timer |
| `#timer-segundos` | `<span>` | Número de segundos restantes |
| `#truco-texto` | `<p>` | Texto del truco para esta tabla/factor |

### Estructura HTML de referencia

```html
<section id="screen-practica" class="screen">
  <div class="practica-container">

    <header class="practica-header">
      <div class="practica-info">
        <span id="practica-tabla-label">Tabla del 7</span>
        <span class="separador">·</span>
        <span id="practica-progreso">Pregunta 1/10</span>
      </div>
      <button id="btn-ver-tabla" aria-label="Ver tabla completa">
        📋 Ver tabla
      </button>
    </header>

    <div id="tarjeta-pregunta" class="tarjeta-pregunta">
      <p id="pregunta-texto" class="pregunta-texto">7 × 3 = ?</p>
    </div>

    <div class="respuesta-area">
      <input
        id="input-respuesta"
        type="number"
        inputmode="numeric"
        min="0"
        max="100"
        maxlength="3"
        placeholder="?"
        autocomplete="off"
      />
      <button id="btn-responder">✓ Responder</button>
    </div>

    <div id="feedback" class="feedback" hidden>
      <span id="feedback-icono"></span>
      <span id="feedback-texto"></span>
    </div>

    <div class="timer-container">
      <div class="timer-barra-fondo">
        <div id="timer-barra" class="timer-barra"></div>
      </div>
      <span id="timer-segundos">10</span>
    </div>

    <div class="truco-container">
      <p id="truco-texto">💡 <strong>Truco:</strong> ...</p>
    </div>

  </div>
</section>
```

### Comportamiento JS por pregunta

```
iniciarPregunta(indice):
  1. Calcular factor = state.preguntas[indice]
  2. Actualizar #pregunta-texto → "${state.tabla} × ${factor} = ?"
  3. Actualizar #practica-progreso → "Pregunta ${indice+1}/10"
  4. Actualizar #truco-texto con truco correcto (específico o general)
  5. Limpiar #input-respuesta (value = "")
  6. Ocultar #feedback
  7. Habilitar #input-respuesta y #btn-responder
  8. autofocus en #input-respuesta
  9. Iniciar timer desde 10s
```

```
evaluarRespuesta():
  1. Leer value de #input-respuesta
  2. Si vacío: mostrar mensaje "Escribe tu respuesta" en #feedback y return
  3. Detener timer
  4. correcto = parseInt(value) === state.tabla * factor
  5. Guardar en state.respuestas[]
  6. Si !correcto: añadir factor a state.paraRepaso
  7. Mostrar #feedback con ✅/❌ y respuesta correcta si falló
  8. Deshabilitar input y botón
  9. setTimeout(siguientePregunta, 1500)
```

```
timerAgotado():
  1. Igual que evaluarRespuesta pero value = null, timeout = true
  2. Mostrar "⏰ ¡Se acabó el tiempo! La respuesta era X"
```

```
siguientePregunta():
  1. Si state.indiceActual < 9: indiceActual++, iniciarPregunta(indiceActual)
  2. Si state.indiceActual === 9: irA('resultados')
```

### Modal — Tabla completa (`#modal-tabla`)

```html
<div id="modal-tabla" class="modal" role="dialog" aria-modal="true"
     aria-labelledby="modal-titulo" hidden>
  <div class="modal-card">
    <header class="modal-header">
      <h2 id="modal-titulo">Tabla del 7</h2>
      <button id="btn-cerrar-modal" aria-label="Cerrar">✕</button>
    </header>
    <ol id="modal-lista" class="modal-lista">
      <!-- JS genera: <li>7 × 1 = 7</li> ... -->
    </ol>
  </div>
</div>
<div id="modal-overlay" class="modal-overlay" hidden></div>
```

**Comportamiento:**
- Click `#btn-ver-tabla` → pausar timer → `hidden = false` en modal y overlay → generar lista → resaltar fila del factor actual con clase `.fila-activa`
- Click `#btn-cerrar-modal` o `#modal-overlay` → `hidden = true` → reanudar timer
- Tecla `Escape` → cerrar modal
- En móvil: modal ocupa 100% de la pantalla (`height: 100dvh`)
- En laptop: modal aparece como card centrado (max-width: 360px) con overlay oscuro

---

## Pantalla 3 — Resultados (`#screen-resultados`)

### HTML IDs y clases requeridos

| ID / Clase | Elemento | Uso en JS |
|---|---|---|
| `#screen-resultados` | `<section>` | Raíz de la pantalla |
| `#resultado-puntaje` | `<p>` | "🌟 7 / 10 🌟" |
| `#resultado-mensaje` | `<p>` | Mensaje según rango de puntaje |
| `#resultado-record` | `<p>` | "¡Nuevo récord! 🎉" o "Récord anterior: X/10" (hidden si no aplica) |
| `#repaso-seccion` | `<div>` | Sección de repaso (hidden si no hubo errores) |
| `#repaso-lista` | `<ul>` | Lista de errores para repasar |
| `#btn-repetir` | `<button>` | "🔄 Practicar esta tabla de nuevo" |
| `#btn-inicio` | `<button>` | "🏠 Elegir otra tabla" |
| `#confetti-container` | `<div>` | Contenedor de confetti (JS lo llena si puntaje ≥ 8) |

### Estructura HTML de referencia

```html
<section id="screen-resultados" class="screen">
  <div id="confetti-container" class="confetti-container" aria-hidden="true"></div>
  <div class="resultados-container">

    <div class="puntaje-area">
      <p id="resultado-puntaje" class="puntaje-grande">🌟 7 / 10 🌟</p>
      <p id="resultado-mensaje" class="resultado-mensaje">¡Muy bien! Casi lo tienes todo</p>
      <p id="resultado-record" class="resultado-record" hidden></p>
    </div>

    <div id="repaso-seccion" class="repaso-seccion" hidden>
      <h2>📝 Vamos a repasar lo que falló</h2>
      <ul id="repaso-lista" class="repaso-lista"></ul>
    </div>

    <div class="resultados-acciones">
      <button id="btn-repetir">🔄 Practicar esta tabla de nuevo</button>
      <button id="btn-inicio">🏠 Elegir otra tabla</button>
    </div>

  </div>
</section>
```

### Comportamiento JS al llegar a resultados

```
mostrarResultados():
  puntaje = state.respuestas.filter(r => r.correcto).length

  1. Actualizar #resultado-puntaje → "🌟 ${puntaje} / 10 🌟"

  2. Mensaje según puntaje:
     10    → "¡Perfecto! ¡Eres una campeona! 🏆"
     8–9   → "¡Muy bien! Casi lo tienes todo 🌟"
     5–7   → "¡Buen intento! Un poco más de práctica 💪"
     < 5   → "¡No te rindas! Practica un poco más 🌈"

  3. Récord:
     recordPrevio = cargarRecord(state.tabla)
     Si puntaje > recordPrevio.puntaje (o no hay récord previo):
       guardarRecord(state.tabla, puntaje)
       Mostrar #resultado-record → "¡Nuevo récord! 🎉"
     Si hay récord previo y puntaje <= recordPrevio.puntaje:
       Mostrar #resultado-record → "Tu récord: ${recordPrevio.puntaje}/10"

  4. Repaso de errores:
     Si state.paraRepaso.length > 0:
       Mostrar #repaso-seccion
       Por cada factor en state.paraRepaso:
         resp = state.respuestas.find(r => r.factor === factor && !r.correcto)
         texto = resp.timeout
           ? "${state.tabla} × ${factor} = ${state.tabla*factor}  (⏰ tiempo agotado)"
           : "${state.tabla} × ${factor} = ${state.tabla*factor}  (tú pusiste: ${resp.dado})"
         Agregar <li> a #repaso-lista

  5. Si puntaje >= 8: lanzarConfetti()

  6. Mostrar pantalla resultados
```

### Eventos de botones
- `#btn-repetir`: resetear `state.respuestas`, `state.paraRepaso`, `state.indiceActual = 0`, regenerar `state.preguntas` con el mismo `state.tabla` y `state.modo`, ir a pantalla práctica.
- `#btn-inicio`: resetear state completo, ir a pantalla inicio.

---

## Casos borde a manejar

| Caso | Pantalla | Comportamiento |
|---|---|---|
| Click `#btn-empezar` sin tabla seleccionada | Inicio | Botón disabled — no ocurre |
| Input vacío al responder | Práctica | Mostrar `#feedback` con "Escribe tu respuesta" sin contar como error |
| Input con letras | Práctica | `type="number"` previene en desktop; filtrar con `oninput` en móvil |
| `10 × 10 = 100` | Práctica | Input acepta 3 dígitos (max="100") |
| Modal abierto cuando timer llega a 0 | Práctica | `timerAgotado()` se dispara; al cerrar modal se muestra feedback de timeout |
| Primer uso (sin localStorage) | Inicio | `.btn-tabla__record` permanece `hidden` |
| localStorage bloqueado | Inicio / Resultados | `try/catch` silencioso; app funciona sin récords |
