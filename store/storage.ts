import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, CustomDrink, WaterLog, Reminder, DailyRecord } from './types';

const KEYS = {
  PROFILE: 'water_tracker_profile',
  DRINKS: 'water_tracker_drinks',
  LOGS: 'water_tracker_logs',
  REMINDERS: 'water_tracker_reminders',
  REWARDS_UNLOCKED: 'water_tracker_rewards_unlocked',
  STREAK: 'water_tracker_streak',
  INITIALIZED: 'water_tracker_initialized',
};

// Generic helpers
async function getItem<T>(key: string, fallback: T): Promise<T> {
  try {
    const data = await AsyncStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

async function setItem<T>(key: string, value: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

// Profile
export async function getProfile(): Promise<UserProfile | null> {
  return getItem<UserProfile | null>(KEYS.PROFILE, null);
}

export async function saveProfile(profile: UserProfile): Promise<void> {
  await setItem(KEYS.PROFILE, profile);
}

// Custom Drinks
export async function getDrinks(): Promise<CustomDrink[]> {
  return getItem<CustomDrink[]>(KEYS.DRINKS, []);
}

export async function saveDrinks(drinks: CustomDrink[]): Promise<void> {
  await setItem(KEYS.DRINKS, drinks);
}

// Water Logs
export async function getLogs(): Promise<WaterLog[]> {
  return getItem<WaterLog[]>(KEYS.LOGS, []);
}

export async function saveLogs(logs: WaterLog[]): Promise<void> {
  await setItem(KEYS.LOGS, logs);
}

export async function addLog(log: WaterLog): Promise<WaterLog[]> {
  const logs = await getLogs();
  const updated = [log, ...logs];
  await saveLogs(updated);
  return updated;
}

// Reminders
export async function getReminders(): Promise<Reminder[]> {
  return getItem<Reminder[]>(KEYS.REMINDERS, []);
}

export async function saveReminders(reminders: Reminder[]): Promise<void> {
  await setItem(KEYS.REMINDERS, reminders);
}

// Rewards
export async function getUnlockedRewards(): Promise<string[]> {
  return getItem<string[]>(KEYS.REWARDS_UNLOCKED, []);
}

export async function saveUnlockedRewards(ids: string[]): Promise<void> {
  await setItem(KEYS.REWARDS_UNLOCKED, ids);
}

// Streak
export async function getStreak(): Promise<{ count: number; lastDate: string }> {
  return getItem(KEYS.STREAK, { count: 0, lastDate: '' });
}

export async function saveStreak(streak: { count: number; lastDate: string }): Promise<void> {
  await setItem(KEYS.STREAK, streak);
}

// Initialized flag
export async function isInitialized(): Promise<boolean> {
  return getItem<boolean>(KEYS.INITIALIZED, false);
}

export async function setInitialized(): Promise<void> {
  await setItem(KEYS.INITIALIZED, true);
}

// History helpers
export function getLogsForDate(logs: WaterLog[], date: string): WaterLog[] {
  return logs.filter((l) => l.date === date);
}

export function getTodayString(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function getDateString(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function getDailyRecords(logs: WaterLog[], goal: number): Map<string, DailyRecord> {
  const map = new Map<string, DailyRecord>();
  for (const log of logs) {
    const existing = map.get(log.date);
    if (existing) {
      existing.totalAmount += log.amount;
      existing.logs.push(log);
    } else {
      map.set(log.date, {
        date: log.date,
        totalAmount: log.amount,
        goal,
        logs: [log],
      });
    }
  }
  return map;
}

// Clear all data
export async function clearAllData(): Promise<void> {
  await AsyncStorage.multiRemove(Object.values(KEYS));
}
