import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Registro() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    telefono: '',
    bio: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const togglePassword = () => {
    setShowPassword(!showPassword)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const result = await register(formData)
    
    if (result.success) {
      // Obtener el usuario del localStorage después del registro
      const user = JSON.parse(localStorage.getItem('user') || '{}')
      
      // Redirigir según el tipo de usuario
      if (user.es_admin) {
        navigate('/admin')
      } else {
        navigate('/dashboard')
      }
    } else {
      if (typeof result.error === 'object') {
        const errores = Object.values(result.error).flat()
        setError(errores.join(', '))
      } else {
        setError(result.error)
      }
    }
    setLoading(false)
  }

  return (
    <div className="registro-container">
      <div className="registro-card">
        <h2>Crear cuenta</h2>
        <p className="registro-subtitle">Únete a Dulce Amanecer</p>
        
        {error && <div className="alert-error">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre de usuario *</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              placeholder="Ej: juanperez"
            />
          </div>
          
          <div className="form-group">
            <label>Correo electrónico *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="tu@email.com"
            />
          </div>
          
          <div className="form-group password-group">
            <label>Contraseña *</label>
            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Mínimo 8 caracteres"
              />
              <button 
                type="button"
                className="password-toggle"
                onClick={togglePassword}
              >
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
          </div>
          
          <div className="form-group">
            <label>Teléfono</label>
            <input
              type="tel"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
              placeholder="Opcional"
            />
          </div>
          
          <div className="form-group">
            <label>Biografía</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows="3"
              placeholder="Cuéntanos algo sobre ti"
            ></textarea>
          </div>
          
          <button type="submit" className="btn-registro" disabled={loading}>
            {loading ? 'Registrando...' : 'Registrarse'}
          </button>
        </form>
        
        <p className="login-link">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </div>
    </div>
  )
}

export default Registro