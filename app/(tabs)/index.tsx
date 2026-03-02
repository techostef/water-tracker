import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '@/constants/Colors';
import { useWater } from '@/store/WaterContext';
import { DEFAULT_DAILY_GOAL } from '@/store/defaults';
import { useLanguage } from '@/store/LanguageContext';
import AdBanner from '@/components/AdBanner';
import { useInterstitialAd } from '@/hooks/useInterstitialAd';

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { profile, drinks, todayLogs, todayTotal, addWaterLog, streak, loading } = useWater();
  const { t } = useLanguage();
  const { showAd } = useInterstitialAd(3);
  const [adding, setAdding] = useState(false);

  const goal = profile?.dailyGoal ?? DEFAULT_DAILY_GOAL;
  const percentage = Math.min(Math.round((todayTotal / goal) * 100), 100);
  const remaining = Math.max(goal - todayTotal, 0);
  const name = profile?.name || 'Friend';

  const handleAddWater = async (drinkIndex: number) => {
    if (adding) return;
    setAdding(true);
    try {
      await addWaterLog(drinks[drinkIndex]);
      showAd();
    } catch {
      Alert.alert(t('error'), t('failedToLog'));
    }
    setAdding(false);
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>{t('loading')}</Text>
      </View>
    );
  }

  if (!profile) {
    return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={[styles.center, { paddingTop: insets.top + 40, paddingBottom: 40 }]}
      >
        <Text style={{ fontSize: 60 }}>💧</Text>
        <Text style={styles.welcomeTitle}>{t('welcomeTitle')}</Text>
        <Text style={styles.welcomeSubtitle}>{t('welcomeSubtitle')}</Text>
        <TouchableOpacity
          style={styles.setupButton}
          onPress={() => router.push('/profile')}
        >
          <Text style={styles.setupButtonText}>{t('setupProfile')}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 30 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Greeting */}
      <View style={styles.greetingCard}>
        <Text style={styles.greeting}>{t('hello')}, {name}! 👋</Text>
        <Text style={styles.greetingSub}>
          {percentage >= 100
            ? t('goalReached')
            : `${t('stayHydrated')} ${remaining}ml ${t('mlToGo')}`}
        </Text>
        {streak.count > 0 && (
          <View style={styles.streakBadge}>
            <Text style={styles.streakText}>🔥 {streak.count} {t('dayStreak')}</Text>
          </View>
        )}
      </View>

      {/* Circular Progress */}
      <View style={styles.progressContainer}>
        <View style={styles.progressCircleOuter}>
          <View
            style={[
              styles.progressCircleInner,
              {
                backgroundColor:
                  percentage >= 100 ? Colors.successLight : Colors.surfaceVariant,
              },
            ]}
          >
            <Text style={styles.progressPercentage}>{percentage}%</Text>
            <Text style={styles.progressAmount}>
              {todayTotal}ml / {goal}ml
            </Text>
            <Text style={styles.progressLabel}>
              {percentage >= 100 ? t('goalReachedLabel') : t('dailyProgress')}
            </Text>
          </View>
          {/* Progress ring visual */}
          <View
            style={[
              styles.progressRing,
              {
                borderColor: percentage >= 100 ? Colors.success : Colors.primary,
                borderWidth: 6,
                opacity: 0.3,
              },
            ]}
          />
          <View
            style={[
              styles.progressRingFill,
              {
                borderColor: percentage >= 100 ? Colors.success : Colors.primary,
                borderWidth: 6,
                borderRightColor: 'transparent',
                borderBottomColor:
                  percentage > 50 ? (percentage >= 100 ? Colors.success : Colors.primary) : 'transparent',
                transform: [{ rotate: `${Math.min(percentage, 100) * 3.6}deg` }],
              },
            ]}
          />
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('quickAdd')}</Text>
          <TouchableOpacity onPress={() => router.push('/custom-drinks')}>
            <Text style={styles.sectionAction}>{t('manageDrinks')}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.drinksGrid}>
          {drinks.slice(0, 8).map((drink, index) => (
            <TouchableOpacity
              key={drink.id}
              style={[styles.drinkCard, { borderColor: drink.color + '40' }]}
              onPress={() => handleAddWater(index)}
              disabled={adding}
              activeOpacity={0.7}
            >
              <Text style={styles.drinkIcon}>{drink.icon}</Text>
              <Text style={styles.drinkName} numberOfLines={1}>
                {drink.name}
              </Text>
              <Text style={[styles.drinkAmount, { color: drink.color }]}>
                {drink.amount}ml
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Today's Log */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('todayLog')}</Text>
        {todayLogs.length === 0 ? (
          <View style={styles.emptyLog}>
            <Text style={styles.emptyLogIcon}>🥤</Text>
            <Text style={styles.emptyLogText}>{t('noWaterLogged')}</Text>
            <Text style={styles.emptyLogSub}>{t('tapDrinkToStart')}</Text>
          </View>
        ) : (
          todayLogs.slice(0, 10).map((log) => (
            <View key={log.id} style={styles.logItem}>
              <Text style={styles.logIcon}>{log.drinkIcon}</Text>
              <View style={styles.logInfo}>
                <Text style={styles.logName}>{log.drinkName}</Text>
                <Text style={styles.logTime}>
                  {new Date(log.timestamp).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </Text>
              </View>
              <Text style={styles.logAmount}>+{log.amount}ml</Text>
            </View>
          ))
        )}
      </View>

      {/* Banner Ad */}
      <AdBanner />

      {/* Quick Links */}
      <View style={styles.quickLinks}>
        <TouchableOpacity
          style={[styles.quickLink, { backgroundColor: Colors.goldLight }]}
          onPress={() => router.push('/rewards')}
        >
          <Text style={styles.quickLinkIcon}>🏆</Text>
          <Text style={styles.quickLinkText}>{t('rewards')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.quickLink, { backgroundColor: Colors.surfaceVariant }]}
          onPress={() => router.push('/history')}
        >
          <Text style={styles.quickLinkIcon}>📊</Text>
          <Text style={styles.quickLinkText}>{t('tabHistory')}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  loadingText: {
    marginTop: 12,
    color: Colors.textSecondary,
    fontSize: 16,
  },
  welcomeTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.text,
    marginTop: 16,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 40,
    lineHeight: 22,
  },
  setupButton: {
    marginTop: 24,
    backgroundColor: Colors.primary,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
  },
  setupButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  greetingCard: {
    backgroundColor: Colors.primary,
    marginHorizontal: 16,
    marginTop: 12,
    padding: 20,
    borderRadius: 16,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.white,
  },
  greetingSub: {
    fontSize: 14,
    color: Colors.primaryLight,
    marginTop: 4,
  },
  streakBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  streakText: {
    color: Colors.white,
    fontWeight: '600',
    fontSize: 13,
  },
  progressContainer: {
    alignItems: 'center',
    marginVertical: 24,
  },
  progressCircleOuter: {
    width: 180,
    height: 180,
    borderRadius: 90,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  progressCircleInner: {
    width: 160,
    height: 160,
    borderRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surfaceVariant,
    zIndex: 2,
  },
  progressRing: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
  },
  progressRingFill: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
  },
  progressPercentage: {
    fontSize: 36,
    fontWeight: '800',
    color: Colors.primaryDark,
  },
  progressAmount: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  progressLabel: {
    fontSize: 12,
    color: Colors.textLight,
    marginTop: 4,
    fontWeight: '600',
  },
  section: {
    marginHorizontal: 16,
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
  },
  sectionAction: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
    marginBottom: 12,
  },
  drinksGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  drinkCard: {
    width: '23%',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 10,
    alignItems: 'center',
    borderWidth: 1.5,
    elevation: 2,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  drinkIcon: {
    fontSize: 28,
  },
  drinkName: {
    fontSize: 10,
    color: Colors.text,
    fontWeight: '600',
    marginTop: 4,
    textAlign: 'center',
  },
  drinkAmount: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },
  emptyLog: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
  },
  emptyLogIcon: {
    fontSize: 40,
  },
  emptyLogText: {
    fontSize: 16,
    color: Colors.text,
    fontWeight: '600',
    marginTop: 8,
  },
  emptyLogSub: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  logItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    elevation: 1,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  logIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  logInfo: {
    flex: 1,
  },
  logName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  logTime: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  logAmount: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.primary,
  },
  quickLinks: {
    flexDirection: 'row',
    marginHorizontal: 16,
    gap: 12,
    marginBottom: 20,
  },
  quickLink: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  quickLinkIcon: {
    fontSize: 28,
  },
  quickLinkText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 6,
  },
});
