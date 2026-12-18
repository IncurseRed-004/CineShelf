export default function MovieCard({
  movie,
  onEdit,
  onDelete,
  onSelect
}) {
  return (
    <div className="col-md-4 col-lg-3 mb-4">

      <div className="card movie-card h-100">

        <img
          src={movie.poster_url || 'https://placehold.co/400x600?text=No+Poster'}
          className="card-img-top movie-poster"
          alt={movie.title}
        />

        <div className="card-body">

          <h5 className="card-title">
            {movie.title}
          </h5>

          <p className="text-secondary mb-1">
            {movie.release_year} • {movie.genre}
          </p>

          <p className="small">
            Director: {movie.director}
          </p>

          <span className="badge bg-secondary">
            {movie.watched ? 'Watched' : 'Not Watched'}
          </span>

          <div className="mt-3 d-flex gap-2 flex-wrap">

            <button
              className="btn btn-primary btn-sm"
              onClick={() => onSelect(movie)}
            >
              Details
            </button>

            <button
              className="btn btn-warning btn-sm"
              onClick={() => onEdit(movie)}
            >
              Edit
            </button>

            <button
              className="btn btn-danger btn-sm"
              onClick={() => onDelete(movie.id)}
            >
              Delete
            </button>

          </div>

        </div>
      </div>
    </div>
  )
}
