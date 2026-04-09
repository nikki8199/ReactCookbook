import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MealDetail from './MealDetail';
import MealList from './MealList';
import Home from './Home';
import Header from './Header';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main className="main-content">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path="/meallist" element={<MealList />} />
          <Route path="/meal/:idMeal" element={<MealDetail />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;