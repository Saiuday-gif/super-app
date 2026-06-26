const MovieCard = ({ movie }) => {
  return (
    <div className="p-2 border rounded hover:scale-105 transition-transform">
      <img src={movie.Poster} alt={movie.Title} className="w-full h-40 object-cover" />
      <h3 className="text-sm font-semibold mt-2">{movie.Title}</h3>
      <p className="text-xs text-gray-500">{movie.Year}</p>
    </div>
  );
};

export default MovieCard;