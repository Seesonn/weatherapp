import React from 'react';
import { useWeatherData } from './hooks/useWeatherData.js';
import { API_CONFIG } from './constants/index.js';
import BackgroundManager from './components/ui/BackgroundManager.jsx';
import WeatherHeader from './components/WeatherHeader.jsx';
import CurrentWeather from './components/CurrentWeather.jsx';
import WeatherStats from './components/WeatherStats.jsx';
import HourlyForecast from './components/HourlyForecast.jsx';
import WeeklyForecast from './components/WeeklyForecast.jsx';
import LocationCards from './components/LocationCards.jsx';
import LoadingSpinner from './components/ui/LoadingSpinner.jsx';
import ErrorDisplay from './components/ui/ErrorDisplay.jsx';

const App = () => {
  const {
    weatherData,
    loading,
    error,
    currentLocation,
    changeLocation,
    retry
  } = useWeatherData(API_CONFIG.DEFAULT_LOCATION);

  if (loading) {
    return (
      <BackgroundManager>
        <div className="min-h-screen flex items-center justify-center">
          <LoadingSpinner 
            message="Loading weather data..."
            subMessage={`Fetching data for ${currentLocation}`}
          />
        </div>
      </BackgroundManager>
    );
  }

  if (error) {
    return (
      <BackgroundManager>
        <div className="min-h-screen flex items-center justify-center p-4">
          <ErrorDisplay error={error} onRetry={retry} />
        </div>
      </BackgroundManager>
    );
  }

  return (
    <BackgroundManager>
      <div className="min-h-screen p-4">
        <div className="max-w-6xl mx-auto space-y-6 animate-fadeIn">
          {/* API Status Indicator */}
          <div className="rounded-sm p-4 text-center  backdrop-blur-sm">
            <div className="text-green-200 text-sm">
              <span className="font-semibold"> Live Weather Data:</span> Connected to OpenWeatherMap API
            </div>
          </div>
          
          {/* Header */}
          <WeatherHeader 
            location={currentLocation} 
            onLocationChange={changeLocation}
          />
          
          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <CurrentWeather data={weatherData?.current} />
              <WeatherStats data={weatherData?.current} />
              <HourlyForecast data={weatherData?.hourly} />
            </div>
            
            <div className="space-y-6">
              <WeeklyForecast data={weatherData?.daily} />
            </div>
          </div>
          
          {/* Location Cards */}
          <LocationCards onLocationSelect={changeLocation} />
        </div>
      </div>
    </BackgroundManager>
  );
};

export default App;
