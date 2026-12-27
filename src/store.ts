// ───────────────────────────────────────────────────────────────────────────
// STATE MANAGEMENT — Zustand store for multi-user fitness data
// ───────────────────────────────────────────────────────────────────────────

import { create } from 'zustand';
import {
  UserProfile,
  WeeklyPlan,
  WorkoutSession,
  MealEntry,
  DailyLog,
  UserSettings,
  ScheduledWorkout,
  SplitCategory,
} from './types';
import { v4 as uuidv4 } from 'uuid';

type StoreState = {
  // Users
  users: UserProfile[];
  activeUserId: string | null;
  addUser: (user: UserProfile) => void;
  updateUser: (id: string, updates: Partial<UserProfile>) => void;
  deleteUser: (id: string) => void;
  setActiveUser: (id: string) => void;

  // Current user convenience
  activeUser: () => UserProfile | undefined;
  activeUserProp: <K extends keyof UserProfile>(key: K) => UserProfile[K] | undefined;

  // Weekly plans
  weeklyPlans: Record<string, WeeklyPlan>;
  saveWeeklyPlan: (userId: string, plan: WeeklyPlan) => void;

  // Workout sessions
  workoutSessions: WorkoutSession[];
  saveWorkoutSession: (session: WorkoutSession) => void;

  // Daily nutrition logs
  dailyLogs: Record<string, DailyLog>;
  addMealEntry: (userId: string, entry: MealEntry) => void;
  getDailyLog: (userId: string, date: string) => DailyLog | null;
  updateDailyLog: (userId: string, date: string, updates: Partial<DailyLog>) => void;

  // Settings
  settings: UserSettings;
  updateSettings: (updates: Partial<UserSettings>) => void;
};

const defaultSettings: UserSettings = {
  theme: 'dark',
  unitSystem: 'metric',
  startDayOfWeek: 'monday',
  notificationsEnabled: true,
  workoutReminders: true,
  mealReminders: true,
};

export const useStore = create<StoreState>((set, get) => ({
  users: [],
  activeUserId: null,
  weeklyPlans: {},
  workoutSessions: [],
  dailyLogs: {},
  settings: defaultSettings,

  addUser: (user) => set((state) => ({
    users: [...state.users, user],
    activeUserId: state.activeUserId || user.id,
  })),

  updateUser: (id, updates) => set((state) => ({
    users: state.users.map((u) => u.id === id ? { ...u, ...updates } : u),
  })),

  deleteUser: (id) => set((state) => {
    const newUsers = state.users.filter((u) => u.id !== id);
    return {
      users: newUsers,
      activeUserId: state.activeUserId === id ? (newUsers[0]?.id || null) : state.activeUserId,
    };
  }),

  setActiveUser: (id) => set({ activeUserId: id }),

  activeUser: () => get().users.find((u) => u.id === get().activeUserId),

  activeUserProp: (key) => {
    const user = get().users.find((u) => u.id === get().activeUserId);
    return user?.[key];
  },

  saveWeeklyPlan: (userId, plan) => set((state) => ({
    weeklyPlans: {
      ...state.weeklyPlans,
      [`${userId}_${plan.startDate}`]: plan,
    },
  })),

  saveWorkoutSession: (session) => set((state) => ({
    workoutSessions: [...state.workoutSessions, session],
  })),

  addMealEntry: (userId, entry) => set((state) => {
    const logKey = `${userId}_${entry.timestamp.substring(0, 10)}`;
    const existing = state.dailyLogs[logKey];
    const totalCal = (existing?.totalCalories || 0) + entry.calories;
    const totalPro = (existing?.totalProtein || 0) + entry.protein;
    const totalCarb = (existing?.totalCarbs || 0) + entry.carbs;
    const totalFat = (existing?.totalFat || 0) + entry.fat;

    return {
      dailyLogs: {
        ...state.dailyLogs,
        [logKey]: {
          date: entry.timestamp.substring(0, 10),
          entries: existing?.entries ? [...existing.entries, entry] : [entry],
          totalCalories: totalCal,
          targetCalories: existing?.targetCalories || 0,
          totalProtein: totalPro,
          totalCarbs: totalCarb,
          totalFat: totalFat,
          totalFiber: existing?.totalFiber ? existing.totalFiber + (entry.fiber || 0) : (entry.fiber || 0),
          totalSugar: existing?.totalSugar ? existing.totalSugar + (entry.sugar || 0) : (entry.sugar || 0),
          totalSodium: existing?.totalSodium ? existing.totalSodium + (entry.sodium || 0) : (entry.sodium || 0),
        },
      },
    };
  }),

  getDailyLog: (userId, date) => {
    const key = `${userId}_${date}`;
    return get().dailyLogs[key] || null;
  },

  updateDailyLog: (userId, date, updates) => set((state) => {
    const key = `${userId}_${date}`;
    return {
      dailyLogs: {
        ...state.dailyLogs,
        [key]: { ...(state.dailyLogs[key] || { date, entries: [] }), ...updates },
      },
    };
  }),

  updateSettings: (updates) => set((state) => ({
    settings: { ...state.settings, ...updates },
  })),
}));
