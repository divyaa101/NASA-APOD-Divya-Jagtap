import { useState, useEffect, useCallback } from 'react';

const API_BASE = '/api';

async function request(endpoint) {
  const response = await fetch(`${API_BASE}${endpoint}`);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || `API Error: ${response.status}`);
  return data;
}

export const api = {
  getTodayApod: () => request('/apod'),
  getApodByDate: (date) => request(`/apod/${date}`),
  getApodRange: (start, end) => request(`/apod/range?start_date=${start}&end_date=${end}`),
  getRandomApods: (count = 5) => request(`/apod/random?count=${count}`),
};

export function useTodayApod() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.getTodayApod()
      .then(res => setData(res.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
}

export function useApodByDate(date) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!date) { setData(null); return; }
    setLoading(true);
    setError(null);
    api.getApodByDate(date)
      .then(res => setData(res.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [date]);

  return { data, loading, error };
}

export function useApodGallery(days = 14) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - days + 1);
    const fmt = d => d.toISOString().split('T')[0];
    
    api.getApodRange(fmt(start), fmt(end))
      .then(res => setData(res.data.sort((a, b) => new Date(b.date) - new Date(a.date))))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [days]);

  return { data, loading, error };
}

export function useRandomApods(count = 6) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(() => {
    setLoading(true);
    setError(null);
    api.getRandomApods(count)
      .then(res => setData(res.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [count]);

  useEffect(() => { refetch(); }, [refetch]);

  return { data, loading, error, refetch };
}
