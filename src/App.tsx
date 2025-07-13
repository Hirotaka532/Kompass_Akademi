import { useState, useEffect, useRef } from "react"
import { preguntas, opcionesRespuesta } from "./data/preguntas"
import { evaluarRespuestas, calcularPorcentajes, obtenerPerfil } from "./utils/evaluacion"
import { randomizarPreguntas } from "./utils/randomizar"
import ComparadorCarreras from "./components/ComparadorCarreras"
import ContactoPsicologa from "./components/ContactoPsicologa"
import type { ResultadoTest, Pregunta } from "./types"
import "./components/PaginaBienvenida.css"
import "./App.css"
import PaginaBienvenida from "./components/PaginaBienvenida"
import ViewCarreras from "./components/ViewCarreras"
import "./components/ViewCarreras.css"
import ViewUni from "./components/ViewUni"
import "./components/ViewUni.css"
import { carrerasDetalladas, type CarreraDetallada } from "./data/comparador"
import type { Universidad } from "./data/universidades"

// Importar jsPDF
import { jsPDF } from "jspdf"
import autoTable from "jspdf-autotable"
// Importar la imagen del logo
import logoKompass from "./assets/logo_kompass.png"

interface ResultadoExtendido extends ResultadoTest {
  porcentajes: Record<string, number>
  perfilDetalle: any
}

function App() {
  const [respuestas, setRespuestas] = useState<Record<string, number>>({})
  const [resultado, setResultado] = useState<ResultadoExtendido | null>(null)
  const [mostrandoResultado, setMostrandoResultado] = useState(false)
  const [preguntasRandomizadas, setPreguntasRandomizadas] = useState<Pregunta[]>([])
  const [seccionActual, setSeccionActual] = useState<"test" | "comparador" | "contacto" | "explorar" | "universidades">(
    "test",
  )
  const [mostrandoBienvenida, setMostrandoBienvenida] = useState(true)
  const [carreraParaComparar, setCarreraParaComparar] = useState<CarreraDetallada | null>(null)
  const [universidadParaContacto, setUniversidadParaContacto] = useState<Universidad | null>(null)

  // Ref para el contenedor de resultados (ya no se usa para PDF, pero se mantiene por si acaso)
  const resultadoRef = useRef<HTMLDivElement>(null)

  // Cargar preguntas y resultados guardados al iniciar la aplicación
  useEffect(() => {
    const preguntasRandom = randomizarPreguntas(preguntas)
    setPreguntasRandomizadas(preguntasRandom)

    // Cargar resultados guardados de localStorage
    const savedResultString = localStorage.getItem("kompassAkaTestResult")
    if (savedResultString) {
      try {
        const loadedResult: ResultadoExtendido = JSON.parse(savedResultString)
        setResultado(loadedResult)
        setMostrandoResultado(true)
        setSeccionActual("test") // Mantener en la sección de test para mostrar los resultados
        setMostrandoBienvenida(false) // Omitir la página de bienvenida
      } catch (e) {
        console.error("Error al parsear el resultado guardado:", e)
        localStorage.removeItem("kompassAkaTestResult") // Limpiar datos corruptos
      }
    }
  }, [])

  const manejarRespuesta = (preguntaId: string, valor: number) => {
    setRespuestas((prev) => ({
      ...prev,
      [preguntaId]: valor,
    }))
  }

  const finalizarTest = () => {
    const resultadoTest = evaluarRespuestas(respuestas)
    const porcentajes = calcularPorcentajes(resultadoTest.puntajes)
    const perfilDetalle = obtenerPerfil(resultadoTest.perfilPrincipal)

    const finalResult: ResultadoExtendido = {
      ...resultadoTest,
      porcentajes,
      perfilDetalle,
    }
    setResultado(finalResult)
    setMostrandoResultado(true)
    localStorage.setItem("kompassAkaTestResult", JSON.stringify(finalResult)) // Guardar en localStorage
  }

  const reiniciarTest = () => {
    setRespuestas({})
    setResultado(null)
    setMostrandoResultado(false)
    localStorage.removeItem("kompassAkaTestResult") // Limpiar resultados guardados
    // Randomizar preguntas nuevamente
    const preguntasRandom = randomizarPreguntas(preguntas)
    setPreguntasRandomizadas(preguntasRandom)
  }

  const irATest = () => {
    setMostrandoBienvenida(false)
    setSeccionActual("test")
    setMostrandoResultado(false) // Asegurar que se muestren las preguntas del test, no los resultados
    reiniciarTest() // Siempre iniciar un test nuevo cuando se va explícitamente a la sección de test
  }

  const irAComparador = () => {
    setCarreraParaComparar(null) // Limpiar cualquier carrera preseleccionada
    setMostrandoBienvenida(false)
    setSeccionActual("comparador")
  }

  const irAComparadorConCarrera = (carrera: { nombre: string; universidad: string }) => {
    const detailedCarrera = carrerasDetalladas.find(
      (cd) => cd.nombre === carrera.nombre && cd.universidad === carrera.universidad,
    )
    setCarreraParaComparar(detailedCarrera || null)
    setMostrandoBienvenida(false)
    setSeccionActual("comparador")
  }

  const irAContacto = () => {
    setUniversidadParaContacto(null) // Limpiar cualquier universidad preseleccionada
    setMostrandoBienvenida(false)
    setSeccionActual("contacto")
  }

  const irAContactoConUniversidad = (universidad: Universidad) => {
    setUniversidadParaContacto(universidad)
    setMostrandoBienvenida(false)
    setSeccionActual("contacto")
  }

  const irAExplorarCarreras = () => {
    setMostrandoBienvenida(false)
    setSeccionActual("explorar")
  }

  const irAExplorarUniversidades = () => {
    setMostrandoBienvenida(false)
    setSeccionActual("universidades")
  }

  const volverAInicio = () => {
    setMostrandoBienvenida(true)
    setMostrandoResultado(false) // Ocultar resultados al volver a la bienvenida
    reiniciarTest() // Reiniciar el estado del test al volver a la página de bienvenida
  }

  const testCompleto = Object.keys(respuestas).length === preguntasRandomizadas.length

  // Función para generar el PDF de los resultados como texto
  const generarPdfResultados = async () => {
    if (!resultado) return

    const doc = new jsPDF("p", "mm", "a4")
    let y = 20

    // Añadir marca de agua
    const img = new Image()
    img.src = logoKompass
    img.onload = () => {
      const imgWidth = 100 // Ancho deseado para la imagen en mm
      const imgHeight = (img.height * imgWidth) / img.width // Calcular altura proporcional
      const x = (doc.internal.pageSize.width - imgWidth) / 2
      const yWatermark = (doc.internal.pageSize.height - imgHeight) / 2

      doc.setGState(new (doc as any).GState({ opacity: 0.15 })) // Establecer opacidad baja
      // Añadir compresión a la imagen para reducir el tamaño del PDF
      doc.addImage(img, "PNG", x, yWatermark, imgWidth, imgHeight, undefined, "MEDIUM")
      doc.setGState(new (doc as any).GState({ opacity: 1 })) // Restablecer opacidad

      // 1. Título centrado
      doc.setFontSize(22)
      doc.setFont("helvetica", "bold")
      doc.text("Resultado de tu Test Vocacional", doc.internal.pageSize.width / 2, y, { align: "center" })
      y += 20

      // 2. Perfil Principal
      doc.setFontSize(18)
      doc.setFont("helvetica", "bold")
      doc.text(resultado.perfilDetalle?.nombre ?? "", doc.internal.pageSize.width / 2, y, { align: "center" })
      y += 8
      doc.setFontSize(12)
      doc.setFont("helvetica", "normal")
      doc.text(resultado.perfilDetalle?.descripcion ?? "", doc.internal.pageSize.width / 2, y, { align: "center" })
      y += 8
      doc.setFontSize(14)
      doc.setFont("helvetica", "bold")
      doc.text(`Afinidad: ${resultado.porcentajes[resultado.perfilPrincipal]}%`, doc.internal.pageSize.width / 2, y, {
        align: "center",
      })
      y += 20

      // Si hay empates, mostrarlos también
      if (resultado.perfilesEmpatados && resultado.perfilesEmpatados.length > 1) {
        doc.setFontSize(16)
        doc.setFont("helvetica", "bold")
        doc.text("Perfiles Empatados:", 20, y)
        y += 10
        resultado.perfilesEmpatados.forEach((perfilId) => {
          const perfil = obtenerPerfil(perfilId)
          doc.setFontSize(12)
          doc.setFont("helvetica", "bold")
          doc.text(`- ${perfil?.nombre ?? ""}: ${resultado.porcentajes[perfilId]}%`, 25, y)
          y += 7
          doc.setFontSize(10)
          doc.setFont("helvetica", "normal")
          doc.text(perfil?.descripcion ?? "", 30, y)
          y += 10
        })
        y += 10
      }

      // 3. Carreras Recomendadas (Tabla)
      doc.setFontSize(16)
      doc.setFont("helvetica", "bold")
      doc.text("Carreras Recomendadas:", 20, y)
      y += 10

      autoTable(doc, {
        startY: y,
        head: [["Carrera", "Universidad"]],
        body: resultado.carrerasRecomendadas.map((carrera) => [carrera.nombre, carrera.universidad]),
        styles: { font: "helvetica", fontSize: 11 },
        headStyles: { fillColor: [53, 92, 125], halign: "center" },
        bodyStyles: { halign: "center" }, // Centrar el contenido de las celdas
      })
      y = (doc as any).lastAutoTable?.finalY + 15 || y + 15

      // 4. Todos tus puntajes (Tabla)
      doc.setFontSize(16)
      doc.setFont("helvetica", "bold")
      doc.text("Todos tus puntajes:", 20, y)
      y += 10

      autoTable(doc, {
        startY: y,
        head: [["Perfil", "Porcentaje"]],
        body: Object.entries(resultado.porcentajes).map(([perfilId, porcentaje]) => {
          const perfil = obtenerPerfil(perfilId)
          return [perfil?.nombre ?? "", `${porcentaje}%`]
        }),
        styles: { font: "helvetica", fontSize: 11 },
        headStyles: { fillColor: [53, 92, 125], halign: "center" },
        columnStyles: {
          0: { halign: "left" }, // Columna "Perfil" alineada a la izquierda
          1: { halign: "center" }, // Columna "Porcentaje" centrada
        },
      })

      // 5. Eslogan al final de la página
      doc.setFontSize(14)
      doc.setFont("helvetica", "italic")
      doc.text(
        "Guiándote hacia una mejor educación",
        doc.internal.pageSize.width / 2,
        doc.internal.pageSize.height - 15,
        {
          align: "center",
        },
      )

      doc.save("KompassAka_Resultados_Vocacionales.pdf")
    }
    img.onerror = (err) => {
      console.error("Error loading image for PDF watermark:", err)
      // Proceed without watermark if image fails to load
      // ... (rest of your PDF generation logic without watermark)
    }
  }

  if (mostrandoBienvenida) {
    return (
      <PaginaBienvenida
        onIniciarTest={irATest}
        onIrAComparador={irAComparador}
        onIrAContacto={irAContacto}
        onIrAExplorarCarreras={irAExplorarCarreras}
        onIrAExplorarUniversidades={irAExplorarUniversidades}
      />
    )
  }

  if (seccionActual === "explorar") {
    return (
      <div className="app-container">
        <nav className="navegacion">
          <button onClick={volverAInicio} className="nav-btn">
            Volver al Inicio
          </button>
          <button onClick={irATest} className="nav-btn">
            Test Vocacional
          </button>
          <button onClick={irAComparador} className="nav-btn">
            Comparar Carreras
          </button>
          <button onClick={irAContacto} className="nav-btn">
            Contacto Psicóloga
          </button>
          <button onClick={irAExplorarCarreras} className="nav-btn active">
            Explorar Carreras
          </button>
          <button onClick={irAExplorarUniversidades} className="nav-btn">
            Explorar Universidades
          </button>
        </nav>
        <ViewCarreras onCompararCarrera={irAComparadorConCarrera} />
      </div>
    )
  }

  if (seccionActual === "universidades") {
    return (
      <div className="app-container">
        <nav className="navegacion">
          <button onClick={volverAInicio} className="nav-btn">
            Volver al Inicio
          </button>
          <button onClick={irATest} className="nav-btn">
            Test Vocacional
          </button>
          <button onClick={irAComparador} className="nav-btn">
            Comparar Carreras
          </button>
          <button onClick={irAContacto} className="nav-btn">
            Contacto Psicóloga
          </button>
          <button onClick={irAExplorarCarreras} className="nav-btn">
            Explorar Carreras
          </button>
          <button onClick={irAExplorarUniversidades} className="nav-btn active">
            Explorar Universidades
          </button>
        </nav>
        <ViewUni onContactarUniversidad={irAContactoConUniversidad} />
      </div>
    )
  }

  if (seccionActual === "comparador") {
    return (
      <div className="app-container">
        <nav className="navegacion">
          <button onClick={volverAInicio} className="nav-btn">
            Volver al Inicio
          </button>
          <button onClick={irATest} className="nav-btn">
            Test Vocacional
          </button>
          <button onClick={irAComparador} className="nav-btn active">
            Comparar Carreras
          </button>
          <button onClick={irAContacto} className="nav-btn">
            Contacto Psicóloga
          </button>
          <button onClick={irAExplorarCarreras} className="nav-btn">
            Explorar Carreras
          </button>
          <button onClick={irAExplorarUniversidades} className="nav-btn">
            Explorar Universidades
          </button>
        </nav>
        <ComparadorCarreras carreraInicialA={carreraParaComparar} />
      </div>
    )
  }

  if (seccionActual === "contacto") {
    return (
      <div className="app-container">
        <nav className="navegacion">
          <button onClick={volverAInicio} className="nav-btn">
            Volver al Inicio
          </button>
          <button onClick={irATest} className="nav-btn">
            Test Vocacional
          </button>
          <button onClick={irAComparador} className="nav-btn">
            Comparar Carreras
          </button>
          <button onClick={irAContacto} className="nav-btn active">
            Contacto Psicóloga
          </button>
          <button onClick={irAExplorarCarreras} className="nav-btn">
            Explorar Carreras
          </button>
          <button onClick={irAExplorarUniversidades} className="nav-btn">
            Explorar Universidades
          </button>
        </nav>
        <ContactoPsicologa universidadContexto={universidadParaContacto} />
      </div>
    )
  }

  // Este bloque maneja la visualización de los resultados del test o las preguntas del test
  return (
    <div className="app-container">
      <nav className="navegacion">
        <button onClick={volverAInicio} className="nav-btn">
          Volver al Inicio
        </button>
        <button onClick={irATest} className="nav-btn active">
          Test Vocacional
        </button>
        <button onClick={irAComparador} className="nav-btn">
          Comparar Carreras
        </button>
        <button onClick={irAContacto} className="nav-btn">
          Contacto Psicóloga
        </button>
        <button onClick={irAExplorarCarreras} className="nav-btn">
          Explorar Carreras
        </button>
        <button onClick={irAExplorarUniversidades} className="nav-btn">
          Explorar Universidades
        </button>
      </nav>

      {mostrandoResultado && resultado ? (
        <div className="resultado-container" ref={resultadoRef}>
          <h1>Resultado de tu Test Vocacional</h1>

          {resultado.perfilesEmpatados && resultado.perfilesEmpatados.length > 1 ? (
            <div className="empate-container">
              <h2>¡Tienes un empate!</h2>
              <p>Tus perfiles principales son:</p>
              {resultado.perfilesEmpatados.map((perfilId) => {
                const perfil = obtenerPerfil(perfilId)
                return (
                  <div key={perfilId} className="perfil-empatado">
                    <h3>{perfil?.nombre}</h3>
                    <p>{perfil?.descripcion}</p>
                    <p>
                      <strong>Afinidad: {resultado.porcentajes[perfilId]}%</strong>
                    </p>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="perfil-principal">
              <h2>{resultado.perfilDetalle?.nombre}</h2>
              <p>{resultado.perfilDetalle?.descripcion}</p>
              <p>
                <strong>Afinidad: {resultado.porcentajes[resultado.perfilPrincipal]}%</strong>
              </p>
            </div>
          )}

          <div className="carreras-recomendadas">
            <h3>Carreras Recomendadas:</h3>
            <ul>
              {resultado.carrerasRecomendadas.map((carrera, index) => (
                <li key={index}>
                  <strong>{carrera.nombre}</strong> - {carrera.universidad}
                </li>
              ))}
            </ul>
          </div>

          <div className="todos-puntajes">
            <h3>Todos tus puntajes:</h3>
            {Object.entries(resultado.porcentajes).map(([perfilId, porcentaje]) => {
              const perfil = obtenerPerfil(perfilId)
              return (
                <div key={perfilId} className="puntaje-perfil">
                  <span>
                    {perfil?.nombre}: {porcentaje}%
                  </span>
                  <div className="barra-progreso">
                    <div className="progreso" style={{ width: `${porcentaje}%` }}></div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="acciones-resultado">
            <button onClick={reiniciarTest} className="btn-reiniciar">
              Hacer test nuevamente
            </button>
            <button onClick={irAComparador} className="btn-contacto">
              Comparar carreras
            </button>
            <button onClick={irAContacto} className="btn-contacto">
              Consultar psicóloga
            </button>
            <button onClick={irAExplorarCarreras} className="btn-contacto">
              Explorar carreras
            </button>
            <button onClick={irAExplorarUniversidades} className="btn-contacto">
              Explorar universidades
            </button>
            <button onClick={generarPdfResultados} className="btn-contacto">
              Guardar resultados (PDF)
            </button>
          </div>
        </div>
      ) : (
        <div className="test-container">
          <h1>Test Vocacional</h1>
          <div className="progreso-general">
            <p>
              Progreso: {Object.keys(respuestas).length} / {preguntasRandomizadas.length}
            </p>
            <div className="barra-progreso">
              <div
                className="progreso"
                style={{ width: `${(Object.keys(respuestas).length / preguntasRandomizadas.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="preguntas-container">
            {preguntasRandomizadas.map((pregunta, index) => (
              <div key={pregunta.id} className="pregunta-card">
                <h3>Pregunta {index + 1}</h3>
                <p>{pregunta.texto}</p>

                <div className="opciones">
                  {opcionesRespuesta.map((opcion) => (
                    <button
                      key={opcion.valor}
                      className={`opcion ${respuestas[pregunta.id] === opcion.valor ? "seleccionada" : ""}`}
                      onClick={() => manejarRespuesta(pregunta.id, opcion.valor)}
                    >
                      {opcion.texto}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {testCompleto && (
            <div className="finalizar-container">
              <button onClick={finalizarTest} className="btn-finalizar">
                Ver Resultados
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default App