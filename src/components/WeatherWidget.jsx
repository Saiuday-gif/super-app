import { useEffect, useState } from 'react';
import { fetchCurrentWeather } from '../services/weatherApi';

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const getWeather = async () => {
      try {
        const apiKey = "YOUR_API_KEY_HERE";
        const data = await fetchCurrentWeather("Hyderabad", apiKey);
        setWeather(data);
      } catch (error) {
        console.error("Error fetching weather:", error);
      }
    };

    getWeather();
  }, []);

  return (
    <div className="p-4 bg-gray-200 rounded">
      {weather ? (
        <div>
          <h2>Weather in Hyderabad</h2>
          <p>Temp: {weather.main.temp}°C</p>
          <p>Condition: {weather.weather[0].main}</p>
        </div>
      ) : (
        <p>Loading weather...</p>
      )}
    </div>
  );
};

export default WeatherWidget;