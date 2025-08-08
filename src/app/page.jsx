'use client'

import { useState, useEffect } from 'react'
import WeatherHeader from '@/src/components/WeatherHeader'
import CurrentWeather from '@/src/components/CurrentWeather'
import WeatherStats from '@/src/components/WeatherStats'
import HourlyForecast from '@/src/components/HourlyForecast'
import WeeklyForecast from '@/src/components/WeeklyForecast'
import LocationCards from '@/src/components/LocationCards'

export default function Home() {
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [currentLocation, setCurrentLocation] = useState('New York')

  useEffect(() => {
    fetchWeatherData(currentLocation)
  }, [currentLocation])

  const fetchWeatherData = async (location) => {
    setLoading(true)
    try {
      const response = await fetch(`/api/weather?location=${location}`)
      const data = await response.json()
      setWeatherData(data)
    } catch (error) {
      console.error('Error fetching weather data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading weather data...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <WeatherHeader 
          location={currentLocation} 
          onLocationChange={setCurrentLocation}
        />
        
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
        
        <LocationCards onLocationSelect={setCurrentLocation} />
      </div>
    </div>
  )
}
