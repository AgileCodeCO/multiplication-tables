# Spec: Lógica, Estado y Persistencia

---

## Estado de sesión global (`state`)

Objeto único en memoria en `app.js`. No se persiste en `localStorage`.
Se resetea al volver a la pantalla de inicio.

```js
// Estado inicial (antes de cualquier sesión)
const state = {
  tabla: null,           // número 2–10 seleccionado en inicio
  modo: 'orden',         // 'orden' | 'aleatorio'
  preguntas: [],         // array de 10 factores [1..10] en el orden de la sesión
  indiceActual: 0,       // índice en preguntas[] de la pregunta activa
  respuestas: [],        // ver estructura abajo
  paraRepaso: [],        // factores que el usuario respondió mal
  timerRestante: 10,     // segundos restantes en el timer activo
  timerInterval: null,   // referencia al setInterval activo (para clearInterval)
  modalAbierto: false,   // si el modal de tabla está visible
  timerPausado: false,   // flag para saber si el timer está en pausa
}
```

### Estructura de cada elemento en `state.respuestas[]`

```js
{
  factor: 3,          // el multiplicando mostrado en esta pregunta
  correcto: true,     // boolean
  dado: 21,           // lo que escribió el usuario (número); null si timeout
  timeout: false,     // true si el tiempo se agotó antes de responder
  tiempo: 4.2,        // segundos transcurridos al responder (float)
}
```

---

## Generación de preguntas

```js
// En data/tablas.js
export function generarPreguntas(modo) {
  const factores = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  if (modo === 'aleatorio') return shuffle([...factores])
  return factores
}

// Fisher-Yates shuffle
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}
```

Llamar al inicio de cada sesión:
```js
state.preguntas = generarPreguntas(state.modo)
state.indiceActual = 0
state.respuestas = []
state.paraRepaso = []
```

---

## Lógica del Timer

### Constantes
```js
const TIMER_DURACION = 10       // segundos totales
const TIMER_INTERVALO = 100     // ms entre ticks (precisión de 0.1s)
```

### Funciones requeridas

```js
function iniciarTimer() {
  state.timerRestante = TIMER_DURACION
  state.timerPausado = false
  actualizarUITimer(TIMER_DURACION)
  state.timerInterval = setInterval(() => {
    if (state.timerPausado) return
    state.timerRestante -= TIMER_INTERVALO / 1000
    actualizarUITimer(state.timerRestante)
    if (state.timerRestante <= 0) {
      detenerTimer()
      timerAgotado()
    }
  }, TIMER_INTERVALO)
}

function detenerTimer() {
  clearInterval(state.timerInterval)
  state.timerInterval = null
}

function pausarTimer() {
  state.timerPausado = true
}

function reanudarTimer() {
  state.timerPausado = false
}
```

### `actualizarUITimer(segundosRestantes)`

```js
function actualizarUITimer(seg) {
  const porcentaje = Math.max(0, (seg / TIMER_DURACION) * 100)
  const timerBarra = document.getElementById('timer-barra')
  const timerSegundos = document.getElementById('timer-segundos')

  timerBarra.style.width = `${porcentaje}%`
  timerSegundos.textContent = Math.ceil(Math.max(0, seg))

  // Color dinámico según tiempo restante
  if (porcentaje > 50) {
    timerBarra.className = 'timer-barra timer-barra--verde'
  } else if (porcentaje > 25) {
    timerBarra.className = 'timer-barra timer-barra--amarillo'
  } else {
    timerBarra.className = 'timer-barra timer-barra--rojo'
  }
}
```

### Interacción timer ↔ modal

```js
function abrirModal() {
  pausarTimer()
  state.modalAbierto = true
  // mostrar modal en DOM
}

function cerrarModal() {
  // ocultar modal en DOM
  state.modalAbierto = false
  // Si el timer ya llegó a 0 mientras estaba abierto, ejecutar timerAgotado
  if (state.timerRestante <= 0) {
    timerAgotado()
  } else {
    reanudarTimer()
  }
}
```

---

## Evaluación de respuesta

```js
function evaluarRespuesta() {
  const inputEl = document.getElementById('input-respuesta')
  const valor = inputEl.value.trim()

  // Validación: input vacío
  if (valor === '') {
    mostrarFeedback(null, 'vacio')
    return
  }

  detenerTimer()

  const factor = state.preguntas[state.indiceActual]
  const respuestaCorrecta = state.tabla * factor
  const respuestaDada = parseInt(valor, 10)
  const correcto = respuestaDada === respuestaCorrecta
  const tiempoTranscurrido = +(TIMER_DURACION - state.timerRestante).toFixed(1)

  // Registrar en state
  state.respuestas.push({
    factor,
    correcto,
    dado: respuestaDada,
    timeout: false,
    tiempo: tiempoTranscurrido,
  })

  if (!correcto) state.paraRepaso.push(factor)

  // Deshabilitar input y botón
  inputEl.disabled = true
  document.getElementById('btn-responder').disabled = true

  mostrarFeedback(correcto, 'respuesta', respuestaCorrecta)
  setTimeout(siguientePregunta, 1500)
}

function timerAgotado() {
  // No llamar si ya respondió (state.respuestas.length > state.indiceActual)
  if (state.respuestas.length > state.indiceActual) return

  const factor = state.preguntas[state.indiceActual]
  const respuestaCorrecta = state.tabla * factor

  state.respuestas.push({
    factor,
    correcto: false,
    dado: null,
    timeout: true,
    tiempo: TIMER_DURACION,
  })
  state.paraRepaso.push(factor)

  document.getElementById('input-respuesta').disabled = true
  document.getElementById('btn-responder').disabled = true

  mostrarFeedback(false, 'timeout', respuestaCorrecta)
  setTimeout(siguientePregunta, 1500)
}
```

### `mostrarFeedback(correcto, tipo, respuestaCorrecta?)`

```js
// tipo: 'vacio' | 'respuesta' | 'timeout'
function mostrarFeedback(correcto, tipo, respuestaCorrecta) {
  const feedbackEl = document.getElementById('feedback')
  const iconoEl = document.getElementById('feedback-icono')
  const textoEl = document.getElementById('feedback-texto')

  feedbackEl.hidden = false
  feedbackEl.className = 'feedback'

  if (tipo === 'vacio') {
    iconoEl.textContent = '✏️'
    textoEl.textContent = 'Escribe tu respuesta'
    feedbackEl.classList.add('feedback--neutral')
    return
  }

  if (tipo === 'timeout') {
    iconoEl.textContent = '⏰'
    textoEl.textContent = `¡Se acabó el tiempo! La respuesta era ${respuestaCorrecta}`
    feedbackEl.classList.add('feedback--error')
    return
  }

  if (correcto) {
    iconoEl.textContent = '✅'
    textoEl.textContent = '¡Correcto!'
    feedbackEl.classList.add('feedback--correcto')
  } else {
    iconoEl.textContent = '❌'
    textoEl.textContent = `La respuesta es ${respuestaCorrecta}`
    feedbackEl.classList.add('feedback--error')
  }
}
```

---

## localStorage — Funciones

```js
// Leer récord de una tabla
function cargarRecord(tabla) {
  try {
    const raw = localStorage.getItem(`record_tabla_${tabla}`)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

// Guardar récord si es mejor que el anterior
function guardarRecord(tabla, puntaje) {
  try {
    const previo = cargarRecord(tabla)
    if (!previo || puntaje > previo.puntaje) {
      localStorage.setItem(`record_tabla_${tabla}`, JSON.stringify({
        puntaje,
        fecha: new Date().toISOString().split('T')[0]
      }))
      return true // indica que es nuevo récord
    }
    return false
  } catch {
    return false
  }
}

// Leer todos los récords (para poblar la pantalla de inicio)
function cargarTodosLosRecords() {
  const records = {}
  for (let t = 2; t <= 10; t++) {
    records[t] = cargarRecord(t)
  }
  return records
}
```

### Keys usadas en localStorage

```
record_tabla_2   → { puntaje: 8,  fecha: "2026-05-19" }
record_tabla_3   → { puntaje: 10, fecha: "2026-04-30" }
record_tabla_4   → null (si nunca se ha jugado)
...
record_tabla_10  → { puntaje: 6,  fecha: "2026-05-01" }
```

---

## Navegación entre pantallas

```js
function irA(pantalla) {
  // pantalla: 'inicio' | 'practica' | 'resultados'
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('screen--active'))
  document.getElementById(`screen-${pantalla}`).classList.add('screen--active')
}
```

### Flujo completo

```
Carga → iniciarApp()
  → cargarTodosLosRecords()
  → poblarGridTablas()
  → irA('inicio')

Click ¡Empezar! → iniciarSesion()
  → state.tabla = tablaSeleccionada
  → state.modo = modoSeleccionado
  → state.preguntas = generarPreguntas(state.modo)
  → state.indiceActual = 0
  → state.respuestas = []
  → state.paraRepaso = []
  → irA('practica')
  → iniciarPregunta(0)

Última pregunta respondida → siguientePregunta()
  → irA('resultados')
  → mostrarResultados()

Click Repetir → repetirTabla()
  → (mismo tabla y modo, regenerar preguntas)
  → irA('practica')
  → iniciarPregunta(0)

Click Inicio → volverAlInicio()
  → resetear state
  → cargarTodosLosRecords() (actualiza récords)
  → irA('inicio')
```

---

## Confetti (CSS puro + JS mínimo)

Activar si `puntaje >= 8`.

```js
function lanzarConfetti() {
  const container = document.getElementById('confetti-container')
  container.innerHTML = '' // limpiar confetti anterior
  const colores = ['#FF6B35', '#4ECDC4', '#FFE66D', '#06D6A0', '#EF476F']
  for (let i = 0; i < 60; i++) {
    const pieza = document.createElement('div')
    pieza.className = 'confetti-pieza'
    pieza.style.cssText = `
      left: ${Math.random() * 100}%;
      background: ${colores[Math.floor(Math.random() * colores.length)]};
      animation-delay: ${Math.random() * 2}s;
      animation-duration: ${2 + Math.random() * 2}s;
      width: ${6 + Math.random() * 8}px;
      height: ${6 + Math.random() * 8}px;
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
    `
    container.appendChild(pieza)
  }
}
```

Ver animación CSS correspondiente en `docs/design.md`.
