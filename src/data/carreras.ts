import type { Perfil } from "../types"

export const perfiles: Perfil[] = [
  {
    id: "tecno-analitico",
    nombre: "Perfil Tecno-Analítico",
    descripcion: "Le gusta la tecnología, lógica, resolución de problemas, estructuras, programación.",
    carreras: [
      { nombre: "Ingeniería en Informática", universidad: "UNEG" },
      { nombre: "Ingeniería Informática", universidad: "UGMA" },
      { nombre: "Ingeniería de Sistemas", universidad: "UNEXPO" },
      { nombre: "Ingeniería de Sistemas", universidad: "UGMA" },
      { nombre: "Ingeniería Electrónica", universidad: "UNEXPO" },
    ],
  },
  {
    id: "tecno-fisico",
    nombre: "Perfil Tecno-Físico",
    descripcion: "Interés por el funcionamiento de sistemas, máquinas, materiales, estructuras físicas.",
    carreras: [
      { nombre: "Ingeniería Industrial", universidad: "UNEG" },
      { nombre: "Ingeniería Industrial", universidad: "UNEXPO" },
      { nombre: "Ingeniería Civil", universidad: "UDO" },
      { nombre: "Ingeniería Civil", universidad: "UGMA" },
      { nombre: "Ingeniería en Materiales", universidad: "UNEG" },
      { nombre: "Ingeniería de Materiales", universidad: "UGMA" },
      { nombre: "Ingeniería Eléctrica", universidad: "UNEXPO" },
      { nombre: "Ingeniería de Mantenimiento Mecánico", universidad: "UNEXPO" },
    ],
  },
  {
    id: "gestion-negocios",
    nombre: "Perfil Gestión-Negocios",
    descripcion: "Enfocado en organización, administración, números, finanzas y procesos empresariales.",
    carreras: [
      { nombre: "Administración de Empresas", universidad: "UNEG" },
      { nombre: "Administración de Empresas", universidad: "UGMA" },
      { nombre: "Contaduría Pública", universidad: "UNEG" },
      { nombre: "Ciencias Fiscales", universidad: "UNEG" },
    ],
  },
  {
    id: "salud-bienestar-social",
    nombre: "Perfil Salud-Bienestar Social",
    descripcion: "Vocación de servicio, sensibilidad social, salud, bienestar emocional y físico.",
    carreras: [
      { nombre: "Medicina", universidad: "UDO" },
      { nombre: "Enfermería", universidad: "UDO" },
      { nombre: "Psicología", universidad: "UGMA" },
    ],
  },
  {
    id: "educativo-pedagogico",
    nombre: "Perfil Educativo-Pedagógico",
    descripcion: "Interés por enseñar, guiar a otros, trabajar con jóvenes y niños, formación académica.",
    carreras: [
      { nombre: "Educación Integral", universidad: "UNEG" },
      { nombre: "Educación mención Matemática", universidad: "UNEG" },
      { nombre: "Educación mención Lengua y Literatura", universidad: "UNEG" },
      { nombre: "Educación mención Educación Física", universidad: "UNEG" },
    ],
  },
  {
    id: "legal-social",
    nombre: "Perfil Legal-Social",
    descripcion: "Le interesan las leyes, el debate, la justicia, los derechos humanos y el impacto social.",
    carreras: [{ nombre: "Derecho", universidad: "UGMA" }],
  },
]