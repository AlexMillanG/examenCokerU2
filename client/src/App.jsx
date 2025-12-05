import { useState } from 'react'
import './App.css'

function App() {
  const [nombre, setNombre] = useState('')
  const [apellido, setApellido] = useState('')
  const [respuestaApi, setRespuestaApi] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const API_BASE = import.meta.env.VITE_API_BASE
  const API_URL = import.meta.env.VITE_API_URL
  const API_PORT = import.meta.env.VITE_API_PORT
  const fullApiUrl = `${API_BASE}:${API_PORT}${API_URL}`

const tempUrl ='http://localhost:8086/api/examen'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setRespuestaApi(null)

    try {
      const response = await fetch(tempUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre,
          apellido
        })
      })

      if (!response.ok) {
        throw new Error(`Error: ${response.status}`)
      }

      const data = await response.json()
      setRespuestaApi(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <nav className="navbar">
        <h1>Alex Uriel Millan Guillen 10°B</h1>
      </nav>

      <div className="app-container">
        <h2>api</h2>

        <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="nombre">nombre</label>
          <input
            type="text"
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="apellido">apellido</label>
          <input
            type="text"
            id="apellido"
            value={apellido}
            onChange={(e) => setApellido(e.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Enviando...' : 'Enviar'}
        </button>
      </form>

      {error && (
        <div className="respuesta-container error">
          <h2>Error:</h2>
          <p>{error}</p>
        </div>
      )}

      {respuestaApi && (
        <div className="respuesta-container">
          <h2>Respuesta de la API:</h2>
          <p>{respuestaApi.data}</p>
        </div>
      )}
      </div>
    </>
  )
}

export default App
