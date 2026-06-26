import { useEffect, useState } from 'react';
import { fetchTopHeadlines } from '../services/newsApi';

const NewsWidget = () => {
  const [news, setNews] = useState(null);

  useEffect(() => {
    const getNews = async () => {
      try {
        // Insert your News API Key here
        const apiKey = "YOUR_NEWS_API_KEY_HERE";
        const data = await fetchTopHeadlines("general", apiKey);
        if (data.length > 0) setNews(data[0]);
      } catch (error) {
        console.error("News fetch error:", error);
      }
    };
    getNews();
  }, []);

  return (
    <div className="p-4 bg-white rounded shadow">
      {news ? (
        <div>
          <h2 className="font-bold">{news.title}</h2>
          <p className="text-sm">{news.description}</p>
        </div>
      ) : (
        <p>Loading news...</p>
      )}
    </div>
  );
};

export default NewsWidget;