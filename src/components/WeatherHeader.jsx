import React, { useState } from 'react';
import { LocationIcon, SearchIcon } from './icons/WeatherIcons.jsx';
import { COLORS } from '../constants/index.js';
import Card from './ui/Card.jsx';

const WeatherHeader = ({ location, onLocationChange }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onLocationChange(searchTerm.trim());
      setSearchTerm('');
    }
  };

  return (
    <Card className="p-6 animate-fadeIn">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3 text-white">
          <div className="animate-pulse">
            <LocationIcon className="w-6 h-6" color={COLORS.PRIMARY} />
          </div>
          <h1 className="text-2xl font-bold" aria-label={`Current location: ${location}`}>
            {location}
          </h1>
          <span className="text-sm bg-blue-500/30 px-2 py-1 rounded-sm animate-fadeIn border border-blue-400/30">
            Live
          </span>
        </div>
        
        <form onSubmit={handleSearch} className="flex gap-2" role="search">
          <label htmlFor="location-search" className="sr-only">
            Search for a location in Nepal
          </label>
          <input
            id="location-search"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search any location in Nepal..."
            className="px-4 py-2 rounded-sm bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:border-white/50 focus:ring-2 focus:ring-white/20 transition-all duration-300 focus:shadow-lg"
            aria-describedby="search-help"
          />
          <span id="search-help" className="sr-only">
            Enter a city name in Nepal and press enter to search
          </span>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-sm transition-all duration-300 transform hover:scale-105 shadow-md flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-blue-400"
            aria-label="Search for location"
          >
            <SearchIcon className="w-5 h-5" color="white" />
          </button>
        </form>
      </div>
    </Card>
  );
};

export default WeatherHeader;
