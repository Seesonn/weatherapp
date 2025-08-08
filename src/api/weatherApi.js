const OPENWEATHER_API_KEY = 'ff6686228e8accfc425c66a7b72a5f9d';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

// Helper function to format time
const formatTime = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
};

// Helper function to get weather condition category
const getWeatherCondition = (weatherCode) => {
  if (weatherCode >= 200 && weatherCode < 300) return 'rain';
  if (weatherCode >= 300 && weatherCode < 600) return 'rain';
  if (weatherCode >= 600 && weatherCode < 700) return 'snow';
  if (weatherCode >= 700 && weatherCode < 800) return 'clouds';
  if (weatherCode === 800) return 'clear';
  if (weatherCode > 800) return 'clouds';
  return 'clear';
};

// Helper function to safely parse JSON response
const safeJsonParse = async (response) => {
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch (error) {
    console.error('Failed to parse JSON:', text);
    throw new Error(`API returned invalid JSON: ${text.substring(0, 100)}...`);
  }
};

export async function fetchWeatherData(location) {
  console.log('Fetching weather data for location:', location);

  try {
    // Get coordinates for the location using geocoding API
    const geoUrl = `${GEO_URL}/direct?q=${encodeURIComponent(location)}&limit=1&appid=${OPENWEATHER_API_KEY}`;
    const geoResponse = await fetch(geoUrl);
    
    if (!geoResponse.ok) {
      const errorText = await geoResponse.text();
      throw new Error(`Failed to fetch location coordinates: ${geoResponse.status} - ${errorText}`);
    }
    
    const geoData = await safeJsonParse(geoResponse);
    
    if (geoData.length === 0) {
      throw new Error(`Location "${location}" not found. Please check the spelling and try again.`);
    }
    
    const { lat, lon } = geoData[0];
    
    // Fetch current weather
    const currentUrl = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}&units=metric`;
    const currentResponse = await fetch(currentUrl);
    
    if (!currentResponse.ok) {
      const errorText = await currentResponse.text();
      throw new Error(`Failed to fetch current weather: ${currentResponse.status} - ${errorText}`);
    }
    
    // Fetch 5-day forecast
    const forecastUrl = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}&units=metric`;
    const forecastResponse = await fetch(forecastUrl);
    
    if (!forecastResponse.ok) {
      const errorText = await forecastResponse.text();
      throw new Error(`Failed to fetch forecast: ${forecastResponse.status} - ${errorText}`);
    }
    
    const currentData = await safeJsonParse(currentResponse);
    const forecastData = await safeJsonParse(forecastResponse);
    
    // Process current weather
    const current = {
      temperature: Math.round(currentData.main.temp),
      feels_like: Math.round(currentData.main.feels_like),
      condition: getWeatherCondition(currentData.weather[0].id),
      description: currentData.weather[0].description,
      humidity: currentData.main.humidity,
      wind_speed: Math.round(currentData.wind.speed * 3.6), // Convert m/s to km/h
      visibility: Math.round((currentData.visibility || 10000) / 1000), // Convert m to km
      pressure: currentData.main.pressure,
      uv_index: 5, // OpenWeather free tier doesn't include UV index
      sunrise: formatTime(currentData.sys.sunrise)
    };
    
    // Process hourly forecast (next 24 hours from 5-day forecast)
    const hourly = forecastData.list.slice(0, 8).map(item => ({
      time: new Date(item.dt * 1000).toISOString(),
      temperature: Math.round(item.main.temp),
      condition: getWeatherCondition(item.weather[0].id),
      precipitation: Math.round((item.pop || 0) * 100) // Probability of precipitation as percentage
    }));
    
    // Process daily forecast (group by day)
    const dailyMap = new Map();
    
    forecastData.list.forEach(item => {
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
    
    // Convert daily map to array and calculate min/max temps
    const daily = Array.from(dailyMap.values()).slice(0, 7).map(day => ({
      date: day.date,
      temp_max: Math.round(Math.max(...day.temps)),
      temp_min: Math.round(Math.min(...day.temps)),
      condition: day.conditions[0], // Use first condition of the day
      description: day.descriptions[0] // Use first description of the day
    }));
    
    return { current, hourly, daily };
    
  } catch (error) {
    console.error('Weather API Error:', error.message);
    let errorMessage = 'Failed to fetch weather data';
    if (error.message.includes('401')) {
      errorMessage = 'Weather API authentication failed. Please check your API key.';
    } else if (error.message.includes('404')) {
      errorMessage = error.message;
    }
    throw new Error(errorMessage);
  }
}

export async function fetchNepalCities() {
  console.log('Fetching weather for Nepal cities');

  const locations = [
    { name: 'Kathmandu', country: 'NP' },
    { name: 'Pokhara', country: 'NP' },
    { name: 'Biratnagar', country: 'NP' },
    { name: 'Dharan', country: 'NP' }
  ];

  try {
    const locationPromises = locations.map(async (location) => {
      try {
        const url = `${BASE_URL}/weather?q=${location.name},${location.country}&appid=${OPENWEATHER_API_KEY}&units=metric`;
        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        
        const data = await safeJsonParse(response);
        
        return {
          name: location.name,
          country: 'Nepal',
          temperature: Math.round(data.main.temp),
          condition: getWeatherCondition(data.weather[0].id),
          description: data.weather[0].description
        };
      } catch (error) {
        console.error(`Error fetching weather for ${location.name}:`, error.message);
        throw error; // Re-throw to be caught by the outer catch
      }
    });

    return await Promise.all(locationPromises);
    
  } catch (error) {
    console.error('Nepal cities API Error:', error);
    throw new Error('Failed to fetch Nepal cities weather data');
  }
}
