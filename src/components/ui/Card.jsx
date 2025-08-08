import React from 'react';

const Card = ({ 
  children, 
  className = "", 
  hover = false,
  onClick = null 
}) => {
  const baseClasses = "bg-white/10 backdrop-blur-md rounded-sm border-b-2 border-white/20 shadow-xl";
  const hoverClasses = hover ? "hover:bg-white/15 transition-all duration-300 transform hover:scale-105" : "";
  const clickableClasses = onClick ? "cursor-pointer" : "";
  
  return (
    <div 
      className={`${baseClasses} ${hoverClasses} ${clickableClasses} ${className}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      } : undefined}
      style={{
        backdropFilter: 'blur(15px)',
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)'
      }}
    >
      {children}
    </div>
  );
};

export default Card;
