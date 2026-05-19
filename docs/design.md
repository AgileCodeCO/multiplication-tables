# Spec: Diseño Visual y CSS

---

## Variables CSS globales

Declarar en `:root` al inicio de `style.css`:

```css
:root {
  /* Paleta */
  --color-fondo:       #FFFBF0;
  --color-primario:    #FF6B35;
  --color-secundario:  #4ECDC4;
  --color-acento:      #FFE66D;
  --color-correcto:    #06D6A0;
  --color-error:       #EF476F;
  --color-texto:       #2D2D2D;
  --color-sombra:      #2D2D2D;
  --color-borde:       #2D2D2D;

  /* Tipografía */
  --font-display:  'Fredoka One', cursive;
  --font-body:     'Nunito', sans-serif;

  /* Sombras neo-brutalist */
  --sombra-sm:  3px 3px 0px var(--color-sombra);
  --sombra-md:  4px 4px 0px var(--color-sombra);
  --sombra-lg:  6px 6px 0px var(--color-sombra);

  /* Bordes */
  --borde:       2px solid var(--color-borde);
  --radio:       12px;
  --radio-lg:    20px;

  /* Espaciado */
  --espacio-xs:  4px;
  --espacio-sm:  8px;
  --espacio-md:  16px;
  --espacio-lg:  24px;
  --espacio-xl:  40px;

  /* Timer */
  --timer-verde:    #06D6A0;
  --timer-amarillo: #FFE66D;
  --timer-rojo:     #EF476F;
}
```

---

## Reset y base

```css
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html { font-size: 16px; }

body {
  font-family: var(--font-body);
  background-color: var(--color-fondo);
  color: var(--color-texto);
  min-height: 100dvh;
  overflow-x: hidden;
}

/* Evitar zoom en iOS al hacer focus en input */
input[type="number"] {
  font-size: 1.2rem; /* mínimo 16px para no hacer zoom */
}
```

---

## Sistema de pantallas

```css
.screen {
  display: none;
  min-height: 100dvh;
}

.screen--active {
  display: flex;
  flex-direction: column;
  align-items: center;
}
```

---

## Componentes de UI

### Botones — estilos base

```css
button {
  font-family: var(--font-body);
  font-weight: 700;
  cursor: pointer;
  border: var(--borde);
  border-radius: var(--radio);
  transition: transform 80ms ease, box-shadow 80ms ease;
  user-select: none;
}

/* Efecto neo-brutalist de "presionar" */
button:active {
  transform: translate(2px, 2px);
  box-shadow: none !important;
}

/* Botón primario (naranja) */
.btn-primario {
  background: var(--color-primario);
  color: white;
  box-shadow: var(--sombra-md);
  padding: var(--espacio-sm) var(--espacio-lg);
  font-size: 1.1rem;
}

.btn-primario:hover {
  background: #e85a28;
}

/* Botón secundario (turquesa) */
.btn-secundario {
  background: var(--color-secundario);
  color: var(--color-texto);
  box-shadow: var(--sombra-md);
  padding: var(--espacio-sm) var(--espacio-lg);
  font-size: 1rem;
}

/* Botón deshabilitado */
button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}
```

### Hover: solo en dispositivos con pointer fino (laptop/mouse)

```css
@media (hover: hover) and (pointer: fine) {
  .btn-tabla:hover {
    transform: translate(-2px, -2px);
    box-shadow: var(--sombra-lg);
  }
  .btn-primario:hover { background: #e85a28; }
  .btn-secundario:hover { background: #3db8b0; }
  .toggle-opcion:hover { background: #f0f0e0; }
}
```

---

## Pantalla 1 — Inicio

```css
.inicio-container {
  width: 100%;
  max-width: 600px;
  padding: var(--espacio-lg) var(--espacio-md);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--espacio-lg);
}

.titulo-app {
  font-family: var(--font-display);
  font-size: 2rem;
  color: var(--color-primario);
  text-align: center;
}

.subtitulo {
  font-size: 1.1rem;
  color: var(--color-texto);
  opacity: 0.8;
  text-align: center;
}

/* Grid de tablas: 3 columnas en móvil, 3 columnas en todo */
.grid-tablas {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--espacio-md);
  width: 100%;
}

/* Botón de tabla individual */
.btn-tabla {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  aspect-ratio: 1;
  background: white;
  border: var(--borde);
  border-radius: var(--radio-lg);
  box-shadow: var(--sombra-md);
  padding: var(--espacio-sm);
  gap: var(--espacio-xs);
}

.btn-tabla__numero {
  font-family: var(--font-display);
  font-size: 2rem;
  line-height: 1;
}

/* Colores rotativos para los números */
.btn-tabla:nth-child(1) .btn-tabla__numero { color: var(--color-primario); }
.btn-tabla:nth-child(2) .btn-tabla__numero { color: var(--color-secundario); }
.btn-tabla:nth-child(3) .btn-tabla__numero { color: var(--color-error); }
.btn-tabla:nth-child(4) .btn-tabla__numero { color: var(--color-correcto); }
.btn-tabla:nth-child(5) .btn-tabla__numero { color: var(--color-primario); }
.btn-tabla:nth-child(6) .btn-tabla__numero { color: var(--color-secundario); }
.btn-tabla:nth-child(7) .btn-tabla__numero { color: var(--color-error); }
.btn-tabla:nth-child(8) .btn-tabla__numero { color: var(--color-correcto); }
.btn-tabla:nth-child(9) .btn-tabla__numero { color: var(--color-primario); }

.btn-tabla__record {
  font-size: 0.65rem;
  font-weight: 700;
  color: var(--color-texto);
  opacity: 0.7;
}

/* Estado seleccionado */
.btn-tabla--seleccionado {
  background: var(--color-acento);
  transform: translate(-2px, -2px);
  box-shadow: var(--sombra-lg);
}

/* Toggle de orden */
.toggle-orden {
  display: flex;
  gap: 0;
  border: var(--borde);
  border-radius: var(--radio);
  overflow: hidden;
  box-shadow: var(--sombra-sm);
}

.toggle-opcion {
  flex: 1;
  padding: var(--espacio-sm) var(--espacio-lg);
  background: white;
  border: none;
  font-size: 0.95rem;
  border-radius: 0;
}

.toggle-opcion + .toggle-opcion {
  border-left: var(--borde);
}

.toggle-opcion--activo {
  background: var(--color-secundario);
  font-weight: 800;
}

/* Botón Empezar */
#btn-empezar {
  width: 100%;
  max-width: 320px;
  padding: var(--espacio-md) var(--espacio-lg);
  font-family: var(--font-display);
  font-size: 1.3rem;
  background: var(--color-primario);
  color: white;
  border: var(--borde);
  border-radius: var(--radio-lg);
  box-shadow: var(--sombra-lg);
}
```

---

## Pantalla 2 — Práctica

```css
.practica-container {
  width: 100%;
  max-width: 560px;
  padding: var(--espacio-md);
  display: flex;
  flex-direction: column;
  gap: var(--espacio-md);
}

.practica-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--espacio-sm);
}

.practica-info {
  font-size: 1rem;
  font-weight: 700;
}

#btn-ver-tabla {
  font-size: 0.9rem;
  padding: var(--espacio-xs) var(--espacio-md);
  background: white;
  box-shadow: var(--sombra-sm);
}

/* Tarjeta de pregunta */
.tarjeta-pregunta {
  background: white;
  border: var(--borde);
  border-radius: var(--radio-lg);
  box-shadow: var(--sombra-lg);
  padding: var(--espacio-xl) var(--espacio-lg);
  text-align: center;
}

.pregunta-texto {
  font-family: var(--font-display);
  font-size: 3rem;
  color: var(--color-texto);
  letter-spacing: 2px;
}

/* Área de respuesta */
.respuesta-area {
  display: flex;
  gap: var(--espacio-sm);
  align-items: stretch;
}

#input-respuesta {
  flex: 1;
  min-height: 56px;
  border: var(--borde);
  border-radius: var(--radio);
  box-shadow: var(--sombra-sm);
  padding: var(--espacio-sm) var(--espacio-md);
  font-family: var(--font-display);
  font-size: 1.4rem;
  text-align: center;
  background: white;
  -moz-appearance: textfield;
}
#input-respuesta::-webkit-outer-spin-button,
#input-respuesta::-webkit-inner-spin-button { -webkit-appearance: none; }

#btn-responder {
  min-height: 56px;
  padding: 0 var(--espacio-lg);
  background: var(--color-primario);
  color: white;
  font-size: 1rem;
  box-shadow: var(--sombra-md);
}

/* Feedback */
.feedback {
  text-align: center;
  font-size: 1.1rem;
  font-weight: 700;
  padding: var(--espacio-sm) var(--espacio-md);
  border-radius: var(--radio);
  border: var(--borde);
}
.feedback--correcto { background: #d4faf0; color: #047a5a; }
.feedback--error    { background: #fde4ec; color: #9b1b3b; }
.feedback--neutral  { background: #fffbdc; color: var(--color-texto); }

/* Timer */
.timer-container {
  display: flex;
  align-items: center;
  gap: var(--espacio-sm);
}

.timer-barra-fondo {
  flex: 1;
  height: 18px;
  background: #e0ddd0;
  border: var(--borde);
  border-radius: 100px;
  overflow: hidden;
}

.timer-barra {
  height: 100%;
  width: 100%;
  border-radius: 100px;
  transition: width 0.1s linear, background-color 0.5s ease;
}

.timer-barra--verde    { background: var(--timer-verde); }
.timer-barra--amarillo { background: var(--timer-amarillo); }
.timer-barra--rojo     { background: var(--timer-rojo); }

#timer-segundos {
  font-family: var(--font-display);
  font-size: 1.3rem;
  min-width: 2ch;
  text-align: right;
}

/* Truco */
.truco-container {
  background: #fff9d6;
  border: 2px dashed #e6c800;
  border-radius: var(--radio);
  padding: var(--espacio-sm) var(--espacio-md);
  font-size: 0.9rem;
}
```

---

## Modal — Tabla completa

```css
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  z-index: 100;
}

.modal {
  position: fixed;
  z-index: 101;
  background: var(--color-fondo);
  border: var(--borde);
  box-shadow: var(--sombra-lg);
  border-radius: var(--radio-lg);
  overflow-y: auto;
}

/* Móvil: pantalla completa */
.modal {
  inset: 0;
  border-radius: 0;
}

/* Laptop: card centrado */
@media (min-width: 768px) {
  .modal {
    inset: auto;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 360px;
    max-height: 85vh;
    border-radius: var(--radio-lg);
  }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--espacio-md);
  border-bottom: var(--borde);
  position: sticky;
  top: 0;
  background: var(--color-fondo);
}

.modal-lista {
  list-style: none;
  padding: var(--espacio-sm) 0;
}

.modal-lista li {
  padding: var(--espacio-sm) var(--espacio-lg);
  font-family: var(--font-display);
  font-size: 1.1rem;
  border-bottom: 1px solid #e8e5da;
}

.modal-lista li.fila-activa {
  background: var(--color-acento);
  font-weight: 800;
}

#btn-cerrar-modal {
  background: var(--color-error);
  color: white;
  border: var(--borde);
  border-radius: var(--radio);
  box-shadow: var(--sombra-sm);
  width: 36px;
  height: 36px;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
}
```

---

## Pantalla 3 — Resultados

```css
.resultados-container {
  width: 100%;
  max-width: 560px;
  padding: var(--espacio-lg) var(--espacio-md);
  display: flex;
  flex-direction: column;
  gap: var(--espacio-lg);
  align-items: center;
}

.puntaje-area {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: var(--espacio-sm);
}

.puntaje-grande {
  font-family: var(--font-display);
  font-size: 3rem;
  color: var(--color-primario);
}

.resultado-mensaje {
  font-size: 1.3rem;
  font-weight: 800;
}

.resultado-record {
  font-size: 1rem;
  color: var(--color-secundario);
  font-weight: 700;
}

/* Sección de repaso */
.repaso-seccion {
  width: 100%;
  background: white;
  border: var(--borde);
  border-radius: var(--radio-lg);
  box-shadow: var(--sombra-md);
  padding: var(--espacio-md);
}

.repaso-seccion h2 {
  font-size: 1.1rem;
  margin-bottom: var(--espacio-md);
}

.repaso-lista {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--espacio-sm);
}

.repaso-lista li {
  padding: var(--espacio-sm) var(--espacio-md);
  background: #fde4ec;
  border: 1px solid #f5b8c8;
  border-radius: var(--radio);
  font-family: var(--font-display);
  font-size: 1rem;
}

.repaso-lista li span.respuesta-correcta {
  color: var(--color-correcto);
  font-weight: 800;
}

/* Botones de acción */
.resultados-acciones {
  display: flex;
  flex-direction: column;
  gap: var(--espacio-md);
  width: 100%;
  max-width: 360px;
}

.resultados-acciones button {
  width: 100%;
  padding: var(--espacio-md);
  font-family: var(--font-display);
  font-size: 1.1rem;
}

#btn-repetir {
  background: var(--color-primario);
  color: white;
  box-shadow: var(--sombra-md);
}

#btn-inicio {
  background: white;
  box-shadow: var(--sombra-sm);
}
```

---

## Confetti (CSS)

```css
.confetti-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 200;
  overflow: hidden;
}

.confetti-pieza {
  position: absolute;
  top: -20px;
  animation: caer linear forwards;
}

@keyframes caer {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 1;
  }
  80% {
    opacity: 1;
  }
  100% {
    transform: translateY(110vh) rotate(720deg);
    opacity: 0;
  }
}
```

---

## Responsive — Mobile First

### Móvil (`< 480px`) — base, sin media query

- Grid de tablas: `grid-template-columns: repeat(3, 1fr)`
- `.pregunta-texto`: `font-size: 2.4rem`
- `.puntaje-grande`: `font-size: 2.4rem`
- `.titulo-app`: `font-size: 1.6rem`
- `#btn-responder`: `width: 100%` en `.respuesta-area` → `flex-direction: column`

```css
/* En móvil, input y botón en columna */
@media (max-width: 479px) {
  .respuesta-area {
    flex-direction: column;
  }
  #btn-responder {
    width: 100%;
  }
}
```

### Tablet (`480px – 767px`)

```css
@media (min-width: 480px) {
  .titulo-app      { font-size: 2rem; }
  .pregunta-texto  { font-size: 3rem; }
  .grid-tablas     { gap: 16px; }
}
```

### Laptop / Desktop (`≥ 768px`)

```css
@media (min-width: 768px) {
  .titulo-app     { font-size: 2.4rem; }
  .pregunta-texto { font-size: 3.5rem; }
  .puntaje-grande { font-size: 3.5rem; }

  .tarjeta-pregunta {
    padding: 48px 40px;
  }

  /* Input y botón en fila en desktop */
  .respuesta-area {
    flex-direction: row;
  }

  #btn-responder {
    width: auto;
  }
}
```

---

## Accesibilidad

```css
/* Focus visible para navegación por teclado */
:focus-visible {
  outline: 3px solid var(--color-primario);
  outline-offset: 2px;
}

/* Reducir movimiento si el usuario lo prefiere */
@media (prefers-reduced-motion: reduce) {
  .confetti-pieza,
  .timer-barra,
  button {
    animation: none !important;
    transition: none !important;
  }
}
```
