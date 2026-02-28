import { CustomDrink, Reminder, Reward } from './types';

export const DEFAULT_DRINKS: CustomDrink[] = [
  { id: 'drink-1', name: 'Glass of Water', amount: 250, icon: '💧', color: '#2196F3' },
  { id: 'drink-2', name: 'Small Bottle', amount: 350, icon: '🥤', color: '#03A9F4' },
  { id: 'drink-3', name: 'Large Bottle', amount: 500, icon: '🍶', color: '#00BCD4' },
  { id: 'drink-4', name: 'Cup of Tea', amount: 200, icon: '🍵', color: '#8BC34A' },
  { id: 'drink-5', name: 'Coffee', amount: 150, icon: '☕', color: '#795548' },
  { id: 'drink-6', name: 'Juice', amount: 300, icon: '🧃', color: '#FF9800' },
  { id: 'drink-7', name: 'Smoothie', amount: 400, icon: '🥛', color: '#E91E63' },
  { id: 'drink-8', name: 'Coconut Water', amount: 330, icon: '🥥', color: '#4CAF50' },
];

export const DEFAULT_REMINDERS: Reminder[] = [
  { id: 'rem-1', time: '07:00', label: 'Morning Hydration', enabled: true, days: [1, 2, 3, 4, 5, 6, 0] },
  { id: 'rem-2', time: '09:30', label: 'Mid-Morning Water', enabled: true, days: [1, 2, 3, 4, 5] },
  { id: 'rem-3', time: '12:00', label: 'Lunch Time Water', enabled: true, days: [1, 2, 3, 4, 5, 6, 0] },
  { id: 'rem-4', time: '14:30', label: 'Afternoon Hydration', enabled: true, days: [1, 2, 3, 4, 5] },
  { id: 'rem-5', time: '17:00', label: 'Evening Water Break', enabled: true, days: [1, 2, 3, 4, 5, 6, 0] },
  { id: 'rem-6', time: '20:00', label: 'Night Hydration', enabled: true, days: [1, 2, 3, 4, 5, 6, 0] },
];

export const REWARDS: Reward[] = [
  { id: 'rw-1', title: 'First Drop', description: 'Log your first water intake', icon: '💧', requirement: 1, type: 'single' },
  { id: 'rw-2', title: 'Hydration Starter', description: 'Reach your daily goal for the first time', icon: '🎯', requirement: 1, type: 'streak' },
  { id: 'rw-3', title: '3-Day Streak', description: 'Meet your daily goal for 3 consecutive days', icon: '🔥', requirement: 3, type: 'streak' },
  { id: 'rw-4', title: 'Weekly Warrior', description: 'Meet your daily goal for 7 consecutive days', icon: '⚔️', requirement: 7, type: 'streak' },
  { id: 'rw-5', title: 'Two Week Champion', description: 'Meet your daily goal for 14 consecutive days', icon: '🏆', requirement: 14, type: 'streak' },
  { id: 'rw-6', title: 'Monthly Master', description: 'Meet your daily goal for 30 consecutive days', icon: '👑', requirement: 30, type: 'streak' },
  { id: 'rw-7', title: 'Water Enthusiast', description: 'Log 50 total water intakes', icon: '🌊', requirement: 50, type: 'total' },
  { id: 'rw-8', title: 'Hydration Hero', description: 'Log 200 total water intakes', icon: '🦸', requirement: 200, type: 'total' },
  { id: 'rw-9', title: 'Water Legend', description: 'Log 500 total water intakes', icon: '⭐', requirement: 500, type: 'total' },
  { id: 'rw-10', title: '100-Day Streak', description: 'Meet your daily goal for 100 consecutive days', icon: '💎', requirement: 100, type: 'streak' },
];

export const MOTIVATIONAL_QUOTES = [
  { quote: "Water is the driving force of all nature.", author: "Leonardo da Vinci" },
  { quote: "Thousands have lived without love, not one without water.", author: "W.H. Auden" },
  { quote: "Drinking water is like washing out your insides.", author: "Kevin R. Stone" },
  { quote: "Water is life's matter and matrix, mother and medium.", author: "Albert Szent-Gyorgyi" },
  { quote: "Pure water is the world's first and foremost medicine.", author: "Slovakian Proverb" },
  { quote: "If there is magic on this planet, it is contained in water.", author: "Loren Eiseley" },
  { quote: "When the well is dry, we know the worth of water.", author: "Benjamin Franklin" },
  { quote: "Water is the best of all things.", author: "Pindar" },
  { quote: "Stay hydrated, stay healthy, stay happy.", author: "Unknown" },
  { quote: "Your body is about 60% water. Keep it refreshed!", author: "Health Tip" },
  { quote: "A glass of water a day keeps dehydration away.", author: "Common Saying" },
  { quote: "Hydration is the foundation of wellness.", author: "Health Wisdom" },
  { quote: "Drink water like your life depends on it — because it does.", author: "Unknown" },
  { quote: "The best time to drink water was an hour ago. The second best time is now.", author: "Wellness Tip" },
  { quote: "Water: the original superfood.", author: "Health Tip" },
];

export const HYDRATION_TIPS = [
  "Start your morning with a full glass of water to kickstart your metabolism.",
  "Carry a reusable water bottle with you everywhere.",
  "Set regular reminders to drink water throughout the day.",
  "Drink a glass of water before each meal to aid digestion.",
  "Add a slice of lemon or cucumber for a refreshing twist.",
  "Track your intake to stay accountable and motivated.",
  "Drink water before, during, and after exercise.",
  "If you feel hungry, try drinking water first — thirst is often mistaken for hunger.",
  "Keep water at your desk or workspace for easy access.",
  "Eat water-rich foods like cucumbers, watermelon, and oranges.",
  "Drink a glass of water when you wake up and before bed.",
  "Replace sugary drinks with water for better health.",
];

export const DEFAULT_DAILY_GOAL = 2000; // ml
