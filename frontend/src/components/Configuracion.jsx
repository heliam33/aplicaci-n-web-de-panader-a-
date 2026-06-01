function Configuracion({ user }) {
  return (
    <div className="config-container">
      <h1>⚙️ Configuración</h1>
      <div className="config-options">
        <div className="config-option">
          <span>🔔 Notificaciones</span>
          <label className="switch">
            <input type="checkbox" />
            <span className="slider"></span>
          </label>
        </div>
        <div className="config-option">
          <span>🌙 Modo oscuro</span>
          <label className="switch">
            <input type="checkbox" />
            <span className="slider"></span>
          </label>
        </div>
      </div>
    </div>
  )
}

export default Configuracion