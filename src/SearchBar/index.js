import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './index.css';

const SearchBar = ({ redirect = false, onSearch, initialValue = '' }) => {
  const [query, setQuery] = useState(initialValue);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    if (redirect) {
      navigate(`/meallist?q=${encodeURIComponent(query.trim())}`);
    } else if (onSearch) {
      onSearch(query.trim());
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-inner">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="Search recipes, ingredients..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        {query && (
          <button type="button" className="search-clear" onClick={() => { setQuery(''); if (onSearch) onSearch(''); }}>✕</button>
        )}
        <button type="submit" className="search-btn">Search</button>
      </div>
    </form>
  );
};

export default SearchBar;