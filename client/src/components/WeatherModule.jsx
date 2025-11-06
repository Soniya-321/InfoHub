import { useState, useEffect, useCallback, useRef } from 'react'; 
import { getWeather } from '../services/api';
import { WiHumidity } from "react-icons/wi";
import { FiWind } from "react-icons/fi";

function WeatherModule({ city, setCity }) {
  const [weather, setWeather] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const isInitialMount = useRef(true);

  const fetchWeather = useCallback(async () => {
    if (!city.trim()) {
      setError('Please enter a city name.');
      return;
    }
    setIsLoading(true);
    setError('');
    try {
      const response = await getWeather(city);
      setWeather(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Could not fetch weather data. Please try again.');
      setWeather(null);
    } finally {
      setIsLoading(false);
    }
  }, [city]); 

  useEffect(() => {
    if (isInitialMount.current) {
      if (city) {
        fetchWeather();
      }
      isInitialMount.current = false;
    }
  }, [city, fetchWeather]); 

  return (
    <div className="w-full max-w-xl mx-auto p-4 bg-gray-100 rounded-2xl font-sans">
      <div className="bg-white rounded-xl shadow-lg">
        <div className="p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Weather Forecast</h2>
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <div className="grow">
              <label htmlFor="city" className="block text-sm font-medium text-gray-600 mb-1">City Name</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter city name"
                className="w-full h-12 border border-gray-300 rounded-lg px-4 py-2 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                onKeyUp={(e) => e.key === 'Enter' && fetchWeather()}
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={fetchWeather}
                disabled={isLoading}
                className="w-full sm:w-auto h-12 bg-blue-600 text-white font-semibold py-2 px-8 rounded-lg hover:bg-blue-700 transition-all duration-200 transform hover:scale-105 disabled:scale-100 disabled:bg-gray-400 shadow-md cursor-pointer"
              >
                {isLoading ? 'Loading...' : 'Get Weather'}
              </button>
            </div>
          </div>

          {isLoading && <div className="text-center py-8"><div className="inline-block animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600"></div></div>}
          
          {error && <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg" role="alert">{error}</div>}
          
          {weather && !isLoading && (
            <div className="text-center animate-fadeIn">
              <h3 className="text-4xl font-bold text-gray-800 mb-2">{weather.city}</h3>
              <p className="text-lg text-gray-500 capitalize">{weather.condition}</p>
              
              <div className="flex items-center justify-center my-1">
                <img src={`https://openweathermap.org/img/wn/${weather.icon}@4x.png`} alt={weather.condition} className="w-32 h-32" />
                <p className="text-7xl font-light text-gray-800 ml-0">{weather.temperature}°</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
                <div className="bg-linear-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200 gap-3 flex flex-row items-center justify-center text-center">
                  <WiHumidity className="text-4xl text-blue-600" />
                  <div>
                    <p className="text-sm font-semibold text-blue-700 uppercase tracking-wide">Humidity</p>
                    <p className="text-3xl font-bold text-gray-800">{weather.humidity}%</p>
                  </div>
                </div>
                <div className="bg-linear-to-br from-yellow-50 to-yellow-100 rounded-xl p-6 border border-yellow-200 gap-3 flex flex-row items-center justify-center text-center">
                  <FiWind className="text-4xl text-yellow-700" />
                  <div>
                    <p className="text-sm font-semibold text-yellow-700 uppercase tracking-wide">Wind Speed</p>
                    <p className="text-3xl font-bold text-gray-800">{weather.windSpeed} m/s</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default WeatherModule;