// src/components/MealForm.tsx
import React, { useState } from 'react';
import axios from 'axios';
import { Meal } from '../types/Meal';

interface MealFormProps {
  onMealAdded: () => void;
}

const MealForm: React.FC<MealFormProps> = ({ onMealAdded }) => {
  const [meal, setMeal] = useState<Partial<Meal>>({
    name: '',
    description: '',
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    mealTime: new Date().toISOString()
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setMeal(prev => ({
      ...prev,
      [name]: name.includes('Time') ? value : (name === 'name' || name === 'description' ? value : Number(value))
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('/api/meals', meal);
      onMealAdded();
      // Reset form
      setMeal({
        name: '',
        description: '',
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
        mealTime: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error adding meal:', error);
    }
  };

  return (
    <div>
      <h2>Add New Meal</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={meal.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea
            className="form-control"
            name="description"
            value={meal.description}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Calories</label>
          <input
            type="number"
            className="form-control"
            name="calories"
            value={meal.calories}
            onChange={handleChange}
            required
          />
        </div>
        <div className="row">
          <div className="col">
            <div className="form-group">
              <label>Protein (g)</label>
              <input
                type="number"
                step="0.1"
                className="form-control"
                name="protein"
                value={meal.protein}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label>Carbs (g)</label>
              <input
                type="number"
                step="0.1"
                className="form-control"
                name="carbs"
                value={meal.carbs}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label>Fat (g)</label>
              <input
                type="number"
                step="0.1"
                className="form-control"
                name="fat"
                value={meal.fat}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
        <div className="form-group">
          <label>Meal Time</label>
          <input
            type="datetime-local"
            className="form-control"
            name="mealTime"
            value={meal.mealTime ? new Date(meal.mealTime).toISOString().slice(0, 16) : ''}
            onChange={handleChange}
          />
        </div>
        <button type="submit" className="btn btn-primary mt-3">Add Meal</button>
      </form>
    </div>
  );
};

export default MealForm;