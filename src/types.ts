// Core types for the FitPlan Pro app
export type UserProfile = {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female';
  heightCm: number;
  weightKg: number;
  bodyFatPct?: number;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  goal: 'bulk' | 'cut' | 'recomp' | 'maintain';
  experience: 'beginner' | 'intermediate' | 'advanced';
  daysPerWeek: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  preferredSplit: SplitType;
  workoutDuration: '30' | '60' | '90';
  equipment: Equipment[];
  focusAreas?: string[];
  injuries?: string[];
  createdAt: string;
  measurements?: Measurement[];
};

export type Measurement = {
  date: string;
  weightKg: number;
  bodyFatPct?: number;
  chestCm?: number;
  waistCm?: number;
  hipsCm?: number;
  bicepsCm?: number;
  thighsCm?: number;
};

export type SplitType =
  | 'ppl'           // Push Pull Legs
  | 'upper_lower'   // Upper Lower
  | 'full_body'     // Full Body
  | 'bro_split'     // Traditional Bro Split (chest, back, legs, etc.)
  | 'arms'
  | 'shoulders'
  | 'cardio_hiit'
  | 'abs_core'
  | 'flexible';     // User picks days

export type MuscleGroup =
  | 'chest'
  | 'back'
  | 'shoulders'
  | 'biceps'
  | 'triceps'
  | 'forearms'
  | 'quads'
  | 'hamstrings'
  | 'glutes'
  | 'calves'
  | 'abs'
  | 'obliques'
  | 'lats'
  | 'traps'
  | 'lower_back'
  | 'cardio'
  | 'full_body'
  | 'core';

export type Exercise = {
  id: string;
  name: string;
  muscleGroups: MuscleGroup[];
  splitCategory: SplitCategory;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  requiresEquipment: Equipment[];
  primaryMuscle: string;
  secondaryMuscles: string[];
  sets: number;
  reps: string;
  restSeconds: number;
  notes: string;
  tips: string;
};

export type SplitCategory =
  | 'push'
  | 'pull'
  | 'legs'
  | 'upper'
  | 'lower'
  | 'core'
  | 'arms'
  | 'shoulders'
  | 'cardio'
  | 'abs'
  | 'full_body'
  | 'rest';

export type ScheduledWorkout = {
  date: string;
  category: SplitCategory;
  exercises: Exercise[];
  completed: boolean;
  notes?: string;
  durationMinutes: number;
};

export type MealEntry = {
  id: string;
  timestamp: string;
  foodName: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
  sugar?: number;
  sodium?: number;
  source: 'food_db' | 'photo' | 'manual' | 'quick_add';
  photoUrl?: string;
};

export type DailyLog = {
  date: string;
  entries: MealEntry[];
  totalCalories: number;
  targetCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  totalFiber?: number;
  totalSugar?: number;
  totalSodium?: number;
};

export type WeeklyPlan = {
  userId: string;
  startDate: string;
  days: {
    monday: ScheduledWorkout | null;
    tuesday: ScheduledWorkout | null;
    wednesday: ScheduledWorkout | null;
    thursday: ScheduledWorkout | null;
    friday: ScheduledWorkout | null;
    saturday: ScheduledWorkout | null;
    sunday: ScheduledWorkout | null;
  };
};

export type WorkoutSession = {
  id: string;
  date: string;
  userId: string;
  category: SplitCategory;
  exercises: {
    exercise: Exercise;
    setsCompleted: number;
    notes?: string;
  }[];
  durationMinutes: number;
  caloriesBurned?: number;
  notes?: string;
};

export type UserSettings = {
  theme: 'dark' | 'light' | 'system';
  unitSystem: 'metric' | 'imperial';
  startDayOfWeek: 'monday' | 'sunday';
  notificationsEnabled: boolean;
  workoutReminders: boolean;
  mealReminders: boolean;
};

export type AppState = {
  users: UserProfile[];
  activeUserId: string;
  weeklyPlans: { [key: string]: WeeklyPlan }; // key: "userId_YYYY-Www"
  workoutSessions: WorkoutSession[];
  dailyLogs: { [key: string]: DailyLog }; // key: "userId_YYYY-MM-DD"
  settings: UserSettings;
};
