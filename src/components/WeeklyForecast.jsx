import React from 'react';
import { getWeatherIcon } from './icons/WeatherIcons.jsx';
import Card from './ui/Card.jsx';

const WeeklyForecast = ({ data }) => {
  if (!data) return null;

  return (
    <Card className="p-6 animate-fadeIn">
      <h3 className="text-white text-lg font-semibold mb-4">7-Day Forecast</h3>
      <div className="space-y-3">
        {data.slice(0, 7).map((day, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 bg-white/5 rounded-sm hover:bg-white/10 transition-all duration-300 transform hover:scale-105 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="transform hover:scale-110 transition-transform duration-200">
                {getWeatherIcon(day.condition, "w-8 h-8")}
              </div>
              <div>
                <div className="text-white font-medium">
                  {index === 0 ? 'Today' : new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                </div>
                <div className="text-white/60 text-sm capitalize">
                  {day.description}
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="text-white/60 text-sm">
                {Math.round(day.temp_min)}°
              </div>
              <div className="w-16 h-2 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-400 to-orange-400 rounded-full transition-all duration-500"
                  style={{ width: '60%' }}
                />
              </div>
              <div className="text-white font-semibold">
                {Math.round(day.temp_max)}°
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default WeeklyForecast;
