import { useState } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'https://api.ping.51.77.223.61.nip.io'

function App() {
  const [responseTime, setResponseTime] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handlePing = async () => {
    setLoading(true)
    setError(null)
    const start = performance.now()

    try {
      const response = await fetch(`${API_URL}/ping`)
      if (!response.ok) throw new Error('API error')
      await response.json()
      const end = performance.now()
      setResponseTime(Math.round(end - start))
    } catch (err) {
      setError('Failed to reach API')
      setResponseTime(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>Ping</h1>

      <button onClick={handlePing} disabled={loading} className="ping-button">
        {loading ? 'Pinging...' : 'Ping'}
      </button>

      {responseTime !== null && (
        <div className="result success">
          Response time: <strong>{responseTime}ms</strong>
        </div>
      )}

      {error && (
        <div className="result error">
          {error}
        </div>
      )}
    </div>
  )
}

export default App
