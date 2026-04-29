import React, { useState } from 'react';
import { Droplets, Wind, Thermometer, Sunrise, Sunset, Eye, Gauge, Cloud } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { convertTemp } from '../utils/formatters';

const WeatherCard = ({ data, unit }) => {
  const [expanded, setExpanded] = useState(false);

  if (!data) return null;

  const { name, main, weather, wind, sys, visibility, clouds } = data;
  const description = weather[0]?.description || "Unknown";
  const iconCode = weather[0]?.icon;

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const DetailItem = ({ icon: Icon, label, value }) => (
    <motion.div 
      layout
      className="flex flex-col items-center p-3 rounded-2xl bg-white/50 dark:bg-white/5 hover:bg-white/70 dark:hover:bg-white/10 transition-colors border border-gray-200 dark:border-white/5 shadow-sm dark:shadow-none"
    >
      <Icon size={20} className="text-brand-purple mb-2" />
      <span className="text-xs text-gray-500 dark:text-gray-400 mb-1">{label}</span>
      <span className="font-medium text-gray-800 dark:text-white">{value}</span>
    </motion.div>
  );

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: "spring" }}
      onClick={() => setExpanded(!expanded)}
      className="w-full max-w-4xl mx-auto glass-card rounded-[2rem] overflow-hidden relative mt-8 cursor-pointer group"
    >
      {/* Decorative gradient blobs */}
      <div className="absolute -top-32 -right-32 w-64 h-64 bg-brand-purple/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none" />

      <motion.div layout className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
        
        {/* Main Temperature & City */}
        <motion.div layout className="flex flex-col items-center md:items-start text-center md:text-left">
          <motion.h2 layout className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-brand-orange transition-colors duration-300">
            {name}{sys?.country ? `, ${sys.country}` : ''}
          </motion.h2>
          <motion.p layout className="text-gray-500 dark:text-gray-400 capitalize text-lg font-medium tracking-wide mb-6">
            {description}
          </motion.p>
          <motion.div layout className="flex items-center gap-4">
            <span className="text-7xl md:text-8xl font-light text-transparent bg-clip-text bg-gradient-to-br from-gray-900 to-gray-500 dark:from-white dark:to-gray-400 drop-shadow-sm">
              {convertTemp(main.temp, unit)}°
            </span>
            <div className="flex flex-col items-start text-sm font-medium text-gray-600 dark:text-gray-400 bg-white/50 dark:bg-dark-900/50 p-2 rounded-xl border border-gray-200 dark:border-white/5 shadow-sm dark:shadow-none">
              <span className="flex items-center gap-1"><span className="text-brand-orange font-bold">H:</span> {convertTemp(main.temp_max, unit)}°</span>
              <span className="flex items-center gap-1 mt-1"><span className="text-brand-purple font-bold">L:</span> {convertTemp(main.temp_min, unit)}°</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Icon & Base Details */}
        <motion.div layout className="w-full md:w-auto flex flex-col items-center">
          <motion.img 
            layout
            initial={{ y: 0 }}
            animate={{ y: [-10, 10, -10] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            src={`https://openweathermap.org/img/wn/${iconCode}@4x.png`} 
            alt={description}
            className="w-48 h-48 drop-shadow-2xl object-contain filter"
            style={{ filter: 'drop-shadow(0px 10px 20px rgba(157, 78, 221, 0.4))' }}
          />
          
          <motion.div layout className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full mt-4">
            <DetailItem icon={Thermometer} label="Feels Like" value={`${convertTemp(main.feels_like, unit)}°`} />
            <DetailItem icon={Droplets} label="Humidity" value={`${main.humidity}%`} />
            <DetailItem icon={Wind} label="Wind" value={`${Math.round(wind.speed * 3.6)} km/h`} />
            <DetailItem icon={Sunset} label="Sunset" value={sys?.sunset ? formatTime(sys.sunset) : 'N/A'} />
          </motion.div>
        </motion.div>

      </motion.div>

      {/* Expanded Details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-gray-200 dark:border-white/10 bg-gray-50/50 dark:bg-dark-800/30 backdrop-blur-md"
          >
            <div className="p-8 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="flex items-center gap-3">
                <Sunrise className="text-brand-orange" size={24} />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Sunrise</p>
                  <p className="text-gray-900 dark:text-white font-medium">{sys?.sunrise ? formatTime(sys.sunrise) : 'N/A'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Gauge className="text-brand-purple" size={24} />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Pressure</p>
                  <p className="text-gray-900 dark:text-white font-medium">{main.pressure} hPa</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Eye className="text-brand-orange" size={24} />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Visibility</p>
                  <p className="text-gray-900 dark:text-white font-medium">{(visibility / 1000).toFixed(1)} km</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Cloud className="text-brand-purple" size={24} />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Cloudiness</p>
                  <p className="text-gray-900 dark:text-white font-medium">{clouds?.all || 0}%</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div layout className="w-full flex justify-center pb-4 text-xs text-gray-400 dark:text-gray-500 font-medium">
        {expanded ? "Click to collapse" : "Click to expand details"}
      </motion.div>

    </motion.div>
  );
};

export default WeatherCard;
