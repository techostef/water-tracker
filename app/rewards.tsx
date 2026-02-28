import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '@/constants/Colors';
import { useWater } from '@/store/WaterContext';

export default function RewardsScreen() {
  const { allRewards, unlockedRewards, streak, logs } = useWater();

  const totalLogs = logs.length;

  const getProgress = (reward: (typeof allRewards)[0]) => {
    const unlocked = unlockedRewards.includes(reward.id);
    if (unlocked) return 100;
    if (reward.type === 'streak') return Math.min(Math.round((streak.count / reward.requirement) * 100), 99);
    if (reward.type === 'total' || reward.type === 'single') return Math.min(Math.round((totalLogs / reward.requirement) * 100), 99);
    return 0;
  };

  const getProgressText = (reward: (typeof allRewards)[0]) => {
    if (unlockedRewards.includes(reward.id)) return 'Unlocked! ✅';
    if (reward.type === 'streak') return `${streak.count} / ${reward.requirement} days`;
    return `${totalLogs} / ${reward.requirement} logs`;
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Summary */}
      <View style={styles.summaryCard}>
        <Text style={styles.summaryIcon}>🏆</Text>
        <Text style={styles.summaryTitle}>
          {unlockedRewards.length} of {allRewards.length} Unlocked
        </Text>
        <Text style={styles.summarySub}>Keep drinking water to earn more rewards!</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{streak.count}</Text>
          <Text style={styles.statLabel}>🔥 Day Streak</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{totalLogs}</Text>
          <Text style={styles.statLabel}>💧 Total Logs</Text>
        </View>
      </View>

      {/* Rewards List */}
      <View style={styles.rewardsList}>
        {allRewards.map((reward) => {
          const unlocked = unlockedRewards.includes(reward.id);
          const progress = getProgress(reward);
          return (
            <View
              key={reward.id}
              style={[styles.rewardCard, unlocked && styles.rewardCardUnlocked]}
            >
              <View style={styles.rewardIconContainer}>
                <Text style={[styles.rewardIcon, !unlocked && styles.rewardIconLocked]}>
                  {reward.icon}
                </Text>
              </View>
              <View style={styles.rewardContent}>
                <Text style={[styles.rewardTitle, unlocked && styles.rewardTitleUnlocked]}>
                  {reward.title}
                </Text>
                <Text style={styles.rewardDescription}>{reward.description}</Text>
                <Text style={styles.rewardProgress}>{getProgressText(reward)}</Text>
                <View style={styles.progressBar}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${progress}%`,
                        backgroundColor: unlocked ? Colors.success : Colors.primary,
                      },
                    ]}
                  />
                </View>
              </View>
            </View>
          );
        })}
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  summaryCard: {
    backgroundColor: Colors.gold,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 24,
    borderRadius: 20,
    alignItems: 'center',
  },
  summaryIcon: {
    fontSize: 40,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.text,
    marginTop: 8,
  },
  summarySub: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    gap: 12,
    marginTop: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.primaryDark,
  },
  statLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 4,
    fontWeight: '600',
  },
  rewardsList: {
    marginHorizontal: 16,
    marginTop: 20,
  },
  rewardCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    elevation: 1,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  rewardCardUnlocked: {
    borderColor: Colors.gold,
    backgroundColor: Colors.goldLight,
  },
  rewardIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  rewardIcon: {
    fontSize: 24,
  },
  rewardIconLocked: {
    opacity: 0.4,
  },
  rewardContent: {
    flex: 1,
  },
  rewardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text,
  },
  rewardTitleUnlocked: {
    color: '#F57F17',
  },
  rewardDescription: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
    lineHeight: 17,
  },
  rewardProgress: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.primary,
    marginTop: 6,
  },
  progressBar: {
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    marginTop: 6,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
});
