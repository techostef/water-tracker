export interface UserProfile {
  id: string;
  name: string;
  dailyGoal: number; // in ml
  weight: number; // in kg
  createdAt: string;
}

export interface CustomDrink {
  id: string;
  name: string;
  amount: number; // in ml
  icon: string;
  color: string;
}

export interface WaterLog {
  id: string;
  amount: number; // in ml
  drinkName: string;
  drinkIcon: string;
  timestamp: string;
  date: string; // YYYY-MM-DD
}

export interface Reminder {
  id: string;
  time: string; // HH:mm
  label: string;
  enabled: boolean;
  days: number[]; // 0=Sun, 1=Mon, ..., 6=Sat
  notificationId?: string;
}

export type SortOption = 'time-asc' | 'time-desc' | 'label-asc' | 'label-desc';

export interface Reward {
  id: string;
  title: string;
  description: string;
  icon: string;
  requirement: number; // days streak or total
  type: 'streak' | 'total' | 'single';
  unlockedAt?: string;
}

export interface DailyRecord {
  date: string; // YYYY-MM-DD
  totalAmount: number;
  goal: number;
  logs: WaterLog[];
}

export interface HistoryPeriod {
  label: string;
  percentage: number;
  totalAmount: number;
  goal: number;
  date: string;
}
