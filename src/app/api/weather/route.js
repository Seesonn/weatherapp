import { NextResponse } from 'next/server'

// Mock weather data - replace with real API calls
const generateMockWeatherData = (location) => {
  const baseTemp = Math.floor(Math.random() * 30) + 5
  const conditions = ['clear', 'clouds', 'rain', 'snow']
  const condition = conditions[Math.floor(Math.random() * conditions.length)]
  
  return {
    current: {
      temperature: baseTemp,
      feels_like: baseTemp + Math.floor(Math.random() * 5) - 2,
      condition: condition,
      description: condition === 'clear' ? 'sunny' : condition,
      humidity: Math.floor(Math.random() * 40) + 40,
      wind_speed: Math.floor(Math.random() * 20) + 5,
      visibility: Math.floor(Math.random() * 10) + 5,
      pressure: Math.floor(Math.random() * 50) + 1000,
      uv_index: Math.floor(Math.random() * 10) + 1,
      sunrise: '6:30 AM'
    },
    hourly: Array.from({ length: 24 }, (_, i) => ({
      time: new Date(Date.now() + i * 3600000).toISOString(),
      temperature: baseTemp + Math.floor(Math.random() * 10) - 5,
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      precipitation: Math.floor(Math.random() * 100)
    })),
    daily: Array.from({ length: 7 }, (_, i) => ({
      date: new Date(Date.now() + i * 86400000).toISOString(),
      temp_max: baseTemp + Math.floor(Math.random() * 8),
      temp_min: baseTemp - Math.floor(Math.random() * 8),
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      description: 'partly cloudy'
    }))
  }
}

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const location = searchParams.get('location') || 'New York'
  
  try {
    // In a real app, you would call a weather API here
    // const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${process.env.OPENWEATHER_API_KEY}`)
    // const data = await response.json()
    
    const mockData = generateMockWeatherData(location)
    
    return NextResponse.json(mockData)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch weather data' },
      { status: 500 }
    )
  }
}
