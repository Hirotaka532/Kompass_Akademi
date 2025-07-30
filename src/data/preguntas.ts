import type { Pregunta } from "../types"

export const preguntas: Pregunta[] = [
  // Tecno-Analítico (5 preguntas)
  {
    id: "1",
    texto: "¿Te interesa entender cómo funcionan los programas o aplicaciones que usas a diario?",
    perfil: "tecno-analitico",
  },
  {
    id: "2",
    texto: "¿Disfrutas resolver problemas lógicos o rompecabezas que requieren pensar paso a paso?",
    perfil: "tecno-analitico",
  },
  {
    id: "3",
    texto: "¿Te llama la atención aprender a programar, automatizar tareas o usar software técnico?",
    perfil: "tecno-analitico",
  },
  {
    id: "4",
    texto: "¿Sientes curiosidad por cómo se procesan los datos o se organiza la información digital?",
    perfil: "tecno-analitico",
  },
  {
    id: "5",
    texto: "¿Te resulta cómodo pasar tiempo investigando temas técnicos en internet o tutoriales?",
    perfil: "tecno-analitico",
  },

  // Tecno-Físico (5 preguntas)
  {
    id: "6",
    texto: "¿Te interesa cómo se construyen cosas como puentes, edificios o maquinaria?",
    perfil: "tecno-fisico",
  },
  {
    id: "7",
    texto: "¿Te gusta armar, reparar o modificar objetos físicos por tu cuenta?",
    perfil: "tecno-fisico",
  },
  {
    id: "8",
    texto: "¿Te parece interesante entender principios físicos como electricidad, fuerzas o estructuras?",
    perfil: "tecno-fisico",
  },
  {
    id: "9",
    texto: "¿Disfrutas calcular medidas, dimensiones o trabajar con planos y esquemas?",
    perfil: "tecno-fisico",
  },
  {
    id: "10",
    texto: "¿Sientes afinidad con materias como física, dibujo técnico o matemáticas aplicadas?",
    perfil: "tecno-fisico",
  },

  // Gestión-Negocios (5 preguntas)
  {
    id: "11",
    texto: "¿Te gusta planificar, organizar tareas y asegurarte de que todo esté en orden?",
    perfil: "gestion-negocios",
  },
  {
    id: "12",
    texto: "¿Te llama la atención cómo funcionan los negocios, las empresas o las finanzas?",
    perfil: "gestion-negocios",
  },
  {
    id: "13",
    texto: "¿Te interesa registrar o analizar números, gastos o resultados?",
    perfil: "gestion-negocios",
  },
  {
    id: "14",
    texto: "¿Sueles ser la persona que lleva el control en grupos (gastos, tareas, etc.)?",
    perfil: "gestion-negocios",
  },
  {
    id: "15",
    texto: "¿Disfrutas aprender sobre administración, economía o cómo optimizar recursos?",
    perfil: "gestion-negocios",
  },

  // Salud-Bienestar Social (5 preguntas)
  {
    id: "16",
    texto: "¿Te preocupa el bienestar físico y mental de las personas que te rodean?",
    perfil: "salud-bienestar-social",
  },
  {
    id: "17",
    texto: "¿Te interesa cómo funciona el cuerpo humano o el comportamiento humano?",
    perfil: "salud-bienestar-social",
  },
  {
    id: "18",
    texto: "¿Sientes vocación por ayudar en situaciones difíciles o cuidar a otros?",
    perfil: "salud-bienestar-social",
  },
  {
    id: "19",
    texto: "¿Te gustaría aprender primeros auxilios, nutrición o salud preventiva?",
    perfil: "salud-bienestar-social",
  },
  {
    id: "20",
    texto: "¿Tienes facilidad para escuchar y dar apoyo cuando alguien lo necesita?",
    perfil: "salud-bienestar-social",
  },

  // Educativo-Pedagógico (5 preguntas)
  {
    id: "21",
    texto: "¿Te gusta enseñar o explicar cosas a otras personas, incluso si no es tu deber?",
    perfil: "educativo-pedagogico",
  },
  {
    id: "22",
    texto: "¿Sientes satisfacción cuando alguien aprende algo gracias a tu ayuda?",
    perfil: "educativo-pedagogico",
  },
  {
    id: "23",
    texto: "¿Tienes paciencia para guiar o apoyar el aprendizaje de otros?",
    perfil: "educativo-pedagogico",
  },
  {
    id: "24",
    texto: "¿Te llama la atención diseñar actividades, juegos o ejercicios para aprender?",
    perfil: "educativo-pedagogico",
  },
  {
    id: "25",
    texto: "¿Te interesa cómo aprenden los niños, jóvenes o adultos?",
    perfil: "educativo-pedagogico",
  },

  // Legal-Social (5 preguntas)
  {
    id: "26",
    texto: "¿Te importa la justicia, los derechos o cómo funciona la ley en la sociedad?",
    perfil: "legal-social",
  },
  {
    id: "27",
    texto: "¿Sientes afinidad por debatir ideas, analizar situaciones o tomar decisiones justas?",
    perfil: "legal-social",
  },
  {
    id: "28",
    texto: "¿Te interesa conocer cómo funcionan las instituciones, gobiernos o normas?",
    perfil: "legal-social",
  },
  {
    id: "29",
    texto: "¿Tienes facilidad para comunicarte de forma clara y argumentar tus ideas?",
    perfil: "legal-social",
  },
  {
    id: "30",
    texto: "¿Te atrae la posibilidad de ayudar a otros desde el punto de vista legal o social?",
    perfil: "legal-social",
  },
]

export const opcionesRespuesta = [
  { texto: "No me interesa", valor: 1 },
  { texto: "No me llama la atención", valor: 2 },
  { texto: "Me parece interesante", valor: 3 },
  { texto: "Me interesa", valor: 4 },
]