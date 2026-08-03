import axios from 'axios';

const api = axios.create({
  baseURL: `http://10.0.0.104:8080`,
  timeout: 10000, 
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'ngrok-skip-browser-warning': 'true'
  },
});

export default api;