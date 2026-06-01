import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Carrito({ actualizarCartCount }) {
  const [items, setItems] = useState([])
  const [total, setTotal] = useState(0)

  // Cargar carrito desde localStorage
  useEffect(() => {
    const carritoGuardado = localStorage.getItem('carrito')
    if (carritoGuardado) {
      const carritoItems = JSON.parse(carritoGuardado)
      setItems(carritoItems)
      calcularTotal(carritoItems)
    }
  }, [])

  const calcularTotal = (itemsList) => {
    const nuevoTotal = itemsList.reduce((sum, item) => sum + (item.precio * item.cantidad), 0)
    setTotal(nuevoTotal)
  }

  const actualizarLocalStorage = (nuevosItems) => {
    localStorage.setItem('carrito', JSON.stringify(nuevosItems))
    const nuevoConteo = nuevosItems.reduce((sum, item) => sum + item.cantidad, 0)
    localStorage.setItem('cartCount', nuevoConteo)
    if (actualizarCartCount) actualizarCartCount()
    setItems(nuevosItems)
    calcularTotal(nuevosItems)
  }

  const actualizarCantidad = (itemId, nuevaCantidad) => {
    if (nuevaCantidad < 1) {
      eliminarItem(itemId)
      return
    }
    
    const nuevosItems = items.map(item => 
      item.id === itemId ? { ...item, cantidad: nuevaCantidad } : item
    )
    actualizarLocalStorage(nuevosItems)
  }

  const eliminarItem = (itemId) => {
    const nuevosItems = items.filter(item => item.id !== itemId)
    actualizarLocalStorage(nuevosItems)
  }

  if (items.length === 0) {
    return (
      <div className="carrito-vacio" style={{ textAlign: 'center', padding: '60px 20px' }}>
        <h2>🛍️ Tu carrito está vacío</h2>
        <p>¡Agrega productos y vuelve aquí para pagar!</p>
        <Link to="/panes" className="btn-primary" style={{ display: 'inline-block', marginTop: '20px' }}>Ver productos</Link>
      </div>
    )
  }

  return (
    <div className="carrito-container" style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
      <h1>🛒 Mi carrito</h1>
      
      <div className="carrito-items">
        {items.map(item => (
          <div key={item.id} className="carrito-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', borderBottom: '1px solid #ddd', flexWrap: 'wrap' }}>
            <div className="item-info" style={{ flex: 2 }}>
              <h4 style={{ margin: 0 }}>{item.nombre}</h4>
              <p style={{ margin: '5px 0 0', color: '#666' }}>${item.precio.toLocaleString()} c/u</p>
            </div>
            <div className="item-cantidad" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button onClick={() => actualizarCantidad(item.id, item.cantidad - 1)} style={{ width: '30px', height: '30px', borderRadius: '50%', border: '1px solid #ddd', background: '#f5f5f5', cursor: 'pointer' }}>-</button>
              <span style={{ minWidth: '30px', textAlign: 'center' }}>{item.cantidad}</span>
              <button onClick={() => actualizarCantidad(item.id, item.cantidad + 1)} style={{ width: '30px', height: '30px', borderRadius: '50%', border: '1px solid #ddd', background: '#f5f5f5', cursor: 'pointer' }}>+</button>
            </div>
            <div className="item-subtotal" style={{ minWidth: '100px', textAlign: 'right', fontWeight: 'bold' }}>
              ${(item.precio * item.cantidad).toLocaleString()}
            </div>
            <button className="item-eliminar" onClick={() => eliminarItem(item.id)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#e76f51' }}>
              🗑️
            </button>
          </div>
        ))}
      </div>
      
      <div className="carrito-total" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', padding: '20px', background: '#fff3e0', borderRadius: '12px' }}>
        <span style={{ fontSize: '18px' }}>Total:</span>
        <strong style={{ fontSize: '24px', color: '#e76f51' }}>${total.toLocaleString()}</strong>
      </div>
      
      <button className="btn-pagar" style={{ width: '100%', padding: '15px', background: '#2a9d8f', color: 'white', border: 'none', borderRadius: '8px', fontSize: '18px', cursor: 'pointer', marginTop: '20px' }}>
        Proceder al pago 💳
      </button>
    </div>
  )
}

export default Carrito