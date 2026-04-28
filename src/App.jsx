import { useState } from 'react'
import './App.css'
import SearchBar from './components/SearchBar'
import MovieList from './components/MovieList'
import ErrorMessage from './components/ErrorMessage'
import Loader from './components/Loader'

function App() {
  const [movies, setMovies] = useState([])
  const [poster, setPoster] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const showError = (msg) => {
    setError(msg)
  }

  const showLoading = (value) => {
    setLoading(value)
  }

  return (
    <>
      <SearchBar setMovies={setMovies} setPoster={setPoster} showError={showError} showLoading={showLoading} />
      <Loader loading={loading} />
      <MovieList movies={movies} poster={poster} />
      <ErrorMessage error={error} />
    </>
  )
}

export default App