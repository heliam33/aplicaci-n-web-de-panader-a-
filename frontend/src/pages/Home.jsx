import { Link } from 'react-router-dom'

function Home({ addToCart }) {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">✨ Desde 1995 ✨</span>
          <h1>Sabores frescos para cada mañana</h1>
          <p>En Dulce Amanecer creamos pan artesanal, pasteles y bebidas deliciosas con ingredientes naturales. Descubre nuestras especialidades y disfruta una experiencia dulce y acogedora.</p>
          <div className="hero-buttons">
            <a href="#productos" className="btn-primary">Ver productos 🛒</a>
            <a href="#ofertas" className="btn-secondary">Ofertas del día 🎁</a>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">25+</span>
            <span className="stat-label">Años de experiencia</span>
          </div>
          <div className="stat">
            <span className="stat-number">50+</span>
            <span className="stat-label">Productos artesanales</span>
          </div>
          <div className="stat">
            <span className="stat-number">10k+</span>
            <span className="stat-label">Clientes felices</span>
          </div>
        </div>
      </section>

      <section id="ofertas" className="offers-section">
        <div className="section-header">
          <h2>🎯 Ofertas del día</h2>
          <p>¡Aprovecha estos descuentos especiales por tiempo limitado!</p>
        </div>
        <div className="offers-grid">
          <div className="offer-card">
            <span className="offer-tag">-20%</span>
            <div className="offer-icon">🥖</div>
            <h3>Pan de campo</h3>
            <p className="old-price">$5.990</p>
            <p className="new-price">$4.790</p>
            <button className="btn-offer" onClick={() => addToCart('Pan de campo oferta')}>Aprovechar oferta</button>
          </div>
          <div className="offer-card">
            <span className="offer-tag">-15%</span>
            <div className="offer-icon">🍰</div>
            <h3>Cheesecake</h3>
            <p className="old-price">$8.990</p>
            <p className="new-price">$7.640</p>
            <button className="btn-offer" onClick={() => addToCart('Cheesecake oferta')}>Aprovechar oferta</button>
          </div>
          <div className="offer-card">
            <span className="offer-tag">-25%</span>
            <div className="offer-icon">☕</div>
            <h3>Combo Café + Pastel</h3>
            <p className="old-price">$7.990</p>
            <p className="new-price">$5.990</p>
            <button className="btn-offer" onClick={() => addToCart('Combo Café + Pastel')}>Aprovechar oferta</button>
          </div>
        </div>
      </section>

      <section id="productos" className="section-grid">
        <article id="panes" className="card">
          <div className="card-icon">🥖</div>
          <h2>Panes Artesanales</h2>
          <p>Pan recién horneado con corteza dorada y miga suave. Perfecto para el desayuno, la merienda o cualquier momento del día.</p>
          <ul>
            <li>🍞 Pan de campo</li>
            <li>🌾 Pan integral</li>
            <li>🇮🇹 Chapata</li>
            <li>🌭 Vienesas y roles</li>
            <li>🇫🇷 Baguette</li>
          </ul>
          <Link to="/panes" className="card-link">Ver todos →</Link>
        </article>

        <article id="pasteles" className="card">
          <div className="card-icon">🎂</div>
          <h2>Pasteles</h2>
          <p>Postres artesanales preparados con cariño. Ideal para celebraciones, encuentros familiares y momentos especiales.</p>
          <ul>
            <li>🍫 Pastel de chocolate</li>
            <li>🍓 Tarta de frutas</li>
            <li>🧀 Cheesecake</li>
            <li>🍰 Delicias de crema</li>
            <li>🥕 Carrot cake</li>
          </ul>
          <Link to="/pasteles" className="card-link">Ver todos →</Link>
        </article>

        <article id="bebidas" className="card">
          <div className="card-icon">☕</div>
          <h2>Bebidas</h2>
          <p>Bebidas calientes y frías para acompañar tus productos favoritos. Desde café hasta jugos naturales.</p>
          <ul>
            <li>☕ Café espresso</li>
            <li>🥛 Café con leche</li>
            <li>🍫 Chocolate caliente</li>
            <li>🍋 Limonada natural</li>
            <li>🍊 Jugo de naranja</li>
          </ul>
          <Link to="/bebidas" className="card-link">Ver todos →</Link>
        </article>

        <article id="acerca" className="card card-highlight">
          <div className="card-icon">❤️</div>
          <h2>Acerca de nosotros</h2>
          <p>Dulce Amanecer es una panadería local dedicada a entregar calidad y sabor en cada bocado. Nuestro equipo trabaja con recetas auténticas y tradiciones familiares desde 1995.</p>
          <div className="cta-box">
            <Link to="/contacto" className="btn-pedido">📦 Haz tu pedido</Link>
            <Link to="/acerca-de" className="btn-historia">📖 Nuestra historia</Link>
          </div>
        </article>
      </section>

      <div className="pan_1">
        <h1>🥖 Pan de campo</h1>
        <div className="contenido_pan">
          <img src="https://cuk-it.com/wp-content/uploads/2021/04/pan-campo.webp" alt="Pan de campo" />
          <div className="pan-content">
            <p>El pan de campo es un pan rústico y tradicional, caracterizado por su gran tamaño, forma redonda (miche), corteza gruesa y crujiente, y una miga densa. Elaborado originalmente con harina de trigo, agua, sal y masa madre o levadura, se popularizó por su larga conservación y sabor intenso, a menudo horneado en ollas de hierro.</p>
            <div className="pan-features">
              <span>🔥 Horneado al momento</span>
              <span>🌾 Masa madre natural</span>
              <span>⭐ Favorito de la casa</span>
            </div>
            <div className="pan-price">
              <span className="price">$5.990</span>
              <button className="btn-pan" onClick={() => addToCart('Pan de campo')}>Añadir al carrito 🛒</button>
            </div>
          </div>
        </div>
      </div>

      <section className="testimonials">
        <div className="section-header">
          <h2>✨ Lo que dicen nuestros clientes</h2>
          <p>Más de 10,000 clientes satisfechos nos avalan</p>
        </div>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>
            <p>"El mejor pan que he probado en años. La chapata es espectacular y el servicio excelente."</p>
            <div className="testimonial-author">
              <strong>María González</strong>
              <span>Cliente frecuente</span>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>
            <p>"Los pasteles son deliciosos y el café es perfecto. Definitivamente mi lugar favorito."</p>
            <div className="testimonial-author">
              <strong>Carlos Rodríguez</strong>
              <span>Cliente desde 2020</span>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-stars">★★★★☆</div>
            <p>"Excelente atención y productos frescos. El pan integral es el mejor de la ciudad."</p>
            <div className="testimonial-author">
              <strong>Ana Martínez</strong>
              <span>Recomendado por amigos</span>
            </div>
          </div>
        </div>
      </section>

      <section className="newsletter">
        <div className="newsletter-content">
          <h3>📧 Recibe nuestras ofertas</h3>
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
            <div className="social-links">
              <a href="#">📘</a>
              <a href="#">📷</a>
              <a href="#">🐦</a>
            </div>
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
          <div className="footer-col">
            <h4>Enlaces rápidos</h4>
            <div className="footer-links">
              <Link to="/panes">Panes</Link>
              <Link to="/pasteles">Pasteles</Link>
              <Link to="/bebidas">Bebidas</Link>
              <Link to="/acerca-de">Acerca de</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <small>&copy; 2026 Dulce Amanecer. Todos los derechos reservados. | Hecho con 🥐 para ti</small>
        </div>
      </footer>
    </>
  )
}

export default Home