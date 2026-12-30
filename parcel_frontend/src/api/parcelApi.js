import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

export const getAllTrains = () => API.get('/trains');

export const searchTrains = (origin, destination, weight) =>
  API.get('/trains/search', {
    params: { origin, destination, weight },
  });

export const bookParcel = (payload) => API.post('/parcels/book', payload);

export const getAllParcels = () => API.get('/parcels');

export const trackParcel = (trackingId) =>
  API.get(`/parcels/track/${trackingId.trim()}`);

export const updateParcelStatus = (trackingId, payload) =>
  API.patch(`/parcels/${trackingId.trim()}/status`, payload);

export const createTrain = (payload) => API.post('/trains', payload);