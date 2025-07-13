import { useState, useEffect } from "react"
import { carrerasDetalladas, compararCarreras, type CarreraDetallada } from "../data/comparador"
import Tooltip from "./Tooltip"

interface ComparadorCarrerasProps {
  carreraInicialA?: CarreraDetallada | null
}

export default function ComparadorCarreras({ carreraInicialA }: ComparadorCarrerasProps) {
  const [carreraA, setCarreraA] = useState<CarreraDetallada | null>(null)
  const [carreraB, setCarreraB] = useState<CarreraDetallada | null>(null)

  useEffect(() => {
    if (carreraInicialA && !carreraA) {
      setCarreraA(carreraInicialA)
    }
  }, [carreraInicialA, carreraA])

  const comparacion = carreraA && carreraB ? compararCarreras(carreraA, carreraB) : null

  return (
    <div className="comparador-container">
      <h2>Comparador de Carreras</h2>
      <p>Selecciona dos carreras para compararlas:</p>

      <div className="selectores">
        <div className="selector">
          <label>Primera carrera:</label>
          <select
            value={carreraA?.nombre || ""}
            onChange={(e) => {
              const carrera = carrerasDetalladas.find((c) => c.nombre === e.target.value)
              setCarreraA(carrera || null)
            }}
          >
            <option value="">Selecciona una carrera</option>
            {carrerasDetalladas.map((carrera, index) => (
              <option key={index} value={carrera.nombre}>
                {carrera.nombre} - {carrera.universidad}
              </option>
            ))}
          </select>
        </div>

        <div className="selector">
          <label>Segunda carrera:</label>
          <select
            value={carreraB?.nombre || ""}
            onChange={(e) => {
              const carrera = carrerasDetalladas.find((c) => c.nombre === e.target.value)
              setCarreraB(carrera || null)
            }}
          >
            <option value="">Selecciona una carrera</option>
            {carrerasDetalladas.map((carrera, index) => (
              <option key={index} value={carrera.nombre}>
                {carrera.nombre} - {carrera.universidad}
              </option>
            ))}
          </select>
        </div>
      </div>

      {carreraA && carreraB && comparacion && (
        <div className="comparacion-resultado">
          <h3>Comparación</h3>

          <div className="tabla-comparacion">
            <table>
              <thead>
                <tr>
                  <th>Aspecto</th>
                  <th>{carreraA.nombre}</th>
                  <th>{carreraB.nombre}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Universidad</strong>
                  </td>
                  <td>{carreraA.universidad}</td>
                  <td>{carreraB.universidad}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Duración</strong>
                  </td>
                  <td>{carreraA.duracion}</td>
                  <td>{carreraB.duracion}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Campo Laboral</strong>
                  </td>
                  <td>{carreraA.campoLaboral}</td>
                  <td>{carreraB.campoLaboral}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Salario Promedio</strong>
                  </td>
                  <td>{carreraA.salarioPromedio}</td>
                  <td>{carreraB.salarioPromedio}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Demanda Laboral</strong>
                  </td>
                  <td>
                    <span className={`demanda ${carreraA.demandaLaboral.toLowerCase().replace(/\s/g, "-")}`}>
                      {carreraA.demandaLaboral}
                    </span>
                  </td>
                  <td>
                    <span className={`demanda ${carreraB.demandaLaboral.toLowerCase().replace("-", "")}`}>
                      {carreraB.demandaLaboral}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td>
                    <Tooltip content="Son áreas o habilidades base que suelen facilitar el éxito en la carrera. No son exigencias formales de ingreso, sino competencias recomendadas antes de entrar o al comenzar.">
                      <strong style={{ cursor: "help" }}>Requisitos 🛈</strong>
                    </Tooltip>
                  </td>
                  <td>{carreraA.requisitos.join(", ")}</td>
                  <td>{carreraB.requisitos.join(", ")}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="detalles-carreras">
            <div className="detalle-carrera">
              <h4>
                {carreraA.nombre} - {carreraA.universidad}
              </h4>
              <p>
                <strong>Descripción:</strong> {carreraA.descripcion}
              </p>
            </div>

            <div className="detalle-carrera">
              <h4>
                {carreraB.nombre} - {carreraB.universidad}
              </h4>
              <p>
                <strong>Descripción:</strong> {carreraB.descripcion}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}