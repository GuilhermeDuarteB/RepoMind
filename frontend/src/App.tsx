
import { useEffect, useState } from 'react'
import './App.css'

interface HealthResponse {
  application: string
  status: string
  database: string
  timestamp: string
}

function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/health')
      .then(async (response) => {
        if (!response.ok && response.status !== 503) {
          throw new Error('Failed to connect to the API.')
        }

        return response.json()
      })
      .then((data: HealthResponse) => setHealth(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="container">
      <span className="brand">RepoMind</span>

      <h1>Build. Manage. Understand.</h1>

      <p>Project Foundation — System Status</p>

      <section className="status-card">
        <h2>System status</h2>

        {loading && <p>Connecting to the API...</p>}

        {error && <p className="error">{error}</p>}

        {health && (
          <>
            <div className="status-row">
              <span>Frontend</span>
              <strong className="success">Running</strong>
            </div>

            <div className="status-row">
              <span>Backend</span>
              <strong className="success">Connected</strong>
            </div>

            <div className="status-row">
              <span>Database</span>

              <strong className={
                health.database === 'Connected'
                  ? 'success'
                  : 'error'
              }>
                {health.database}
              </strong>
            </div>

            <div className="status-row">
              <span>System</span>
              <strong className={
                health.status === 'Healthy'
                  ? 'success'
                  : 'error'
              }>
                {health.status}
              </strong>
            </div>
          </>
        )}
      </section>
    </main>
  )
}

export default App
