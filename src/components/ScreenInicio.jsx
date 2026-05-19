const TABLAS = [2, 3, 4, 5, 6, 7, 8, 9, 10]

export default function ScreenInicio({ tabla, modo, records, onSelectTabla, onSelectModo, onEmpezar }) {
  return (
    <section className="screen screen--active">
      <div className="inicio-container">
        <header className="inicio-header">
          <h1 className="titulo-app">✏️ Tablas de Multiplicar</h1>
          <p className="subtitulo">¡Elige tu tabla y a practicar!</p>
        </header>

        <div className="grid-tablas">
          {TABLAS.map(n => {
            const rec = records[n]
            return (
              <button
                key={n}
                className={`btn-tabla${tabla === n ? ' btn-tabla--seleccionado' : ''}`}
                data-tabla={n}
                onClick={() => onSelectTabla(n)}
              >
                <span className="btn-tabla__numero">{n}</span>
                {rec && (
                  <span className="btn-tabla__record">⭐ Récord: {rec.puntaje}/10</span>
                )}
              </button>
            )
          })}
        </div>

        <div className="toggle-orden">
          <button
            className={`toggle-opcion${modo === 'orden' ? ' toggle-opcion--activo' : ''}`}
            data-modo="orden"
            onClick={() => onSelectModo('orden')}
          >
            En orden
          </button>
          <button
            className={`toggle-opcion${modo === 'aleatorio' ? ' toggle-opcion--activo' : ''}`}
            data-modo="aleatorio"
            onClick={() => onSelectModo('aleatorio')}
          >
            Aleatorio
          </button>
        </div>

        <button
          id="btn-empezar"
          onClick={onEmpezar}
          disabled={tabla === null}
        >
          ¡Empezar!
        </button>
      </div>
    </section>
  )
}
