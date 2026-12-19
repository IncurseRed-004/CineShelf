import { useState, useEffect } from 'react'

export default function MovieForm({ movie, onSave, onCancel }) {

  const [formData, setFormData] = useState({
    title: '',
    director: '',
    release_year: 2024,
    genre: '',
    poster_url: '',
    platform_label: 'Netflix',
    watch_url: '',
    watched: false,
    is_favorite: false,
    cinematographer: '',
    format_specs: '4K Digital'
  })

  useEffect(() => {
    if (movie) {
      setFormData(movie)
    } else {
      setFormData({
        title: '',
        director: '',
        release_year: 2024,
        genre: '',
        poster_url: '',
        platform_label: 'Netflix',
        watch_url: '',
        watched: false,
        is_favorite: false,
        cinematographer: '',
        format_specs: '4K Digital'
      })
    }
  }, [movie])

  function handleChange(e) {
    const { name, value, type, checked } = e.target

    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <div className="card p-4 mb-4">

      <h4>{movie ? 'Edit Movie' : 'Add New Movie'}</h4>

      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label className="form-label">Movie Title</label>
          <input
            className="form-control"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Director</label>
          <input
            className="form-control"
            name="director"
            value={formData.director}
            onChange={handleChange}
            required
          />
        </div>

        <div className="row">

          <div className="col-md-6 mb-3">
            <label className="form-label">Release Year</label>
            <input
              type="number"
              className="form-control"
              name="release_year"
              value={formData.release_year}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Genre</label>
            <input
              className="form-control"
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              required
            />
          </div>

        </div>

        <div className="mb-3">
          <label className="form-label">Poster Image URL</label>
          <input
            className="form-control"
            name="poster_url"
            value={formData.poster_url || ''}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Streaming Platform</label>
          <input
            className="form-control"
            name="platform_label"
            value={formData.platform_label || ''}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Watch URL</label>
          <input
            className="form-control"
            name="watch_url"
            value={formData.watch_url || ''}
            onChange={handleChange}
          />
        </div>

        <div className="form-check mb-2">
          <input
            type="checkbox"
            className="form-check-input"
            name="watched"
            checked={formData.watched}
            onChange={handleChange}
          />
          <label className="form-check-label">Watched</label>
        </div>

        <div className="form-check mb-3">
          <input
            type="checkbox"
            className="form-check-input"
            name="is_favorite"
            checked={formData.is_favorite}
            onChange={handleChange}
          />
          <label className="form-check-label">Add to Favorites</label>
        </div>

        <button className="btn btn-primary me-2" type="submit">
          {movie ? 'Update Movie' : 'Add Movie'}
        </button>

        <button
          className="btn btn-secondary"
          type="button"
          onClick={onCancel}
        >
          Cancel
        </button>

      </form>
    </div>
  )
}
