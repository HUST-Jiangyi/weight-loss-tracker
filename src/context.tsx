import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { UserProfile, IntakeRecord, ExerciseRecord } from './types';
import { calcBMR, today, generateId } from './utils';
import * as db from './db';

interface AppState {
  profile: UserProfile | null;
  intakes: IntakeRecord[];
  exercises: ExerciseRecord[];
  currentDate: string;
  loading: boolean;
}

interface AppContextValue extends AppState {
  saveProfile: (p: UserProfile) => Promise<void>;
  addIntake: (foodName: string, kcal: number, time: string, note: string) => Promise<void>;
  deleteIntake: (id: string) => Promise<void>;
  addExercise: (name: string, kcal: number, time: string, note: string) => Promise<void>;
  deleteExercise: (id: string) => Promise<void>;
  clearAll: () => Promise<void>;
  refreshToday: () => Promise<void>;
  bmr: number;
  totalIntake: number;
  totalExercise: number;
  netEnergy: number;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>({
    profile: null,
    intakes: [],
    exercises: [],
    currentDate: today(),
    loading: true,
  });

  const loadToday = useCallback(async () => {
    const d = today();
    try {
      const [profile, intakes, exercises] = await Promise.all([
        db.getProfile(),
        db.getIntakeRecords(d),
        db.getExerciseRecords(d),
      ]);
      setState({ profile: profile ?? null, intakes, exercises, currentDate: d, loading: false });
    } catch {
      setState(s => ({ ...s, loading: false }));
    }
  }, []);

  useEffect(() => { loadToday(); }, [loadToday]);

  const saveProfileFn = useCallback(async (p: UserProfile) => {
    await db.saveProfile(p);
    setState(s => ({ ...s, profile: p }));
  }, []);

  const addIntake = useCallback(async (foodName: string, kcal: number, time: string, note: string) => {
    const d = today();
    const record: IntakeRecord = {
      id: generateId(),
      foodName,
      kcal,
      time,
      note,
      date: d,
    };
    await db.addIntakeRecord(record);
    setState(s => ({ ...s, intakes: [...s.intakes, record] }));
  }, []);

  const deleteIntake = useCallback(async (id: string) => {
    await db.deleteIntakeRecord(id);
    setState(s => ({ ...s, intakes: s.intakes.filter(r => r.id !== id) }));
  }, []);

  const addExercise = useCallback(async (name: string, kcal: number, time: string, note: string) => {
    const d = today();
    const record: ExerciseRecord = {
      id: generateId(),
      name,
      kcal,
      time,
      note,
      date: d,
    };
    await db.addExerciseRecord(record);
    setState(s => ({ ...s, exercises: [...s.exercises, record] }));
  }, []);

  const deleteExercise = useCallback(async (id: string) => {
    await db.deleteExerciseRecord(id);
    setState(s => ({ ...s, exercises: s.exercises.filter(r => r.id !== id) }));
  }, []);

  const clearAll = useCallback(async () => {
    await db.clearAllData();
    setState({ profile: null, intakes: [], exercises: [], currentDate: today(), loading: false });
  }, []);

  const refreshToday = useCallback(async () => {
    await loadToday();
  }, [loadToday]);

  const profile = state.profile;
  const bmr = profile ? calcBMR(profile.gender, profile.weight, profile.height, profile.age) : 0;
  const totalIntake = state.intakes.reduce((sum, r) => sum + r.kcal, 0);
  const totalExercise = state.exercises.reduce((sum, r) => sum + r.kcal, 0);
  const netEnergy = totalIntake - totalExercise - bmr;

  return (
    <AppContext.Provider value={{
      ...state,
      saveProfile: saveProfileFn,
      addIntake,
      deleteIntake,
      addExercise,
      deleteExercise,
      clearAll,
      refreshToday,
      bmr,
      totalIntake,
      totalExercise,
      netEnergy,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
