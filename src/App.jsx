import { useEffect, useState, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import ErrorMessage from './components/ErrorMessage';
import ErrorBoundary from './components/ErrorBoundary';
import { WeatherCardSkeleton, ForecastCardSkeleton } from './components/Skeletons';
import useGeolocation from './hooks/useGeolocation';
import useWeather from './hooks/useWeather';

// Lazy load heavy components
const WeatherCard = lazy(() => import('./components/WeatherCard'));
const ForecastCard = lazy(() => import('./components/ForecastCard'));

function App() {
  const [unit, setUnit] = useState('C');
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });
  
  const { location, error: geoError, isLoading: isGeoLoading, getLocation } = useGeolocation();
  const { weatherData, forecastData, loading: isWeatherLoading, error: weatherError, getWeatherData } = useWeather();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  const toggleUnit = () => setUnit(prev => prev === 'C' ? 'F' : 'C');

  useEffect(() => {
    if (location) {
      getWeatherData({ lat: location.lat, lon: location.lon });
    }
  }, [location]);

  const handleSearch = (city) => {
    if (!city.trim()) return;
    getWeatherData({ city });
  };

  const isLoading = isGeoLoading || isWeatherLoading;
  const error = weatherError || geoError;
  const displayForecast = forecastData ? forecastData.list.slice(0, 10) : [];

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden transition-colors duration-500">
      <Navbar unit={unit} onToggleUnit={toggleUnit} theme={theme} onToggleTheme={toggleTheme} />

      <main className="flex-grow py-8 px-4 sm:px-6 lg:px-8 relative z-10">
        <ErrorBoundary>
          <div className="max-w-7xl mx-auto flex flex-col items-center">
            
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-8"
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-brand-purple to-brand-orange">
                Discover the Weather
              </h1>
            </motion.div>

            <SearchBar 
              onSearch={handleSearch} 
              onLocationClick={getLocation}
              isLocating={isGeoLoading}
              error={error}
            />

            <div className="w-full max-w-5xl mt-8">
              {isLoading ? (
                <div className="flex flex-col gap-10 w-full">
                  <WeatherCardSkeleton />
                  <div className="w-full max-w-4xl mx-auto">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6 ml-2 flex items-center gap-2">
                      <span className="w-2 h-6 bg-brand-orange rounded-full"></span>
                      Upcoming Forecast
                    </h3>
                    <div className="flex overflow-x-hidden pb-6 pt-2 gap-4 px-2">
                      {[...Array(5)].map((_, i) => (
                        <ForecastCardSkeleton key={i} />
                      ))}
                    </div>
                  </div>
                </div>
              ) : weatherData ? (
                <div className="flex flex-col gap-10 w-full">
                  
                  <Suspense fallback={<WeatherCardSkeleton />}>
                    <WeatherCard data={weatherData} unit={unit} />
                  </Suspense>

                  {displayForecast.length > 0 && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="w-full max-w-4xl mx-auto"
                    >
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6 ml-2 flex items-center gap-2">
                        <span className="w-2 h-6 bg-brand-orange rounded-full"></span>
                        Upcoming Forecast
                      </h3>
                      
                      <div className="flex overflow-x-auto pb-6 pt-2 gap-4 snap-x hide-scrollbar px-2">
                        <Suspense fallback={<div className="flex gap-4">{[...Array(5)].map((_, i) => <ForecastCardSkeleton key={i} />)}</div>}>
                          {displayForecast.map((item, index) => (
                            <div key={item.dt} className="snap-start">
                              <ForecastCard data={item} index={index} unit={unit} />
                            </div>
                          ))}
                        </Suspense>
                      </div>
                    </motion.div>
                  )}

                </div>
              ) : !error && !isLoading ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-gray-500 dark:text-gray-400 mt-16 glass-card p-8 rounded-3xl max-w-md mx-auto"
                >
                  <p>Search for a city or click the location icon in the search bar to get started.</p>
                </motion.div>
              ) : null}
            </div>

          </div>
        </ErrorBoundary>
      </main>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  )
}

export default App;
