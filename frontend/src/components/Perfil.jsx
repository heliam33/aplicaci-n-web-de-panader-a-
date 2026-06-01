import { useState } from 'react'
import api from '../api/config'

function Perfil({ user }) {
  const [avatar, setAvatar] = useState(null)
  const [uploading, setUploading] = useState(false)

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    
    setUploading(true)
    const formData = new FormData()
    formData.append('avatar', file)
    
    try {
      // TODO: Endpoint para subir avatar
      // await api.post('/perfil/avatar/', formData)
      alert('Foto actualizada (demo)')
    } catch (error) {
      console.error('Error subiendo avatar:', error)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="perfil-container">
      <h1>Mi perfil</h1>
      
      <div className="perfil-avatar-section">
        <div className="perfil-avatar">
          {user?.username?.charAt(0).toUpperCase()}
        </div>
        <label className="avatar-upload">
          <input type="file" accept="image/*" onChange={handleAvatarChange} disabled={uploading} />
          {uploading ? 'Subiendo...' : '📷 Cambiar foto'}
        </label>
      </div>
      
      <div className="perfil-info">
        <div className="info-row">
          <span className="info-label">👤 Nombre de usuario</span>
          <span className="info-value">{user?.username}</span>
        </div>
        <div className="info-row">
          <span className="info-label">📧 Correo electrónico</span>
          <span className="info-value">{user?.email}</span>
        </div>
        <div className="info-row">
          <span className="info-label">📞 Teléfono</span>
          <span className="info-value">{user?.telefono || 'No especificado'}</span>
        </div>
        <div className="info-row">
          <span className="info-label">📝 Biografía</span>
          <span className="info-value">{user?.bio || 'Sin biografía'}</span>
        </div>
        <div className="info-row">
          <span className="info-label">📅 Fecha de registro</span>
          <span className="info-value">{new Date(user?.date_joined).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  )
}

export default Perfil