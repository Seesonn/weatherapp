import React, { useState, useEffect } from 'react';

const BackgroundManager = ({ children }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  // Single background configuration
  const background = {
    url: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    overlay: 'linear-gradient(135deg, rgba(102, 126, 234, 0.61) 0%, rgba(118, 75, 162, 0.34) 100%)',
    name: 'Dramatic Sky'
  };

  useEffect(() => {
    // Preload the background image
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => setImageLoaded(true);
    img.onerror = () => {
      console.warn('Failed to load background image, using fallback');
      setImageLoaded(true);
    };
    img.src = background.url;
  }, []);

  return (
    <div 
      className={`min-h-screen transition-all duration-1000 ${imageLoaded ? 'opacity-100' : 'opacity-90'}`}
      style={{
        background: imageLoaded 
          ? `${background.overlay}, url('${background.url}') center/cover no-repeat fixed`
          : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}
    >
      {/* Loading indicator */}
      {!imageLoaded && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-40">
          <div className="bg-white/10 backdrop-blur-md rounded-sm p-4 text-white text-center">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mx-auto mb-2"></div>
            <div className="text-sm">Loading background...</div>
          </div>
        </div>
      )}

      {children}
    </div>
  );
};

export default BackgroundManager;
