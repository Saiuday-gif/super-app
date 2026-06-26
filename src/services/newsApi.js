import axios from "axios";

// Using NewsAPI service
const NEWS_API_KEY = "6b03340561054c3c857edb8e5099bc57";
const BASE_URL = "https://newsapi.org/v2";

export const fetchTopHeadlines = async (category) => {
  try {
    const response = await axios.get(`${BASE_URL}/top-headlines`, {
      params: {
        category: category,
        language: "en",
        apiKey: NEWS_API_KEY
      }
    });
    return response.data.articles;
  } catch (error) {
    console.error("News API call failed", error);
    throw error;
  }
};