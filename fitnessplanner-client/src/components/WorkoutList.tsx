// src/components/WorkoutList.tsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Workout } from '../types/Workout';

const WorkoutList: React.FC = () => {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWorkouts();
  }, []);

  const fetchWorkouts = async () => {
    try {
      const response = await axios.get('/api/workouts');
      setWorkouts(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching workouts:', error);
      setLoading(false);
    }
  };

  const deleteWorkout = async (id: number) => {
    try {
      await axios.delete(`/api/workouts/${id}`);
      fetchWorkouts(); // Refresh the list
    } catch (error) {
      console.error('Error deleting workout:', error);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>Workouts</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Duration (min)</th>
            <th>Calories Burned</th>
            <th>Workout Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {workouts.map(workout => (
            <tr key={workout.id}>
              <td>{workout.name}</td>
              <td>{workout.duration}</td>
              <td>{workout.caloriesBurned}</td>
              <td>{new Date(workout.workoutDate).toLocaleString()}</td>
              <td>
                <button 
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteWorkout(workout.id)}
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

export default WorkoutList;