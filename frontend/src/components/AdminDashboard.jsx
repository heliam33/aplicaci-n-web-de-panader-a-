import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import api from '../api/config'

function AdminDashboard() {
  const { user, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('estadisticas')
  const [estadisticas, setEstadisticas] = useState({ masVendidos: [], menosVendidos: [] })
  const [usuarios, setUsuarios] = useState([])
  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [formProducto, setFormProducto] = useState({ id: null, nombre: '', descripcion: '', precio: '', stock: '', imagen_url: '', categoria: 1 })
  const [editando, setEditando] = useState(false)

  useEffect(() => {
    if (!isAuthenticated || !user?.es_admin) {
      navigate('/')
      return
    }
    cargarDatos()
  }, [isAuthenticated, user, navigate])

  const cargarDatos = async () => {
    setLoading(true)
    setError(null)
    try {
      const [estadisticasRes, productosRes] = await Promise.all([
        api.get('/admin/estadisticas/').catch(err => ({ data: { masVendidos: [], menosVendidos: [] } })),
        api.get('/admin/productos/').catch(err => ({ data: [] }))
      ])
      
      setEstadisticas(estadisticasRes.data)
      setProductos(productosRes.data)
      
      // Cargar usuarios también
      try {
        const usuariosRes = await api.get('/admin/dashboard/')
        setUsuarios(usuariosRes.data.usuarios || [])
      } catch (err) {
        console.error('Error cargando usuarios:', err)
        setUsuarios([])
      }
    } catch (error) {
      console.error('Error general:', error)
      setError('Error al cargar los datos. Asegúrate de estar logueado como administrador.')
    } finally {
      setLoading(false)
    }
  }

  const toggleUsuario = async (userId, isActive) => {
    if (window.confirm(`¿${isActive ? 'Inhabilitar' : 'Habilitar'} este usuario?`)) {
      try {
        await api.patch(`/admin/usuarios/${userId}/toggle/`)
        cargarDatos()
      } catch (error) {
        alert('Error al cambiar estado del usuario')
      }
    }
  }

  const eliminarUsuario = async (userId) => {
    if (window.confirm('¿Eliminar permanentemente este usuario?')) {
      try {
        await api.delete(`/admin/usuarios/${userId}/eliminar/`)
        cargarDatos()
      } catch (error) {
        alert('Error al eliminar usuario')
      }
    }
  }

  const guardarProducto = async (e) => {
    e.preventDefault()
    try {
      const productoData = {
        nombre: formProducto.nombre,
        descripcion: formProducto.descripcion || 'Delicioso producto artesanal',
        precio: parseFloat(formProducto.precio),
        stock: parseInt(formProducto.stock),
        imagen_url: formProducto.imagen_url || '',
        categoria: formProducto.categoria || 1,
        disponible: true
      }
      
      if (editando) {
        await api.put(`/admin/productos/${formProducto.id}/actualizar/`, productoData)
      } else {
        await api.post('/admin/productos/crear/', productoData)
      }
      setFormProducto({ id: null, nombre: '', descripcion: '', precio: '', stock: '', imagen_url: '', categoria: 1 })
      setEditando(false)
      cargarDatos()
    } catch (error) {
      console.error('Error al guardar producto:', error)
      alert('Error al guardar producto: ' + (error.response?.data?.message || error.message))
    }
  }

  const eliminarProducto = async (id) => {
    if (window.confirm('¿Eliminar este producto?')) {
      try {
        await api.delete(`/admin/productos/${id}/eliminar/`)
        cargarDatos()
      } catch (error) {
        alert('Error al eliminar producto')
      }
    }
  }

  const editarProducto = (producto) => {
    setFormProducto({
      id: producto.id,
      nombre: producto.nombre,
      descripcion: producto.descripcion || '',
      precio: producto.precio,
      stock: producto.stock,
      imagen_url: producto.imagen_url || '',
      categoria: producto.categoria || 1
    })
    setEditando(true)
  }

  if (loading) {
    return (
      <div className="registro-container">
        <div className="registro-card">
          <p>Cargando panel de administración...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="registro-container">
        <div className="registro-card">
          <p style={{ color: 'red' }}>❌ {error}</p>
          <button onClick={() => navigate('/')} style={{ marginTop: '20px', padding: '10px 20px', cursor: 'pointer' }}>
            Volver al inicio
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="page-container" style={{ padding: '20px' }}>
      <div className="admin-header" style={{ marginBottom: '30px' }}>
        <h1>🔧 Panel de Administración</h1>
        <h2>Bienvenido, {user?.username}</h2>
        
        <div className="admin-tabs" style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <button 
            onClick={() => setActiveTab('estadisticas')} 
            style={{ 
              padding: '10px 20px', 
              background: activeTab === 'estadisticas' ? '#e9c46a' : '#f4a261', 
              border: 'none', 
              borderRadius: '8px', 
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            📊 Estadísticas
          </button>
          <button 
            onClick={() => setActiveTab('usuarios')} 
            style={{ 
              padding: '10px 20px', 
              background: activeTab === 'usuarios' ? '#e9c46a' : '#f4a261', 
              border: 'none', 
              borderRadius: '8px', 
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            👥 Usuarios ({usuarios.length})
          </button>
          <button 
            onClick={() => setActiveTab('productos')} 
            style={{ 
              padding: '10px 20px', 
              background: activeTab === 'productos' ? '#e9c46a' : '#f4a261', 
              border: 'none', 
              borderRadius: '8px', 
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            🥖 Productos ({productos.length})
          </button>
        </div>
      </div>

      {/* TAB ESTADÍSTICAS */}
      {activeTab === 'estadisticas' && (
        <div className="admin-estadisticas">
          <h2>📊 Productos más vendidos</h2>
          {estadisticas.masVendidos?.length === 0 ? (
            <p>Aún no hay ventas registradas. Los productos aparecerán aquí cuando los clientes realicen pedidos.</p>
          ) : (
            estadisticas.masVendidos.map((p, idx) => (
              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #ddd' }}>
                <span>🥇 {idx+1}. {p.nombre}</span>
                <span style={{ fontWeight: 'bold' }}>{p.total_vendidos} vendidos</span>
              </div>
            ))
          )}

          <h2 style={{ marginTop: '30px' }}>📉 Productos menos vendidos</h2>
          {estadisticas.menosVendidos?.length === 0 ? (
            <p>Todos los productos tienen ventas o aún no hay ventas registradas.</p>
          ) : (
            estadisticas.menosVendidos.map((p, idx) => (
              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #ddd' }}>
                <span>⚠️ {idx+1}. {p.nombre}</span>
                <span>{p.total_vendidos} vendidos</span>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB USUARIOS */}
      {activeTab === 'usuarios' && (
        <div className="admin-usuarios">
          <h2>👥 Usuarios registrados</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr><th style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid #e9c46a' }}>ID</th>
                  <th style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid #e9c46a' }}>Usuario</th>
                  <th style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid #e9c46a' }}>Email</th>
                  <th style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid #e9c46a' }}>Estado</th>
                  <th style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid #e9c46a' }}>Admin</th>
                  <th style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid #e9c46a' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((u) => (
                  <tr key={u.id}>
                    <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>{u.id}</td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>{u.username}</td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>{u.email}</td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>
                      <span style={{ color: u.is_active ? 'green' : 'red' }}>{u.is_active ? 'Activo' : 'Inactivo'}</span>
                    </td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>{u.es_admin ? '✅ Sí' : '❌ No'}</td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>
                      <button
                        onClick={() => toggleUsuario(u.id, u.is_active)}
                        style={{
                          background: u.is_active ? '#e76f51' : '#2a9d8f',
                          color: 'white',
                          border: 'none',
                          padding: '5px 10px',
                          borderRadius: '20px',
                          cursor: 'pointer',
                          marginRight: '5px'
                        }}
                      >
                        {u.is_active ? 'Inhabilitar' : 'Habilitar'}
                      </button>
                      {!u.es_admin && (
                        <button
                          onClick={() => eliminarUsuario(u.id)}
                          style={{
                            background: '#e63946',
                            color: 'white',
                            border: 'none',
                            padding: '5px 10px',
                            borderRadius: '20px',
                            cursor: 'pointer'
                          }}
                        >
                          🗑️ Eliminar
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB PRODUCTOS (CRUD) */}
      {activeTab === 'productos' && (
        <div className="admin-productos">
          <h2>🥖 {editando ? 'Editar producto' : 'Agregar producto'}</h2>
          
          <form onSubmit={guardarProducto} style={{ marginBottom: '30px', display: 'grid', gap: '10px', gridTemplateColumns: 'repeat(auto-fill, minmax(200px,1fr))' }}>
            <input 
              type="text" 
              placeholder="Nombre" 
              value={formProducto.nombre} 
              onChange={e => setFormProducto({...formProducto, nombre: e.target.value})} 
              required 
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }} 
            />
            <input 
              type="text" 
              placeholder="Descripción" 
              value={formProducto.descripcion} 
              onChange={e => setFormProducto({...formProducto, descripcion: e.target.value})} 
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }} 
            />
            <input 
              type="number" 
              placeholder="Precio" 
              value={formProducto.precio} 
              onChange={e => setFormProducto({...formProducto, precio: e.target.value})} 
              required 
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }} 
            />
            <input 
              type="number" 
              placeholder="Stock" 
              value={formProducto.stock} 
              onChange={e => setFormProducto({...formProducto, stock: e.target.value})} 
              required 
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }} 
            />
            <input 
              type="text" 
              placeholder="Imagen URL" 
              value={formProducto.imagen_url} 
              onChange={e => setFormProducto({...formProducto, imagen_url: e.target.value})} 
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }} 
            />
            <button type="submit" style={{ background: '#2a9d8f', color: 'white', border: 'none', padding: '10px', borderRadius: '8px', cursor: 'pointer' }}>
              {editando ? 'Actualizar' : 'Crear'}
            </button>
            {editando && (
              <button type="button" onClick={() => { setEditando(false); setFormProducto({ id: null, nombre: '', descripcion: '', precio: '', stock: '', imagen_url: '', categoria: 1 }) }} style={{ background: '#e76f51', color: 'white', border: 'none', padding: '10px', borderRadius: '8px', cursor: 'pointer' }}>
                Cancelar
              </button>
            )}
          </form>

          <h3>📋 Lista de productos</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr><th style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid #e9c46a' }}>ID</th>
                  <th style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid #e9c46a' }}>Nombre</th>
                  <th style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid #e9c46a' }}>Precio</th>
                  <th style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid #e9c46a' }}>Stock</th>
                  <th style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid #e9c46a' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((p) => (
                  <tr key={p.id}>
                    <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>{p.id}</td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>{p.nombre}</td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>${parseFloat(p.precio).toLocaleString()}</td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #ddd', color: p.stock < 5 ? 'red' : 'green' }}>{p.stock}</td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>
                      <button onClick={() => editarProducto(p)} style={{ background: '#e9c46a', border: 'none', padding: '5px 10px', borderRadius: '20px', cursor: 'pointer', marginRight: '5px' }}>✏️ Editar</button>
                      <button onClick={() => eliminarProducto(p.id)} style={{ background: '#e63946', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '20px', cursor: 'pointer' }}>🗑️ Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminDashboard