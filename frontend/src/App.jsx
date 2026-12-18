
import { useState, useEffect } from 'react'
import {Routes, Route, useNavigate, useLocation, Link } from 'react-router-dom'

import API from './services/api'
import MovieCard from './components/MovieCard'
import MovieForm from './components/MovieForm'
import MovieDetails from './components/MovieDetails'
import Login from './pages/Login'
import Register from './pages/Register'
import ProtectedRoute from './components/ProtectedRoute'

function App() {

  const [movies, setMovies] = useState([])
  const [reviews, setReviews] = useState([])

  const [showForm, setShowForm] = useState(false)
  const [editingMovie, setEditingMovie] = useState(null)

  const [search, setSearch] = useState('')

  const [reviewData, setReviewData] = useState({
    rating: 8.5,
    favorite_scene: '',
    verdict: ''
  })

  const [loading, setLoading] = useState(true)

  const navigate = useNavigate()
  const location = useLocation()

  // Fetch data after login
  useEffect(() => {
    if (localStorage.getItem('token')) {
      setLoading(true)
      fetchMovies()
      fetchReviews()
    } else {
      setMovies([])
      setReviews([])
      setLoading(false)
    }
  }, [location.pathname])

  async function fetchMovies() {
    try {
      const response = await API.get('movies/')
      setMovies(response.data)
    } catch (error) {
      console.log('Error fetching movies:', error)
    } finally {
      setLoading(false)
    }
  }

  async function fetchReviews() {
    try {
      const response = await API.get('reviews/')
      setReviews(response.data)
    } catch (error) {
      console.log('Error fetching reviews:', error)
    }
  }

  async function saveMovie(data) {
    try {
      if (editingMovie) {
        await API.put(`movies/${editingMovie.id}/`, data)
      } else {
        await API.post('movies/', data)
      }

      setShowForm(false)
      setEditingMovie(null)

      fetchMovies()

    } catch (error) {
      console.log('Error saving movie:', error)
    }
  }

  async function deleteMovie(id) {
    if (!window.confirm('Are you sure you want to delete this movie?')) {
      return
    }

    try {
      await API.delete(`movies/${id}/`)

      navigate('/')
      fetchMovies()
      fetchReviews()

    } catch (error) {
      console.log('Error deleting movie:', error)
    }
  }

  async function toggleWatched(movie) {
    try {
      await API.put(`movies/${movie.id}/`, {
        ...movie,
        watched: !movie.watched
      })

      fetchMovies()

    } catch (error) {
      console.log('Error updating movie:', error)
    }
  }

  async function addReview(movieId, e) {
    e.preventDefault()

    try {
      await API.post('reviews/', {
        movie: movieId,
        rating: reviewData.rating,
        favorite_scene: reviewData.favorite_scene,
        verdict: reviewData.verdict
      })

      setReviewData({
        rating: 8.5,
        favorite_scene: '',
        verdict: ''
      })

      fetchReviews()

    } catch (error) {
      console.log('Error adding review:', error)
    }
  }

  async function deleteReview(id) {
    try {
      await API.delete(`reviews/${id}/`)
      fetchReviews()
    } catch (error) {
      console.log('Error deleting review:', error)
    }
  }

  // Logout function
  async function handleLogout() {
    try {
      await API.post('logout/')
    } catch (error) {
      console.log('Logout error:', error)
    }

    localStorage.removeItem('token')
    setMovies([])
    setReviews([])
    navigate('/login')
  }

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app-container">

      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark px-4 py-3">

        <Link
          className="navbar-brand fw-bold"
          to="/"
          style={{ textDecoration: 'none' }}
        >
          🎬 CineShelf
        </Link>

        <div className="d-flex align-items-center gap-3">

          <span className="text-light d-none d-md-block">
            Your Personal Movie Collection
          </span>

          {localStorage.getItem('token') ? (
            <button
              className="btn btn-outline-light btn-sm"
              onClick={handleLogout}
            >
              Logout
            </button>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline-light btn-sm">
                Login
              </Link>

              <Link to="/register" className="btn btn-primary btn-sm">
                Register
              </Link>
            </>
          )}

        </div>
      </nav>

      <Routes>

        {/* Login page */}
        <Route path="/login" element={<Login />} />

        {/* Register page */}
        <Route path="/register" element={<Register />} />

        {/* Home page */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <div className="container py-5">

                <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">

                  <div>
                    <h2 className="fw-bold">My Movie Collection</h2>
                    <p className="text-secondary">
                      Keep track of your favourite movies.
                    </p>
                  </div>

                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      setEditingMovie(null)
                      setShowForm(true)
                    }}
                  >
                    + Add Movie
                  </button>

                </div>

                {/* Movie statistics */}
                <div className="row mb-4">

                  <div className="col-md-4 mb-3">
                    <div className="card p-3">
                      <h6>Total Movies</h6>
                      <h3>{movies.length}</h3>
                    </div>
                  </div>

                  <div className="col-md-4 mb-3">
                    <div className="card p-3">
                      <h6>Watched</h6>
                      <h3>
                        {movies.filter((movie) => movie.watched).length}
                      </h3>
                    </div>
                  </div>

                  <div className="col-md-4 mb-3">
                    <div className="card p-3">
                      <h6>Favorites</h6>
                      <h3>
                        {movies.filter((movie) => movie.is_favorite).length}
                      </h3>
                    </div>
                  </div>

                </div>

                {/* Movie form */}
                {showForm && (
                  <MovieForm
                    movie={editingMovie}
                    onSave={saveMovie}
                    onCancel={() => {
                      setShowForm(false)
                      setEditingMovie(null)
                    }}
                  />
                )}

                {/* Search */}
                <input
                  type="text"
                  className="form-control mb-4"
                  placeholder="Search movies by title..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

                {/* Movie cards */}
                <div className="row">

                  {loading ? (
                    <p>Loading movies...</p>
                  ) : filteredMovies.length > 0 ? (

                    filteredMovies.map((movie) => (
                      <div
                        key={movie.id}
                        className="col-md-6 col-lg-4 col-xl-3 mb-4"
                      >

                        <MovieCard
                          movie={movie}
                          onSelect={(movie) => navigate(`/movies/${movie.id}`)}
                          onEdit={(movie) => {
                            setEditingMovie(movie)
                            setShowForm(true)
                          }}
                          onDelete={deleteMovie}
                        />

                        <button
                          className="btn btn-outline-success btn-sm mt-2 w-100"
                          onClick={() => toggleWatched(movie)}
                        >
                          {movie.watched
                            ? 'Mark as Unwatched'
                            : 'Mark as Watched'}
                        </button>

                      </div>
                    ))

                  ) : (
                    <p className="text-secondary">No movies found.</p>
                  )}

                </div>

              </div>
            </ProtectedRoute>
          }
        />

        {/* Movie details page */}
        <Route
          path="/movies/:id"
          element={
            <ProtectedRoute>
              <MovieDetails
                movies={movies}
                reviews={reviews}
                loading={loading}
                reviewData={reviewData}
                setReviewData={setReviewData}
                addReview={addReview}
                deleteReview={deleteReview}
                deleteMovie={deleteMovie}
              />
            </ProtectedRoute>
          }
        />

      </Routes>

    </div>
  )
}

export default App
