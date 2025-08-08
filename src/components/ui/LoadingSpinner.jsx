import React from 'react';
import { LoadingIcon } from '../icons/WeatherIcons.jsx';

const LoadingSpinner = ({ 
  size = "w-12 h-12", 
  color = "text-white", 
  message = "Loading...",
  subMessage = null 
}) => {
  return (
    <div className="text-center">
      <div className="flex justify-center mb-4">
        <LoadingIcon className={`${size} ${color}`} />
      </div>
      <div className="text-white text-xl">{message}</div>
      {subMessage && (
        <div className="text-white/60 text-sm mt-2">{subMessage}</div>
      )}
    </div>
  );
};

export default LoadingSpinner;
