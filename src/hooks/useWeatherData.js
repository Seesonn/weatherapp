import { useState, useEffect, useCallback } from 'react';
import { fetchWeatherData } from '../services/weatherService.js';

export const useWeatherData = (initialLocation) => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentLocation, setCurrentLocation] = useState(initialLocation);

  const loadWeatherData = useCallback(async (location) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchWeatherData(location);
      setWeatherData(data);
    } catch (err) {
      console.error('Error fetching weather data:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (currentLocation) {
      loadWeatherData(currentLocation);
    }
  }, [currentLocation, loadWeatherData]);

  const retry = useCallback(() => {
    if (currentLocation) {
      loadWeatherData(currentLocation);
    }
  }, [currentLocation, loadWeatherData]);

  const changeLocation = useCallback((newLocation) => {
    setCurrentLocation(newLocation);
  }, []);

  return {
    weatherData,
    loading,
    error,
    currentLocation,
    changeLocation,
    retry
  };
};
