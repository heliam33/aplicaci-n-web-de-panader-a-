import axios from 'axios'

const API_URL = 'http://127.0.0.1:8000/api/usuarios'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Interceptor para agregar el token automáticamente
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token')
    console.log('🔑 Token en interceptor:', token ? `${token.substring(0, 20)}...` : 'NO EXISTE')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
      console.log('✅ Header Authorization:', config.headers.Authorization)
    } else {
      console.warn('⚠️ No hay token en localStorage para:', config.url)
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Interceptor para manejar errores 401 (token expirado)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true
      const refreshToken = localStorage.getItem('refresh_token')
      if (refreshToken) {
        try {
          const response = await axios.post('http://127.0.0.1:8000/api/usuarios/refresh/', {
            refresh: refreshToken
          })
          const { access } = response.data
          localStorage.setItem('access_token', access)
          originalRequest.headers.Authorization = `Bearer ${access}`
          return api(originalRequest)
        } catch (err) {
          console.error('Error refrescando token:', err)
          localStorage.removeItem('access_token')
          localStorage.removeItem('refresh_token')
          window.location.href = '/login'
        }
      }
    }
    return Promise.reject(error)
  }
)

export default api