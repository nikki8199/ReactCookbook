import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SearchBar from '../SearchBar';
import './index.css';

const MealList = () => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || 'chicken';

  useEffect(() => {
    setLoading(true);
    setError('');
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`)
      .then(res => res.json())
      .then(data => {
        setMeals(data.meals || []);
        setLoading(false);
      })
      .catch(() => { setError('Failed to fetch. Try again.'); setLoading(false); });
  }, [query]);

  const handleSearch = (val) => setSearchParams({ q: val });

  return (
    <div className="meallist-page">
      <div className="meallist-header">
        <h1 className="meallist-title">Recipes</h1>
        <p className="meallist-sub">
          {loading ? 'Searching...' : meals.length > 0 ? `${meals.length} results for "${query}"` : `No results for "${query}"`}
        </p>
        <SearchBar onSearch={handleSearch} initialValue={query} />
      </div>

      {loading && (
        <div className="skeleton-grid">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton-card" />)}
        </div>
      )}

      {error && <p className="error-msg">{error}</p>}

      {!loading && meals.length === 0 && !error && (
        <div className="empty-state">
          <p>😕 No recipes found. Try a different search!</p>
        </div>
      )}

      {!loading && meals.length > 0 && (
        <div className="meal-grid">
          {meals.map(meal => (
            <Link to={`/meal/${meal.idMeal}`} key={meal.idMeal} className="meal-card">
              <div className="meal-card-img-wrap">
                <img src={meal.strMealThumb} alt={meal.strMeal} className="meal-card-img" loading="lazy" />
                <div className="meal-card-overlay">
                  <span className="meal-card-view">View Recipe →</span>
                </div>
              </div>
              <div className="meal-card-body">
                <span className="meal-card-tag">{meal.strCategory}</span>
                <h3 className="meal-card-name">{meal.strMeal}</h3>
                <span className="meal-card-area">📍 {meal.strArea}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default MealList;