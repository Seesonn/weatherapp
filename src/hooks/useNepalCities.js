import { useState, useEffect } from 'react';
import { fetchNepalCities } from '../services/weatherService.js';

export const useNepalCities = () => {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadCities = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const data = await fetchNepalCities();
        setCities(data);
      } catch (err) {
        console.error('Error fetching Nepal cities:', err);
        setError('Could not load Nepal cities. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadCities();
  }, []);

  return { cities, loading, error };
};
