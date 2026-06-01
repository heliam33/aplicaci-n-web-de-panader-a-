import { Link } from 'react-router-dom'

function Panes({ addToCart }) {
  return (
    <div className="page-container">
      <section className="panes-hero">
        <h1>Nuestra selección de panes 🥖</h1>
        <p>Descubre la tradición y el sabor en cada uno de nuestros panes artesanales, elaborados diariamente con ingredientes de primera calidad.</p>
      </section>

      <div className="panes-benefits">
        <div className="benefit">
          <span>🌾</span>
          <h4>Ingredientes naturales</h4>
          <p>Sin conservantes ni aditivos artificiales</p>
        </div>
        <div className="benefit">
          <span>⏰</span>
          <h4>Horneado al momento</h4>
          <p>Frescura garantizada cada día</p>
        </div>
        <div className="benefit">
          <span>👨‍🍳</span>
          <h4>Recetas tradicionales</h4>
          <p>Más de 25 años de experiencia</p>
        </div>
      </div>

      <div className="pan_1">
        <div className="pan-header">
          <h1>🇪🇸 Pan de campo</h1>
          <span className="pan-badge">⭐ Más vendido</span>
        </div>
        <div className="contenido_pan">
          <img src="https://cuk-it.com/wp-content/uploads/2021/04/pan-campo.webp" alt="Pan de campo" />
          <div className="pan-info">
            <p>El pan de campo es un pan rústico y tradicional, caracterizado por su gran tamaño, forma redonda (miche), corteza gruesa y crujiente, y una miga densa. Elaborado originalmente con harina de trigo, agua, sal y masa madre o levadura, se popularizó por su larga conservación y sabor intenso, a menudo horneado en ollas de hierro.</p>
            <div className="pan-details">
              <div className="detail"><span>🔥</span> Horneado en horno de piedra</div>
              <div className="detail"><span>⏱️</span> Proceso de fermentación: 24 horas</div>
              <div className="detail"><span>📦</span> Peso: 500g</div>
            </div>
            <div className="pan-price-box">
              <span className="price">$5.990</span>
              <button className="add-to-cart" onClick={() => addToCart('Pan de campo')}>Añadir al carrito 🛒</button>
            </div>
          </div>
        </div>
      </div>

      <div className="pan_2">
        <div className="pan-header">
          <h2>🌾 Pan integral</h2>
          <span className="pan-badge">💪 Saludable</span>
        </div>
        <div className="contenido_pan_2">
          <img src="https://www.infobae.com/resizer/v2/PK77XOCX4ZAVFI5AUF3DZRBJNY.jpg?auth=76e68dbb00155c439af1eac05a63dda69fdeef55b11e7a7a33353066e2844d20&smart=true&width=1024&height=512&quality=85" alt="Pan integral" />
          <div className="pan-info">
            <p>El pan integral es un alimento elaborado con harina de grano entero (salvado, germen y endospermo), rico en fibra, vitaminas (especialmente complejo B) y minerales como hierro y magnesio. Ofrece mayor saciedad, mejora la salud digestiva y ayuda a evitar picos de glucemia, siendo una opción más nutritiva que el pan blanco refinado.</p>
            <div className="pan-details">
              <div className="detail"><span>🌾</span> 100% harina integral</div>
              <div className="detail"><span>💪</span> Alto en fibra</div>
              <div className="detail"><span>📦</span> Peso: 450g</div>
            </div>
            <div className="pan-price-box">
              <span className="price">$6.490</span>
              <button className="add-to-cart" onClick={() => addToCart('Pan integral')}>Añadir al carrito 🛒</button>
            </div>
          </div>
        </div>
      </div>

      <div className="pan_3">
        <div className="pan-header">
          <h2>🇮🇹 Chapata (Ciabatta)</h2>
          <span className="pan-badge">✨ Crujiente</span>
        </div>
        <div className="contenido_pan_3">
          <img src="https://editorialtelevisa.brightspotcdn.com/dims4/default/965dd1f/2147483647/strip/true/crop/1195x672+3+0/resize/1440x810!/quality/90/?url=https%3A%2F%2Fk2-prod-editorial-televisa.s3.us-east-1.amazonaws.com%2Fbrightspot%2F0f%2F32%2F18c73dfb4154b2d737ddc65e2e9d%2Fchapatas-receta-facil-y-rapida.jpg" alt="Chapata" />
          <div className="pan-info">
            <p>La chapata (o ciabatta en italiano) es un pan rústico de origen italiano creado en 1982 en Adria, Venecia. Se caracteriza por su corteza crujiente, miga esponjosa con grandes alvéolos (agujeros), alta hidratación (75-80%) y forma aplanada, similar a una zapatilla (de ahí su nombre).</p>
            <div className="pan-details">
              <div className="detail"><span>💧</span> Alta hidratación</div>
              <div className="detail"><span>🇮🇹</span> Receta original italiana</div>
              <div className="detail"><span>📦</span> Peso: 350g</div>
            </div>
            <div className="pan-price-box">
              <span className="price">$4.990</span>
              <button className="add-to-cart" onClick={() => addToCart('Chapata')}>Añadir al carrito 🛒</button>
            </div>
          </div>
        </div>
      </div>

      <div className="pan_4">
        <div className="pan-header">
          <h2>🌭 Vienesas y roles</h2>
          <span className="pan-badge">🎉 Party</span>
        </div>
        <div className="contenido_pan_4">
          <img src="https://assets-us-01.kc-usercontent.com/3b1720e5-a9aa-0088-f165-1043ab81f774/057f50f6-1e69-4ac6-802c-596fbd37eb60/Sausage-Snack-Rolls_A_Web-Full.jpg?w=1280&auto=format" alt="Vienesas y roles" />
          <div className="pan-info">
            <p>Los rollitos de salchicha (también conocidos como pigs in a blanket o salchichas en masita) son un aperitivo popular, versátil y fácil de preparar, ideal para fiestas, cumpleaños o meriendas. Nuestra masa es suave y esponjosa, envuelve una salchicha de primera calidad.</p>
            <div className="pan-details">
              <div className="detail"><span>🎉</span> Perfectos para fiestas</div>
              <div className="detail"><span>🔥</span> Dorados al punto exacto</div>
              <div className="detail"><span>📦</span> Unidad: $1.990 | Pack 6: $10.990</div>
            </div>
            <div className="pan-price-box">
              <span className="price">$1.990 c/u</span>
              <button className="add-to-cart" onClick={() => addToCart('Vienesa')}>Añadir al carrito 🛒</button>
            </div>
          </div>
        </div>
      </div>

      <div className="more-varieties">
        <h2>✨ Otras variedades que te encantarán</h2>
        <div className="varieties-grid">
          <div className="variety-item">🥖 Baguette francesa</div>
          <div className="variety-item">🍞 Pan de centeno</div>
          <div className="variety-item">🌽 Pan de maíz</div>
          <div className="variety-item">🧄 Pan de ajo</div>
          <div className="variety-item">🍞 Pan de leche</div>
          <div className="variety-item">🥨 Pretzels artesanales</div>
        </div>
      </div>

      <div className="delivery-info">
        <div className="delivery-item">
          <span>🚚</span>
          <div>
            <h4>Envíos a domicilio</h4>
            <p>Entregas en menos de 60 minutos</p>
          </div>
        </div>
        <div className="delivery-item">
          <span>💳</span>
          <div>
            <h4>Pago seguro</h4>
            <p>Todas las tarjetas y transferencias</p>
          </div>
        </div>
        <div className="delivery-item">
          <span>✨</span>
          <div>
            <h4>Calidad garantizada</h4>
            <p>Productos frescos o te devolvemos tu dinero</p>
          </div>
        </div>
      </div>

      <footer className="footer_panes">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>🥐 Dulce Amanecer</h3>
            <p>Más de 25 años endulzando tus mañanas</p>
          </div>
          <div className="footer-contact">
            <p>📞 +56 9 1234 5678</p>
            <p>✉️ panes@dulceamanecer.cl</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Dulce Amanecer - Panadería Artesanal | Todos los derechos reservados</p>
          <p>Hecho con 🥖 y mucho amor</p>
        </div>
      </footer>
    </div>
  )
}

export default Panes