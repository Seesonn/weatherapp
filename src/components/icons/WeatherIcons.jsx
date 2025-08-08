import React from 'react';

// Sun Icon (SVG)
export const SunIcon = ({ className = "w-8 h-8", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="4" fill={color} />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 6.34L4.93 4.93M19.07 19.07l-1.41-1.41" 
          stroke={color} strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

// Cloud Icon (Emoji)
export const CloudIcon = ({ className = "w-8 h-8" }) => (
  <span className={`${className} flex items-center justify-center text-4xl`}>☁️</span>
);

// Rain Icon (Emoji)
export const RainIcon = ({ className = "w-8 h-8" }) => (
  <span className={`${className} flex items-center justify-center text-4xl`}>🌧️</span>
);

// Snow Icon (SVG)
export const SnowIcon = ({ className = "w-8 h-8", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2v20M17 7l-10 10M7 7l10 10" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    <circle cx="12" cy="6" r="1" fill={color}/>
    <circle cx="12" cy="12" r="1" fill={color}/>
    <circle cx="12" cy="18" r="1" fill={color}/>
    <circle cx="16" cy="8" r="1" fill={color}/>
    <circle cx="8" cy="8" r="1" fill={color}/>
    <circle cx="16" cy="16" r="1" fill={color}/>
    <circle cx="8" cy="16" r="1" fill={color}/>
  </svg>
);

// Thunderstorm Icon (SVG)
export const ThunderstormIcon = ({ className = "w-8 h-8", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 10h-1.26A8 8 0 1 0 9 20h1" fill={color} stroke={color} strokeWidth="1"/>
    <path d="M13 11l-4 6h4l-2 4 4-6h-4l2-4z" fill="#FFD700" stroke="#FFD700" strokeWidth="1"/>
  </svg>
);

// Location Pin Icon (SVG)
export const LocationIcon = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" 
          fill={color} stroke={color} strokeWidth="1"/>
    <circle cx="12" cy="10" r="3" fill="white"/>
  </svg>
);

// Search Icon (SVG)
export const SearchIcon = ({ className = "w-5 h-5", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="11" cy="11" r="8" stroke={color} strokeWidth="2"/>
    <path d="m21 21-4.35-4.35" stroke={color} strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

// Refresh Icon (SVG)
export const RefreshIcon = ({ className = "w-5 h-5", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" 
          stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 3v5h-5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" 
          stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 16H3v5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Humidity Icon (SVG)
export const HumidityIcon = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" 
          fill={color} stroke={color} strokeWidth="1"/>
  </svg>
);

// Wind Icon (SVG)
export const WindIcon = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" 
          stroke={color} strokeWidth="2" strokeLinecap="round"/>
    <path d="M9.6 4.6A2 2 0 1 1 11 8H2" 
          stroke={color} strokeWidth="2" strokeLinecap="round"/>
    <path d="M12.6 19.4A2 2 0 1 0 14 16H2" 
          stroke={color} strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

// Eye Icon (Visibility) (SVG)
export const EyeIcon = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" 
          stroke={color} strokeWidth="2"/>
    <circle cx="12" cy="12" r="3" stroke={color} strokeWidth="2"/>
  </svg>
);

// Pressure Icon (SVG)
export const PressureIcon = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2"/>
    <polyline points="12,6 12,12 16,14" stroke={color} strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

// UV Index Icon (SVG)
export const UVIcon = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="4" fill={color}/>
    <path d="M12 1v6M12 17v6M4.22 4.22l4.24 4.24M15.54 15.54l4.24 4.24M1 12h6M17 12h6M4.22 19.78l4.24-4.24M15.54 8.46l4.24-4.24" 
          stroke={color} strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

// Sunrise Icon (SVG)
export const SunriseIcon = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17 18a5 5 0 0 0-10 0" stroke={color} strokeWidth="2"/>
    <line x1="12" y1="2" x2="12" y2="9" stroke={color} strokeWidth="2"/>
    <line x1="4.22" y1="10.22" x2="5.64" y2="11.64" stroke={color} strokeWidth="2"/>
    <line x1="1" y1="18" x2="3" y2="18" stroke={color} strokeWidth="2"/>
    <line x1="21" y1="18" x2="23" y2="18" stroke={color} strokeWidth="2"/>
    <line x1="18.36" y1="11.64" x2="19.78" y2="10.22" stroke={color} strokeWidth="2"/>
    <line x1="23" y1="22" x2="1" y2="22" stroke={color} strokeWidth="2"/>
    <polyline points="8,6 12,2 16,6" stroke={color} strokeWidth="2"/>
  </svg>
);

// Error Icon (SVG)
export const ErrorIcon = ({ className = "w-12 h-12", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" fill={color}/>
    <line x1="15" y1="9" x2="9" y2="15" stroke="white" strokeWidth="2"/>
    <line x1="9" y1="9" x2="15" y2="15" stroke="white" strokeWidth="2"/>
  </svg>
);

// Loading Spinner (SVG)
export const LoadingIcon = ({ className = "w-8 h-8", color = "currentColor" }) => (
  <svg className={`${className} animate-spin`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" strokeOpacity="0.3"/>
    <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
  </svg>
);

// Helper function to get weather icon component
export const getWeatherIcon = (condition, size = "w-8 h-8", color = "currentColor") => {
  const iconProps = { className: size, color };
  
  switch (condition?.toLowerCase()) {
    case 'clear':
    case 'sunny':
      return <SunIcon {...iconProps} />;
    case 'clouds':
    case 'cloudy':
    case 'overcast':
      return <CloudIcon className={size} />;
    case 'rain':
    case 'drizzle':
    case 'shower':
      return <RainIcon className={size} />;
    case 'snow':
    case 'sleet':
      return <SnowIcon {...iconProps} />;
    case 'thunderstorm':
    case 'storm':
      return <ThunderstormIcon {...iconProps} />;
    default:
      return <CloudIcon className={size} />;
  }
};
