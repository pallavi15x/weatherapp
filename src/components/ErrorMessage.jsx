import React from 'react';
import { AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const ErrorMessage = ({ message }) => {
  if (!message) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto mt-4 p-4 glass-card border-red-500/30 rounded-xl flex items-center gap-4 bg-white/50 dark:bg-dark-800/60"
    >
      <div className="p-2 bg-red-500/10 rounded-full">
        <AlertCircle className="text-red-500" size={24} />
      </div>
      <div>
        <h4 className="text-red-500 font-bold mb-1">Oops!</h4>
        <p className="text-gray-700 dark:text-gray-300 text-sm">{message}</p>
      </div>
    </motion.div>
  );
};

export default ErrorMessage;
