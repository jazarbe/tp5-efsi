import { useState, useEffect } from 'react';
import './SearchBar.css';
import api from '../api.js';

const SearchBar = ({ setMovies, showError, showLoading }) => {
  const [text, setText] = useState('');
  useEffect(() => { setText(''); }, [setMovies]);
  const apiKey = "86948149";

  const handleSubmit = async (e) => {
    e.preventDefault();

    showError('');
    showLoading(true);

    try {
      const query = encodeURIComponent(text);
      const response = await api.get(`/?apikey=${apiKey}&s=${query}`);

      if (response.data.Response === "False") {
        showError(response.data.Error || 'No movies found. Please try a different search term.');
        setMovies([]);
      } else {
        setMovies(response.data.Search || []);
      }

      if (response.status !== 200) {
        showError('Failed to fetch movies. Please try again later.');
      }

    } catch (err) {
      showError('An error occurred while fetching movies. Please try again.');
    } finally {
      showLoading(false);
    }
  };

  return (
    <form className="form" class="group" onSubmit={handleSubmit}>
      <input type="text" value={text} placeholder="Search for a movie" className="input" onChange={(e) => setText(e.target.value)} required />
      <button type="submit" className="button">
        <svg class="icon" aria-hidden="true" viewBox="0 0 24 24">
          <g>
            <path d="M21.53 20.47l-3.66-3.66C19.195 15.24 20 13.214 20 11c0-4.97-4.03-9-9-9s-9 4.03-9 9 4.03 9 9 9c2.215 0 4.24-.804 5.808-2.13l3.66 3.66c.147.146.34.22.53.22s.385-.073.53-.22c.295-.293.295-.767.002-1.06zM3.5 11c0-4.135 3.365-7.5 7.5-7.5s7.5 3.365 7.5 7.5-3.365 7.5-7.5 7.5-7.5-3.365-7.5-7.5z"></path>
          </g>
        </svg>
      </button>
    </form>
  );
}

export default SearchBar;