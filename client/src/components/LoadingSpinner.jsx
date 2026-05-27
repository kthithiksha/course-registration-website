import React from 'react';

const LoadingSpinner = ({ message = 'Processing registration...' }) => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-dark-950/80 backdrop-blur-md">
      <div className="relative flex items-center justify-center p-8 rounded-2xl glass-panel shadow-2xl">
        {/* Outer glowing pulsing ring */}
        <div className="absolute w-24 h-24 rounded-full border border-primary-500/30 animate-ping"></div>
        
        {/* Inner rotating spinners */}
        <div className="relative w-16 h-16 rounded-full border-t-4 border-b-4 border-primary-500 animate-spin"></div>
        <div className="absolute w-10 h-10 rounded-full border-r-4 border-l-4 border-secondary-400 animate-spin animate-reverse"></div>
      </div>
      <p className="mt-6 text-lg font-medium tracking-wide text-primary-300 animate-pulse">
        {message}
      </p>
    </div>
  );
};

export default LoadingSpinner;
