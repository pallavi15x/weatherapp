import React from 'react';
import { motion } from 'framer-motion';

const Loader = ({ message = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 mt-12">
      <div className="relative w-20 h-20">
        <motion.div
          className="absolute inset-0 rounded-full border-t-4 border-brand-purple opacity-70"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-2 rounded-full border-r-4 border-brand-orange opacity-70"
          animate={{ rotate: -360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-4 rounded-full border-b-4 border-gray-400 dark:border-white/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
        />
      </div>
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 text-gray-700 dark:text-gray-300 font-medium tracking-wide"
      >
        {message}
      </motion.p>
    </div>
  );
};

export default Loader;
