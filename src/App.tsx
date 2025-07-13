import { useState, useEffect } from "react"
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
import type { Universidad } from "./data/universidades" // Importar la interfaz Universidad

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
  const [universidadParaContacto, setUniversidadParaContacto] = useState<Universidad | null>(null) // Nuevo estado para la universidad en contacto

  // Randomizar preguntas al cargar la aplicación
  useEffect(() => {
    const preguntasRandom = randomizarPreguntas(preguntas)
    setPreguntasRandomizadas(preguntasRandom)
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

    setResultado({
      ...resultadoTest,
      porcentajes,
      perfilDetalle,
    })
    setMostrandoResultado(true)
  }

  const reiniciarTest = () => {
    setRespuestas({})
    setResultado(null)
    setMostrandoResultado(false)
    // Randomizar preguntas nuevamente
    const preguntasRandom = randomizarPreguntas(preguntas)
    setPreguntasRandomizadas(preguntasRandom)
  }

  const irATest = () => {
    setMostrandoBienvenida(false)
    setSeccionActual("test")
    setMostrandoResultado(false)
  }

  const irAComparador = () => {
    setCarreraParaComparar(null) // Clear any pre-selected career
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
    setUniversidadParaContacto(null) // Clear any pre-selected university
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
    setMostrandoResultado(false)
  }

  const testCompleto = Object.keys(respuestas).length === preguntasRandomizadas.length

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
          <button onClick={() => setSeccionActual("test")} className="nav-btn">
            Test Vocacional
          </button>
          <button onClick={irAComparador} className="nav-btn">
            Comparar Carreras
          </button>
          <button onClick={() => setSeccionActual("contacto")} className="nav-btn">
            Contacto Psicóloga
          </button>
          <button onClick={() => setSeccionActual("explorar")} className="nav-btn active">
            Explorar Carreras
          </button>
          <button onClick={() => setSeccionActual("universidades")} className="nav-btn">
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
          <button onClick={() => setSeccionActual("test")} className="nav-btn">
            Test Vocacional
          </button>
          <button onClick={irAComparador} className="nav-btn">
            Comparar Carreras
          </button>
          <button onClick={() => setSeccionActual("contacto")} className="nav-btn">
            Contacto Psicóloga
          </button>
          <button onClick={() => setSeccionActual("explorar")} className="nav-btn">
            Explorar Carreras
          </button>
          <button onClick={() => setSeccionActual("universidades")} className="nav-btn active">
            Explorar Universidades
          </button>
        </nav>
        <ViewUni onContactarUniversidad={irAContactoConUniversidad} /> {/* Pasar la nueva prop */}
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
          <button onClick={() => setSeccionActual("test")} className="nav-btn">
            Test Vocacional
          </button>
          <button onClick={irAComparador} className="nav-btn active">
            Comparar Carreras
          </button>
          <button onClick={() => setSeccionActual("contacto")} className="nav-btn">
            Contacto Psicóloga
          </button>
          <button onClick={() => setSeccionActual("explorar")} className="nav-btn">
            Explorar Carreras
          </button>
          <button onClick={() => setSeccionActual("universidades")} className="nav-btn">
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
          <button onClick={() => setSeccionActual("test")} className="nav-btn">
            Test Vocacional
          </button>
          <button onClick={irAComparador} className="nav-btn">
            Comparar Carreras
          </button>
          <button onClick={() => setSeccionActual("contacto")} className="nav-btn active">
            Contacto Psicóloga
          </button>
          <button onClick={() => setSeccionActual("explorar")} className="nav-btn">
            Explorar Carreras
          </button>
          <button onClick={() => setSeccionActual("universidades")} className="nav-btn">
            Explorar Universidades
          </button>
        </nav>
        <ContactoPsicologa universidadContexto={universidadParaContacto} />{" "}
        {/* Pasar la universidad al componente de contacto */}
      </div>
    )
  }

  if (mostrandoResultado && resultado) {
    return (
      <div className="app-container">
        <nav className="navegacion">
          <button onClick={volverAInicio} className="nav-btn">
            Volver al Inicio
          </button>
          <button onClick={() => setSeccionActual("test")} className="nav-btn active">
            Test Vocacional
          </button>
          <button onClick={irAComparador} className="nav-btn">
            Comparar Carreras
          </button>
          <button onClick={() => setSeccionActual("contacto")} className="nav-btn">
            Contacto Psicóloga
          </button>
          <button onClick={() => setSeccionActual("explorar")} className="nav-btn">
            Explorar Carreras
          </button>
          <button onClick={() => setSeccionActual("universidades")} className="nav-btn">
            Explorar Universidades
          </button>
        </nav>

        <div className="resultado-container">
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
            <button onClick={irAComparador} className="btn-comparar">
              Comparar carreras
            </button>
            <button onClick={() => setSeccionActual("contacto")} className="btn-contacto">
              Consultar psicóloga
            </button>
            <button onClick={() => setSeccionActual("explorar")} className="btn-contacto">
              Explorar carreras
            </button>
            <button onClick={() => setSeccionActual("universidades")} className="btn-contacto">
              Explorar universidades
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app-container">
      <nav className="navegacion">
        <button onClick={volverAInicio} className="nav-btn">
          Volver al Inicio
        </button>
        <button onClick={() => setSeccionActual("test")} className="nav-btn active">
          Test Vocacional
        </button>
        <button onClick={irAComparador} className="nav-btn">
          Comparar Carreras
        </button>
        <button onClick={() => setSeccionActual("contacto")} className="nav-btn">
          Contacto Psicóloga
        </button>
        <button onClick={() => setSeccionActual("explorar")} className="nav-btn">
          Explorar Carreras
        </button>
        <button onClick={() => setSeccionActual("universidades")} className="nav-btn">
          Explorar Universidades
        </button>
      </nav>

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
    </div>
  )
}

export default App