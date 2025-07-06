import type React from "react"
import { useState, useMemo } from "react"
import { perfiles } from "../data/carreras"
import { GiBookshelf, GiGraduateCap } from "react-icons/gi"
import { HiOutlineSearch, HiOutlineFilter } from "react-icons/hi"
import { MdSchool } from "react-icons/md"

interface Carrera {
  nombre: string
  universidad: string
  area: string
  perfilId: string
}

const ViewCarreras: React.FC = () => {
  const [filtroArea, setFiltroArea] = useState<string>("todas")
  const [busqueda, setBusqueda] = useState<string>("")

  // Extraer todas las carreras de los perfiles
  const todasLasCarreras: Carrera[] = useMemo(() => {
    const carreras: Carrera[] = []
    perfiles.forEach((perfil) => {
      perfil.carreras.forEach((carrera) => {
        carreras.push({
          nombre: carrera.nombre,
          universidad: carrera.universidad,
          area: perfil.nombre,
          perfilId: perfil.id,
        })
      })
    })
    return carreras
  }, [])

  // Obtener áreas únicas para el filtro
  const areas = useMemo(() => {
    const areasUnicas = [...new Set(todasLasCarreras.map((carrera) => carrera.area))]
    return areasUnicas
  }, [todasLasCarreras])

  // Filtrar carreras según búsqueda y área
  const carrerasFiltradas = useMemo(() => {
    let carreras = todasLasCarreras

    // Filtrar por área
    if (filtroArea !== "todas") {
      carreras = carreras.filter((carrera) => carrera.area === filtroArea)
    }

    // Filtrar por búsqueda
    if (busqueda.trim()) {
      carreras = carreras.filter(
        (carrera) =>
          carrera.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
          carrera.universidad.toLowerCase().includes(busqueda.toLowerCase()),
      )
    }

    return carreras
  }, [todasLasCarreras, filtroArea, busqueda])

  // Agrupar carreras por universidad para mostrar estadísticas
  const universidades = useMemo(() => {
    const unis = [...new Set(todasLasCarreras.map((carrera) => carrera.universidad))]
    return unis
  }, [todasLasCarreras])

  const getAreaColor = (area: string) => {
    const colores = {
      "Perfil Tecno-Analítico": "#355C7D",
      "Perfil Tecno-Físico": "#8BC6A8",
      "Perfil Gestión-Negocios": "#1F2937",
      "Perfil Salud-Bienestar Social": "#355C7D",
      "Perfil Educativo-Pedagógico": "#8BC6A8",
      "Perfil Legal-Social": "#1F2937",
    }
    return colores[area as keyof typeof colores] || "#355C7D"
  }

  return (
    <div className="explorador-carreras">
      <div className="explorador-header">
        <div className="titulo-seccion">
          <GiBookshelf className="icono-titulo" />
          <h1>Explorador de Carreras</h1>
        </div>
        <p className="descripcion-seccion">
          Descubre todas las carreras disponibles y encuentra la que mejor se adapte a tus intereses
        </p>
      </div>

      {/* Estadísticas rápidas */}
      <div className="estadisticas-rapidas">
        <div className="stat-card">
          <GiGraduateCap className="stat-icon" />
          <div className="stat-info">
            <span className="stat-numero">{todasLasCarreras.length}</span>
            <span className="stat-label">Carreras Disponibles</span>
          </div>
        </div>
        <div className="stat-card">
          <MdSchool className="stat-icon" />
          <div className="stat-info">
            <span className="stat-numero">{universidades.length}</span>
            <span className="stat-label">Universidades</span>
          </div>
        </div>
        <div className="stat-card">
          <HiOutlineFilter className="stat-icon" />
          <div className="stat-info">
            <span className="stat-numero">{areas.length}</span>
            <span className="stat-label">Áreas de Estudio</span>
          </div>
        </div>
      </div>

      {/* Controles de filtrado */}
      <div className="controles-filtrado">
        <div className="buscador">
          <HiOutlineSearch className="icono-busqueda" />
          <input
            type="text"
            placeholder="Buscar carrera o universidad..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="input-busqueda"
          />
        </div>

        <div className="filtro-area">
          <HiOutlineFilter className="icono-filtro" />
          <select value={filtroArea} onChange={(e) => setFiltroArea(e.target.value)} className="select-filtro">
            <option value="todas">Todas las áreas</option>
            {areas.map((area) => (
              <option key={area} value={area}>
                {area.replace("Perfil ", "")}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Resultados */}
      <div className="resultados-info">
        <p>
          Mostrando <strong>{carrerasFiltradas.length}</strong> de <strong>{todasLasCarreras.length}</strong> carreras
          {filtroArea !== "todas" && (
            <span className="filtro-activo">
              en <strong>{filtroArea.replace("Perfil ", "")}</strong>
            </span>
          )}
        </p>
      </div>

      {/* Grid de carreras */}
      <div className="carreras-grid">
        {carrerasFiltradas.length > 0 ? (
          carrerasFiltradas.map((carrera, index) => (
            <div key={`${carrera.nombre}-${carrera.universidad}-${index}`} className="carrera-card">
              <div className="carrera-header">
                <div
                  className="area-badge"
                  style={{ backgroundColor: `${getAreaColor(carrera.area)}20`, color: getAreaColor(carrera.area) }}
                >
                  {carrera.area.replace("Perfil ", "")}
                </div>
              </div>

              <div className="carrera-content">
                <h3 className="carrera-nombre">{carrera.nombre}</h3>
                <div className="universidad-info">
                  <MdSchool className="uni-icon" />
                  <span className="universidad-nombre">{carrera.universidad}</span>
                </div>
              </div>

              <div className="carrera-actions">
                <button className="btn-ver-detalle">Ver Detalles</button>
                <button className="btn-comparar">Comparar</button>
              </div>
            </div>
          ))
        ) : (
          <div className="sin-resultados">
            <GiBookshelf className="icono-sin-resultados" />
            <h3>No se encontraron carreras</h3>
            <p>Intenta ajustar tus filtros de búsqueda</p>
            <button
              onClick={() => {
                setBusqueda("")
                setFiltroArea("todas")
              }}
              className="btn-limpiar-filtros"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default ViewCarreras