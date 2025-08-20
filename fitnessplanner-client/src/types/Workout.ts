// src/types/Workout.ts
export interface Workout {
  id: number;
  name: string;
  description: string;
  duration: number;
  caloriesBurned: number;
  workoutDate: string;
  userId: string;
}