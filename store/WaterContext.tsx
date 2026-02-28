import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { UserProfile, CustomDrink, WaterLog, Reminder, Reward } from './types';
import { DEFAULT_DRINKS, DEFAULT_REMINDERS, REWARDS, DEFAULT_DAILY_GOAL } from './defaults';
import * as Storage from './storage';

interface WaterContextType {
  profile: UserProfile | null;
  setProfile: (p: UserProfile) => Promise<void>;
  drinks: CustomDrink[];
  setDrinks: (d: CustomDrink[]) => Promise<void>;
  logs: WaterLog[];
  todayLogs: WaterLog[];
  todayTotal: number;
  addWaterLog: (drink: CustomDrink) => Promise<void>;
  reminders: Reminder[];
  setReminders: (r: Reminder[]) => Promise<void>;
  deleteReminder: (id: string) => Promise<void>;
  toggleReminder: (id: string) => Promise<void>;
  unlockedRewards: string[];
  allRewards: Reward[];
  streak: { count: number; lastDate: string };
  loading: boolean;
  refreshData: () => Promise<void>;
}

const WaterContext = createContext<WaterContextType | undefined>(undefined);

export function useWater() {
  const ctx = useContext(WaterContext);
  if (!ctx) throw new Error('useWater must be used within WaterProvider');
  return ctx;
}

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export function WaterProvider({ children }: { children: ReactNode }) {
  const [profile, setProfileState] = useState<UserProfile | null>(null);
  const [drinks, setDrinksState] = useState<CustomDrink[]>([]);
  const [logs, setLogsState] = useState<WaterLog[]>([]);
  const [reminders, setRemindersState] = useState<Reminder[]>([]);
  const [unlockedRewards, setUnlockedRewardsState] = useState<string[]>([]);
  const [streak, setStreakState] = useState({ count: 0, lastDate: '' });
  const [loading, setLoading] = useState(true);

  const today = Storage.getTodayString();
  const todayLogs = logs.filter((l) => l.date === today);
  const todayTotal = todayLogs.reduce((sum, l) => sum + l.amount, 0);

  const loadData = useCallback(async () => {
    setLoading(true);
    const initialized = await Storage.isInitialized();
    if (!initialized) {
      await Storage.saveDrinks(DEFAULT_DRINKS);
      await Storage.saveReminders(DEFAULT_REMINDERS);
      await Storage.setInitialized();
    }
    const [p, d, l, r, ur, s] = await Promise.all([
      Storage.getProfile(),
      Storage.getDrinks(),
      Storage.getLogs(),
      Storage.getReminders(),
      Storage.getUnlockedRewards(),
      Storage.getStreak(),
    ]);
    setProfileState(p);
    setDrinksState(d);
    setLogsState(l);
    setRemindersState(r);
    setUnlockedRewardsState(ur);
    setStreakState(s);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData();
    requestNotificationPermissions();
  }, [loadData]);

  async function requestNotificationPermissions() {
    const { status } = await Notifications.getPermissionsAsync();
    if (status !== 'granted') {
      await Notifications.requestPermissionsAsync();
    }
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('water-reminders', {
        name: 'Water Reminders',
        importance: Notifications.AndroidImportance.HIGH,
        sound: 'default',
        vibrationPattern: [0, 250, 250, 250],
      });
    }
  }

  const setProfile = async (p: UserProfile) => {
    await Storage.saveProfile(p);
    setProfileState(p);
  };

  const setDrinks = async (d: CustomDrink[]) => {
    await Storage.saveDrinks(d);
    setDrinksState(d);
  };

  const addWaterLog = async (drink: CustomDrink) => {
    const log: WaterLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      amount: drink.amount,
      drinkName: drink.name,
      drinkIcon: drink.icon,
      timestamp: new Date().toISOString(),
      date: Storage.getTodayString(),
    };
    const updated = await Storage.addLog(log);
    setLogsState(updated);

    // Check streak
    const newTodayTotal = updated
      .filter((l) => l.date === today)
      .reduce((sum, l) => sum + l.amount, 0);
    const goal = profile?.dailyGoal ?? DEFAULT_DAILY_GOAL;

    if (newTodayTotal >= goal) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = Storage.getDateString(yesterday);
      let newStreak = { ...streak };
      if (streak.lastDate === yesterdayStr) {
        newStreak = { count: streak.count + 1, lastDate: today };
      } else if (streak.lastDate !== today) {
        newStreak = { count: 1, lastDate: today };
      }
      await Storage.saveStreak(newStreak);
      setStreakState(newStreak);

      // Check rewards
      await checkAndUnlockRewards(updated, newStreak);

      // Show success notification
      const name = profile?.name || 'Friend';
      await Notifications.scheduleNotificationAsync({
        content: {
          title: '🎉 Goal Achieved!',
          body: `Great job, ${name}! You've reached your daily water goal of ${goal}ml!`,
        },
        trigger: null,
      });
    }
  };

  const checkAndUnlockRewards = async (
    allLogs: WaterLog[],
    currentStreak: { count: number; lastDate: string }
  ) => {
    const currentUnlocked = await Storage.getUnlockedRewards();
    const newUnlocked = [...currentUnlocked];
    const totalLogs = allLogs.length;

    for (const reward of REWARDS) {
      if (newUnlocked.includes(reward.id)) continue;
      let earned = false;
      if (reward.type === 'single' && totalLogs >= reward.requirement) earned = true;
      if (reward.type === 'streak' && currentStreak.count >= reward.requirement) earned = true;
      if (reward.type === 'total' && totalLogs >= reward.requirement) earned = true;
      if (earned) {
        newUnlocked.push(reward.id);
        const name = profile?.name || 'Friend';
        await Notifications.scheduleNotificationAsync({
          content: {
            title: `🏅 Reward Unlocked!`,
            body: `Congratulations ${name}! You earned "${reward.title}" — ${reward.description}`,
          },
          trigger: null,
        });
      }
    }
    if (newUnlocked.length > currentUnlocked.length) {
      await Storage.saveUnlockedRewards(newUnlocked);
      setUnlockedRewardsState(newUnlocked);
    }
  };

  const setReminders = async (r: Reminder[]) => {
    await Storage.saveReminders(r);
    setRemindersState(r);
    await scheduleAllReminders(r);
  };

  const deleteReminder = async (id: string) => {
    const updated = reminders.filter((r) => r.id !== id);
    await setReminders(updated);
  };

  const toggleReminder = async (id: string) => {
    const updated = reminders.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r));
    await setReminders(updated);
  };

  async function scheduleAllReminders(rems: Reminder[]) {
    await Notifications.cancelAllScheduledNotificationsAsync();
    const name = profile?.name || 'Friend';
    for (const rem of rems) {
      if (!rem.enabled) continue;
      const [hours, minutes] = rem.time.split(':').map(Number);
      for (const day of rem.days) {
        await Notifications.scheduleNotificationAsync({
          content: {
            title: `💧 ${rem.label}`,
            body: `Hey ${name}, it's time to drink water! Stay hydrated!`,
            sound: 'default',
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
            weekday: day === 0 ? 1 : day + 1, // Expo uses 1=Sunday
            hour: hours,
            minute: minutes,
          },
        });
      }
    }
  }

  return (
    <WaterContext.Provider
      value={{
        profile,
        setProfile,
        drinks,
        setDrinks,
        logs,
        todayLogs,
        todayTotal,
        addWaterLog,
        reminders,
        setReminders,
        deleteReminder,
        toggleReminder,
        unlockedRewards,
        allRewards: REWARDS,
        streak,
        loading,
        refreshData: loadData,
      }}
    >
      {children}
    </WaterContext.Provider>
  );
}
