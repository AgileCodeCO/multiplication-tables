export const TRUCOS = {
  2: {
    general: "Multiplicar por 2 es lo mismo que sumar el número dos veces. ¡Es como tener el doble de todo!",
    especificos: {}
  },
  3: {
    general: "Truco del 3: suma los dígitos del resultado. Si suman 3, 6 o 9, ¡está bien! Ej: 3×7=21 → 2+1=3 ✓",
    especificos: {
      10: "3 × 10 — ¡fácil! Solo agrega un cero al 3."
    }
  },
  4: {
    general: "Multiplicar por 4 es multiplicar por 2 y luego por 2 otra vez. ¡Doble del doble!",
    especificos: {
      5:  "4 × 5 — como cuatro manos con cinco dedos cada una.",
      10: "4 × 10 — ¡solo agrega un cero al 4!"
    }
  },
  5: {
    general: "La tabla del 5 siempre termina en 0 (para números pares) o en 5 (para números impares). ¡Fácil!",
    especificos: {
      1:  "5 × 1 — los dedos de una mano.",
      2:  "5 × 2 — los dedos de tus dos manos.",
      4:  "5 × 4 — los dedos de manos y pies de una persona.",
      10: "5 × 10 — ¡la mitad de 100!"
    }
  },
  6: {
    general: "Para 6 × número par: el resultado empieza con la mitad de ese número. Ej: 6×8 → mitad de 8 es 4 → ¡48!",
    especificos: {
      10: "6 × 10 — solo agrega un cero al 6."
    }
  },
  7: {
    general: "La tabla del 7 es la más desafiante, ¡pero si la aprendes serás una campeona! Repite cada resultado en voz alta.",
    especificos: {
      8:  "7 × 8 — '5-6-7-8': el resultado es 56 y los factores son 7 y 8.",
      10: "7 × 10 — solo agrega un cero al 7."
    }
  },
  8: {
    general: "Multiplicar por 8 es multiplicar por 2 tres veces seguidas. Ej: 8×3 → 3×2=6 → 6×2=12 → 12×2=24.",
    especificos: {
      5:  "8 × 5 — como cuatro billetes de diez",
      10: "8 × 10 — solo agrega un cero al 8."
    }
  },
  9: {
    general: "Truco del 9: el dígito de las decenas es (el factor menos 1), y los dos dígitos suman 9. Ej: 9×6 → 5 y 4 → 54.",
    especificos: {
    }
  },
  10: {
    general: "Multiplicar por 10 es lo más fácil: ¡solo agrega un cero al final del número! Siempre funciona.",
    especificos: {
    }
  }
}

export function obtenerTruco(tabla, factor) {
  const entrada = TRUCOS[tabla]
  if (!entrada) return ''
  return entrada.especificos[factor] || entrada.general
}

export function generarPreguntas(modo) {
  const factores = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  if (modo === 'aleatorio') return shuffle([...factores])
  return [...factores]
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}
