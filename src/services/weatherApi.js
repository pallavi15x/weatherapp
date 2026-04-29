import axios from 'axios';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const weatherApi = axios.create({
  baseURL: BASE_URL,
  params: {
    appid: API_KEY,
    units: 'metric',
  },
});

// --- MOCK DATA FALLBACK ---
// If the user hasn't provided an API key, we return this beautiful mock data 
// so they can still see the UI in action without getting an error.

const mockWeather = (city = "Demo City") => ({
  name: city,
  sys: { country: "US", sunrise: Date.now()/1000 - 10000, sunset: Date.now()/1000 + 30000 },
  main: { temp: 24, temp_max: 27, temp_min: 19, feels_like: 25, humidity: 60, pressure: 1012 },
  weather: [{ description: "broken clouds", icon: "04d", main: "Clouds" }],
  wind: { speed: 5.5 },
  visibility: 10000,
  clouds: { all: 40 },
  dt: Date.now()/1000
});

const mockForecast = () => ({
  list: Array.from({length: 10}).map((_, i) => ({
    dt: (Date.now()/1000) + (i * 10800),
    main: { temp: 24 + Math.sin(i)*5, feels_like: 25 + Math.sin(i)*5, humidity: 55 },
    weather: [{ main: "Clear", description: "clear sky", icon: "01d" }],
    wind: { speed: 4.2 }
  }))
});

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchWeatherByCoords = async (lat, lon) => {
  if (!API_KEY || API_KEY === 'your_actual_api_key_here') {
    await delay(1000); // simulate network request
    return mockWeather("Your Location");
  }
  const response = await weatherApi.get('/weather', { params: { lat, lon } });
  return response.data;
};

export const fetchWeatherByCity = async (city) => {
  if (!API_KEY || API_KEY === 'your_actual_api_key_here') {
    if (city.toLowerCase() === 'error' || city.toLowerCase() === 'unknown') {
      throw { response: { status: 404 } }; // simulate city not found
    }
    await delay(1000);
    return mockWeather(city);
  }
  const response = await weatherApi.get('/weather', { params: { q: city } });
  return response.data;
};

export const fetchForecastByCoords = async (lat, lon) => {
  if (!API_KEY || API_KEY === 'your_actual_api_key_here') {
    return mockForecast();
  }
  const response = await weatherApi.get('/forecast', { params: { lat, lon } });
  return response.data;
};

export const fetchForecastByCity = async (city) => {
  if (!API_KEY || API_KEY === 'your_actual_api_key_here') {
    return mockForecast();
  }
  const response = await weatherApi.get('/forecast', { params: { q: city } });
  return response.data;
};
