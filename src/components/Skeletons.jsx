import React from 'react';
import { motion } from 'framer-motion';

export const WeatherCardSkeleton = () => (
  <div className="w-full max-w-4xl mx-auto glass-card rounded-[2rem] overflow-hidden shadow-2xl relative mt-8 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
    <div className="flex flex-col items-center md:items-start text-center md:text-left w-full md:w-1/2">
      <motion.div 
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="h-12 w-48 bg-gray-300 dark:bg-gray-600/30 rounded-lg mb-4" 
      />
      <motion.div 
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ repeat: Infinity, duration: 2, delay: 0.2, ease: "easeInOut" }}
        className="h-6 w-32 bg-gray-300 dark:bg-gray-600/30 rounded-md mb-8" 
      />
      <div className="flex items-center gap-4">
        <motion.div 
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ repeat: Infinity, duration: 2, delay: 0.4, ease: "easeInOut" }}
          className="h-24 w-32 bg-brand-orange/20 rounded-xl" 
        />
        <motion.div 
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ repeat: Infinity, duration: 2, delay: 0.6, ease: "easeInOut" }}
          className="h-16 w-16 bg-brand-purple/20 rounded-xl" 
        />
      </div>
    </div>
    
    <div className="w-full md:w-auto flex flex-col items-center">
      <motion.div 
        animate={{ opacity: [0.2, 0.5, 0.2] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        className="w-40 h-40 bg-gray-200 dark:bg-gray-500/20 rounded-full mb-8" 
      />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
        {[...Array(4)].map((_, i) => (
          <motion.div 
            key={i}
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ repeat: Infinity, duration: 2, delay: 0.1 * i, ease: "easeInOut" }}
            className="h-20 w-full bg-gray-200 dark:bg-gray-600/20 rounded-2xl" 
          />
        ))}
      </div>
    </div>
  </div>
);

export const ForecastCardSkeleton = () => (
  <motion.div 
    animate={{ opacity: [0.4, 0.8, 0.4] }}
    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
    className="flex flex-col items-center p-5 glass-card rounded-3xl min-w-[140px] shrink-0 border border-gray-200 dark:border-white/5 h-[220px]"
  >
    <div className="h-4 w-12 bg-gray-300 dark:bg-gray-600/30 rounded mb-2" />
    <div className="h-3 w-16 bg-gray-200 dark:bg-gray-600/20 rounded mb-4" />
    <div className="w-16 h-16 bg-brand-purple/10 dark:bg-brand-purple/20 rounded-full my-2" />
    <div className="h-6 w-10 bg-gray-300 dark:bg-gray-600/30 rounded mt-auto" />
  </motion.div>
);
