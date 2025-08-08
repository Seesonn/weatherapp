import React from 'react';
import { 
  HumidityIcon, 
  WindIcon, 
  EyeIcon, 
  PressureIcon, 
  UVIcon, 
  SunriseIcon 
} from './icons/WeatherIcons.jsx';

export default function WeatherStats({ data }) {
  if (!data) return null;

  const stats = [
    {
      icon: <HumidityIcon className="w-6 h-6" color="#60A5FA" />,
      label: 'Humidity',
      value: `${data.humidity}%`,
      color: 'text-blue-300'
    },
    {
      icon: <WindIcon className="w-6 h-6" color="#34D399" />,
      label: 'Wind Speed',
      value: `${data.wind_speed} km/h`,
      color: 'text-green-300'
    },
    {
      icon: <EyeIcon className="w-6 h-6" color="#A78BFA" />,
      label: 'Visibility',
      value: `${data.visibility} km`,
      color: 'text-purple-300'
    },
    {
      icon: <PressureIcon className="w-6 h-6" color="#FB923C" />,
      label: 'Pressure',
      value: `${data.pressure} hPa`,
      color: 'text-orange-300'
    },
    {
      icon: <UVIcon className="w-6 h-6" color="#F87171" />,
      label: 'UV Index',
      value: data.uv_index,
      color: 'text-red-300'
    },
    {
      icon: <SunriseIcon className="w-6 h-6" color="#FDE047" />,
      label: 'Sunrise',
      value: data.sunrise,
      color: 'text-yellow-300'
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 animate-fadeIn">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white/10 backdrop-blur-md rounded-sm border-b-2 border-white/20 p-4 shadow-md hover:bg-white/15 transition-all duration-300 transform hover:scale-105"
        >
          <div className="flex items-center gap-3">
            <div className="transform hover:scale-110 transition-transform duration-200">
              {stat.icon}
            </div>
            <div>
              <div className="text-white/60 text-sm">{stat.label}</div>
              <div className="text-white text-lg font-semibold">{stat.value}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
