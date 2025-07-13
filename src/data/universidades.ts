export interface Universidad {
  id: string
  nombre: string
  nombreCompleto: string
  tipo: "Pública" | "Privada"
  sedePrincipal: {
    estado: string
    ciudad: string
    direccion: string
  }
  nucleos: { estado: string; ciudad: string; direccion?: string }[]
  fundacion: number
  estudiantes: string
  carreras: string[]
  areas: string[]
  instalaciones: string[]
  contacto: {
    telefono: string
    email: string
    web: string
  }
  descripcion: string
  fortalezas: string[]
  costos?: {
    inscripcion?: string
    mensualidad?: string
    notas: string
  }
}

export const universidades: Universidad[] = [
  {
    id: "uneg",
    nombre: "UNEG",
    nombreCompleto: "Universidad Nacional Experimental de Guayana",
    tipo: "Pública",
    sedePrincipal: {
      estado: "Bolívar",
      ciudad: "Ciudad Bolívar",
      direccion: "Ciudad Universitaria, Av. Atlántico",
    },
    nucleos: [
      { estado: "Bolívar", ciudad: "Ciudad Guayana", direccion: "Villa Asia, Puerto Ordaz" },
      { estado: "Bolívar", ciudad: "Guasipati" },
      { estado: "Bolívar", ciudad: "El Callao" },
      { estado: "Bolívar", ciudad: "Upata (Menca de Leoni)" },
      { estado: "Bolívar", ciudad: "Ciudad Bolívar (Jardín Botánico)" },
    ],
    fundacion: 1982,
    estudiantes: "14,500+",
    carreras: [
      "Ingeniería en Informática",
      "Ingeniería Industrial",
      "Ingeniería en Materiales",
      "Administración de Empresas",
      "Contaduría Pública",
      "Ciencias Fiscales",
      "Educación Integral",
      "Educación mención Matemática",
      "Educación mención Lengua y Literatura",
      "Educación mención Educación Física",
    ],
    areas: ["Ingeniería y Tecnología", "Ciencias Económicas y Sociales", "Educación"],
    instalaciones: [
      "Laboratorios de Informática",
      "Laboratorios de Materiales",
      "Laboratorios de Química",
      "Laboratorios de Física",
      "Biblioteca Central",
      "Biblioteca Digital",
      "Canchas Deportivas",
      "Gimnasio",
      "Piscina Olímpica",
      "Cafetería Central",
      "Residencias Estudiantiles",
      "Auditorio Principal",
      "Centro de Idiomas",
      "Centro de Cómputo",
      "Jardín Botánico",
      "Museo de Ciencias Naturales",
      "Centro Médico Asistencial",
      "Estacionamientos",
    ],
    contacto: {
      telefono: "+58 286-923-0000",
      email: "info@uneg.edu.ve",
      web: "https://www.uneg.edu.ve/",
    },
    descripcion:
      "Universidad pública experimental fundada para el desarrollo integral de la región Guayana. Reconocida por su excelencia académica en ingeniería, ciencias y educación, con un fuerte compromiso hacia la investigación y la vinculación con el sector productivo regional.",
    fortalezas: [
      "Fuerte enfoque en ingeniería y ciencias aplicadas",
      "Programas de investigación de alto nivel",
      "Vinculación directa con la industria básica regional",
      "Educación pública gratuita y de calidad",
      "Campus moderno con excelentes instalaciones",
      "Múltiples núcleos en el estado Bolívar",
      "Tradición en formación de profesionales para la minería",
      "Centro de investigación en materiales avanzados",
    ],
    costos: {
      notas: "Universidad pública – gratuita, solo costos administrativos menores (inscripción, carnet, etc.).",
    },
  },
  {
    id: "ugma",
    nombre: "UGMA",
    nombreCompleto: "Universidad Nororiental Privada Gran Mariscal de Ayacucho",
    tipo: "Privada",
    sedePrincipal: {
      estado: "Anzoátegui",
      ciudad: "Barcelona",
      direccion: "Av. Cajigal, Edif. Anzoátegui",
    },
    nucleos: [
      { estado: "Monagas", ciudad: "Maturín" },
      { estado: "Anzoátegui", ciudad: "Anaco" },
      { estado: "Bolívar", ciudad: "Ciudad Bolívar" },
      { estado: "Bolívar", ciudad: "Ciudad Guayana" },
      { estado: "Bolívar", ciudad: "Puerto Ordaz" },
      { estado: "Anzoátegui", ciudad: "El Tigre" },
      { estado: "Sucre", ciudad: "Cumaná" },
    ],
    fundacion: 1987,
    estudiantes: "≈ 17,500",
    carreras: [
      "Ingeniería Informática",
      "Ingeniería de Sistemas",
      "Ingeniería Civil",
      "Ingeniería de Materiales",
      "Administración de Empresas",
      "Psicología",
      "Derecho",
    ],
    areas: [
      "Ingeniería y Tecnología",
      "Ciencias Económicas y Administrativas",
      "Ciencias Jurídicas y Políticas",
      "Ciencias de la Salud",
      "Educación",
    ],
    instalaciones: [
      "Laboratorios especializados por carrera",
      "Biblioteca digital y física",
      "Centro de simulación médica",
      "Laboratorios de informática",
      "Laboratorios de ingeniería",
      "Clínica odontológica",
      "Centro de fisioterapia",
      "Gimnasio moderno",
      "Cafetería y food court",
      "Salas de conferencias",
      "Auditorios",
      "Centro de idiomas",
      "Estacionamiento techado",
      "Áreas verdes",
      "Centro de copiado e impresión",
      "Librería universitaria",
      "Centro de atención estudiantil",
      "Wifi en todo el campus",
    ],
    contacto: {
      telefono: "+58 281-2741133",
      email: "admision@ugma.edu.ve",
      web: "https://ugma.terna.net/",
    },
    descripcion:
      "Universidad privada con más de 35 años de experiencia, comprometida con la excelencia académica y la formación integral de profesionales líderes. Reconocida por su innovación educativa y su amplia cobertura geográfica en el oriente del país.",
    fortalezas: [
      "Atención personalizada y grupos reducidos",
      "Tecnología de vanguardia en todas las carreras",
      "Convenios internacionales para intercambios",
      "Programas académicos flexibles y actualizados",
      "Bolsa de trabajo y vinculación empresarial",
      "Múltiples núcleos en el oriente venezolano",
      "Clínicas y centros de práctica propios",
      "Modalidades presencial y semipresencial",
    ],
    costos: {
      inscripcion: "$200-400",
      mensualidad: "$150-300",
      notas: "Costos varían según carrera y núcleo. Planes de financiamiento y becas disponibles.",
    },
  },
  {
    id: "unexpo",
    nombre: "UNEXPO",
    nombreCompleto: "Universidad Nacional Experimental Politécnica Antonio José de Sucre",
    tipo: "Pública",
    sedePrincipal: {
      estado: "Lara",
      ciudad: "Barquisimeto",
      direccion: "Av. Corpahuaico entre Av. La Salle y Rotaria",
    },
    nucleos: [
      { estado: "Bolívar", ciudad: "Puerto Ordaz", direccion: "Villa Asia, Puerto Ordaz" },
      { estado: "Caracas", ciudad: "Caracas" },
      { estado: "Miranda", ciudad: "Guarenas" },
      { estado: "Miranda", ciudad: "Charallave" },
      { estado: "Lara", ciudad: "Carora" },
    ],
    fundacion: 1979,
    estudiantes: "12,000+",
    carreras: [
      "Ingeniería de Sistemas",
      "Ingeniería Electrónica",
      "Ingeniería Industrial",
      "Ingeniería Eléctrica",
      "Ingeniería de Mantenimiento Mecánico",
    ],
    areas: [
      "Ingeniería Eléctrica y Electrónica",
      "Ingeniería Mecánica e Industrial",
      "Ingeniería de Sistemas y Telecomunicaciones",
    ],
    instalaciones: [
      "Laboratorios de Electrónica avanzados",
      "Talleres de Mecánica especializados",
      "Centro de Cómputo de alta tecnología",
      "Biblioteca Técnica especializada",
      "Laboratorio de Redes y Telecomunicaciones",
      "Laboratorio de Automatización Industrial",
      "Laboratorio de Metalurgia",
      "Laboratorio de Química Industrial",
      "Talleres de Soldadura",
      "Laboratorio de Máquinas Eléctricas",
      "Centro de Investigación Tecnológica",
      "Cafetería estudiantil",
      "Área deportiva y recreativa",
      "Auditorio principal",
      "Salas de dibujo técnico",
      "Centro de copiado",
      "Estacionamiento",
      "Área de mantenimiento",
    ],
    contacto: {
      telefono: "+58 286-923-4567",
      email: "info@unexpo.edu.ve",
      web: "https://virtualunexpo.com/",
    },
    descripcion:
      "Universidad politécnica de excelencia especializada en la formación de ingenieros y tecnólogos. Reconocida nacionalmente por su alto nivel académico en áreas técnicas y su contribución al desarrollo tecnológico e industrial del país.",
    fortalezas: [
      "Especialización exclusiva en ingeniería y tecnología",
      "Laboratorios y talleres de última generación",
      "Fuertes vínculos con el sector industrial",
      "Educación pública gratuita de alta calidad",
      "Tradición y prestigio en formación técnica",
      "Profesores con amplia experiencia industrial",
      "Programas de pasantías en empresas líderes",
      "Investigación aplicada y desarrollo tecnológico",
    ],
    costos: {
      notas: "Universidad pública – gratuita, solo costos administrativos menores y materiales de laboratorio.",
    },
  },
  {
    id: "udo",
    nombre: "UDO",
    nombreCompleto: "Universidad de Oriente",
    tipo: "Pública",
    sedePrincipal: {
      estado: "Bolívar",
      ciudad: "Ciudad Bolívar",
      direccion: "Av. Bolívar, La Milagrosa",
    },
    nucleos: [
      { estado: "Bolívar", ciudad: "Puerto Ordaz" },
      { estado: "Anzoátegui", ciudad: "Barcelona" },
      { estado: "Monagas", ciudad: "Maturín" },
      { estado: "Nueva Esparta", ciudad: "Porlamar" },
      { estado: "Sucre", ciudad: "Cumaná" },
    ],
    fundacion: 1958,
    estudiantes: "≈ 46,700",
    carreras: ["Medicina", "Enfermería", "Ingeniería Civil"],
    areas: ["Ciencias de la Salud", "Ingeniería y Arquitectura"],
    instalaciones: [
      "Hospital Universitario Dr. Luis Razetti",
      "Laboratorios médicos especializados",
      "Biblioteca Central y bibliotecas por núcleo",
      "Anfiteatros de medicina",
      "Laboratorios de ingeniería",
      "Laboratorios de ciencias básicas",
      "Centro de investigaciones",
      "Residencias estudiantiles",
      "Comedor universitario",
      "Canchas deportivas",
      "Gimnasio",
      "Piscina",
      "Centro médico asistencial",
      "Farmacias universitarias",
      "Centro de idiomas",
      "Auditorios",
      "Centro de cómputo",
      "Jardín botánico",
      "Museo de ciencias naturales",
      "Estaciones experimentales",
    ],
    contacto: {
      telefono: "+58 285-632-1111",
      email: "info@udo.edu.ve",
      web: "https://udo.education/",
    },
    descripcion:
      "Universidad autónoma con más de 65 años de trayectoria, líder en la formación de profesionales de la salud, ingeniería y ciencias. Reconocida por su excelencia académica, investigación científica y su contribución al desarrollo del oriente venezolano.",
    fortalezas: [
      "Excelencia reconocida en ciencias médicas",
      "Hospital universitario de referencia nacional",
      "Amplia tradición en investigación científica",
      "Múltiples núcleos en el oriente del país",
      "Red extensa de egresados destacados",
      "Programas de postgrado de alto nivel",
      "Vinculación con hospitales y centros de salud",
      "Formación integral y humanística",
    ],
    costos: {
      notas: "Universidad pública – gratuita, costos mínimos de materiales, laboratorios y servicios médicos.",
    },
  },
]

// Función para obtener estadísticas
export const getEstadisticasUniversidades = () => {
  // Obtener carreras únicas (sin duplicados)
  const todasLasCarreras = universidades.flatMap((uni) => uni.carreras)
  const carrerasUnicas = [...new Set(todasLasCarreras)]
  const totalCarreras = carrerasUnicas.length

  const todasLasAreas = [...new Set(universidades.flatMap((uni) => uni.areas))]
  const universidadesPublicas = universidades.filter((uni) => uni.tipo === "Pública").length
  const universidadesPrivadas = universidades.filter((uni) => uni.tipo === "Privada").length
  const totalNucleos = universidades.reduce((acc, uni) => acc + uni.nucleos.length + 1, 0) // +1 para incluir sede principal

  return {
    totalUniversidades: universidades.length,
    totalCarreras,
    totalAreas: todasLasAreas.length,
    totalNucleos,
    universidadesPublicas,
    universidadesPrivadas,
    areas: todasLasAreas,
  }
}