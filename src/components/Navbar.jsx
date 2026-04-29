import React from 'react';
import { CloudRain, Menu, Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import TemperatureToggle from './TemperatureToggle';

const Navbar = ({ unit, onToggleUnit, theme, onToggleTheme }) => {
  return (
    <nav className="w-full border-b border-gray-200 dark:border-white/5 bg-white/50 dark:bg-dark-900/50 backdrop-blur-md sticky top-0 z-40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <motion.div 
          className="flex items-center gap-3 cursor-pointer group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="p-2 bg-gradient-to-br from-brand-purple to-brand-orange rounded-xl shadow-lg">
            <CloudRain size={24} className="text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white group-hover:text-brand-orange transition-colors">
            AuraWeather
          </span>
        </motion.div>
        
        <div className="flex items-center gap-4">
          <TemperatureToggle unit={unit} onToggle={onToggleUnit} />
          
          <motion.button
            onClick={onToggleTheme}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="text-gray-600 dark:text-gray-400 hover:text-brand-purple dark:hover:text-white transition-colors p-2 rounded-full hover:bg-gray-200 dark:hover:bg-white/10"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </motion.button>

          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="text-gray-600 dark:text-gray-400 hover:text-brand-purple dark:hover:text-white transition-colors p-2 rounded-full hover:bg-gray-200 dark:hover:bg-white/10"
          >
            <Menu size={20} />
          </motion.button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
