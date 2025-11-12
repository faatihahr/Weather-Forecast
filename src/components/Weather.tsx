import React, { useState, useEffect, useCallback } from 'react'
import "./Weather.css"
import searchIcon from "../assets/search_icon.png"
import { getBMKGWeatherData, isValidCity as checkValidCity } from '../services/bmkgWeatherAPI'

// Weather data types
interface WeatherData {
  city: string;
  hourlyForecast: HourlyForecast[];
}

interface HourlyForecast {
  time: string;
  temp: number;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
}

const Weather = () => {
  const [city, setCity] = useState<string>('');
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [debouncedCity, setDebouncedCity] = useState<string>('');

  // Valid cities
  const validCities = ['Jakarta', 'Bekasi', 'Depok'];

  // Debouncing logic - wait 500ms after user stops typing
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedCity(city);
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [city]);

  // Fetch weather data when debounced city changes
  useEffect(() => {
    if (debouncedCity.trim() === '') {
      setWeatherData(null);
      setError('');
      return;
    }

    fetchWeatherData(debouncedCity);
  }, [debouncedCity]);

  const fetchWeatherData = async (cityName: string) => {
    // Validate city using BMKG API validator
    if (!checkValidCity(cityName)) {
      setError(`Kota tidak valid. Pilih: ${validCities.join(', ')}`);
      setWeatherData(null);
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Using BMKG Weather API
      console.log('Fetching weather data from BMKG for:', cityName);

      const data: any = await getBMKGWeatherData(cityName);
      console.log('BMKG weather data received:', data);

      // Process hourly forecast (take first 8 entries = 24 hours)
      const hourlyForecast: HourlyForecast[] = data.list.slice(0, 8).map((item: any) => ({
        time: new Date(item.dt * 1000).toLocaleTimeString('id-ID', { 
          hour: '2-digit', 
          minute: '2-digit' 
        }),
        temp: Math.round(item.main.temp),
        description: item.weather[0].description,
        icon: item.weather[0].icon,
        humidity: item.main.humidity,
        windSpeed: item.wind.speed
      }));

      setWeatherData({
        city: data.city.name,
        hourlyForecast
      });
      setError('');
    } catch (err: any) {
      console.error('Fetch error:', err);
      setError(err.message || 'Terjadi kesalahan saat mengambil data cuaca. Silakan coba lagi.');
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCity(e.target.value);
  };

  const handleSearch = () => {
    if (city.trim() === '') {
      setError('Mohon masukkan nama kota');
      setWeatherData(null);
      return;
    }
    setDebouncedCity(city);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className='weather'>
      <h1 className='weather-title'>Weather Forecast</h1>
      
      <div className='search-bar'>
        <input 
          type="text" 
          placeholder='Masukkan nama kota (Jakarta, Bekasi, Depok)'
          value={city}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
        />
        <img 
          src={searchIcon} 
          alt="search" 
          onClick={handleSearch}
          className='search-icon'
        />
      </div>

      <div className='city-suggestions'>
        {validCities.map((validCity) => (
          <button 
            key={validCity}
            className='city-btn'
            onClick={() => setCity(validCity)}
          >
            {validCity}
          </button>
        ))}
      </div>

      {loading && (
        <div className='loading'>
          <div className='spinner'></div>
          <p>Memuat data cuaca...</p>
        </div>
      )}

      {error && (
        <div className='error-message'>
          <p>{error}</p>
        </div>
      )}

      {weatherData && !loading && !error && (
        <div className='weather-data'>
          <h2 className='city-name'>{weatherData.city}</h2>
          <p className='forecast-info'>Perkiraan Cuaca 24 Jam</p>
          
          <div className='hourly-forecast'>
            {weatherData.hourlyForecast.map((forecast, index) => (
              <div key={index} className='forecast-card'>
                <div className='forecast-time'>{forecast.time}</div>
                <img 
                  src={`https://openweathermap.org/img/wn/${forecast.icon}@2x.png`}
                  alt={forecast.description}
                  className='weather-icon'
                />
                <div className='forecast-temp'>{forecast.temp}°C</div>
                <div className='forecast-description'>{forecast.description}</div>
                <div className='forecast-details'>
                  <span>💧 {forecast.humidity}%</span>
                  <span>💨 {forecast.windSpeed} m/s</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Weather
