
import { useParams, useNavigate } from 'react-router-dom'

export default function MovieDetails({
  movies,
  reviews,
  loading,
  reviewData,
  setReviewData,
  addReview,
  deleteReview,
  deleteMovie
}) {
  const { id } = useParams()
  const navigate = useNavigate()

  const movie = movies.find((item) => String(item.id) === id)

  if (loading) {
    return (
      <div className="container py-5">
        <p>Loading movie details...</p>
      </div>
    )
  }

  if (!movie) {
    return (
      <div className="container py-5">
        <h3>Movie not found</h3>
        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate('/')}
        >
          Back to Collection
        </button>
      </div>
    )
  }

  const movieReviews = reviews.filter(
    (review) => review.movie === movie.id
  )

  return (
    <div className="container py-5">

      <button
        className="btn btn-outline-secondary mb-4"
        onClick={() => navigate('/')}
      >
        ← Back to Collection
      </button>

      <div className="card p-4">

        <div className="row">

          <div className="col-md-4 mb-4">
            <img
              src={movie.poster_url || 'https://placehold.co/400x600?text=No+Poster'}
              alt={movie.title}
              className="img-fluid rounded w-100"
              style={{ maxHeight: '500px', objectFit: 'cover' }}
            />
          </div>

          <div className="col-md-8">

            <h2 className="fw-bold">{movie.title}</h2>

            <p className="text-secondary">
              {movie.release_year} • {movie.genre}
            </p>

            <hr />

            <p><strong>Director:</strong> {movie.director}</p>
            <p><strong>Platform:</strong> {movie.platform_label}</p>
            <p><strong>Cinematographer:</strong> {movie.cinematographer}</p>
            <p><strong>Format:</strong> {movie.format_specs}</p>

            <p>
              <strong>Status:</strong>{' '}
              {movie.watched ? 'Watched' : 'Not Watched'}
            </p>

            <p>
              <strong>Favorite:</strong>{' '}
              {movie.is_favorite ? 'Yes ⭐' : 'No'}
            </p>

            {movie.watch_url && (
              <a
                href={movie.watch_url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-primary mt-2"
              >
                Watch Movie
              </a>
            )}

            <button
              className="btn btn-danger mt-3 ms-2"
              onClick={() => deleteMovie(movie.id)}
            >
              Delete Movie
            </button>

          </div>

        </div>

        <hr className="my-4" />

        <h3 className="fw-bold mb-3">Movie Reviews</h3>

        {movieReviews.length > 0 ? (
          movieReviews.map((review) => (
            <div className="border rounded p-3 mb-3" key={review.id}>

              <h5>⭐ {review.rating}/10</h5>

              <p>
                <strong>Favorite Scene:</strong>{' '}
                {review.favorite_scene || 'Not specified'}
              </p>

              <p>{review.verdict}</p>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => deleteReview(review.id)}
              >
                Delete Review
              </button>

            </div>
          ))
        ) : (
          <p className="text-secondary">No reviews yet.</p>
        )}

        <hr />

        <h4 className="mb-3">Add a Review</h4>

        <form onSubmit={(e) => addReview(movie.id, e)}>

          <div className="mb-3">
            <label className="form-label">Rating (1–10)</label>

            <input
              type="number"
              min="1"
              max="10"
              step="0.1"
              className="form-control"
              value={reviewData.rating}
              onChange={(e) =>
                setReviewData({
                  ...reviewData,
                  rating: e.target.value
                })
              }
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Favorite Scene</label>

            <input
              className="form-control"
              value={reviewData.favorite_scene}
              onChange={(e) =>
                setReviewData({
                  ...reviewData,
                  favorite_scene: e.target.value
                })
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Your Verdict</label>

            <textarea
              className="form-control"
              rows="3"
              value={reviewData.verdict}
              onChange={(e) =>
                setReviewData({
                  ...reviewData,
                  verdict: e.target.value
                })
              }
              required
            />
          </div>

          <button className="btn btn-primary">
            Submit Review
          </button>

        </form>

      </div>

    </div>
  )
}
