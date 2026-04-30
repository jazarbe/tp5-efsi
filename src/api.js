import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://www.omdbapi.com/?apikey=86948149&'
});

export default api;