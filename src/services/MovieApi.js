import axios from "axios";

// Using your OMDB API Key
const MOVIE_API_KEY = "a624bbc1"; 
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovieByGenre = async (query) => {
  try {
    const response = await axios.get(`${BASE_URL}?s=${query}&type=movie&apikey=${MOVIE_API_KEY}`);
    return response.data.Search || [];
  } catch (error) {
    console.error("Movie fetch error:", error);
    throw error;
  }
};