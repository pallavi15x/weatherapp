import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Thermometer, Droplets, Wind } from 'lucide-react';
import { convertTemp } from '../utils/formatters';

const ForecastCard = ({ data, index, unit }) => {
  const [expanded, setExpanded] = useState(false);

  if (!data) return null;

  const date = new Date(data.dt * 1000);
  const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
  const time = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  const iconCode = data.weather[0]?.icon;
  const description = data.weather[0]?.main;

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -5, scale: expanded ? 1 : 1.05 }}
      onClick={() => setExpanded(!expanded)}
      className="flex flex-col p-5 glass-card rounded-3xl min-w-[140px] shrink-0 hover:bg-white/80 dark:hover:bg-white/10 transition-colors cursor-pointer group h-fit overflow-hidden border border-gray-200 dark:border-white/5 hover:border-brand-purple/30 dark:hover:border-brand-purple/30"
    >
      <motion.div layout className="flex flex-col items-center justify-between">
        <div className="text-center mb-2">
          <span className="block text-gray-700 dark:text-gray-300 font-bold mb-1 text-sm">{dayName}</span>
          <span className="block text-xs text-brand-orange font-medium">{time}</span>
        </div>
        
        <motion.img 
          layout
          src={`https://openweathermap.org/img/wn/${iconCode}@2x.png`} 
          alt={description}
          className="w-16 h-16 drop-shadow-lg group-hover:drop-shadow-[0_0_12px_rgba(157,78,221,0.4)] transition-all"
        />
        
        <div className="text-center mt-2">
          <span className="block text-2xl font-bold text-gray-900 dark:text-white mb-1">{convertTemp(data.main.temp, unit)}°</span>
          <span className="block text-xs text-gray-500 capitalize font-medium">{description}</span>
        </div>
      </motion.div>

      {/* Expanded Forecast Details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full flex flex-col gap-2 pt-4 border-t border-gray-200 dark:border-white/10"
          >
            <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-300">
              <span className="flex items-center gap-1"><Thermometer size={12} className="text-brand-orange" /> Feels</span>
              <span className="font-medium text-gray-900 dark:text-white">{convertTemp(data.main.feels_like, unit)}°</span>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-300">
              <span className="flex items-center gap-1"><Droplets size={12} className="text-brand-purple opacity-80" /> Hum</span>
              <span className="font-medium text-gray-900 dark:text-white">{data.main.humidity}%</span>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-300">
              <span className="flex items-center gap-1"><Wind size={12} className="text-gray-400" /> Wind</span>
              <span className="font-medium text-gray-900 dark:text-white">{Math.round(data.wind.speed * 3.6)}<span className="text-[10px] text-gray-500 ml-0.5">km/h</span></span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ForecastCard;
