
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../services/api'

function Register() {

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const navigate = useNavigate()

  async function handleRegister(e) {
    e.preventDefault()
    setError('')

    try {
      const response = await API.post('register/', {
        username,
        email,
        password
      })

      localStorage.setItem('token', response.data.token)

      navigate('/')

    } catch (error) {
      const errors = error.response?.data

      if (errors) {
        setError(JSON.stringify(errors))
      } else {
        setError('Something went wrong. Please try again.')
      }
    }
  }

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h2>🎬 CineShelf</h2>

        <h3>Create Account</h3>

        <p>Join CineShelf and organize your movies.</p>

        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister}>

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
            <label className="form-label">Email</label>

            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
            Create Account
          </button>

        </form>

        <p className="mt-4 text-center">
          Already have an account? <Link to="/login">Login</Link>
        </p>

      </div>

    </div>
  )
}

export default Register
