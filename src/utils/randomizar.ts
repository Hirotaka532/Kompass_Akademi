import type { Pregunta } from "../types"

/**
 * Randomiza el orden de las preguntas usando el algoritmo Fisher-Yates
 */
export function randomizarPreguntas(preguntas: Pregunta[]): Pregunta[] {
  const preguntasRandomizadas = [...preguntas]

  for (let i = preguntasRandomizadas.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[preguntasRandomizadas[i], preguntasRandomizadas[j]] = [preguntasRandomizadas[j], preguntasRandomizadas[i]]
  }

  return preguntasRandomizadas
}

/**
 * Genera una semilla basada en la fecha para consistencia durante la sesión
 */
export function generarSemillaDelDia(): number {
  const hoy = new Date()
  return hoy.getDate() + hoy.getMonth() * 31 + hoy.getFullYear() * 365
}