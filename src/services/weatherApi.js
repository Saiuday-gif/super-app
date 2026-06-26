import axios from 'axios';

const API_KEY = "294bd56fc3f8b677d6673bbccba57fc9";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export const fetchCurrentWeather = async (city) => {
  const response = await axios.get(`${BASE_URL}/weather`, {
    params: {
      q: city,
      appid: API_KEY,
      units: "metric"
    }
  });
  return response.data;
};