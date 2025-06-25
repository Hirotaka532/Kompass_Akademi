import type { RespuestasTest, ResultadoTest, Carrera } from "../types"
import { perfiles } from "../data/carreras"
import { preguntas } from "../data/preguntas"

/**
 * Evalúa las respuestas del test y retorna el resultado con el perfil principal
 * y las carreras recomendadas
 */
export function evaluarRespuestas(respuestas: RespuestasTest): ResultadoTest {
  // Inicializar puntajes para cada perfil
  const puntajes: Record<string, number> = {
    "tecno-analitico": 0,
    "tecno-fisico": 0,
    "gestion-negocios": 0,
    "salud-bienestar-social": 0,
    "educativo-pedagogico": 0,
    "legal-social": 0,
  }

  // Calcular puntajes sumando las respuestas por perfil
  Object.entries(respuestas).forEach(([preguntaId, valorRespuesta]) => {
    const pregunta = preguntas.find((p) => p.id === preguntaId)
    if (pregunta) {
      puntajes[pregunta.perfil] += valorRespuesta
    }
  })

  // Encontrar el puntaje máximo
  const puntajeMaximo = Math.max(...Object.values(puntajes))

  // Encontrar todos los perfiles con el puntaje máximo (para manejar empates)
  const perfilesEmpatados = Object.entries(puntajes)
    .filter(([_, puntaje]) => puntaje === puntajeMaximo)
    .map(([perfil, _]) => perfil)

  // Si hay empate, tomar el primero alfabéticamente para consistencia
  const perfilPrincipal = perfilesEmpatados.sort()[0]

  // Obtener carreras recomendadas - si hay empate, mostrar carreras de todos los perfiles empatados
  let carrerasRecomendadas: Carrera[] = []
  if (perfilesEmpatados.length > 1) {
    // En caso de empate, combinar carreras de todos los perfiles empatados
    perfilesEmpatados.forEach((perfilId) => {
      const carrerasPerfil = obtenerCarreras(perfilId)
      carrerasRecomendadas = [...carrerasRecomendadas, ...carrerasPerfil]
    })
  } else {
    carrerasRecomendadas = obtenerCarreras(perfilPrincipal)
  }

  return {
    perfilPrincipal,
    puntajes,
    carrerasRecomendadas,
    perfilesEmpatados: perfilesEmpatados.length > 1 ? perfilesEmpatados : undefined,
  }
}

/**
 * Obtiene las carreras asociadas a un perfil específico
 */
export function obtenerCarreras(perfilId: string): Carrera[] {
  const perfil = perfiles.find((p) => p.id === perfilId)
  return perfil ? perfil.carreras : []
}

/**
 * Obtiene información detallada de un perfil
 */
export function obtenerPerfil(perfilId: string) {
  return perfiles.find((p) => p.id === perfilId)
}

/**
 * Calcula el porcentaje de afinidad para cada perfil
 */
export function calcularPorcentajes(puntajes: Record<string, number>): Record<string, number> {
  const maxPuntajePosible = 20 // 5 preguntas × 4 puntos máximo
  const porcentajes: Record<string, number> = {}

  Object.entries(puntajes).forEach(([perfil, puntaje]) => {
    porcentajes[perfil] = Math.round((puntaje / maxPuntajePosible) * 100)
  })

  return porcentajes
}