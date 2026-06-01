function HistorialCompras({ pedidos }) {
  if (pedidos.length === 0) {
    return (
      <div className="historial-vacio">
        <p>📦 Aún no has realizado ningún pedido</p>
        <p>¡Explora nuestros productos y haz tu primera compra!</p>
      </div>
    )
  }

  return (
    <div className="historial-container">
      <h1>📦 Mis pedidos</h1>
      <div className="pedidos-lista">
        {pedidos.map(pedido => (
          <div key={pedido.id} className="pedido-card">
            <div className="pedido-header">
              <span>Pedido #{pedido.id}</span>
              <span>{new Date(pedido.fecha).toLocaleDateString()}</span>
            </div>
            <div className="pedido-total">Total: ${pedido.total.toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default HistorialCompras