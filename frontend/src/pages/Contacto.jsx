import { useState } from 'react'

function Contacto() {
  const [formData, setFormData] = useState({ nombre: '', email: '', telefono: '', mensaje: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('¡Mensaje enviado! Nos pondremos en contacto contigo pronto.')
    setFormData({ nombre: '', email: '', telefono: '', mensaje: '' })
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="page-container">
      <section className="panes-hero">
        <h1>📞 Contáctanos</h1>
        <p>Estamos aquí para ayudarte y escucharte</p>
      </section>

      <div className="contacto-grid">
        <div className="contacto-info">
          <h2>Información de contacto</h2>
          <div className="info-item"><span className="info-icon">📍</span><div className="info-text"><h4>Dirección</h4><p>Calle Dulce Amanecer 123, Santiago, Chile</p></div></div>
          <div className="info-item"><span className="info-icon">📞</span><div className="info-text"><h4>Teléfono</h4><p>+56 9 1234 5678</p></div></div>
          <div className="info-item"><span className="info-icon">✉️</span><div className="info-text"><h4>Email</h4><p>hola@dulceamanecer.cl</p></div></div>
          <div className="info-item"><span className="info-icon">⏰</span><div className="info-text"><h4>Horario de atención</h4><p>Lun - Vie: 7:00 - 20:00<br />Sábado: 8:00 - 18:00<br />Domingo: 9:00 - 14:00</p></div></div>
        </div>

        <div className="contacto-form">
          <h2>Envíanos un mensaje</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group"><label>Nombre completo</label><input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required /></div>
            <div className="form-group"><label>Correo electrónico</label><input type="email" name="email" value={formData.email} onChange={handleChange} required /></div>
            <div className="form-group"><label>Teléfono</label><input type="tel" name="telefono" value={formData.telefono} onChange={handleChange} /></div>
            <div className="form-group"><label>Mensaje</label><textarea name="mensaje" rows="5" value={formData.mensaje} onChange={handleChange} required></textarea></div>
            <button type="submit" className="btn-enviar">Enviar mensaje ✨</button>
          </form>
        </div>
      </div>

      <div className="mapa">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.783838231349!2d-70.648462!3d-33.437234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662c59b1c4a3b3f%3A0x8b7c9e2f8f4d4a5a!2sSantiago%2C%20Chile!5e0!3m2!1ses!2scl!4v1700000000000!5m2!1ses!2scl" width="100%" height="400" style={{ border: 0 }} allowFullScreen loading="lazy" title="Ubicación"></iframe>
      </div>

      <footer>
        <div className="footer-grid">
          <div className="footer-col"><h4>Dulce Amanecer</h4><p>Panadería artesanal desde 1995</p></div>
          <div className="footer-col"><h4>Horarios</h4><p>Lun - Vie: 7:00 - 20:00<br />Sábado: 8:00 - 18:00</p></div>
          <div className="footer-col"><h4>Contacto</h4><p>📞 +56 9 1234 5678<br />✉️ hola@dulceamanecer.cl</p></div>
        </div>
        <div className="footer-bottom"><small>&copy; 2026 Dulce Amanecer. Todos los derechos reservados.</small></div>
      </footer>
    </div>
  )
}

export default Contacto