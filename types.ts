export interface UserProfile {
  name: string;
  age: number;
  weight: number; // kg
  height: number; // cm
  gender: 'male' | 'female' | 'other';
  goal: 'lose_weight' | 'build_muscle' | 'maintain' | 'improve_endurance';
  activityLevel: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active';
}

export interface WorkoutSet {
  reps: number;
  weight?: number;
  duration?: number; // seconds
}

export interface Exercise {
  name: string;
  type: 'cardio' | 'strength' | 'flexibility';
  sets: WorkoutSet[];
  notes?: string;
}

export interface WorkoutSession {
  id: string;
  date: string;
  name: string;
  exercises: Exercise[];
  completed: boolean;
}

export interface NutritionItem {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface NutritionLog {
  id: string;
  date: string;
  items: NutritionItem[];
  waterIntake: number; // ml
}

export interface DailyStats {
  date: string;
  steps: number;
  caloriesBurned: number;
  activeMinutes: number;
}

export enum NavigationTab {
  DASHBOARD = 'DASHBOARD',
  WORKOUTS = 'WORKOUTS',
  NUTRITION = 'NUTRITION',
  PROFILE = 'PROFILE',
}