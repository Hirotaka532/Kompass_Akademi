import type React from "react"
import { useState, useMemo } from "react"
import { universidades, getEstadisticasUniversidades, type Universidad } from "../data/universidades"
import { MdLocationOn, MdPhone, MdWeb } from "react-icons/md"
import { HiOutlineSearch, HiOutlineFilter } from "react-icons/hi"
import { FaUniversity, FaGraduationCap, FaUsers, FaMapMarkerAlt } from "react-icons/fa"
import { BiBuilding } from "react-icons/bi"
import { BsBank } from "react-icons/bs"
import "./ViewUni.css"

interface ViewUniProps {
  onContactarUniversidad: (universidad: Universidad) => void
}

const ViewUni: React.FC<ViewUniProps> = ({ onContactarUniversidad }) => {
  const [filtroTipo, setFiltroTipo] = useState<string>("todas")
  const [filtroArea, setFiltroArea] = useState<string>("todas")
  const [busqueda, setBusqueda] = useState<string>("")
  const [universidadSeleccionadaParaModal, setUniversidadSeleccionadaParaModal] = useState<Universidad | null>(null)

  const estadisticas = useMemo(() => getEstadisticasUniversidades(), [])

  // Filtrar universidades
  const universidadesFiltradas = useMemo(() => {
    let unis = universidades

    // Filtrar por tipo
    if (filtroTipo !== "todas") {
      unis = unis.filter((uni) => uni.tipo.toLowerCase() === filtroTipo)
    }

    // Filtrar por área
    if (filtroArea !== "todas") {
      unis = unis.filter((uni) => uni.areas.some((area) => area.includes(filtroArea)))
    }

    // Filtrar por búsqueda
    if (busqueda.trim()) {
      unis = unis.filter(
        (uni) =>
          uni.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
          uni.nombreCompleto.toLowerCase().includes(busqueda.toLowerCase()) ||
          uni.sedePrincipal.ciudad.toLowerCase().includes(busqueda.toLowerCase()) ||
          uni.nucleos.some(
            (nucleo) =>
              nucleo.ciudad.toLowerCase().includes(busqueda.toLowerCase()) ||
              nucleo.estado.toLowerCase().includes(busqueda.toLowerCase()),
          ) ||
          uni.carreras.some((carrera) => carrera.toLowerCase().includes(busqueda.toLowerCase())),
      )
    }

    return unis
  }, [filtroTipo, filtroArea, busqueda])

  const getTipoColor = (tipo: string) => {
    return tipo === "Pública" ? "#355C7D" : "#1f2937"
  }

  const getTipoBadgeStyle = (tipo: string) => {
    const color = getTipoColor(tipo)
    return {
      backgroundColor: `${color}20`,
      color: color,
      border: `1px solid ${color}40`,
    }
  }

  const cerrarModal = () => setUniversidadSeleccionadaParaModal(null)

  return (
    <div className="explorador-universidades">
      <div className="explorador-header">
        <div className="titulo-seccion">
          <FaUniversity className="icono-titulo" />
          <h1>Explorador de Universidades</h1>
        </div>
        <p className="descripcion-seccion">
          Descubre las universidades disponibles en Venezuela y encuentra la que mejor se adapte a tus necesidades
          académicas
        </p>
      </div>

      {/* Estadísticas rápidas - Ahora con 5 tarjetas */}
      <div className="estadisticas-rapidas">
        <div className="stat-card">
          <FaUniversity className="stat-icon" />
          <div className="stat-info">
            <span className="stat-numero">{estadisticas.totalUniversidades}</span>
            <span className="stat-label">Universidades</span>
          </div>
        </div>
        <div className="stat-card">
          <FaGraduationCap className="stat-icon" />
          <div className="stat-info">
            <span className="stat-numero">{estadisticas.totalCarreras}</span>
            <span className="stat-label">Carreras Únicas</span>
          </div>
        </div>
        <div className="stat-card">
          <FaMapMarkerAlt className="stat-icon" />
          <div className="stat-info">
            <span className="stat-numero">{estadisticas.totalNucleos}</span>
            <span className="stat-label">Sedes Totales</span>
          </div>
        </div>
        <div className="stat-card">
          <BiBuilding className="stat-icon" />
          <div className="stat-info">
            <span className="stat-numero">{estadisticas.universidadesPublicas}</span>
            <span className="stat-label">Públicas</span>
          </div>
        </div>
        <div className="stat-card">
          <BsBank className="stat-icon" />
          <div className="stat-info">
            <span className="stat-numero">{estadisticas.universidadesPrivadas}</span>
            <span className="stat-label">Privadas</span>
          </div>
        </div>
      </div>

      {/* Controles de filtrado */}
      <div className="controles-filtrado">
        <div className="buscador">
          <HiOutlineSearch className="icono-busqueda" />
          <input
            type="text"
            placeholder="Buscar universidad, ciudad, estado o carrera..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="input-busqueda"
          />
        </div>

        <div className="filtros-container">
          <div className="filtro-tipo">
            <HiOutlineFilter className="icono-filtro" />
            <select value={filtroTipo} onChange={(e) => setFiltroTipo(e.target.value)} className="select-filtro">
              <option value="todas">Todos los tipos</option>
              <option value="pública">Públicas</option>
              <option value="privada">Privadas</option>
            </select>
          </div>

          <div className="filtro-area">
            <HiOutlineFilter className="icono-filtro" />
            <select value={filtroArea} onChange={(e) => setFiltroArea(e.target.value)} className="select-filtro">
              <option value="todas">Todas las áreas</option>
              {estadisticas.areas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Resultados */}
      <div className="resultados-info">
        <p>
          Mostrando <strong>{universidadesFiltradas.length}</strong> de{" "}
          <strong>{estadisticas.totalUniversidades}</strong> universidades
          {filtroTipo !== "todas" && (
            <span className="filtro-activo">
              • <strong>{filtroTipo === "pública" ? "Públicas" : "Privadas"}</strong>
            </span>
          )}
          {filtroArea !== "todas" && (
            <span className="filtro-activo">
              • <strong>{filtroArea}</strong>
            </span>
          )}
        </p>
      </div>

      {/* Grid de universidades */}
      <div className="universidades-grid">
        {universidadesFiltradas.length > 0 ? (
          universidadesFiltradas.map((universidad) => (
            <div key={universidad.id} className="universidad-card">
              <div className="universidad-header">
                <div className="universidad-titulo">
                  <h3 className="universidad-nombre">{universidad.nombre}</h3>
                  <p className="universidad-nombre-completo">{universidad.nombreCompleto}</p>
                </div>
                <div className="tipo-badge" style={getTipoBadgeStyle(universidad.tipo)}>
                  {universidad.tipo}
                </div>
              </div>
              <div className="separator-line"></div> {/* Línea de separación */}
              <div className="universidad-info">
                {/* Información básica compacta - Ahora en una sola fila */}
                <div className="info-basica-compacta">
                  <div className="info-item">
                    <MdLocationOn className="info-icon" />
                    <span>
                      {universidad.sedePrincipal.ciudad}, {universidad.sedePrincipal.estado}
                    </span>
                  </div>
                  <div className="info-item">
                    <FaUsers className="info-icon" />
                    <span>{universidad.estudiantes} estudiantes</span>
                  </div>
                  <div className="info-item">
                    <FaGraduationCap className="info-icon" />
                    <span>{universidad.carreras.length} carreras</span>
                  </div>
                  <div className="info-item">
                    <FaMapMarkerAlt className="info-icon" />
                    <span>{universidad.nucleos.length + 1} sedes</span>
                  </div>
                </div>

                {/* Descripción */}
                <div className="descripcion-universidad">
                  <p>{universidad.descripcion}</p>
                </div>

                {/* Detalles de la universidad en formato de tabla */}
                <div className="detalles-universidad-box">
                  <table className="detalles-table">
                    <tbody>
                      <tr>
                        <td className="table-aspecto">
                          <h4>Núcleos y sedes:</h4>
                        </td>
                        <td className="table-detalle">
                          <ul className="nucleos-lista">
                            <li className="nucleo-item sede-principal">
                              📍 {universidad.sedePrincipal.ciudad} (Sede Principal)
                            </li>
                            {universidad.nucleos.slice(0, 3).map((nucleo, index) => (
                              <li key={index} className="nucleo-item">
                                📍 {nucleo.ciudad}, {nucleo.estado}
                              </li>
                            ))}
                            {universidad.nucleos.length > 3 && (
                              <li className="nucleos-mas">+{universidad.nucleos.length - 3} sedes más</li>
                            )}
                          </ul>
                        </td>
                      </tr>
                      <tr>
                        <td className="table-aspecto">
                          <h4>Áreas de estudio:</h4>
                        </td>
                        <td className="table-detalle">
                          <div className="areas-lista">
                            {universidad.areas.map((area, index) => (
                              <span key={index} className="area-item">
                                {area}
                              </span>
                            ))}
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td className="table-aspecto">
                          <h4>Fortalezas destacadas:</h4>
                        </td>
                        <td className="table-detalle">
                          <ul className="fortalezas-lista-detallada">
                            {universidad.fortalezas.slice(0, 4).map((fortaleza, index) => (
                              <li key={index}>{fortaleza}</li>
                            ))}
                          </ul>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Información de costos */}
                {universidad.costos && (
                  <div className="costos-info-detallada">
                    <h4>Información de costos:</h4>
                    <div className="costos-contenido">
                      <p className="costos-descripcion">{universidad.costos.notas}</p>
                      {universidad.costos.mensualidad && (
                        <p className="costo-detalle">
                          <strong>Mensualidad:</strong> {universidad.costos.mensualidad}
                        </p>
                      )}
                      {universidad.costos.inscripcion && (
                        <p className="costo-detalle">
                          <strong>Inscripción:</strong> {universidad.costos.inscripcion}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
              <div className="universidad-contacto">
                <div className="contacto-item">
                  <MdPhone className="contacto-icon" />
                  <span>{universidad.contacto.telefono}</span>
                </div>
                <div className="contacto-item">
                  <MdWeb className="contacto-icon" />
                  <a href={universidad.contacto.web} target="_blank" rel="noopener noreferrer">
                    {universidad.contacto.web.replace("https://", "").replace("http://", "")}
                  </a>
                </div>
              </div>
              <div className="universidad-actions">
                <button className="btn-ver-carreras" onClick={() => setUniversidadSeleccionadaParaModal(universidad)}>
                  Ver Carreras ({universidad.carreras.length})
                </button>
                <button className="btn-contactar" onClick={() => onContactarUniversidad(universidad)}>
                  Contactar
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="sin-resultados">
            <FaUniversity className="icono-sin-resultados" />
            <h3>No se encontraron universidades</h3>
            <p>Intenta ajustar tus filtros de búsqueda</p>
            <button
              onClick={() => {
                setBusqueda("")
                setFiltroTipo("todas")
                setFiltroArea("todas")
              }}
              className="btn-limpiar-filtros"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>

      {/* Modal flotante para ver carreras de la universidad */}
      {universidadSeleccionadaParaModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Carreras en {universidadSeleccionadaParaModal.nombre}</h2>
            <p>Estas son las carreras que ofrece esta universidad:</p>
            <ul style={{ listStyleType: "disc", paddingLeft: "20px", textAlign: "left" }}>
              {universidadSeleccionadaParaModal.carreras.map((carrera, index) => (
                <li key={index} style={{ marginBottom: "5px", color: "#1f2937" }}>
                  {carrera}
                </li>
              ))}
            </ul>
            <button onClick={cerrarModal} className="btn-cerrar">
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ViewUni