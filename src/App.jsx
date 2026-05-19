import { useReducer, useEffect, useRef, useState, useCallback } from 'react'
import { generarPreguntas } from './data/tablas.js'
import ScreenInicio from './components/ScreenInicio.jsx'
import ScreenPractica from './components/ScreenPractica.jsx'
import ScreenResultados from './components/ScreenResultados.jsx'
import ModalTabla from './components/ModalTabla.jsx'

// ─── CONSTANTS ────────────────────────────────────────────────────────
const TIMER_DURACION = 10
const TIMER_INTERVALO = 100

// ─── STORAGE ──────────────────────────────────────────────────────────
function cargarRecord(tabla) {
  try {
    const raw = localStorage.getItem(`record_tabla_${tabla}`)
    return raw ? JSON.parse(raw) : null
  } catch { return null }
}

function guardarRecord(tabla, puntaje) {
  try {
    const previo = cargarRecord(tabla)
    if (!previo || puntaje > previo.puntaje) {
      localStorage.setItem(`record_tabla_${tabla}`, JSON.stringify({
        puntaje,
        fecha: new Date().toISOString().split('T')[0]
      }))
      return true
    }
    return false
  } catch { return false }
}

function cargarTodosLosRecords() {
  const records = {}
  for (let t = 2; t <= 10; t++) records[t] = cargarRecord(t)
  return records
}

// ─── REDUCER ──────────────────────────────────────────────────────────
const initialState = {
  screen: 'inicio',
  tabla: null,
  modo: 'orden',
  preguntas: [],
  indiceActual: 0,
  respuestas: [],
  paraRepaso: [],
  feedback: null,
  inputDisabled: false,
  modalAbierto: false,
  records: cargarTodosLosRecords(),
}

function reducer(state, action) {
  switch (action.type) {

    case 'SELECT_TABLA':
      return { ...state, tabla: action.tabla }

    case 'SELECT_MODO':
      return { ...state, modo: action.modo }

    case 'INICIAR_SESION': {
      const preguntas = generarPreguntas(state.modo)
      return {
        ...state,
        screen: 'practica',
        preguntas,
        indiceActual: 0,
        respuestas: [],
        paraRepaso: [],
        feedback: null,
        inputDisabled: false,
        modalAbierto: false,
      }
    }

    case 'RESPUESTA_VACIA':
      return {
        ...state,
        feedback: { tipo: 'vacio', correcto: null, respuestaCorrecta: null }
      }

    case 'RESPUESTA': {
      if (state.respuestas.length > state.indiceActual) return state
      const factor = state.preguntas[state.indiceActual]
      const respuestaCorrecta = state.tabla * factor
      const correcto = action.dado === respuestaCorrecta
      return {
        ...state,
        respuestas: [...state.respuestas, {
          factor, correcto, dado: action.dado, timeout: false, tiempo: action.tiempo
        }],
        paraRepaso: correcto ? state.paraRepaso : [...state.paraRepaso, factor],
        feedback: { tipo: 'respuesta', correcto, respuestaCorrecta },
        inputDisabled: true,
      }
    }

    case 'TIMER_AGOTADO': {
      if (state.respuestas.length > state.indiceActual) return state
      const factor = state.preguntas[state.indiceActual]
      const respuestaCorrecta = state.tabla * factor
      return {
        ...state,
        respuestas: [...state.respuestas, {
          factor, correcto: false, dado: null, timeout: true, tiempo: TIMER_DURACION
        }],
        paraRepaso: [...state.paraRepaso, factor],
        feedback: { tipo: 'timeout', correcto: false, respuestaCorrecta },
        inputDisabled: true,
      }
    }

    case 'SIGUIENTE_PREGUNTA': {
      if (state.indiceActual < 9) {
        return {
          ...state,
          indiceActual: state.indiceActual + 1,
          feedback: null,
          inputDisabled: false,
        }
      }
      return { ...state, screen: 'resultados' }
    }

    case 'ABRIR_MODAL':
      return { ...state, modalAbierto: true }

    case 'CERRAR_MODAL':
      return { ...state, modalAbierto: false }

    case 'SET_RECORDS':
      return { ...state, records: action.records }

    case 'RESET_AL_INICIO':
      return { ...initialState, records: cargarTodosLosRecords() }

    default:
      return state
  }
}

// ─── APP ──────────────────────────────────────────────────────────────
export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [timerDisplay, setTimerDisplay] = useState(TIMER_DURACION)
  const [resultadoInfo, setResultadoInfo] = useState(null)

  const timerIntervalRef = useRef(null)
  const timerRestanteRef = useRef(TIMER_DURACION)
  const timerPausadoRef = useRef(false)
  const modalAbiertoRef = useRef(false)
  const advanceTimeoutRef = useRef(null)

  // Keep modalAbiertoRef in sync for use inside setInterval callback
  useEffect(() => {
    modalAbiertoRef.current = state.modalAbierto
  }, [state.modalAbierto])

  const detenerTimer = useCallback(() => {
    clearInterval(timerIntervalRef.current)
    timerIntervalRef.current = null
  }, [])

  const iniciarTimer = useCallback(() => {
    detenerTimer()
    clearTimeout(advanceTimeoutRef.current)
    timerRestanteRef.current = TIMER_DURACION
    timerPausadoRef.current = false
    setTimerDisplay(TIMER_DURACION)

    timerIntervalRef.current = setInterval(() => {
      if (timerPausadoRef.current) return
      timerRestanteRef.current = +(timerRestanteRef.current - TIMER_INTERVALO / 1000).toFixed(3)
      setTimerDisplay(timerRestanteRef.current)

      if (timerRestanteRef.current <= 0) {
        detenerTimer()
        dispatch({ type: 'TIMER_AGOTADO' })
        if (!modalAbiertoRef.current) {
          advanceTimeoutRef.current = setTimeout(() => {
            dispatch({ type: 'SIGUIENTE_PREGUNTA' })
          }, 1500)
        }
      }
    }, TIMER_INTERVALO)
  }, [detenerTimer])

  // Start/stop timer based on screen and current question
  useEffect(() => {
    if (state.screen !== 'practica') {
      detenerTimer()
      return
    }
    iniciarTimer()
    return detenerTimer
  // iniciarTimer and detenerTimer are stable; screen+indiceActual are the real triggers
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.screen, state.indiceActual])

  // Save record and compute result info when transitioning to results screen
  useEffect(() => {
    if (state.screen !== 'resultados') return
    const puntaje = state.respuestas.filter(r => r.correcto).length
    const previo = cargarRecord(state.tabla)
    const esNuevoRecord = guardarRecord(state.tabla, puntaje)
    setResultadoInfo({ puntaje, previo, esNuevoRecord })
    dispatch({ type: 'SET_RECORDS', records: cargarTodosLosRecords() })
  // Only run when screen changes to 'resultados'
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.screen])

  // Cleanup on unmount
  useEffect(() => () => {
    detenerTimer()
    clearTimeout(advanceTimeoutRef.current)
  }, [detenerTimer])

  // ─── Handlers ─────────────────────────────────────────────────────

  function handleResponder(dado) {
    detenerTimer()
    clearTimeout(advanceTimeoutRef.current)
    const tiempo = +(TIMER_DURACION - timerRestanteRef.current).toFixed(1)
    dispatch({ type: 'RESPUESTA', dado, tiempo })
    advanceTimeoutRef.current = setTimeout(() => {
      dispatch({ type: 'SIGUIENTE_PREGUNTA' })
    }, 1500)
  }

  function handleRespuestaVacia() {
    dispatch({ type: 'RESPUESTA_VACIA' })
  }

  function handleAbrirModal() {
    timerPausadoRef.current = true
    dispatch({ type: 'ABRIR_MODAL' })
  }

  function handleCerrarModal() {
    dispatch({ type: 'CERRAR_MODAL' })
    if (timerRestanteRef.current <= 0) {
      // Timer expired while modal was open; schedule advance now
      advanceTimeoutRef.current = setTimeout(() => {
        dispatch({ type: 'SIGUIENTE_PREGUNTA' })
      }, 1500)
    } else {
      timerPausadoRef.current = false
    }
  }

  function handleRepetir() {
    setResultadoInfo(null)
    dispatch({ type: 'INICIAR_SESION' })
  }

  function handleCancelar() {
    detenerTimer()
    clearTimeout(advanceTimeoutRef.current)
    setResultadoInfo(null)
    dispatch({ type: 'RESET_AL_INICIO' })
  }

  function handleInicio() {
    setResultadoInfo(null)
    dispatch({ type: 'RESET_AL_INICIO' })
  }

  // ─── Render ───────────────────────────────────────────────────────
  return (
    <>
      {state.screen === 'inicio' && (
        <ScreenInicio
          tabla={state.tabla}
          modo={state.modo}
          records={state.records}
          onSelectTabla={tabla => dispatch({ type: 'SELECT_TABLA', tabla })}
          onSelectModo={modo => dispatch({ type: 'SELECT_MODO', modo })}
          onEmpezar={() => dispatch({ type: 'INICIAR_SESION' })}
        />
      )}

      {state.screen === 'practica' && (
        <ScreenPractica
          tabla={state.tabla}
          preguntas={state.preguntas}
          indiceActual={state.indiceActual}
          feedback={state.feedback}
          inputDisabled={state.inputDisabled}
          timerDisplay={timerDisplay}
          timerDuracion={TIMER_DURACION}
          onResponder={handleResponder}
          onRespuestaVacia={handleRespuestaVacia}
          onVerTabla={handleAbrirModal}
          onCancelar={handleCancelar}
        />
      )}

      {state.screen === 'resultados' && resultadoInfo && (
        <ScreenResultados
          tabla={state.tabla}
          respuestas={state.respuestas}
          paraRepaso={state.paraRepaso}
          puntaje={resultadoInfo.puntaje}
          prevRecord={resultadoInfo.previo}
          esNuevoRecord={resultadoInfo.esNuevoRecord}
          onRepetir={handleRepetir}
          onInicio={handleInicio}
        />
      )}

      {state.screen === 'practica' && state.modalAbierto && (
        <ModalTabla
          tabla={state.tabla}
          factorActual={state.preguntas[state.indiceActual]}
          onClose={handleCerrarModal}
        />
      )}
    </>
  )
}
