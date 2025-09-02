import React, { useEffect } from 'react';

const SplashScreen = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="animate-bounce">
        <img src="public/college_logo.png" alt="College Logo" className="w-48 h-48" />
      </div>
    </div>
  );
};

export default SplashScreen;