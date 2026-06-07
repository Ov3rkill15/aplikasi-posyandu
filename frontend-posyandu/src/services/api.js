import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const checkDatabase = async () => {
  const response = await api.get('/cek-db');
  return response.data;
};

export const getAllPosyandu = async () => {
  const response = await api.get('/posyandu');
  return response.data;
};

export const getPosyanduByWarna = async (warna) => {
  const response = await api.get(`/posyandu/warna/${warna}`);
  return response.data;
};

export const getAllBayiBalita = async () => {
  const response = await api.get('/bayi-balita');
  return response.data;
};

export const getRiwayatVaksin = async () => {
  const response = await api.get('/riwayat-vaksin');
  return response.data;
};

export default api;
