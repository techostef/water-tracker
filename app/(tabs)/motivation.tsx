import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors } from '@/constants/Colors';
import { MOTIVATIONAL_QUOTES, HYDRATION_TIPS } from '@/store/defaults';
import { useLanguage } from '@/store/LanguageContext';

export default function MotivationScreen() {
  const { t } = useLanguage();
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [showTips, setShowTips] = useState(true);

  useEffect(() => {
    setQuoteIndex(Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length));
  }, []);

  const nextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % MOTIVATIONAL_QUOTES.length);
  };

  const prevQuote = () => {
    setQuoteIndex((prev) => (prev - 1 + MOTIVATIONAL_QUOTES.length) % MOTIVATIONAL_QUOTES.length);
  };

  const currentQuote = MOTIVATIONAL_QUOTES[quoteIndex];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Featured Quote */}
      <View style={styles.quoteCard}>
        <Text style={styles.quoteIcon}>💬</Text>
        <Text style={styles.quoteText}>"{currentQuote.quote}"</Text>
        <Text style={styles.quoteAuthor}>— {currentQuote.author}</Text>
        <View style={styles.quoteNav}>
          <TouchableOpacity style={styles.quoteNavBtn} onPress={prevQuote}>
            <Text style={styles.quoteNavBtnText}>{t('prev')}</Text>
          </TouchableOpacity>
          <Text style={styles.quoteCounter}>
            {quoteIndex + 1} / {MOTIVATIONAL_QUOTES.length}
          </Text>
          <TouchableOpacity style={styles.quoteNavBtn} onPress={nextQuote}>
            <Text style={styles.quoteNavBtnText}>{t('next')}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Water Facts */}
      <View style={styles.factsSection}>
        <Text style={styles.sectionTitle}>{t('didYouKnow')}</Text>
        <View style={styles.factCard}>
          <Text style={styles.factIcon}>🧠</Text>
          <View style={styles.factContent}>
            <Text style={styles.factTitle}>{t('brainPowerTitle')}</Text>
            <Text style={styles.factText}>{t('brainPowerText')}</Text>
          </View>
        </View>
        <View style={styles.factCard}>
          <Text style={styles.factIcon}>💪</Text>
          <View style={styles.factContent}>
            <Text style={styles.factTitle}>{t('muscleFunctionTitle')}</Text>
            <Text style={styles.factText}>{t('muscleFunctionText')}</Text>
          </View>
        </View>
        <View style={styles.factCard}>
          <Text style={styles.factIcon}>✨</Text>
          <View style={styles.factContent}>
            <Text style={styles.factTitle}>{t('skinHealthTitle')}</Text>
            <Text style={styles.factText}>{t('skinHealthText')}</Text>
          </View>
        </View>
        <View style={styles.factCard}>
          <Text style={styles.factIcon}>🫀</Text>
          <View style={styles.factContent}>
            <Text style={styles.factTitle}>{t('heartHealthTitle')}</Text>
            <Text style={styles.factText}>{t('heartHealthText')}</Text>
          </View>
        </View>
        <View style={styles.factCard}>
          <Text style={styles.factIcon}>🔥</Text>
          <View style={styles.factContent}>
            <Text style={styles.factTitle}>{t('metabolismTitle')}</Text>
            <Text style={styles.factText}>{t('metabolismText')}</Text>
          </View>
        </View>
      </View>

      {/* Tips Section */}
      <View style={styles.tipsSection}>
        <TouchableOpacity
          style={styles.tipsHeader}
          onPress={() => setShowTips(!showTips)}
        >
          <Text style={styles.sectionTitle}>{t('hydrationTips')}</Text>
          <Text style={styles.toggleIcon}>{showTips ? '▲' : '▼'}</Text>
        </TouchableOpacity>
        {showTips &&
          HYDRATION_TIPS.map((tip, index) => (
            <View key={index} style={styles.tipItem}>
              <View style={styles.tipNumber}>
                <Text style={styles.tipNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.tipText}>{tip}</Text>
            </View>
          ))}
      </View>

      {/* Motivation Boost */}
      <View style={styles.boostCard}>
        <Text style={styles.boostIcon}>🚀</Text>
        <Text style={styles.boostTitle}>{t('stayConsistent')}</Text>
        <Text style={styles.boostText}>{t('stayConsistentText')}</Text>
      </View>

      {/* Daily Challenge */}
      <View style={styles.challengeCard}>
        <Text style={styles.challengeIcon}>🏅</Text>
        <Text style={styles.challengeTitle}>{t('dailyChallenge')}</Text>
        <Text style={styles.challengeText}>{t('dailyChallengeText')}</Text>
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
  quoteCard: {
    backgroundColor: Colors.primary,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 24,
    borderRadius: 20,
    alignItems: 'center',
  },
  quoteIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  quoteText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.white,
    textAlign: 'center',
    lineHeight: 26,
    fontStyle: 'italic',
  },
  quoteAuthor: {
    fontSize: 14,
    color: Colors.primaryLight,
    marginTop: 12,
    fontWeight: '500',
  },
  quoteNav: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    gap: 16,
  },
  quoteNavBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  quoteNavBtnText: {
    color: Colors.white,
    fontWeight: '600',
    fontSize: 13,
  },
  quoteCounter: {
    color: Colors.primaryLight,
    fontSize: 13,
    fontWeight: '500',
  },
  factsSection: {
    marginHorizontal: 16,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
  },
  factCard: {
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
  },
  factIcon: {
    fontSize: 28,
    marginRight: 14,
  },
  factContent: {
    flex: 1,
  },
  factTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  factText: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
  },
  tipsSection: {
    marginHorizontal: 16,
    marginTop: 24,
  },
  tipsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggleIcon: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 12,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 14,
  },
  tipNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  tipNumberText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: Colors.text,
    lineHeight: 20,
  },
  boostCard: {
    backgroundColor: Colors.successLight,
    marginHorizontal: 16,
    marginTop: 24,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  boostIcon: {
    fontSize: 36,
  },
  boostTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.success,
    marginTop: 8,
  },
  boostText: {
    fontSize: 14,
    color: Colors.text,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  challengeCard: {
    backgroundColor: Colors.goldLight,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  challengeIcon: {
    fontSize: 36,
  },
  challengeTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F57F17',
    marginTop: 8,
  },
  challengeText: {
    fontSize: 14,
    color: Colors.text,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
});
