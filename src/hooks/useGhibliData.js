import { useState, useEffect } from 'react';

const BASE_URL = 'https://ghibliapi.dev';

export function useGhibliData() {
  const [films, setFilms] = useState([]);
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [filmsRes, peopleRes] = await Promise.all([
        fetch(`${BASE_URL}/films`),
        fetch(`${BASE_URL}/people`),
      ]);

      if (!filmsRes.ok || !peopleRes.ok) {
        throw new Error('Error al obtener datos de la API');
      }

      const [filmsData, peopleData] = await Promise.all([
        filmsRes.json(),
        peopleRes.json(),
      ]);

      setFilms(filmsData);
      setPeople(peopleData);
    } catch (err) {
      setError(err.message || 'Error de red desconocido');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { films, people, loading, error, retry: fetchData };
}