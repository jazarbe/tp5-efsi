import axios from 'axios';

const api = axios.create({
  baseURL: 'http://www.omdbapi.com/?apikey=86948149&',
  posterURL: 'http://img.omdbapi.com/?apikey=86948149&'
});

export default api;