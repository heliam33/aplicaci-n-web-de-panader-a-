import { Link } from 'react-router-dom'

function Pasteles({ addToCart }) {
  const pasteles = [
    { nombre: "Pastel de chocolate", precio: 12990, img: "https://assets.tmecosys.com/image/upload/t_web_rdp_recipe_584x480/img/recipe/ras/Assets/5054EE1D-15EE-412C-8AA1-72A4DA244E34/Derivates/90ADA8E1-6472-4BC8-9846-E06D88BE4211.jpg", desc: "Delicioso bizcocho de chocolate con cobertura de ganache" },
    { nombre: "Tarta de frutas", precio: 14990, img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600", desc: "Base crujiente, crema pastelera y frutas frescas" },
    { nombre: "Cheesecake", precio: 13490, img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600", desc: "Crema de queso suave sobre base de galleta" },
    { nombre: "Carrot cake", precio: 11990, img: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600", desc: "Bizcocho de zanahoria con nueces y crema de queso" },
    { nombre: "Delicias de crema", precio: 10990, img: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600", desc: "Capas de bizcocho suave con crema pastelera" },
    { nombre: "Torta tres leches", precio: 15990, img: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600", desc: "Esponjoso bizcocho bañado en tres leches" }
  ]

  return (
    <div className="page-container">
      <section className="panes-hero">
        <h1>🎂 Nuestros pasteles artesanales</h1>
        <p>Elaborados con los mejores ingredientes y mucho amor</p>
      </section>

      <div className="pasteles-grid">
        {pasteles.map((pastel, index) => (
          <div className="pastel-card" key={index}>
            <img src={pastel.img} alt={pastel.nombre} className="pastel-img" />
            <div className="pastel-info">
              <h3>{pastel.nombre}</h3>
              <p>{pastel.desc}</p>
              <div className="pastel-precio">${pastel.precio.toLocaleString()}</div>
              <button className="add-to-cart" onClick={() => addToCart(pastel.nombre)}>Añadir al carrito 🛒</button>
            </div>
          </div>
        ))}
      </div>

      <section className="newsletter">
        <div className="newsletter-content">
          <h3>🎂 ¿Buscas un pastel personalizado?</h3>
          <p>Contáctanos para cotizar pasteles para eventos especiales</p>
          <Link to="/contacto" className="btn-primary">Solicitar cotización</Link>
        </div>
      </section>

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
            <p>Domingo: 9:00 - 14:00</p>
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

export default Pasteles