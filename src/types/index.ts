export interface Pregunta {
  id: string
  texto: string
  perfil: string
}

export interface OpcionRespuesta {
  texto: string
  valor: number
}

export interface Carrera {
  nombre: string
  universidad: string
}

export interface Perfil {
  id: string
  nombre: string
  descripcion: string
  carreras: Carrera[]
}

export interface ResultadoTest {
  perfilPrincipal: string
  puntajes: Record<string, number>
  carrerasRecomendadas: Carrera[]
  perfilesEmpatados?: string[] // Nuevo campo para manejar empates
}

export type RespuestasTest = Record<string, number>