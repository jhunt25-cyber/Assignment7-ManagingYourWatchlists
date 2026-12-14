import { useMovies } from "../contexts/MovieContext";
import MovieGrid from "../components/MovieGrid";

function Watchlist() {
  const { watchlist } = useMovies();

  return (
    <div className="watchlist-page">
      <h1>My Watchlist</h1>

      {watchlist.length > 0 ? (
        <MovieGrid movies={watchlist} />
      ) : (
        <p>Your watchlist is empty. Add some movies!</p>
      )}
    </div>
  );
}

export default Watchlist;