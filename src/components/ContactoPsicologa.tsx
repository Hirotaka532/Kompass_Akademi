import type React from "react"
import { useState, useEffect } from "react"
import type { Universidad } from "../data/universidades" // Importar la interfaz Universidad

interface ContactoPsicologaProps {
  universidadContexto?: Universidad | null // Nueva prop opcional
}

export default function ContactoPsicologa({ universidadContexto }: ContactoPsicologaProps) {
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    mensaje: "",
  })
  const [enviado, setEnviado] = useState(false)

  // Efecto para pre-llenar el mensaje si viene de una universidad
  useEffect(() => {
    if (universidadContexto) {
      setFormData((prev) => ({
        ...prev,
        mensaje: `Hola Dra. María, me gustaría una consulta sobre la universidad ${universidadContexto.nombreCompleto} (${universidadContexto.nombre}).`,
      }))
    } else {
      setFormData((prev) => ({ ...prev, mensaje: "" })) // Limpiar si no hay contexto
    }
  }, [universidadContexto])

  const manejarCambio = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const manejarEnvio = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí iría la lógica para enviar el formulario
    console.log("Datos del formulario:", formData)
    setEnviado(true)

    // Resetear formulario después de 3 segundos
    setTimeout(() => {
      setEnviado(false)
      setFormData({ nombre: "", correo: "", telefono: "", mensaje: "" })
    }, 3000)
  }

  return (
    <div className="contacto-psicologa">
      <h2>Orientación Psicológica Vocacional</h2>

      <div className="info-psicologa">
        <div className="datos-contacto">
          <h3>Dra. María González</h3>
          <p>
            <strong>Psicóloga Especialista en Orientación Vocacional</strong>
          </p>
          <p>
            📧 <strong>Email:</strong> maria.gonzalez@orientacion.com
          </p>
          <p>
            📱 <strong>WhatsApp:</strong> +58 414-123-4567
          </p>
          <p>
            🕒 <strong>Horarios:</strong> Lunes a Viernes 8:00 AM - 6:00 PM
          </p>
          <p>
            💰 <strong>Consulta:</strong> $25 USD (1 hora)
          </p>
        </div>

        <div className="servicios">
          <h4>Servicios que ofrecemos:</h4>
          <ul>
            <li>Orientación vocacional personalizada</li>
            <li>Análisis detallado de aptitudes</li>
            <li>Asesoría en elección de carrera</li>
            <li>Seguimiento durante el proceso de decisión</li>
            <li>Orientación para cambio de carrera</li>
          </ul>
        </div>
      </div>

      <div className="formulario-contacto">
        <h3>Solicita tu consulta</h3>

        {enviado ? (
          <div className="mensaje-exito">
            <p>✅ ¡Mensaje enviado exitosamente!</p>
            <p>Te contactaremos pronto para coordinar tu consulta.</p>
          </div>
        ) : (
          <form onSubmit={manejarEnvio}>
            <div className="campo">
              <label htmlFor="nombre">Nombre completo *</label>
              <input type="text" id="nombre" name="nombre" value={formData.nombre} onChange={manejarCambio} required />
            </div>

            <div className="campo">
              <label htmlFor="correo">Correo electrónico *</label>
              <input type="email" id="correo" name="correo" value={formData.correo} onChange={manejarCambio} required />
            </div>

            <div className="campo">
              <label htmlFor="telefono">Teléfono</label>
              <input type="tel" id="telefono" name="telefono" value={formData.telefono} onChange={manejarCambio} />
            </div>

            <div className="campo">
              <label htmlFor="mensaje">Mensaje *</label>
              <textarea
                id="mensaje"
                name="mensaje"
                value={formData.mensaje}
                onChange={manejarCambio}
                rows={4}
                placeholder="Cuéntanos sobre tu situación y qué tipo de orientación necesitas..."
                required
              />
            </div>

            <button type="submit" className="btn-enviar">
              Enviar solicitud
            </button>
          </form>
        )}
      </div>
    </div>
  )
}