import { API_CONFIG, NEPAL_CITIES } from '../constants/index.js';
import { 
  getWeatherCondition, 
  formatTime, 
  convertWindSpeed, 
  convertVisibility, 
  calculatePrecipitationPercentage 
} from '../utils/weatherUtils.js';
import { safeJsonParse, handleApiError } from '../utils/apiUtils.js';

const buildUrl = (endpoint, params) => {
  const url = new URL(endpoint);
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.append(key, value);
  });
  return url.toString();
};

const fetchWithErrorHandling = async (url, context) => {
  const response = await fetch(url);
  
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`${context}: ${response.status} - ${errorText}`);
  }
  
  return safeJsonParse(response);
};

export const fetchWeatherData = async (location) => {
  try {
    // Get coordinates for the location
    const geoUrl = buildUrl(`${API_CONFIG.GEO_URL}/direct`, {
      q: location,
      limit: 1,
      appid: API_CONFIG.OPENWEATHER_API_KEY
    });
    
    const geoData = await fetchWithErrorHandling(geoUrl, 'Failed to fetch location coordinates');
    
    if (geoData.length === 0) {
      throw new Error(`Location "${location}" not found. Please check the spelling and try again.`);
    }
    
    const { lat, lon } = geoData[0];
    
    // Fetch current weather and forecast in parallel
    const [currentData, forecastData] = await Promise.all([
      fetchWithErrorHandling(
        buildUrl(`${API_CONFIG.BASE_URL}/weather`, {
          lat,
          lon,
          appid: API_CONFIG.OPENWEATHER_API_KEY,
          units: 'metric'
        }),
        'Failed to fetch current weather'
      ),
      fetchWithErrorHandling(
        buildUrl(`${API_CONFIG.BASE_URL}/forecast`, {
          lat,
          lon,
          appid: API_CONFIG.OPENWEATHER_API_KEY,
          units: 'metric'
        }),
        'Failed to fetch forecast'
      )
    ]);
    
    return processWeatherData(currentData, forecastData);
    
  } catch (error) {
    throw new Error(handleApiError(error, 'Weather'));
  }
};

const processWeatherData = (currentData, forecastData) => {
  // Process current weather
  const current = {
    temperature: Math.round(currentData.main.temp),
    feels_like: Math.round(currentData.main.feels_like),
    condition: getWeatherCondition(currentData.weather[0].id),
    description: currentData.weather[0].description,
    humidity: currentData.main.humidity,
    wind_speed: convertWindSpeed(currentData.wind.speed),
    visibility: convertVisibility(currentData.visibility),
    pressure: currentData.main.pressure,
    uv_index: 5, // OpenWeather free tier doesn't include UV index
    sunrise: formatTime(currentData.sys.sunrise)
  };
  
  // Process hourly forecast
  const hourly = forecastData.list.slice(0, 8).map(item => ({
    time: new Date(item.dt * 1000).toISOString(),
    temperature: Math.round(item.main.temp),
    condition: getWeatherCondition(item.weather[0].id),
    precipitation: calculatePrecipitationPercentage(item.pop)
  }));
  
  // Process daily forecast
  const daily = processDailyForecast(forecastData.list);
  
  return { current, hourly, daily };
};

const processDailyForecast = (forecastList) => {
  const dailyMap = new Map();
  
  forecastList.forEach(item => {
    const date = new Date(item.dt * 1000).toDateString();
    
    if (!dailyMap.has(date)) {
      dailyMap.set(date, {
        date: new Date(item.dt * 1000).toISOString(),
        temps: [],
        conditions: [],
        descriptions: []
      });
    }
    
    const dayData = dailyMap.get(date);
    dayData.temps.push(item.main.temp);
    dayData.conditions.push(getWeatherCondition(item.weather[0].id));
    dayData.descriptions.push(item.weather[0].description);
  });
  
  return Array.from(dailyMap.values()).slice(0, 7).map(day => ({
    date: day.date,
    temp_max: Math.round(Math.max(...day.temps)),
    temp_min: Math.round(Math.min(...day.temps)),
    condition: day.conditions[0],
    description: day.descriptions[0]
  }));
};

export const fetchNepalCities = async () => {
  try {
    const cityPromises = NEPAL_CITIES.map(async (city) => {
      const url = buildUrl(`${API_CONFIG.BASE_URL}/weather`, {
        q: `${city.name},${city.country}`,
        appid: API_CONFIG.OPENWEATHER_API_KEY,
        units: 'metric'
      });
      
      const data = await fetchWithErrorHandling(url, `Failed to fetch weather for ${city.name}`);
      
      return {
        name: city.displayName,
        country: 'Nepal',
        temperature: Math.round(data.main.temp),
        condition: getWeatherCondition(data.weather[0].id),
        description: data.weather[0].description
      };
    });

    return await Promise.all(cityPromises);
    
  } catch (error) {
    throw new Error(handleApiError(error, 'Nepal cities'));
  }
};
