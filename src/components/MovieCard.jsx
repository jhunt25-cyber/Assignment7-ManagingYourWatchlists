import { useMovies } from "../contexts/MovieContext";

function MovieCard({ movie }) {
      const {
        watchlist,
        addToWatchlist,
        removeFromWatchlist
      } = useMovies();
      const isInWatchlist = watchlist.some(
        (item) => item.id === movie.id
      );
      const toggleFavorite = () => {
      const favorites = JSON.parse(
        localStorage.getItem("favorites") || "[]"
      );

      const alreadyFavorite = favorites.some(
        (item) => item.id === movie.id
      );

      let updatedFavorites;

      if (alreadyFavorite) {
        updatedFavorites = favorites.filter(
          (item) => item.id !== movie.id
        );
      } else {
        updatedFavorites = [...favorites, movie];
      }

      localStorage.setItem(
        "favorites",
        JSON.stringify(updatedFavorites)
      );
    };
  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img
           src={
             movie.poster_path
               ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
               : "/placeholder.jpg"
            }
            alt={movie.title}
        />
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <div className="movie-details">
          <span className="movie-rating">⭐ {movie.vote_average}</span>
          <span className="movie-year">{movie.release_date.substring(0, 4)}</span>
        </div>
        <button onClick={toggleFavorite}>♡ Add to Favorites</button>
        <button
          onClick={() =>
            isInWatchlist
              ? removeFromWatchlist(movie.id)
              : addToWatchlist(movie)
          }
        >
          {isInWatchlist
            ? "Remove from Watchlist"
            : "Add to Watchlist"}
        </button>
      </div>
    </div>
  );
};

export default MovieCard;