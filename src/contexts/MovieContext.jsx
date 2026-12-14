import { createContext, useContext, useEffect, useState } from "react";

// Create the context
const MovieContext = createContext();

// Create the provider
export function MovieProvider({ children }) {

  // Load saved watchlist from localStorage
  const [watchlist, setWatchlist] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("watchlist") || "[]"
      );
    } catch {
      return [];
    }
  });

  // Add a movie to the watchlist
  const addToWatchlist = (movie) => {
    setWatchlist((currentWatchlist) => {
      const alreadyExists = currentWatchlist.some(
        (item) => item.id === movie.id
      );

      if (alreadyExists) {
        return currentWatchlist;
      }

      return [...currentWatchlist, movie];
    });
  };

  // Remove a movie from the watchlist
  const removeFromWatchlist = (movieId) => {
    setWatchlist((currentWatchlist) =>
      currentWatchlist.filter(
        (movie) => movie.id !== movieId
      )
    );
  };

  // Save watchlist whenever it changes
  useEffect(() => {
    localStorage.setItem(
      "watchlist",
      JSON.stringify(watchlist)
    );
  }, [watchlist]);

  return (
    <MovieContext.Provider
      value={{
        watchlist,
        addToWatchlist,
        removeFromWatchlist
      }}
    >
      {children}
    </MovieContext.Provider>
  );
}

// Custom hook to use the context
export function useMovies() {
  return useContext(MovieContext);
}