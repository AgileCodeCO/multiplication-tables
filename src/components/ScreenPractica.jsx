import { useState, useEffect, useRef } from 'react'
import { obtenerTruco } from '../data/tablas.js'

export default function ScreenPractica({
  tabla, preguntas, indiceActual, feedback, inputDisabled,
  timerDisplay, timerDuracion, onResponder, onRespuestaVacia, onVerTabla, onCancelar
}) {
  const [inputValor, setInputValor] = useState('')
  const inputRef = useRef(null)

  const factor = preguntas[indiceActual]
  const truco = obtenerTruco(tabla, factor)

  // Clear input and focus when the question changes
  useEffect(() => {
    setInputValor('')
    inputRef.current?.focus()
  }, [indiceActual])

  function handleSubmit() {
    if (inputValor === '') {
      onRespuestaVacia()
      return
    }
    onResponder(parseInt(inputValor, 10))
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleSubmit()
  }

  function handleChange(e) {
    const val = e.target.value.replace(/[^0-9]/g, '').slice(0, 3)
    setInputValor(val)
  }

  const porcentaje = Math.max(0, (timerDisplay / timerDuracion) * 100)
  let timerColorClass = 'timer-barra--verde'
  if (porcentaje <= 25) timerColorClass = 'timer-barra--rojo'
  else if (porcentaje <= 50) timerColorClass = 'timer-barra--amarillo'

  let feedbackClass = 'feedback'
  let feedbackIcono = ''
  let feedbackTexto = ''
  if (feedback) {
    if (feedback.tipo === 'vacio') {
      feedbackClass += ' feedback--neutral'
      feedbackIcono = '✏️'
      feedbackTexto = 'Escribe tu respuesta'
    } else if (feedback.tipo === 'timeout') {
      feedbackClass += ' feedback--error'
      feedbackIcono = '⏰'
      feedbackTexto = `¡Se acabó el tiempo! La respuesta era ${feedback.respuestaCorrecta}`
    } else if (feedback.correcto) {
      feedbackClass += ' feedback--correcto'
      feedbackIcono = '✅'
      feedbackTexto = '¡Correcto!'
    } else {
      feedbackClass += ' feedback--error'
      feedbackIcono = '❌'
      feedbackTexto = `La respuesta es ${feedback.respuestaCorrecta}`
    }
  }

  return (
    <section className="screen screen--active">
      <div className="practica-container">

        <header className="practica-header">
          <div className="practica-info">
            <span>Tabla del {tabla}</span>
            <span className="separador">·</span>
            <span>Pregunta {indiceActual + 1}/10</span>
          </div>
          <div className="practica-header-acciones">
            <button id="btn-ver-tabla" onClick={onVerTabla} aria-label="Ver tabla completa">
              📋 Ver tabla
            </button>
            <button id="btn-cancelar" onClick={onCancelar} aria-label="Volver al menú principal">
              ✕ Salir
            </button>
          </div>
        </header>

        <div className="tarjeta-pregunta">
          <p className="pregunta-texto">{tabla} × {factor} = ?</p>
        </div>

        <div className="respuesta-area">
          <input
            ref={inputRef}
            id="input-respuesta"
            type="number"
            inputMode="numeric"
            min="0"
            max="100"
            placeholder="?"
            autoComplete="off"
            value={inputValor}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            disabled={inputDisabled}
          />
          <button id="btn-responder" onClick={handleSubmit} disabled={inputDisabled}>
            ✓ Responder
          </button>
        </div>

        {feedback && (
          <div className={feedbackClass}>
            <span>{feedbackIcono}</span>
            <span>{feedbackTexto}</span>
          </div>
        )}

        <div className="timer-container">
          <div className="timer-barra-fondo">
            <div
              className={`timer-barra ${timerColorClass}`}
              style={{ width: `${porcentaje}%` }}
            />
          </div>
          <span id="timer-segundos">{Math.ceil(Math.max(0, timerDisplay))}</span>
        </div>

        <div className="truco-container">
          <p>💡 <strong>Truco:</strong> {truco}</p>
        </div>

      </div>
    </section>
  )
}
