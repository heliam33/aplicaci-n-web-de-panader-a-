// components/Dashboard.jsx (REEMPLAZAR)
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/config'
import Perfil from '../components/Perfil'
import Configuracion from '../components/Configuracion'

function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('carrito')
  const [carrito, setCarrito] = useState(null)
  const [pedidos, setPedidos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
    cargarDatos()
  }, [user, navigate])

  const cargarDatos = async () => {
    setLoading(true)
    try {
      const carritoRes = await api.get('/carrito/')
      setCarrito(carritoRes.data)
    } catch (error) {
      console.error('Error cargando datos:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const menuItems = [
    { id: 'carrito', icon: '🛒', label: 'Mi carrito', count: carrito?.items?.length || 0 },
    { id: 'pedidos', icon: '📦', label: 'Mis pedidos' },
    { id: 'perfil', icon: '👤', label: 'Mi perfil' },
    { id: 'config', icon: '⚙️', label: 'Configuración' },
  ]

  if (loading) {
    return <div className="dashboard-loading">Cargando...</div>
  }

  return (
    <div className="dashboard-container">
      <aside className="dashboard-sidebar">
        <div className="sidebar-user">
          <div className="user-avatar">{user?.username?.charAt(0).toUpperCase() || 'U'}</div>
          <h3>{user?.username}</h3>
          <p>{user?.email}</p>
        </div>
        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <button key={item.id} className={`sidebar-item ${activeTab === item.id ? 'active' : ''}`} onClick={() => setActiveTab(item.id)}>
              <span className="item-icon">{item.icon}</span>
              <span className="item-label">{item.label}</span>
              {item.count > 0 && <span className="item-badge">{item.count}</span>}
            </button>
          ))}
        </nav>
        <button onClick={handleLogout} className="sidebar-logout">🚪 Cerrar sesión</button>
      </aside>

      <main className="dashboard-main">
        {activeTab === 'carrito' && <CarritoView carrito={carrito} onUpdate={cargarDatos} />}
        {activeTab === 'pedidos' && <HistorialCompras pedidos={pedidos} />}
        {activeTab === 'perfil' && <Perfil user={user} />}
        {activeTab === 'config' && <Configuracion user={user} />}
      </main>
    </div>
  )
}

export default Dashboard