import { useState } from 'react';
import { 
  fetchWeatherByCoords, 
  fetchWeatherByCity, 
  fetchForecastByCoords, 
  fetchForecastByCity 
} from '../services/weatherApi';

const useWeather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getWeatherData = async (params) => {
    setLoading(true);
    setError(null);
    try {
      let weather, forecast;
      
      if (params.lat && params.lon) {
        weather = await fetchWeatherByCoords(params.lat, params.lon);
        forecast = await fetchForecastByCoords(params.lat, params.lon);
      } else if (params.city) {
        weather = await fetchWeatherByCity(params.city);
        forecast = await fetchForecastByCity(params.city);
      }

      setWeatherData(weather);
      setForecastData(forecast);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError('City not found. Please try again.');
      } else {
        setError(err.message || 'Failed to fetch weather data. Please check your connection or API key.');
      }
      setWeatherData(null);
      setForecastData(null);
    } finally {
      setLoading(false);
    }
  };

  return { weatherData, forecastData, loading, error, getWeatherData, setError };
};

export default useWeather;
