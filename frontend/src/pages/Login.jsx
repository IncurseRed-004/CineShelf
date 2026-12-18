
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../services/api'

function Login() {

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const navigate = useNavigate()

  async function handleLogin(e) {
    e.preventDefault()
    setError('')

    try {
      const response = await API.post('login/', {
        username,
        password
      })

      localStorage.setItem('token', response.data.token)

      navigate('/')

    } catch (error) {
      setError('Invalid username or password')
    }
  }

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h2>🎬 CineShelf</h2>

        <h3>Welcome Back!</h3>

        <p>Login to access your movie collection.</p>

        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>

          <div className="mb-3">
            <label className="form-label">Username</label>

            <input
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>

            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="btn btn-primary w-100">
            Login
          </button>

        </form>

        <p className="mt-4 text-center">
          Don't have an account? <Link to="/register">Register</Link>
        </p>

      </div>

    </div>
  )
}

export default Login
