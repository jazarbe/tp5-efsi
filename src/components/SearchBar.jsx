import { useState, useEffect } from 'react';
import './SearchBar.css';
import api from '../api';

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const SearchBar = ({ setMovies, setPoster, showError, showLoading }) => {
  const [text, setText] = useState('');

  useEffect(() => { setText(''); }, [setMovies]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const queryText = text.trim();

    if (!queryText) {
      showError('Please enter a movie name.');
      return;
    }

    showError('');
    showLoading(true);

    try {
      const query = encodeURIComponent(capitalize(queryText));
      const response = await api.get(`t=${query}`);
      setMovies(response.data.results || []);
      
      
      setPoster(posterUrl);
    } catch (err) {
      showError('An error occurred while fetching movies. Please try again.');
    } finally {
      showLoading(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input type="text" name="text" placeholder="Search for a movie" className="input" onChange={(e) => setText(e.target.value)} required />
      <button type="submit" className="button"> Search </button>
    </form>
  );
}

export default SearchBar;