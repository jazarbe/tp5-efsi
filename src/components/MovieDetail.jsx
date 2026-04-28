import './MovieDetail.css'

const MovieDetail = ({ movie }) => {
  const director = movie.director || movie.directorName || 'Unknown'
  const cast = movie.cast || movie.actors || movie.starring || movie.main_cast || []
  const year = movie.year || movie.releaseYear || movie.released
  const rating = movie.rating || movie.score
  const plot = movie.description || movie.overview || movie.plot || movie.synopsis || 'No description available'

  return (
    <div className="movie-detail">
      <h3 className="detail-title">{movie.title || movie.name || 'Movie details'}</h3>
      <p>
        <strong>Director:</strong> {director}
      </p>
      <p>
        <strong>Cast:</strong>{' '}
        {Array.isArray(cast) ? cast.join(', ') : cast || 'Unknown'}
      </p>
      {year && (
        <p>
          <strong>Year:</strong> {year}
        </p>
      )}
      {rating && (
        <p>
          <strong>Rating:</strong> {rating}
        </p>
      )}
      <p className="detail-description">{plot}</p>
    </div>
  )
}

export default MovieDetail