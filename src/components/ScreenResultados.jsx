import { useEffect, useState } from 'react'

const COLORES_CONFETTI = ['#FF6B35', '#4ECDC4', '#FFE66D', '#06D6A0', '#EF476F']

function generarConfetti() {
  return Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    color: COLORES_CONFETTI[Math.floor(Math.random() * COLORES_CONFETTI.length)],
    delay: Math.random() * 2,
    duration: 2 + Math.random() * 2,
    width: 6 + Math.random() * 8,
    height: 6 + Math.random() * 8,
    borderRadius: Math.random() > 0.5 ? '50%' : '2px',
  }))
}

function getMensaje(puntaje) {
  if (puntaje === 10) return '¡Perfecto! ¡Eres una campeona! 🏆'
  if (puntaje >= 8)  return '¡Muy bien! Casi lo tienes todo 🌟'
  if (puntaje >= 5)  return '¡Buen intento! Un poco más de práctica 💪'
  return '¡No te rindas! Practica un poco más 🌈'
}

export default function ScreenResultados({
  tabla, respuestas, paraRepaso, puntaje, prevRecord, esNuevoRecord,
  onRepetir, onInicio
}) {
  const [confetti, setConfetti] = useState([])

  useEffect(() => {
    if (puntaje >= 8) setConfetti(generarConfetti())
    else setConfetti([])
  }, [puntaje])

  const mensaje = getMensaje(puntaje)

  return (
    <section className="screen screen--active">
      <div className="confetti-container" aria-hidden="true">
        {confetti.map(p => (
          <div
            key={p.id}
            className="confetti-pieza"
            style={{
              left: `${p.left}%`,
              background: p.color,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              width: `${p.width}px`,
              height: `${p.height}px`,
              borderRadius: p.borderRadius,
            }}
          />
        ))}
      </div>

      <div className="resultados-container">

        <div className="puntaje-area">
          <p className="puntaje-grande">🌟 {puntaje} / 10 🌟</p>
          <p className="resultado-mensaje">{mensaje}</p>
          {esNuevoRecord && (
            <p className="resultado-record">¡Nuevo récord! 🎉</p>
          )}
          {!esNuevoRecord && prevRecord && (
            <p className="resultado-record">Tu récord: {prevRecord.puntaje}/10</p>
          )}
        </div>

        {paraRepaso.length > 0 && (
          <div className="repaso-seccion">
            <h2>📝 Vamos a repasar lo que falló</h2>
            <ul className="repaso-lista">
              {paraRepaso.map(factor => {
                const resp = respuestas.find(r => r.factor === factor && !r.correcto)
                const texto = resp?.timeout
                  ? `${tabla} × ${factor} = ${tabla * factor}  (⏰ tiempo agotado)`
                  : `${tabla} × ${factor} = ${tabla * factor}  (tú pusiste: ${resp?.dado})`
                return <li key={factor}>{texto}</li>
              })}
            </ul>
          </div>
        )}

        <div className="resultados-acciones">
          <button id="btn-repetir" onClick={onRepetir}>
            🔄 Practicar esta tabla de nuevo
          </button>
          <button id="btn-inicio" onClick={onInicio}>
            🏠 Elegir otra tabla
          </button>
        </div>

      </div>
    </section>
  )
}
