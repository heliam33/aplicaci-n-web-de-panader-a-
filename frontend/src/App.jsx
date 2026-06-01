import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useAuth } from './context/AuthContext'
import Home from './pages/Home'
import Panes from './pages/Panes'
import Pasteles from './pages/Pasteles'
import Bebidas from './pages/Bebidas'
import AcercaDe from './pages/AcercaDe'
import Contacto from './pages/Contacto'
import Login from './pages/Login'
import Registro from './pages/Registro'
import Carrito from './pages/Carrito'
import Dashboard from './components/Dashboard'
import AdminDashboard from './components/AdminDashboard'

function App() {
  const [cartCount, setCartCount] = useState(0)
  const location = useLocation()
  const { user, isAuthenticated, logout } = useAuth()

  // Cargar contador del carrito desde localStorage
  useEffect(() => {
    const carritoGuardado = localStorage.getItem('carrito')
    if (carritoGuardado) {
      const items = JSON.parse(carritoGuardado)
      const totalItems = items.reduce((sum, item) => sum + item.cantidad, 0)
      setCartCount(totalItems)
    } else {
      const storedCart = localStorage.getItem('cartCount')
      if (storedCart) {
        setCartCount(parseInt(storedCart))
      }
    }
  }, [])

  // Función para actualizar el contador desde cualquier lugar
  const actualizarCartCount = () => {
    const carritoGuardado = localStorage.getItem('carrito')
    if (carritoGuardado) {
      const items = JSON.parse(carritoGuardado)
      const totalItems = items.reduce((sum, item) => sum + item.cantidad, 0)
      setCartCount(totalItems)
      localStorage.setItem('cartCount', totalItems)
    } else {
      const storedCart = localStorage.getItem('cartCount')
      setCartCount(storedCart ? parseInt(storedCart) : 0)
    }
  }

  // Función para determinar el precio según el producto
  const getProductPrice = (productName) => {
    const prices = {
      'Pan de campo': 5990,
      'Pan de campo oferta': 4790,
      'Pan integral': 6490,
      'Chapata': 4990,
      'Vienesa': 1990,
      'Cheesecake': 13490,
      'Cheesecake oferta': 7640,
      'Combo Café + Pastel': 5990,
      'Pastel de chocolate': 12990,
      'Tarta de frutas': 14990,
      'Carrot cake': 11990,
      'Delicias de crema': 10990,
      'Torta tres leches': 15990,
      'Café espresso': 2490,
      'Café con leche': 2990,
      'Capuchino': 3290,
      'Chocolate caliente': 3490,
      'Limonada natural': 2990,
      'Jugo de naranja': 2490
    }
    return prices[productName] || 5990
  }

  const addToCart = (productName, productPrice = null) => {
    const precio = productPrice || getProductPrice(productName)
    
    // Obtener carrito actual
    const carritoGuardado = localStorage.getItem('carrito')
    let carritoActual = carritoGuardado ? JSON.parse(carritoGuardado) : []
    
    // Buscar si el producto ya existe
    const existeIndex = carritoActual.findIndex(item => item.nombre === productName)
    
    if (existeIndex !== -1) {
      // Incrementar cantidad
      carritoActual[existeIndex].cantidad += 1
    } else {
      // Agregar nuevo producto con ID único
      carritoActual.push({
        id: Date.now(),
        nombre: productName,
        precio: precio,
        cantidad: 1
      })
    }
    
    // Guardar en localStorage
    localStorage.setItem('carrito', JSON.stringify(carritoActual))
    const nuevoConteo = carritoActual.reduce((sum, item) => sum + item.cantidad, 0)
    localStorage.setItem('cartCount', nuevoConteo)
    setCartCount(nuevoConteo)
    
    alert(`✨ ${productName} añadido al carrito`)
  }

  const isActive = (path) => location.pathname === path ? 'active' : ''

  return (
    <div className="page-container">
      <header className="header-top">
        <div className="brand">
          🥐 Dulce Amanecer
          <span className="brand-subtitle">Panadería Artesanal</span>
        </div>
        <nav>
          <Link to="/" className={isActive('/')}>🍞 Inicio</Link>
          <Link to="/panes" className={isActive('/panes')}>🥖 Panes</Link>
          <Link to="/pasteles" className={isActive('/pasteles')}>🎂 Pasteles</Link>
          <Link to="/bebidas" className={isActive('/bebidas')}>☕ Bebidas</Link>
          <Link to="/acerca-de" className={isActive('/acerca-de')}>📖 Acerca de</Link>
          <Link to="/contacto" className={isActive('/contacto')}>📞 Contacto</Link>
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className={isActive('/dashboard')}>👤 Mi cuenta</Link>
              {user?.es_admin && (
                <Link to="/admin" className={isActive('/admin')}>🔧 Admin</Link>
              )}
              <button onClick={logout} className="logout-btn" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '10px 24px', color: '#e76f51' }}>
                🚪 Salir
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={isActive('/login')}>🔑 Login</Link>
              <Link to="/registro" className={isActive('/registro')}>📝 Registro</Link>
            </>
          )}
        </nav>
        <Link to="/carrito" className="cart-icon" style={{ textDecoration: 'none', color: 'inherit', position: 'relative' }}>
          🛒 <span className="cart-count" style={{ background: '#e76f51', color: 'white', borderRadius: '50%', padding: '2px 8px', fontSize: '12px', marginLeft: '5px' }}>{cartCount}</span>
        </Link>
      </header>

      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        <Route path="/panes" element={<Panes addToCart={addToCart} />} />
        <Route path="/pasteles" element={<Pasteles addToCart={addToCart} />} />
        <Route path="/bebidas" element={<Bebidas addToCart={addToCart} />} />
        <Route path="/acerca-de" element={<AcercaDe />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/dashboard" element={<Dashboard actualizarCartCount={actualizarCartCount} />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/carrito" element={<Carrito actualizarCartCount={actualizarCartCount} />} />
      </Routes>
    </div>
  )
}

export default App