import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './index.css';

const MealDetail = () => {
  const { idMeal } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idMeal}`)
      .then(res => res.json())
      .then(data => { setMeal(data.meals[0]); setLoading(false); });
  }, [idMeal]);

  if (loading) return <div className="detail-loading"><div className="spinner" /></div>;
  if (!meal) return <p style={{ padding: '40px', textAlign: 'center' }}>Recipe not found.</p>;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing && ing.trim()) ingredients.push({ name: ing, measure: measure?.trim() || '' });
  }

  return (
    <div className="detail-page">
      <div className="detail-inner">
        <Link to="/meallist" className="back-link">← Back to Recipes</Link>

        <div className="detail-hero">
          <div className="detail-info">
            <div className="detail-tags">
              <span className="tag">{meal.strCategory}</span>
              <span className="tag tag--area">{meal.strArea}</span>
            </div>
            <h1 className="detail-title">{meal.strMeal}</h1>

            {meal.strYoutube && (
              <a href={meal.strYoutube} target="_blank" rel="noreferrer" className="youtube-btn">
                ▶ Watch on YouTube
              </a>
            )}

            <div className="ingredients-box">
              <h2 className="box-title">Ingredients</h2>
              <ul className="ingredients-list">
                {ingredients.map((ing, i) => (
                  <li key={i} className="ingredient-item">
                    <span className="ingredient-name">{ing.name}</span>
                    <span className="ingredient-measure">{ing.measure}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="detail-img-wrap">
            <img src={meal.strMealThumb} alt={meal.strMeal} className="detail-img" />
          </div>
        </div>

        <div className="instructions-box">
          <h2 className="box-title">Instructions</h2>
          <div className="instructions-text">
            {meal.strInstructions.split('\n').filter(p => p.trim()).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealDetail;