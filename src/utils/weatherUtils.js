import { WEATHER_CONDITIONS } from '../constants/index.js';

export const getWeatherCondition = (weatherCode) => {
  if (weatherCode >= 200 && weatherCode < 300) return WEATHER_CONDITIONS.THUNDERSTORM;
  if (weatherCode >= 300 && weatherCode < 600) return WEATHER_CONDITIONS.RAIN;
  if (weatherCode >= 600 && weatherCode < 700) return WEATHER_CONDITIONS.SNOW;
  if (weatherCode >= 700 && weatherCode < 800) return WEATHER_CONDITIONS.CLOUDS;
  if (weatherCode === 800) return WEATHER_CONDITIONS.CLEAR;
  if (weatherCode > 800) return WEATHER_CONDITIONS.CLOUDS;
  return WEATHER_CONDITIONS.CLEAR;
};

export const formatTime = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
};

export const formatDate = (dateString, options = {}) => {
  const defaultOptions = {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  };
  return new Date(dateString).toLocaleDateString('en-US', { ...defaultOptions, ...options });
};

export const convertWindSpeed = (speedMs) => {
  return Math.round(speedMs * 3.6); // Convert m/s to km/h
};

export const convertVisibility = (visibilityM) => {
  return Math.round((visibilityM || 10000) / 1000); // Convert m to km
};

export const calculatePrecipitationPercentage = (pop) => {
  return Math.round((pop || 0) * 100);
};
