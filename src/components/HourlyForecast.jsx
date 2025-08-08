import React from 'react';
import { getWeatherIcon } from './icons/WeatherIcons.jsx';
import Card from './ui/Card.jsx';

const HourlyForecast = ({ data }) => {
  if (!data) return null;

  return (
    <Card className="p-6 animate-fadeIn">
      <h3 className="text-white text-lg font-semibold mb-4">24-Hour Forecast</h3>
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/30 scrollbar-track-white/10">
        {data.slice(0, 12).map((hour, index) => (
          <div
            key={index}
            className="flex-shrink-0 text-center bg-white/5 rounded-sm p-3 min-w-[80px] hover:bg-white/10 transition-all duration-300 transform hover:scale-105 shadow-sm"
          >
            <div className="text-white/60 text-sm mb-2">
              {new Date(hour.time).toLocaleTimeString('en-US', { 
                hour: 'numeric',
                hour12: true 
              })}
            </div>
            <div className="mb-2 flex justify-center transform hover:scale-110 transition-transform duration-200">
              {getWeatherIcon(hour.condition, "w-8 h-8")}
            </div>
            <div className="text-white font-semibold">
              {Math.round(hour.temperature)}°
            </div>
            <div className="text-white/60 text-xs mt-1">
              {hour.precipitation}%
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default HourlyForecast;
