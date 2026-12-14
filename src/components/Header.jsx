import { Link } from 'react-router-dom';
import { useState } from "react";

function Header({ onSearch }) {
  const [query, setQuery] = useState("");

  return (
    <header>
      <nav>
        <Link to="/">Home</Link>

        <Link to="/favorites">Favorites</Link>

        <Link to="/watchlist">Watchlist</Link>
      </nav>
    
    <input
    
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={(e) => {
        setQuery(e.target.value);
        onSearch(e.target.value);
      }}
    />
    </header>
  );
}

export default Header;