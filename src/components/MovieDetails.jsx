import './MovieDetails.css'
import api from '../api.js';
import { useState, useEffect } from 'react';

const MovieDetails = ({ movie }) => {
  const [movieData, setMovieData] = useState(null);
  const apiKey = "86948149";
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get(`/?apikey=${apiKey}&i=${movie.imdbID}`);
        setMovieData(response.data);
      } catch (error) {
        console.error('Error fetching movie details:', error);
        setMovieData(null);
      }
    };

    fetchData();
  }, [movie.imdbID]);

  const type = movieData?.Type || 'Unknown'
  const genre = movieData?.Genre || 'Unknown'
  const director = movieData?.Director || 'Unknown'
  const cast = movieData?.Actors || []
  const year = movieData?.Released || 'Unknown'
  const rating = movieData?.Ratings || []
  const plot = movieData?.Plot || 'No description available'
  const language = movieData?.Language || 'Unknown'
  const country = movieData?.Country || 'Unknown'
  const duration = movieData?.Runtime || 'Unknown'

  return (
    <div className="movie-detail">
      <p>
        <strong>Type: </strong>
        {type}
      </p>
      <p>
        <strong>Genre:</strong>{' '}
        {Array.isArray(genre) ? genre.join(', ') : genre || 'Unknown'}
      </p>
      <p>
        <strong>Director:</strong> {director}
      </p>
      <p>
        <strong>Cast:</strong>{' '}
        {Array.isArray(cast) ? cast.join(', ') : cast || 'Unknown'}
      </p>
      <p>
        <strong>Year:</strong> {year}
      </p>
      <p>
        <strong>Duration:</strong> {duration}
      </p>
      <p>
        <strong>Language:</strong> {language}
      </p>
      <p>
        <strong>Country:</strong> {country}
      </p>
      <p>
        <strong>Rating:</strong> {rating[0]?.Value || 'N/A'}
      </p>
      <p className="detail-description"><strong>Plot:</strong> {plot}</p>
    </div>
  )
}

export default MovieDetails