import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  withCredentials: true, // CRITICAL: Sends the HttpOnly cookie with every request
});

export default api;