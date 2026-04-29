import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, X, AlertCircle, History, Navigation } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SearchBar = ({ onSearch, error, onLocationClick, isLocating }) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const wrapperRef = useRef(null);

  // Debounce logic
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim()) {
        handleSearch(query, true);
      }
    }, 800);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [wrapperRef]);

  const handleSearch = (searchQuery, isAuto = false) => {
    if (!searchQuery.trim()) return;
    
    const updatedSearches = [
      searchQuery,
      ...recentSearches.filter(item => item.toLowerCase() !== searchQuery.toLowerCase())
    ].slice(0, 5); 
    
    setRecentSearches(updatedSearches);
    localStorage.setItem('recentSearches', JSON.stringify(updatedSearches));
    
    if (!isAuto) {
      setQuery(searchQuery);
      setIsFocused(false);
    }
    
    if (onSearch) {
      onSearch(searchQuery);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch(query);
      setIsFocused(false);
    }
  };

  const removeSearch = (e, itemToRemove) => {
    e.stopPropagation();
    const updated = recentSearches.filter(item => item !== itemToRemove);
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto" ref={wrapperRef}>
      <motion.div 
        className={`relative flex items-center w-full rounded-2xl glass-input overflow-hidden ${error ? 'border-red-500/50' : ''}`}
        animate={{ scale: isFocused ? 1.02 : 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <div className="pl-4 text-gray-500 dark:text-gray-400">
          <Search size={20} />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          placeholder="Search for a city..."
          className="w-full py-4 px-4 bg-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 outline-none font-medium"
        />
        {query && (
          <button 
            onClick={() => { setQuery(''); if (onSearch) onSearch(''); }}
            className="p-2 mr-1 text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors rounded-full hover:bg-gray-200 dark:hover:bg-white/10"
            title="Clear search"
          >
            <X size={18} />
          </button>
        )}
        
        <button
          onClick={onLocationClick}
          className={`p-2 mr-2 rounded-full transition-all duration-300 ${isLocating ? 'text-brand-orange animate-pulse' : 'text-gray-500 dark:text-gray-400 hover:text-brand-purple dark:hover:text-white hover:bg-gray-200 dark:hover:bg-brand-purple/10'}`}
          title="Use my location"
          disabled={isLocating}
        >
          <Navigation size={20} className={isLocating ? 'animate-spin' : ''} />
        </button>

        <button 
          onClick={() => { handleSearch(query); setIsFocused(false); }}
          className="bg-brand-purple hover:bg-brand-orange text-white px-6 py-4 font-semibold transition-colors duration-300 border-l border-white/10"
        >
          Search
        </button>
      </motion.div>

      {error && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full mt-4 p-4 glass-card border-red-500/30 rounded-xl text-red-500 flex items-center gap-3 shadow-lg z-10"
        >
          <AlertCircle size={20} className="text-red-500 min-w-5" />
          <span className="text-sm font-medium">{error}</span>
        </motion.div>
      )}

      <AnimatePresence>
        {isFocused && recentSearches.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full mt-3 glass-card rounded-2xl overflow-hidden z-50 shadow-2xl"
          >
            <div className="p-3 bg-gray-100/80 dark:bg-dark-800/80 border-b border-gray-200 dark:border-white/5">
              <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-2">
                <History size={14} /> Recent Searches
              </h3>
            </div>
            <ul className="max-h-60 overflow-y-auto py-1">
              {recentSearches.map((item, index) => (
                <li key={index}>
                  <button
                    onClick={() => { setQuery(item); handleSearch(item); setIsFocused(false); }}
                    className="w-full text-left px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/10 hover:text-brand-orange dark:hover:text-brand-orange transition-all duration-200 flex items-center justify-between group"
                  >
                    <span className="flex items-center gap-3 font-medium">
                      <MapPin size={18} className="text-gray-400 dark:text-gray-500 group-hover:text-brand-orange transition-colors" />
                      {item}
                    </span>
                    <span 
                      onClick={(e) => removeSearch(e, item)}
                      className="text-gray-400 dark:text-gray-500 opacity-0 group-hover:opacity-100 hover:text-red-500 dark:hover:text-red-400 p-1.5 rounded-full hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
                      title="Remove from history"
                    >
                      <X size={16} />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchBar;
