export interface UserProfile {
  id: string;
  nickname: string;
  avatar: string;
  gender: 'male' | 'female';
  age: number;
  height: number;
  weight: number;
}

export interface FoodTemplate {
  id: string;
  name: string;
  aliases: string[];
  kcal: number;
  category: string;
  source: 'builtin' | 'custom';
}

export interface ExerciseTemplate {
  id: string;
  name: string;
  aliases: string[];
  kcal: number;
  category: string;
  source: 'builtin' | 'custom';
}

export interface IntakeRecord {
  id: string;
  foodName: string;
  kcal: number;
  time: string;
  note: string;
  date: string;
}

export interface ExerciseRecord {
  id: string;
  name: string;
  kcal: number;
  time: string;
  note: string;
  date: string;
}

export interface DailySummary {
  date: string;
  totalIntake: number;
  totalExercise: number;
  bmr: number;
  netEnergy: number;
}
