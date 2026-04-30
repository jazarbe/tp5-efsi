import './MovieDetail.css'

const MovieDetail = ({ movie }) => {
  const director = movie.director || 'Unknown'
  const cast = movie.cast || movie.actors || []
  const year = movie.year || movie.releaseYear || movie.released
  const rating = movie.ratings || movie.score
  const plot = movie.description || movie.overview || movie.plot || movie.synopsis || 'No description available'

  return (
    <div className="movie-detail">
      <h3 className="detail-title">{movie.title || movie.name || 'Movie details'}</h3>
      <p>
        <strong>Type: </strong>
        {movie.type || 'Unknown'}
      </p>
      <p>
        <strong>Genre:</strong>{' '}
        {Array.isArray(movie.genre) ? movie.genre.join(', ') : movie.genre || 'Unknown'}
      </p>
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
          <strong>Rating:</strong> {rating[0]?.value || 'N/A'}
        </p>
      )}
      <p className="detail-description">{plot}</p>
    </div>
  )
}

export default MovieDetail