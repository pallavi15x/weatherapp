import React from 'react';
import { motion } from 'framer-motion';

const TemperatureToggle = ({ unit, onToggle }) => {
  const isFahrenheit = unit === 'F';

  return (
    <div 
      className="relative flex items-center bg-gray-200/80 dark:bg-dark-900/80 p-1 rounded-full cursor-pointer border border-gray-300 dark:border-white/10 shadow-inner w-16 h-8 hover:bg-gray-300 dark:hover:bg-dark-800 transition-colors"
      onClick={onToggle}
      title={`Switch to °${isFahrenheit ? 'C' : 'F'}`}
    >
      <motion.div 
        className="absolute w-6 h-6 bg-gradient-to-br from-brand-purple to-brand-orange rounded-full shadow-[0_0_8px_rgba(157,78,221,0.5)]"
        animate={{ x: isFahrenheit ? 32 : 4 }}
        transition={{ type: "spring", stiffness: 500, damping: 25 }}
      />
      <div className="w-full flex justify-between px-2 text-xs font-bold z-10 pointer-events-none">
        <span className={!isFahrenheit ? "text-white drop-shadow-md" : "text-gray-500"}>°C</span>
        <span className={isFahrenheit ? "text-white drop-shadow-md" : "text-gray-500"}>°F</span>
      </div>
    </div>
  );
};

export default TemperatureToggle;
