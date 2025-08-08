import React from 'react';
import { useNepalCities } from '../hooks/useNepalCities.js';
import { getWeatherIcon, LocationIcon } from './icons/WeatherIcons.jsx';
import { COLORS } from '../constants/index.js';
import Card from './ui/Card.jsx';

const LocationCards = ({ onLocationSelect }) => {
  const { cities, loading, error } = useNepalCities();

  if (error) {
    return (
      <Card className="p-6 animate-fadeIn">
        <h3 className="text-white text-lg font-semibold mb-4">Nepal Cities</h3>
        <div className="bg-red-500/20 border border-red-500/50 rounded-sm p-4 text-center">
          <div className="text-red-200 text-sm">
            {error}
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 animate-fadeIn">
      <h3 className="text-white text-lg font-semibold mb-4">Nepal Cities</h3>
      
      {loading ? (
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
          <span className="text-white ml-2">Loading Nepal cities...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {cities.map((location, index) => (
            <Card
              key={index}
              hover={true}
              onClick={() => onLocationSelect(`${location.name}, Nepal`)}
              className="bg-gradient-to-br from-blue-500/30 to-purple-600/30 backdrop-blur-sm p-4 cursor-pointer hover:from-blue-500/40 hover:to-purple-600/40"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <LocationIcon className="w-4 h-4" color={COLORS.PRIMARY} />
                  <div>
                    <div className="text-white font-medium text-sm">{location.name}</div>
                    <div className="text-white/60 text-xs">{location.country}</div>
                  </div>
                </div>
                <div className="transform hover:scale-110 transition-transform duration-200">
                  {getWeatherIcon(location.condition, "w-8 h-8")}
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="text-white text-2xl font-bold">
                  {typeof location.temperature === 'number' ? `${location.temperature}°` : location.temperature}
                </div>
                <div className="text-white/80 text-sm capitalize">
                  {location.description}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </Card>
  );
};

export default LocationCards;
