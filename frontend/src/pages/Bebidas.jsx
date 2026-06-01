import { Link } from 'react-router-dom'

function Bebidas({ addToCart }) {
  const bebidas = [
    { nombre: "Café espresso", precio: 2490, img: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600", desc: "Café 100% arábica, tostado artesanalmente" },
    { nombre: "Café con leche", precio: 2990, img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600", desc: "Espresso suave con leche vaporizada" },
    { nombre: "Capuchino", precio: 3290, img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600", desc: "Espresso, leche cremosa y abundante espuma" },
    { nombre: "Chocolate caliente", precio: 3490, img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600", desc: "Cacao puro con leche, coronado con malvaviscos" },
    { nombre: "Limonada natural", precio: 2990, img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600", desc: "Jugo natural de limón con hierbabuena" },
    { nombre: "Jugo de naranja", precio: 2490, img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600", desc: "Jugo exprimido al momento" }
  ]

  return (
    <div className="page-container">
      <section className="panes-hero">
        <h1>☕ Nuestras bebidas</h1>
        <p>La compañía perfecta para nuestros productos artesanales</p>
      </section>

      <div className="bebidas-grid">
        {bebidas.map((bebida, index) => (
          <div className="bebida-card" key={index}>
            <img src={bebida.img} alt={bebida.nombre} className="bebida-img" />
            <div className="bebida-info">
              <h3>{bebida.nombre}</h3>
              <p>{bebida.desc}</p>
              <div className="bebida-precio">${bebida.precio.toLocaleString()}</div>
              <button className="add-to-cart" onClick={() => addToCart(bebida.nombre)}>Añadir al carrito 🛒</button>
            </div>
          </div>
        ))}
      </div>

      <div className="delivery-info">
        <div className="delivery-item">
          <span>🚚</span>
          <div><h4>Envíos a domicilio</h4><p>Entregas en menos de 60 minutos</p></div>
        </div>
        <div className="delivery-item">
          <span>💳</span>
          <div><h4>Pago seguro</h4><p>Todas las tarjetas y transferencias</p></div>
        </div>
        <div className="delivery-item">
          <span>✨</span>
          <div><h4>Calidad garantizada</h4><p>Ingredientes frescos y naturales</p></div>
        </div>
      </div>

      <footer>
        <div className="footer-grid">
          <div className="footer-col">
            <h4>Dulce Amanecer</h4>
            <p>Panadería artesanal desde 1995</p>
          </div>
          <div className="footer-col">
            <h4>Horarios</h4>
            <p>Lun - Vie: 7:00 - 20:00</p>
            <p>Sábado: 8:00 - 18:00</p>
          </div>
          <div className="footer-col">
            <h4>Contacto</h4>
            <p>📞 +56 9 1234 5678</p>
            <p>✉️ hola@dulceamanecer.cl</p>
          </div>
        </div>
        <div className="footer-bottom">
          <small>&copy; 2026 Dulce Amanecer. Todos los derechos reservados.</small>
        </div>
      </footer>
    </div>
  )
}

export default Bebidas