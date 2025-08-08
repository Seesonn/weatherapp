import React from 'react';
import { getWeatherIcon } from './icons/WeatherIcons.jsx';
import { formatDate } from '../utils/weatherUtils.js';
import Card from './ui/Card.jsx';

const CurrentWeather = ({ data }) => {
  if (!data) return null;

  return (
    <Card className="p-8 animate-fadeIn">
      <div className="flex items-center justify-between">
        <div className="text-white">
          <div className="text-6xl font-light mb-2" aria-label={`Current temperature: ${data.temperature} degrees`}>
            {Math.round(data.temperature)}°
          </div>
          <div className="text-xl text-white/80 capitalize">
            {data.description}
          </div>
          <div className="text-sm text-white/60 mt-2">
            Feels like {Math.round(data.feels_like)}°
          </div>
        </div>
        
        <div className="text-center">
          <div className="mb-4 flex justify-center transform hover:scale-110 transition-transform duration-300">
            {getWeatherIcon(data.condition, "w-20 h-20")}
          </div>
          <div className="text-white/80 text-sm">
            {formatDate(new Date().toISOString())}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default CurrentWeather;
