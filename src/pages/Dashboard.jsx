import { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';
import { fetchCurrentWeather } from '../services/weatherApi';
import { fetchTopHeadlines } from '../services/newsApi';
import weatherIcon from '../assets/weather.svg';
import newsIcon from '../assets/news.svg';
import timerIcon from '../assets/timer.svg';
import notesIcon from '../assets/notes.svg';
import userIcon from '../assets/user.svg';

const Dashboard = () => {
  const profile = useStore((state) => state.profile) || {};
  const categories = useStore((state) => state.categories) || [];
  const [weather, setWeather] = useState(null);
  const [news, setNews] = useState([]);

  useEffect(() => {
    fetchCurrentWeather("Hyderabad").then(data => setWeather(data)).catch(() => {});
    fetchTopHeadlines('general').then(data => setNews(data)).catch(() => {});
  }, []);

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={headerStyle}><img src={userIcon} alt="Profile" style={iconStyle}/><h2>User Profile</h2></div>
        <p>Name: {profile.name}</p>
        <p>Username: {profile.username}</p>
        <p>Email: {profile.email}</p>
        <p>Mobile: {profile.mobile}</p>
      </div>

      <div style={cardStyle}>
        <div style={headerStyle}><img src={weatherIcon} alt="Weather" style={iconStyle}/><h2>Weather</h2></div>
        {weather ? (
          <div>
            <p>Location: {weather.name}</p>
            <p>Temperature: {weather.main.temp}°C</p>
            <p>Condition: {weather.weather[0].description}</p>
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Wind Speed: {weather.wind.speed} m/s</p>
          </div>
        ) : <p>Loading...</p>}
      </div>

      <div style={cardStyle}>
        <h2>Selected Categories</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '10px' }}>
          {categories.map((cat) => (
            <span key={cat} style={{ backgroundColor: '#333', padding: '5px 10px', borderRadius: '5px' }}>{cat}</span>
          ))}
        </div>
      </div>

      <div style={{ ...cardStyle, gridColumn: 'span 2' }}>
        <div style={headerStyle}><img src={newsIcon} alt="News" style={iconStyle}/><h2>Latest News</h2></div>
        {news.slice(0, 3).map((n, i) => <p key={i}>{n.title}</p>)}
      </div>

      <div style={cardStyle}>
        <div style={headerStyle}><img src={timerIcon} alt="Timer" style={iconStyle}/><h2>Timer</h2></div>
        <p style={{ fontSize: '2rem' }}>25:00</p>
      </div>

      <div style={cardStyle}>
        <div style={headerStyle}><img src={notesIcon} alt="Notes" style={iconStyle}/><h2>Notes</h2></div>
        <textarea style={textareaStyle} placeholder="Write notes..."></textarea>
      </div>
    </div>
  );
};

const containerStyle = { padding: '20px', backgroundColor: '#000', color: '#fff', minHeight: '100vh', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' };
const cardStyle = { backgroundColor: '#181818', padding: '20px', borderRadius: '15px', border: '1px solid #333' };
const headerStyle = { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' };
const iconStyle = { width: '24px', height: '24px' };
const textareaStyle = { width: '100%', height: '100px', backgroundColor: '#333', color: '#fff', border: 'none', padding: '10px', borderRadius: '5px' };

export default Dashboard;