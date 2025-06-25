import { useState, useCallback } from "react"
import type { RespuestasTest, ResultadoTest } from "../types"
import { evaluarRespuestas } from "../utils/evaluacion"
import { preguntas } from "../data/preguntas"

export function useTestVocacional() {
  const [respuestas, setRespuestas] = useState<RespuestasTest>({})
  const [resultado, setResultado] = useState<ResultadoTest | null>(null)
  const [preguntaActual, setPreguntaActual] = useState(0)

  const responderPregunta = useCallback((preguntaId: string, valor: number) => {
    setRespuestas((prev) => ({
      ...prev,
      [preguntaId]: valor,
    }))
  }, [])

  const siguientePregunta = useCallback(() => {
    if (preguntaActual < preguntas.length - 1) {
      setPreguntaActual((prev) => prev + 1)
    }
  }, [preguntaActual])

  const preguntaAnterior = useCallback(() => {
    if (preguntaActual > 0) {
      setPreguntaActual((prev) => prev - 1)
    }
  }, [preguntaActual])

  const finalizarTest = useCallback(() => {
    const resultadoFinal = evaluarRespuestas(respuestas)
    setResultado(resultadoFinal)
    return resultadoFinal
  }, [respuestas])

  const reiniciarTest = useCallback(() => {
    setRespuestas({})
    setResultado(null)
    setPreguntaActual(0)
  }, [])

  const progreso = Math.round(((preguntaActual + 1) / preguntas.length) * 100)
  const testCompleto = Object.keys(respuestas).length === preguntas.length

  return {
    respuestas,
    resultado,
    preguntaActual,
    progreso,
    testCompleto,
    responderPregunta,
    siguientePregunta,
    preguntaAnterior,
    finalizarTest,
    reiniciarTest,
  }
}