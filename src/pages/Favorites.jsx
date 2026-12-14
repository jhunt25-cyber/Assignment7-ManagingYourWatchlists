import { useEffect, useState } from "react";
import MovieGrid from "../components/MovieGrid";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const savedFavorites = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    setFavorites(savedFavorites);
  }, []);

  return (
    <div>
      <h1>My Favorite Movies</h1>

      {favorites.length > 0 ? (
        <MovieGrid movies={favorites} />
      ) : (
        <p>You haven't added any favorites yet.</p>
      )}
    </div>
  );
}

export default Favorites;