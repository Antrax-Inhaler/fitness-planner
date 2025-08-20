// src/components/MealList.tsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Meal } from '../types/Meal';

const MealList: React.FC = () => {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMeals();
  }, []);

  const fetchMeals = async () => {
    try {
      const response = await axios.get('/api/meals');
      setMeals(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching meals:', error);
      setLoading(false);
    }
  };

  const deleteMeal = async (id: number) => {
    try {
      await axios.delete(`/api/meals/${id}`);
      fetchMeals(); // Refresh the list
    } catch (error) {
      console.error('Error deleting meal:', error);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>Meals</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Calories</th>
            <th>Protein</th>
            <th>Carbs</th>
            <th>Fat</th>
            <th>Meal Time</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {meals.map(meal => (
            <tr key={meal.id}>
              <td>{meal.name}</td>
              <td>{meal.calories}</td>
              <td>{meal.protein}g</td>
              <td>{meal.carbs}g</td>
              <td>{meal.fat}g</td>
              <td>{new Date(meal.mealTime).toLocaleString()}</td>
              <td>
                <button 
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteMeal(meal.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MealList;