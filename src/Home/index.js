import React from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../SearchBar';
import './index.css';

function Home() {
  return (
    <div className="home">
      <div className="hero">
        <div className="hero-bg"></div>
        <div className="hero-content">
          <p className="hero-eyebrow">Discover the World's Flavors</p>
          <h1 className="hero-title">Cook Something <span className="hero-highlight">Extraordinary</span></h1>
          <p className="hero-sub">Thousands of recipes from every corner of the globe, waiting to be explored.</p>
          <SearchBar redirect />
          <div className="hero-cta">
            <Link to="/meallist" className="btn-primary">Browse All Recipes</Link>
          </div>
        </div>
      </div>

      <div className="categories">
        <h2 className="section-title">Popular Categories</h2>
        <div className="category-grid">
          {['Chicken', 'Pasta', 'Seafood', 'Vegetarian', 'Dessert'].map(cat => (
            <Link to={`/meallist?q=${cat}`} key={cat} className="category-card">
              <span className="category-emoji">{getCategoryEmoji(cat)}</span>
              <span>{cat}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function getCategoryEmoji(cat) {
  const map = { Chicken: '🍗', Beef: '🥩', Pasta: '🍝', Seafood: '🦞', Vegetarian: '🥗', Dessert: '🍰' };
  return map[cat] || '🍴';
}

export default Home;