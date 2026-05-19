import { useEffect } from 'react'

export default function ModalTabla({ tabla, factorActual, onClose }) {
  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
      >
        <div className="modal-card">
          <header className="modal-header">
            <h2 id="modal-titulo">Tabla del {tabla}</h2>
            <button id="btn-cerrar-modal" onClick={onClose} aria-label="Cerrar">✕</button>
          </header>
          <ol className="modal-lista">
            {Array.from({ length: 10 }, (_, i) => i + 1).map(f => (
              <li key={f} className={f === factorActual ? 'fila-activa' : ''}>
                {tabla} × {f} = {tabla * f}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="modal-overlay" onClick={onClose} />
    </>
  )
}
