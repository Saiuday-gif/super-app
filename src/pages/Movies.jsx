import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import axios from 'axios';

const Movies = () => {
  const categories = useStore((state) => state.categories);
  const [movies, setMovies] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovies = async () => {
      const movieData = {};
      for (const cat of categories) {
        try {
          const res = await axios.get(`https://www.omdbapi.com/?apikey=a624bbc1&s=${cat}`);
          movieData[cat] = res.data.Search || [];
        } catch (error) {
          console.error("Error fetching movies:", error);
        }
      }
      setMovies(movieData);
    };
    fetchMovies();
  }, [categories]);

  return (
    <div style={{ padding: '40px', backgroundColor: '#000', color: '#fff', minHeight: '100vh' }}>
      <h1 style={{ color: '#72db72', marginBottom: '30px' }}>Recommended Movies</h1>
      
      {categories.map((cat) => (
        <div key={cat} style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>{cat}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            {movies[cat]?.map((movie) => (
              <div key={movie.imdbID} style={{ backgroundColor: '#181818', borderRadius: '10px', padding: '10px' }}>
                <img src={movie.Poster} alt={movie.Title} style={{ width: '100%', height: '250px', borderRadius: '5px' }} />
                <p style={{ textAlign: 'center', marginTop: '10px' }}>{movie.Title}</p>
              </div>
            ))}
          </div>
        </div>
      ))}

      <button onClick={() => navigate('/dashboard')} style={{ position: 'fixed', bottom: '30px', right: '30px', padding: '15px 30px', backgroundColor: '#72db72', border: 'none', borderRadius: '5px', color: '#000', fontWeight: 'bold', cursor: 'pointer' }}>
        Go to Dashboard
      </button>
    </div>
  );
};

export default Movies;