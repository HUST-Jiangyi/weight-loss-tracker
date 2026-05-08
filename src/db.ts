import { openDB, type IDBPDatabase } from 'idb';
import type { UserProfile, IntakeRecord, ExerciseRecord, FoodTemplate, ExerciseTemplate } from './types';

const DB_NAME = 'weight-loss-tracker';
const DB_VERSION = 2;

let dbPromise: Promise<IDBPDatabase> | null = null;

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db, oldVersion) {
        // v1 stores
        if (!db.objectStoreNames.contains('profile')) {
          db.createObjectStore('profile', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('intakeRecords')) {
          const store = db.createObjectStore('intakeRecords', { keyPath: 'id' });
          store.createIndex('date', 'date');
        }
        if (!db.objectStoreNames.contains('exerciseRecords')) {
          const store = db.createObjectStore('exerciseRecords', { keyPath: 'id' });
          store.createIndex('date', 'date');
        }
        // v2 stores
        if (!db.objectStoreNames.contains('foodTemplates')) {
          db.createObjectStore('foodTemplates', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('exerciseTemplates')) {
          db.createObjectStore('exerciseTemplates', { keyPath: 'id' });
        }
      },
    });
  }
  return dbPromise;
}

// Profile
export async function getProfile(): Promise<UserProfile | undefined> {
  const db = await getDB();
  return db.get('profile', 'default');
}

export async function saveProfile(profile: UserProfile): Promise<void> {
  const db = await getDB();
  await db.put('profile', profile);
}

// Intake Records
export async function getIntakeRecords(date: string): Promise<IntakeRecord[]> {
  const db = await getDB();
  const index = db.transaction('intakeRecords').store.index('date');
  return index.getAll(date);
}

export async function getAllIntakeRecords(): Promise<IntakeRecord[]> {
  const db = await getDB();
  return db.getAll('intakeRecords');
}

export async function addIntakeRecord(record: IntakeRecord): Promise<void> {
  const db = await getDB();
  await db.add('intakeRecords', record);
}

export async function deleteIntakeRecord(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('intakeRecords', id);
}

// Exercise Records
export async function getExerciseRecords(date: string): Promise<ExerciseRecord[]> {
  const db = await getDB();
  const index = db.transaction('exerciseRecords').store.index('date');
  return index.getAll(date);
}

export async function getAllExerciseRecords(): Promise<ExerciseRecord[]> {
  const db = await getDB();
  return db.getAll('exerciseRecords');
}

export async function addExerciseRecord(record: ExerciseRecord): Promise<void> {
  const db = await getDB();
  await db.add('exerciseRecords', record);
}

export async function deleteExerciseRecord(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('exerciseRecords', id);
}

// Food Templates (custom)
export async function getCustomFoodTemplates(): Promise<FoodTemplate[]> {
  const db = await getDB();
  return db.getAll('foodTemplates');
}

export async function addFoodTemplate(template: FoodTemplate): Promise<void> {
  const db = await getDB();
  await db.add('foodTemplates', template);
}

export async function deleteFoodTemplate(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('foodTemplates', id);
}

// Exercise Templates (custom)
export async function getCustomExerciseTemplates(): Promise<ExerciseTemplate[]> {
  const db = await getDB();
  return db.getAll('exerciseTemplates');
}

export async function addExerciseTemplate(template: ExerciseTemplate): Promise<void> {
  const db = await getDB();
  await db.add('exerciseTemplates', template);
}

export async function deleteExerciseTemplate(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('exerciseTemplates', id);
}

// Clear all data (including custom templates)
export async function clearAllData(): Promise<void> {
  const db = await getDB();
  db.clear('profile');
  db.clear('intakeRecords');
  db.clear('exerciseRecords');
  db.clear('foodTemplates');
  db.clear('exerciseTemplates');
}

// Get all dates with records
export async function getAllDatesWithRecords(): Promise<string[]> {
  const db = await getDB();
  const intakes = await db.getAll('intakeRecords');
  const exercises = await db.getAll('exerciseRecords');
  const allDates = new Set<string>();
  intakes.forEach(r => allDates.add(r.date));
  exercises.forEach(r => allDates.add(r.date));
  return Array.from(allDates).sort().reverse();
}

// Get records for a specific date
export async function getRecordsForDate(date: string): Promise<{
  intakes: IntakeRecord[];
  exercises: ExerciseRecord[];
}> {
  const [intakes, exercises] = await Promise.all([
    getIntakeRecords(date),
    getExerciseRecords(date),
  ]);
  return { intakes, exercises };
}
