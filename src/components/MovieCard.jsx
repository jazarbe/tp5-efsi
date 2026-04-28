import { useState } from 'react';
import './MovieCard.css';
import MovieDetail from './MovieDetail';

const MovieCard = ({ movie, poster }) => {
  const [flipped, setFlipped] = useState(false);

  const title = movie.title || movie.name || movie.original_title || 'Untitled';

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
          {poster ? (
            <img src={poster} alt={title} className="card-poster" />
          ) : (
            <div className="poster-placeholder">No poster</div>
          )}
          <div className="card-front-content">
            <h2 className="card-title">{title}</h2>
            <span className="card-hint">Tap to see details</span>
          </div>
        </div>

        <div className="card-back">
          <h2 className="card-title">{title}</h2>
          <MovieDetail movie={movie} />
          <span className="card-hint">Tap again to return</span>
        </div>
      </div>
    </article>
  );
};

export default MovieCard;