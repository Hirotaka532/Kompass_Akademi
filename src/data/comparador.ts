export interface CarreraDetallada {
  nombre: string
  universidad: string
  duracion: string
  campoLaboral: string
  descripcion: string
  requisitos: string[]
  salarioPromedio: string
  demandaLaboral: "Alta" | "Media" | "Baja" | "Media-Alta"
}

export const carrerasDetalladas: CarreraDetallada[] = [
  {
    nombre: "Ingeniería en Informática",
    universidad: "UNEG",
    duracion: "5 años",
    campoLaboral: "Desarrollo de software, sistemas, bases de datos, ciberseguridad",
    descripcion:
      "Profesional integral con competencias para diseñar y gestionar sistemas TIC, con ética y compromiso social y ambiental.",
    requisitos: ["Matemáticas", "Física", "Lógica", "Inglés técnico", "pensamiento analítico"],
    salarioPromedio: "$1,000-3,000 (junior-senior)",
    demandaLaboral: "Alta",
  },
  {
    nombre: "Ingeniería Informática",
    universidad: "UGMA",
    duracion: "5 años",
    campoLaboral: "Desarrollo web/app, sistemas, bases de datos, TI empresarial",
    descripcion:
      "Capacitado en desarrollo y gestión de sistemas informáticos, con habilidades en programación y visión empresarial.",
    requisitos: ["Matemáticas", "Programación básica", "Lógica", "Inglés técnico", "resolución de problemas"],
    salarioPromedio: "$900-2,500 (junior-senior)",
    demandaLaboral: "Alta",
  },
  {
    nombre: "Ingeniería de Sistemas",
    universidad: "UNEXPO",
    duracion: "5 años",
    campoLaboral: "Diseño de sistemas, redes, seguridad informática",
    descripcion:
      "Especialista en diseño, implementación y administración de sistemas y redes con enfoque en seguridad informática.",
    requisitos: ["Matemáticas", "Lógica", "Redes", "Inglés técnico"],
    salarioPromedio: "$800-2,200",
    demandaLaboral: "Alta",
  },
  {
    nombre: "Ingeniería de Sistemas",
    universidad: "UGMA",
    duracion: "5 años",
    campoLaboral: "Gestión de sistemas empresariales, software, redes",
    descripcion:
      "Profesional en gestión y optimización de sistemas informáticos empresariales, con capacidad para liderar proyectos tecnológicos.",
    requisitos: ["Matemáticas", "Sistemas", "Inglés técnico", "trabajo en equipo"],
    salarioPromedio: "$800-2,200",
    demandaLaboral: "Alta",
  },
  {
    nombre: "Ingeniería Electrónica",
    universidad: "UNEXPO",
    duracion: "5 años",
    campoLaboral: "Circuitos, automatización, telecomunicaciones",
    descripcion:
      "Experto en diseño y mantenimiento de circuitos electrónicos y sistemas de automatización y telecomunicaciones.",
    requisitos: ["Matemáticas", "Física", "Electricidad/Electrónica", "Lógica"],
    salarioPromedio: "~$1,500",
    demandaLaboral: "Media-Alta",
  },
  {
    nombre: "Ingeniería Industrial",
    universidad: "UNEG",
    duracion: "5 años",
    campoLaboral: "Procesos, logística, producción, optimización empresarial",
    descripcion:
      "Profesional orientado a optimizar procesos productivos, logísticos y de gestión empresarial con base técnica y económica.",
    requisitos: ["Matemáticas", "Estadística", "Física", "Economía básica"],
    salarioPromedio: "$700-1,200",
    demandaLaboral: "Media",
  },
  {
    nombre: "Ingeniería Industrial",
    universidad: "UNEXPO",
    duracion: "5 años",
    campoLaboral: "Sistemas de producción, logística, calidad, gestión de operaciones",
    descripcion:
      "Especialista en sistemas productivos, logística y control de calidad con enfoque en mejora continua y eficiencia.",
    requisitos: ["Matemáticas", "Física", "Estadística", "Inglés técnico"],
    salarioPromedio: "$700-1,200",
    demandaLaboral: "Media",
  },
  {
    nombre: "Ingeniería Civil",
    universidad: "UDO",
    duracion: "5 años",
    campoLaboral: "Construcción, infraestructuras, obras públicas, consultoría",
    descripcion:
      "Profesional dedicado al diseño, construcción y supervisión de infraestructuras y obras civiles con enfoque técnico y ambiental.",
    requisitos: ["Matemáticas", "Física", "Dibujo técnico", "Resistencia de materiales"],
    salarioPromedio: "$600-1,000",
    demandaLaboral: "Media",
  },
  {
    nombre: "Ingeniería Civil",
    universidad: "UGMA",
    duracion: "5 años",
    campoLaboral: "Diseño/gestión de proyectos civiles, estructuras, obras",
    descripcion:
      "Capacitado para planificar y gestionar proyectos civiles, integrando conocimientos técnicos y administrativos.",
    requisitos: ["Matemáticas", "Física", "Dibujo técnico", "Gestión de proyectos"],
    salarioPromedio: "$600-1,000",
    demandaLaboral: "Media",
  },
  {
    nombre: "Ingeniería en Materiales",
    universidad: "UNEG",
    duracion: "5 años",
    campoLaboral: "Desarrollo de materiales, investigación, procesos industriales",
    descripcion:
      "Profesional competente en diseño y evaluación de materiales metálicos, cerámicos, polímeros y biomateriales, con innovación tecnológica.",
    requisitos: ["Matemáticas", "Física", "Química", "Laboratorio"],
    salarioPromedio: "$700-1,200",
    demandaLaboral: "Media",
  },
  {
    nombre: "Ingeniería de Materiales",
    universidad: "UGMA",
    duracion: "5 años",
    campoLaboral: "Ciencia de materiales, industrias metalúrgicas/plásticas",
    descripcion:
      "Especialista en ciencia y tecnología de materiales para la industria, enfocado en innovación y sostenibilidad.",
    requisitos: ["Matemáticas", "Química", "Física", "Análisis de materiales"],
    salarioPromedio: "$700-1,200",
    demandaLaboral: "Media",
  },
  {
    nombre: "Ingeniería Eléctrica",
    universidad: "UNEXPO",
    duracion: "5 años",
    campoLaboral: "Redes eléctricas, generación, distribución, electrónica",
    descripcion:
      "Profesional en diseño y mantenimiento de sistemas eléctricos para generación y distribución energética con enfoque tecnológico.",
    requisitos: ["Matemáticas", "Física", "Electricidad", "Circuitos"],
    salarioPromedio: "$700-1,200",
    demandaLaboral: "Media",
  },
  {
    nombre: "Ingeniería de Mantenimiento Mecánico",
    universidad: "UNEXPO",
    duracion: "5 años",
    campoLaboral: "Mantenimiento industrial, sistemas mecánicos y automatizados",
    descripcion:
      "Especialista en mantenimiento y reparación de sistemas mecánicos e industriales, con conocimientos en automatización.",
    requisitos: ["Matemáticas", "Física", "Mecánica", "Dibujo técnico"],
    salarioPromedio: "$700-1,200",
    demandaLaboral: "Media",
  },
  {
    nombre: "Administración de Empresas",
    universidad: "UNEG",
    duracion: "4 años",
    campoLaboral: "Finanzas, RRHH, marketing, operaciones, gestión empresarial",
    descripcion:
      "Profesional en gestión empresarial, con habilidades en finanzas, marketing y recursos humanos para optimizar operaciones.",
    requisitos: ["Contabilidad", "Matemáticas", "Economía", "Comunicación"],
    salarioPromedio: "$600-1,200",
    demandaLaboral: "Alta",
  },
  {
    nombre: "Administración de Empresas",
    universidad: "UGMA",
    duracion: "4 años",
    campoLaboral: "Gestión empresarial, finanzas, proyectos, recursos humanos",
    descripcion:
      "Capacitado para dirigir y administrar organizaciones, con enfoque en gestión financiera y liderazgo de equipos.",
    requisitos: ["Contabilidad", "Matemáticas", "Economía", "Habilidades interpersonales"],
    salarioPromedio: "$600-1,200",
    demandaLaboral: "Alta",
  },
  {
    nombre: "Contaduría Pública",
    universidad: "UNEG",
    duracion: "4 años",
    campoLaboral: "Auditoría, impuestos, contabilidad financiera, consultoría",
    descripcion:
      "Profesional especializado en contabilidad, auditoría y tributación, con habilidades para asesorar y gestionar finanzas empresariales.",
    requisitos: ["Contabilidad", "Matemáticas", "Derecho tributario"],
    salarioPromedio: "$400-800",
    demandaLaboral: "Media",
  },
  {
    nombre: "Ciencias Fiscales",
    universidad: "UNEG",
    duracion: "4 años",
    campoLaboral: "Gestión tributaria, impuestos, auditoría fiscal",
    descripcion:
      "Especialista en administración tributaria y fiscal, con conocimientos legales y económicos para optimizar recursos públicos y privados.",
    requisitos: ["Economía", "Derecho fiscal", "Matemáticas"],
    salarioPromedio: "$400-800",
    demandaLaboral: "Media",
  },
  {
    nombre: "Medicina",
    universidad: "UDO",
    duracion: "7 años",
    campoLaboral: "Atención médica, especialidades, salud pública, investigación",
    descripcion:
      "Profesional en salud dedicado a la prevención, diagnóstico y tratamiento médico, con formación en ética y servicio comunitario.",
    requisitos: ["Biología", "Química", "Física", "Anatomía", "Ética médica"],
    salarioPromedio: "Público: $30-100; Privado: $200-1,600",
    demandaLaboral: "Alta",
  },
  {
    nombre: "Enfermería",
    universidad: "UDO",
    duracion: "5 años",
    campoLaboral: "Atención al paciente, cuidado hospitalario, salud comunitaria",
    descripcion:
      "Especialista en cuidados de salud y atención directa al paciente, con habilidades en comunicación y empatía.",
    requisitos: ["Biología", "Empatía", "Comunicación", "Técnica de enfermería"],
    salarioPromedio: "$200-400",
    demandaLaboral: "Alta",
  },
  {
    nombre: "Psicología",
    universidad: "UGMA",
    duracion: "5 años",
    campoLaboral: "Evaluación psicológica, terapia, salud mental",
    descripcion:
      "Profesional dedicado a la evaluación y tratamiento de la salud mental, con competencias en comunicación y ética profesional.",
    requisitos: ["Psicología", "Comunicación", "Observación", "Ética"],
    salarioPromedio: "$300-600",
    demandaLaboral: "Media-Alta",
  },
  {
    nombre: "Educación Integral",
    universidad: "UNEG",
    duracion: "4 años",
    campoLaboral: "Docencia básica, desarrollo infantil, diseño curricular",
    descripcion:
      "Educador capacitado para la enseñanza y desarrollo integral en educación básica, con énfasis en diseño curricular y desarrollo infantil.",
    requisitos: ["Pedagogía", "Psicología", "Comunicación", "Creatividad"],
    salarioPromedio: "$300-600",
    demandaLaboral: "Media",
  },
  {
    nombre: "Educación mención Matemática",
    universidad: "UNEG",
    duracion: "4 años",
    campoLaboral: "Enseñanza de matemática, educación secundaria primaria",
    descripcion:
      "Profesional en la enseñanza de matemáticas para educación básica y media, con habilidades pedagógicas y comunicativas.",
    requisitos: ["Matemáticas", "Pedagogía", "Comunicación"],
    salarioPromedio: "$300-600",
    demandaLaboral: "Media",
  },
  {
    nombre: "Educación mención Lengua y Literatura",
    universidad: "UNEG",
    duracion: "4 años",
    campoLaboral: "Enseñanza de lenguaje, literatura, escritura creativa",
    descripcion:
      "Especialista en enseñanza de lengua y literatura, con énfasis en comunicación y desarrollo de habilidades lingüísticas y creativas.",
    requisitos: ["Lengua", "Literatura", "Pedagogía", "Comunicación"],
    salarioPromedio: "$300-600",
    demandaLaboral: "Media",
  },
  {
    nombre: "Educación mención Educación Física",
    universidad: "UNEG",
    duracion: "4 años",
    campoLaboral: "Educación física, deporte, salud en entornos educativos",
    descripcion:
      "Profesional dedicado a la educación física y promoción de la salud a través del deporte en entornos escolares.",
    requisitos: ["Educación Física", "Salud", "Pedagogía"],
    salarioPromedio: "$300-600",
    demandaLaboral: "Media",
  },
  {
    nombre: "Derecho",
    universidad: "UGMA",
    duracion: "5 años",
    campoLaboral: "Asesoría legal, justicia, consultoría, derecho público y privado",
    descripcion:
      "Profesional del derecho especializado en asesoría legal, justicia y consultoría, con habilidades en análisis y argumentación crítica.",
    requisitos: ["Lógica jurídica", "Redacción", "Debate", "Análisis crítico"],
    salarioPromedio: "~$500",
    demandaLaboral: "Media",
  },
]

export function compararCarreras(carreraA: CarreraDetallada, carreraB: CarreraDetallada) {
  return {
    duracion: {
      carreraA: carreraA.duracion,
      carreraB: carreraB.duracion,
      diferencia: carreraA.duracion === carreraB.duracion ? "Igual duración" : "Diferente duración",
    },
    demandaLaboral: {
      carreraA: carreraA.demandaLaboral,
      carreraB: carreraB.demandaLaboral,
      diferencia: carreraA.demandaLaboral === carreraB.demandaLaboral ? "Igual demanda" : "Diferente demanda",
    },
    salario: {
      carreraA: carreraA.salarioPromedio,
      carreraB: carreraB.salarioPromedio,
    },
  }
}