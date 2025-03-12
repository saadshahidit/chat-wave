import axios from 'axios';
import { SERVER_URL } from '@/config';
import { storage } from './storage';

const http = axios.create({
  baseURL: `${SERVER_URL}/api`,
});

http.interceptors.request.use((config) => {
  const token = storage.getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default http;
