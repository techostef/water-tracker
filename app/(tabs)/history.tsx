import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors } from '@/constants/Colors';
import { useWater } from '@/store/WaterContext';
import { DEFAULT_DAILY_GOAL } from '@/store/defaults';
import { getDateString } from '@/store/storage';
import { HistoryPeriod } from '@/store/types';
import { useLanguage } from '@/store/LanguageContext';
import AdBanner from '@/components/AdBanner';

type Period = 'weekly' | 'monthly' | 'yearly';

export default function HistoryScreen() {
  const { logs, profile } = useWater();
  const { t, tArr } = useLanguage();
  const [period, setPeriod] = useState<Period>('weekly');
  const goal = profile?.dailyGoal ?? DEFAULT_DAILY_GOAL;

  const data = useMemo(() => {
    if (period === 'weekly') return getWeeklyData(goal);
    if (period === 'monthly') return getMonthlyData(goal);
    return getYearlyData(goal);
  }, [period, logs, goal]);

  function getWeeklyData(dailyGoal: number): HistoryPeriod[] {
    const result: HistoryPeriod[] = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = getDateString(d);
      const dayLogs = logs.filter((l) => l.date === dateStr);
      const total = dayLogs.reduce((sum, l) => sum + l.amount, 0);
      const pct = dailyGoal > 0 ? Math.round((total / dailyGoal) * 100) : 0;
      const dayNames = tArr('dayNames');
      result.push({
        label: dayNames[d.getDay()],
        percentage: Math.min(pct, 100),
        totalAmount: total,
        goal: dailyGoal,
        date: dateStr,
      });
    }
    return result;
  }

  function getMonthlyData(dailyGoal: number): HistoryPeriod[] {
    const result: HistoryPeriod[] = [];
    const today = new Date();
    for (let i = 3; i >= 0; i--) {
      const weekStart = new Date(today);
      weekStart.setDate(weekStart.getDate() - i * 7);
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekEnd.getDate() + 6);
      let totalAmount = 0;
      let daysCount = 0;
      for (let j = 0; j < 7; j++) {
        const d = new Date(weekStart);
        d.setDate(d.getDate() + j);
        if (d > today) break;
        const dateStr = getDateString(d);
        const dayLogs = logs.filter((l) => l.date === dateStr);
        totalAmount += dayLogs.reduce((sum, l) => sum + l.amount, 0);
        daysCount++;
      }
      const weekGoal = dailyGoal * daysCount;
      const pct = weekGoal > 0 ? Math.round((totalAmount / weekGoal) * 100) : 0;
      result.push({
        label: `${t('week')} ${4 - i}`,
        percentage: Math.min(pct, 100),
        totalAmount,
        goal: weekGoal,
        date: getDateString(weekStart),
      });
    }
    return result;
  }

  function getYearlyData(dailyGoal: number): HistoryPeriod[] {
    const result: HistoryPeriod[] = [];
    const today = new Date();
    const currentMonth = today.getMonth();
    const monthNames = tArr('monthNames');
    for (let i = 11; i >= 0; i--) {
      const monthIndex = (currentMonth - i + 12) % 12;
      const year = currentMonth - i < 0 ? today.getFullYear() - 1 : today.getFullYear();
      const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
      let totalAmount = 0;
      let daysTracked = 0;
      for (let d = 1; d <= daysInMonth; d++) {
        const dateStr = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const dayLogs = logs.filter((l) => l.date === dateStr);
        if (dayLogs.length > 0) {
          totalAmount += dayLogs.reduce((sum, l) => sum + l.amount, 0);
          daysTracked++;
        }
      }
      const monthGoal = dailyGoal * (daysTracked || 1);
      const pct = monthGoal > 0 ? Math.round((totalAmount / monthGoal) * 100) : 0;
      result.push({
        label: monthNames[monthIndex],
        percentage: Math.min(pct, 100),
        totalAmount,
        goal: monthGoal,
        date: `${year}-${String(monthIndex + 1).padStart(2, '0')}`,
      });
    }
    return result;
  }

  const avgPercentage = data.length > 0
    ? Math.round(data.reduce((sum, d) => sum + d.percentage, 0) / data.length)
    : 0;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Period Selector */}
      <View style={styles.periodSelector}>
        {(['weekly', 'monthly', 'yearly'] as Period[]).map((p) => (
          <TouchableOpacity
            key={p}
            style={[styles.periodButton, period === p && styles.periodButtonActive]}
            onPress={() => setPeriod(p)}
          >
            <Text style={[styles.periodText, period === p && styles.periodTextActive]}>
              {p === 'weekly' ? t('weekly') : p === 'monthly' ? t('monthly') : t('yearly')}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Summary Card */}
      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>{t('averageAchievement')}</Text>
        <Text style={styles.summaryPercentage}>{avgPercentage}%</Text>
        <Text style={styles.summarySubtext}>
          {avgPercentage >= 80 ? t('excellent') : avgPercentage >= 50 ? t('goodProgress') : t('keepGoing')}
        </Text>
      </View>

      {/* Bar Chart */}
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>
          {period === 'weekly' ? t('last7Days') : period === 'monthly' ? t('last4Weeks') : t('last12Months')}
        </Text>
        <View style={styles.chart}>
          {data.map((item, index) => (
            <View key={index} style={styles.barContainer}>
              <Text style={styles.barPercentage}>{item.percentage}%</Text>
              <View style={styles.barBackground}>
                <View
                  style={[
                    styles.barFill,
                    {
                      height: `${Math.max(item.percentage, 2)}%`,
                      backgroundColor:
                        item.percentage >= 100
                          ? Colors.success
                          : item.percentage >= 50
                          ? Colors.primary
                          : item.percentage > 0
                          ? Colors.warning
                          : Colors.border,
                    },
                  ]}
                />
              </View>
              <Text style={styles.barLabel}>{item.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Banner Ad */}
      <View style={{ marginHorizontal: 16, marginTop: 16 }}>
        <AdBanner />
      </View>

      {/* Detail List */}
      <View style={styles.detailSection}>
        <Text style={styles.detailTitle}>{t('breakdown')}</Text>
        {data.map((item, index) => (
          <View key={index} style={styles.detailRow}>
            <View style={styles.detailLeft}>
              <Text style={styles.detailLabel}>{item.label}</Text>
              <Text style={styles.detailAmount}>
                {item.totalAmount}ml / {item.goal}ml
              </Text>
            </View>
            <View style={styles.detailRight}>
              <Text
                style={[
                  styles.detailPercentage,
                  {
                    color:
                      item.percentage >= 100
                        ? Colors.success
                        : item.percentage >= 50
                        ? Colors.primary
                        : Colors.warning,
                  },
                ]}
              >
                {item.percentage}%
              </Text>
              <View style={styles.miniBar}>
                <View
                  style={[
                    styles.miniBarFill,
                    {
                      width: `${item.percentage}%`,
                      backgroundColor:
                        item.percentage >= 100 ? Colors.success : item.percentage >= 50 ? Colors.primary : Colors.warning,
                    },
                  ]}
                />
              </View>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  periodSelector: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 16,
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 4,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  periodButtonActive: {
    backgroundColor: Colors.primary,
  },
  periodText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  periodTextActive: {
    color: Colors.white,
  },
  summaryCard: {
    backgroundColor: Colors.primary,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  summaryTitle: {
    fontSize: 14,
    color: Colors.primaryLight,
    fontWeight: '600',
  },
  summaryPercentage: {
    fontSize: 48,
    fontWeight: '800',
    color: Colors.white,
    marginVertical: 4,
  },
  summarySubtext: {
    fontSize: 15,
    color: Colors.primaryLight,
  },
  chartContainer: {
    backgroundColor: Colors.white,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 20,
    borderRadius: 16,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 16,
  },
  chart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 160,
  },
  barContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  barPercentage: {
    fontSize: 9,
    color: Colors.textSecondary,
    fontWeight: '600',
    marginBottom: 4,
  },
  barBackground: {
    width: 24,
    height: 120,
    backgroundColor: Colors.border,
    borderRadius: 12,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  barFill: {
    width: '100%',
    borderRadius: 12,
  },
  barLabel: {
    fontSize: 10,
    color: Colors.textSecondary,
    marginTop: 6,
    fontWeight: '600',
  },
  detailSection: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 30,
  },
  detailTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
  },
  detailLeft: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  detailAmount: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  detailRight: {
    alignItems: 'flex-end',
    width: 100,
  },
  detailPercentage: {
    fontSize: 16,
    fontWeight: '700',
  },
  miniBar: {
    width: 80,
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    marginTop: 4,
    overflow: 'hidden',
  },
  miniBarFill: {
    height: '100%',
    borderRadius: 3,
  },
});
