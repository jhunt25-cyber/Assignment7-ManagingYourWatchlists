import { Link } from 'react-router-dom';
import { useState } from "react";

function Header({ onSearch }) {
  const [query, setQuery] = useState("");

  return (
    <input
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={(e) => {
        setQuery(e.target.value);
        onSearch(e.target.value);
      }}
    />
  );
}

export default Header;