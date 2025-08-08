import React from 'react';
import { ErrorIcon, RefreshIcon } from '../icons/WeatherIcons.jsx';
import { COLORS } from '../../constants/index.js';

const ErrorDisplay = ({ 
  error, 
  onRetry, 
  title = "Weather Data Unavailable" 
}) => {
  return (
    <div className="bg-white/10 backdrop-blur-md rounded-sm border-b-2 border-red-500/50 p-8 text-center max-w-md shadow-lg">
      <div className="flex justify-center mb-4 animate-bounce">
        <ErrorIcon className="w-12 h-12" color={COLORS.ERROR} />
      </div>
      <h2 className="text-white text-xl font-semibold mb-2">{title}</h2>
      <p className="text-white/80 mb-6">{error}</p>
      <button
        onClick={onRetry}
        className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-sm transition-all duration-300 transform hover:scale-105 shadow-md mx-auto focus:outline-none focus:ring-2 focus:ring-blue-400"
        aria-label="Retry loading weather data"
      >
        <RefreshIcon className="w-5 h-5" color="white" />
        Try Again
      </button>
    </div>
  );
};

export default ErrorDisplay;
