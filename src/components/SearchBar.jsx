import { useState, useEffect } from 'react';
import './SearchBar.css';
import api from '../api.js';

const SearchBar = ({ setMovies, showError, showLoading }) => {
  const [text, setText] = useState('');
  useEffect(() => { setText(''); }, [setMovies]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    showError('');
    showLoading(true);

    try {
      const query = encodeURIComponent(text);
      const response = await api.get(`t=${query}`);

      if (response.data && response.data.Response === 'False') {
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
    <form className="form" onSubmit={handleSubmit}>
      <input type="text" value={text} placeholder="Search for a movie" className="input" onChange={(e) => setText(e.target.value)} required />
      <button type="submit" className="button"> Search </button>
    </form>
  );
}

export default SearchBar;