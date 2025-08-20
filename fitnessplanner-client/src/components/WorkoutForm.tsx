// src/components/WorkoutForm.tsx
import React, { useState } from 'react';
import axios from 'axios';
import { Workout } from '../types/Workout';

interface WorkoutFormProps {
  onWorkoutAdded: () => void;
}

const WorkoutForm: React.FC<WorkoutFormProps> = ({ onWorkoutAdded }) => {
  const [workout, setWorkout] = useState<Partial<Workout>>({
    name: '',
    description: '',
    duration: 0,
    caloriesBurned: 0,
    workoutDate: new Date().toISOString()
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setWorkout(prev => ({
      ...prev,
      [name]: name === 'name' || name === 'description' ? value : Number(value)
    }));
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setWorkout(prev => ({
      ...prev,
      workoutDate: new Date(e.target.value).toISOString()
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('/api/workouts', workout);
      onWorkoutAdded();
      // Reset form
      setWorkout({
        name: '',
        description: '',
        duration: 0,
        caloriesBurned: 0,
        workoutDate: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error adding workout:', error);
    }
  };

  return (
    <div>
      <h2>Add New Workout</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={workout.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea
            className="form-control"
            name="description"
            value={workout.description}
            onChange={handleChange}
          />
        </div>
        <div className="row">
          <div className="col">
            <div className="form-group">
              <label>Duration (minutes)</label>
              <input
                type="number"
                className="form-control"
                name="duration"
                value={workout.duration}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="col">
            <div className="form-group">
              <label>Calories Burned</label>
              <input
                type="number"
                className="form-control"
                name="caloriesBurned"
                value={workout.caloriesBurned}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
        <div className="form-group">
          <label>Workout Date</label>
          <input
            type="datetime-local"
            className="form-control"
            name="workoutDate"
            value={workout.workoutDate ? new Date(workout.workoutDate).toISOString().slice(0, 16) : ''}
            onChange={handleDateChange}
          />
        </div>
        <button type="submit" className="btn btn-primary mt-3">Add Workout</button>
      </form>
    </div>
  );
};

export default WorkoutForm;