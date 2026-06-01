function AcercaDe() {
  return (
    <div className="page-container">
      <section className="acerca-hero">
        <h1>📖 Nuestra historia</h1>
        <p>Más de 25 años endulzando las mañanas de nuestra comunidad</p>
      </section>

      <div className="pan_1">
        <h1>✨ Un sueño que comenzó en 1995</h1>
        <div className="contenido_pan">
          <img src="https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=600" alt="Panadería tradicional" />
          <div className="pan-info">
            <p>Todo comenzó en un pequeño horno de leña en el barrio, cuando Doña María decidió compartir sus recetas familiares con la comunidad. Lo que empezó como un sueño, hoy es una tradición que endulza las mañanas de miles de personas.</p>
            <p>En Dulce Amanecer, cada producto está elaborado con amor, dedicación y los mejores ingredientes naturales. Nuestras recetas han pasado de generación en generación, manteniendo vivo el sabor auténtico de la panadería artesanal.</p>
            <div className="pan-features">
              <span>🎂 25+ años de experiencia</span>
              <span>🥖 Recetas familiares</span>
              <span>❤️ Hecho con amor</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mision-vision">
        <div className="mv-card">
          <div className="mv-icon">🎯</div>
          <h3>Misión</h3>
          <p>Elaborar productos de panadería y pastelería de la más alta calidad, utilizando ingredientes naturales y recetas tradicionales, para deleitar a nuestros clientes y contribuir a su bienestar.</p>
        </div>
        <div className="mv-card">
          <div className="mv-icon">🌟</div>
          <h3>Visión</h3>
          <p>Ser la panadería artesanal más reconocida y querida de la región, manteniendo nuestra esencia familiar y expandiendo nuestra pasión por el buen pan a más hogares.</p>
        </div>
      </div>

      <div className="section-header">
        <h2>💎 Nuestros valores</h2>
        <p>Los principios que guían nuestro trabajo diario</p>
      </div>
      <div className="valores-grid">
        <div className="valor-item"><div className="valor-icon">🤝</div><h4>Calidad</h4><p>Solo los mejores ingredientes para nuestros productos</p></div>
        <div className="valor-item"><div className="valor-icon">❤️</div><h4>Pasión</h4><p>Amor por lo que hacemos en cada horneada</p></div>
        <div className="valor-item"><div className="valor-icon">🌱</div><h4>Sostenibilidad</h4><p>Compromiso con el medio ambiente y lo local</p></div>
        <div className="valor-item"><div className="valor-icon">👨‍👩‍👧‍👦</div><h4>Familia</h4><p>Tratamos a cada cliente como parte de nuestra familia</p></div>
      </div>

      <div className="section-header">
        <h2>👨‍🍳 Nuestro equipo</h2>
        <p>Los talentosos panaderos que hacen posible la magia</p>
      </div>
      <div className="equipo-grid">
        {/* María González - Fundadora */}
        <div className="miembro-card">
          <div className="miembro-avatar">
            <img 
              src="https://randomuser.me/api/portraits/women/68.jpg" 
              alt="María González" 
              className="avatar-img"
            />
          </div>
          <h4>María González</h4>
          <p>Fundadora y Maestra Panadera</p>
          <small>25 años de experiencia</small>
        </div>

        {/* Carlos Ruiz - Pastelero Principal */}
        <div className="miembro-card">
          <div className="miembro-avatar">
            <img 
              src="https://randomuser.me/api/portraits/men/32.jpg" 
              alt="Carlos Ruiz" 
              className="avatar-img"
            />
          </div>
          <h4>Carlos Ruiz</h4>
          <p>Pastelero Principal</p>
          <small>15 años de experiencia</small>
        </div>

        {/* Ana Méndez - Especialista en Panes */}
        <div className="miembro-card">
          <div className="miembro-avatar">
            <img 
              src="https://randomuser.me/api/portraits/women/45.jpg" 
              alt="Ana Méndez" 
              className="avatar-img"
            />
          </div>
          <h4>Ana Méndez</h4>
          <p>Especialista en Panes</p>
          <small>10 años de experiencia</small>
        </div>
      </div>

      <section className="newsletter">
        <div className="newsletter-content">
          <h3>📧 Recibe nuestras novedades</h3>
          <p>Suscríbete y recibe un 10% de descuento en tu primera compra</p>
          <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); alert('¡Gracias por suscribirte!'); }}>
            <input type="email" placeholder="Tu correo electrónico" required />
            <button type="submit">Suscribirme</button>
          </form>
        </div>
      </section>

      <footer>
        <div className="footer-grid">
          <div className="footer-col">
            <h4>Dulce Amanecer</h4>
            <p>Panadería artesanal desde 1995, elaborando productos con amor y tradición.</p>
            <div className="social-links"><a href="#">📘</a><a href="#">📷</a><a href="#">🐦</a></div>
          </div>
          <div className="footer-col">
            <h4>Horarios</h4>
            <p>Lun - Vie: 7:00 - 20:00</p>
            <p>Sábado: 8:00 - 18:00</p>
            <p>Domingo: 9:00 - 14:00</p>
          </div>
          <div className="footer-col">
            <h4>Contacto</h4>
            <p>📞 +56 9 1234 5678</p>
            <p>✉️ hola@dulceamanecer.cl</p>
            <p>📍 Calle Dulce Amanecer 123</p>
          </div>
        </div>
        <div className="footer-bottom">
          <small>&copy; 2026 Dulce Amanecer. Todos los derechos reservados. | Hecho con 🥐 para ti</small>
        </div>
      </footer>
    </div>
  )
}

export default AcercaDe