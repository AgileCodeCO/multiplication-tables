# Spec: Datos — `data/tablas.js`

Copiar este archivo exactamente a `data/tablas.js`. Contiene el objeto `TRUCOS` completo y las funciones de generación de preguntas.

---

## Archivo completo

```js
// data/tablas.js

/**
 * Trucos pedagógicos para cada tabla.
 * Cada tabla tiene un truco general y trucos específicos por factor (cuando aplique).
 * Los trucos están escritos para una niña de 8 años.
 */
export const TRUCOS = {
  2: {
    general: "Multiplicar por 2 es lo mismo que sumar el número dos veces. ¡Es como tener el doble de todo!",
    especificos: {}
  },

  3: {
    general: "Truco del 3: suma los dígitos del resultado. Si suman 3, 6 o 9, ¡está bien! Ej: 3×7=21 → 2+1=3 ✓",
    especificos: {
      3: "3 × 3 = 9 — como los dedos de una mano menos el pulgar, ¡dos veces!",
      10: "3 × 10 = 30 — ¡fácil! Solo agrega un cero al 3."
    }
  },

  4: {
    general: "Multiplicar por 4 es multiplicar por 2 y luego por 2 otra vez. ¡Doble del doble!",
    especificos: {
      5:  "4 × 5 = 20 — como cuatro manos con cinco dedos cada una.",
      10: "4 × 10 = 40 — ¡solo agrega un cero al 4!"
    }
  },

  5: {
    general: "La tabla del 5 siempre termina en 0 (para números pares) o en 5 (para números impares). ¡Fácil!",
    especificos: {
      1:  "5 × 1 = 5 — los dedos de una mano.",
      2:  "5 × 2 = 10 — los dedos de tus dos manos.",
      4:  "5 × 4 = 20 — los dedos de manos y pies de una persona.",
      10: "5 × 10 = 50 — ¡la mitad de 100!"
    }
  },

  6: {
    general: "Para 6 × número par: el resultado empieza con la mitad de ese número. Ej: 6×8 → mitad de 8 es 4 → ¡48!",
    especificos: {
      6:  "6 × 6 = 36 — 'seis por seis, treinta y seis'. ¡Repítelo en voz alta!",
      7:  "6 × 7 = 42 — este es difícil, ¡pero puedes memorizarlo!",
      10: "6 × 10 = 60 — solo agrega un cero al 6."
    }
  },

  7: {
    general: "La tabla del 7 es la más desafiante, ¡pero si la aprendes serás una campeona! Repite cada resultado en voz alta.",
    especificos: {
      1:  "7 × 1 = 7 — el número 7 sin cambios.",
      2:  "7 × 2 = 14 — siete más siete son catorce.",
      3:  "7 × 3 = 21 — 'siete por tres, veintiuno'.",
      4:  "7 × 4 = 28 — 'siete por cuatro, veintiocho'.",
      5:  "7 × 5 = 35 — 'siete por cinco, treinta y cinco'.",
      6:  "7 × 6 = 42 — 'siete por seis, cuarenta y dos'.",
      7:  "7 × 7 = 49 — '¡siete por siete, cuarenta y nueve!' El más famoso.",
      8:  "7 × 8 = 56 — '5-6-7-8': el resultado es 56 y los factores son 7 y 8.",
      9:  "7 × 9 = 63 — 'siete por nueve, sesenta y tres'.",
      10: "7 × 10 = 70 — solo agrega un cero al 7."
    }
  },

  8: {
    general: "Multiplicar por 8 es multiplicar por 2 tres veces seguidas. Ej: 8×3 → 3×2=6 → 6×2=12 → 12×2=24.",
    especificos: {
      5:  "8 × 5 = 40 — como cuatro billetes de diez, ¡cuarenta!",
      8:  "8 × 8 = 64 — 'ocho por ocho, sesenta y cuatro'. ¡Repítelo!",
      9:  "8 × 9 = 72 — este es difícil: 'ocho por nueve, setenta y dos'.",
      10: "8 × 10 = 80 — solo agrega un cero al 8."
    }
  },

  9: {
    general: "Truco del 9: el dígito de las decenas es (el factor menos 1), y los dos dígitos suman 9. Ej: 9×6 → 5 y 4 → 54.",
    especificos: {
      1:  "9 × 1 = 9 — el número 9 solo.",
      2:  "9 × 2 = 18 → dígito de decenas: 2-1=1, dígito de unidades: 9-1=8 → 18.",
      5:  "9 × 5 = 45 → dígito de decenas: 5-1=4, y 4+5=9 ✓ → 45.",
      9:  "9 × 9 = 81 → 'nueve por nueve, ochenta y uno'. ¡El último difícil!",
      10: "9 × 10 = 90 — el 9 se convierte en 90. ¡Fácil!"
    }
  },

  10: {
    general: "Multiplicar por 10 es lo más fácil: ¡solo agrega un cero al final del número! Siempre funciona.",
    especificos: {
      1:  "10 × 1 = 10 — el número 10.",
      5:  "10 × 5 = 50 — la mitad de 100.",
      10: "10 × 10 = 100 — ¡cien! El número más redondo."
    }
  }
}

/**
 * Obtiene el truco a mostrar para una tabla y factor dados.
 * Prioriza el truco específico del factor; si no existe, usa el general.
 */
export function obtenerTruco(tabla, factor) {
  const entrada = TRUCOS[tabla]
  if (!entrada) return ''
  return entrada.especificos[factor] || entrada.general
}

/**
 * Genera el array de 10 factores para una sesión.
 * modo: 'orden' → [1,2,...,10] | 'aleatorio' → orden aleatorio
 */
export function generarPreguntas(modo) {
  const factores = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  if (modo === 'aleatorio') {
    return shuffle([...factores])
  }
  return [...factores]
}

/**
 * Fisher-Yates shuffle. No muta el array original.
 */
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}
```

---

## Reglas de uso en `app.js`

```js
import { TRUCOS, obtenerTruco, generarPreguntas } from './data/tablas.js'

// Al iniciar sesión:
state.preguntas = generarPreguntas(state.modo)

// Al mostrar cada pregunta:
const truco = obtenerTruco(state.tabla, factorActual)
document.getElementById('truco-texto').innerHTML =
  `💡 <strong>Truco:</strong> ${truco}`
```

---

## Notas pedagógicas sobre los trucos

| Tabla | Estrategia principal | Nivel de dificultad |
|---|---|---|
| ×2 | Doble / suma repetida | ⭐ Muy fácil |
| ×3 | Divisibilidad (suma de dígitos) | ⭐⭐ Fácil |
| ×4 | Doble del doble | ⭐⭐ Fácil |
| ×5 | Termina en 0 o 5 | ⭐ Muy fácil |
| ×6 | Mitad del par para pares | ⭐⭐⭐ Medio |
| ×7 | Memorización (con rimas) | ⭐⭐⭐⭐ Difícil |
| ×8 | Triple doble | ⭐⭐⭐ Medio |
| ×9 | Truco de dígitos que suman 9 | ⭐⭐⭐ Medio |
| ×10 | Agregar un cero | ⭐ Muy fácil |
