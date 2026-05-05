import { useState } from 'react';
import './MovieCard.css';
import MovieDetails from './MovieDetails';

const MovieCard = ({ movie }) => {
  const [flipped, setFlipped] = useState(false);

  const title = movie.Title || 'Untitled';
  const type = movie.Type || 'Unknown';

  const handleToggle = () => {
    setFlipped((prev) => !prev);
  };

  return (
    <article
      className={`movie-card ${flipped ? 'flipped' : ''}`}
      onClick={handleToggle}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleToggle();
        }
      }}
      role="button"
      tabIndex="0"
      aria-pressed={flipped}
    >
      <div className="card-inner">
        <div className="card-front">
          {movie.Poster ? (
            <img src={movie.Poster} alt={title} className="card-poster" />
          ) : (
            <div className="poster-placeholder">No poster</div>
          )}
          <div className="card-front-content">
            <h2 className="card-title">{title}</h2>
            <p>
              <strong>Type: </strong>
              {type}
            </p>
            <span className="card-hint">Tap to see details</span>
          </div>
        </div>

        <div className="card-back">
          <h2 className="card-title">{title}</h2>
          <MovieDetails movie={movie} />
          <span className="card-hint">Tap again to return</span>
        </div>
      </div>
    </article>
  );
};

export default MovieCard;