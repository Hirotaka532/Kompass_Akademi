import React from "react";
import { BsCheckCircle } from "react-icons/bs";
import { GiBookshelf } from "react-icons/gi";
import { LuArrowLeftRight } from "react-icons/lu";
import { MdAnalytics, MdPsychologyAlt } from "react-icons/md";
import { RxPaperPlane } from "react-icons/rx";
import { SiHtmlacademy } from "react-icons/si";
import { FaUniversity } from "react-icons/fa"

interface PaginaBienvenidaProps {
  onIniciarTest: () => void
  onIrAComparador: () => void
  onIrAContacto: () => void
  onIrAExplorarCarreras: () => void
  onIrAExplorarUniversidades: () => void
}

const PaginaBienvenida: React.FC<PaginaBienvenidaProps> = ({
  onIniciarTest,
  onIrAComparador,
  onIrAContacto,
  onIrAExplorarCarreras,
  onIrAExplorarUniversidades,
}) => {
  return (
    <div className="bienvenida-container">
      <header className="bienvenida-header">
        <h1 className="titulo-principal">Kompass Akademi</h1>
        <p className="subtitulo">Tu brújula hacia el futuro acádemico</p>
      </header>

      <main className="bienvenida-main">
        <section className="hero-section">
          <div className="hero-content">
            <h2>Descubre tu vocación profesional</h2>
            <p className="hero-descripcion">
              Nuestro test vocacional te ayudará a identificar tus intereses,
              habilidades y preferencias para encontrar la carrera universitaria
              que mejor se adapte a tu perfil.
            </p>
          </div>

          <div className="caracteristicas">
            <div className="caracteristica">
              <div className="icono">
                <GiBookshelf />
              </div>
              <h3>Test Personalizado</h3>
              <p>Preguntas diseñadas para conocer tus verdaderos intereses</p>
            </div>

            <div className="caracteristica">
              <div className="icono">
                <MdAnalytics />
              </div>
              <h3>Análisis Detallado</h3>
              <p>Resultados precisos con porcentajes de afinidad</p>
            </div>
            <div className="caracteristica">
              <div className="icono">
                <SiHtmlacademy />
              </div>
              <h3>Carreras Recomendadas</h3>
              <p>Sugerencias de carreras y universidades</p>
            </div>

            <div className="caracteristica">
              <div className="icono">
                <LuArrowLeftRight />
              </div>
              <h3>Comparador</h3>
              <p>Compara diferentes opciones académicas</p>
            </div>
          </div>
        </section>

        <section className="acciones-principales">
          <div className="botones-navegacion">
            <button onClick={onIniciarTest} className="btn-principal btn-test">
              <span className="btn-icono"><RxPaperPlane /></span>
              Iniciar Test Vocacional
            </button>

            <div className="botones-secundarios">
              <button onClick={onIrAComparador} className="btn-secundario">
                <span className="btn-icono"><LuArrowLeftRight /></span>
                Comparar Carreras
              </button>
              <button onClick={onIrAContacto} className="btn-secundario">
                <span className="btn-icono"><MdPsychologyAlt /></span>
                Consultar Psicóloga
              </button>
              <button onClick={onIrAExplorarCarreras} className="btn-secundario">
                <span className="btn-icono"><GiBookshelf /></span>
                Explorar Carreras
              </button>
              <button onClick={onIrAExplorarUniversidades} className="btn-secundario">
                <span className="btn-icono">
                  <FaUniversity />
                </span>
                Explorar Universidades
              </button>
            </div>
          </div>
        </section>

        <section className="informacion-adicional">
          <div className="info-card">
            <h3>¿Cómo funciona?</h3>
            <ol className="pasos">
              <li>Responde las preguntas del test vocacional</li>
              <li>Recibe tu perfil personalizado con porcentajes</li>
              <li>Explora las carreras recomendadas</li>
              <li>Compara opciones y universidades</li>
              <li>Consulta con nuestra psicóloga especializada</li>
            </ol>
          </div>

          <div className="info-card">
            <h3>¿Por qué elegir Kompas Akademi??</h3>
            <ul className="beneficios">
              <li>
                <BsCheckCircle /> Test científicamente validado
              </li>
              <li>
                <BsCheckCircle /> Resultados personalizados
              </li>
              <li>
                <BsCheckCircle /> Base de datos actualizada de carreras
              </li>
              <li>
                <BsCheckCircle /> Asesoramiento profesional disponible
              </li>
              <li>
                <BsCheckCircle /> Completamente gratuito
              </li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
};

export default PaginaBienvenida;
