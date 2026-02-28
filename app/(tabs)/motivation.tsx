import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors } from '@/constants/Colors';
import { MOTIVATIONAL_QUOTES, HYDRATION_TIPS } from '@/store/defaults';

export default function MotivationScreen() {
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
            <Text style={styles.quoteNavBtnText}>← Prev</Text>
          </TouchableOpacity>
          <Text style={styles.quoteCounter}>
            {quoteIndex + 1} / {MOTIVATIONAL_QUOTES.length}
          </Text>
          <TouchableOpacity style={styles.quoteNavBtn} onPress={nextQuote}>
            <Text style={styles.quoteNavBtnText}>Next →</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Water Facts */}
      <View style={styles.factsSection}>
        <Text style={styles.sectionTitle}>💡 Did You Know?</Text>
        <View style={styles.factCard}>
          <Text style={styles.factIcon}>🧠</Text>
          <View style={styles.factContent}>
            <Text style={styles.factTitle}>Brain Power</Text>
            <Text style={styles.factText}>
              Your brain is about 75% water. Even mild dehydration can impair concentration and memory.
            </Text>
          </View>
        </View>
        <View style={styles.factCard}>
          <Text style={styles.factIcon}>💪</Text>
          <View style={styles.factContent}>
            <Text style={styles.factTitle}>Muscle Function</Text>
            <Text style={styles.factText}>
              Muscles are about 80% water. Staying hydrated helps prevent cramps and boosts performance.
            </Text>
          </View>
        </View>
        <View style={styles.factCard}>
          <Text style={styles.factIcon}>✨</Text>
          <View style={styles.factContent}>
            <Text style={styles.factTitle}>Skin Health</Text>
            <Text style={styles.factText}>
              Proper hydration helps maintain skin elasticity and gives you a natural glow.
            </Text>
          </View>
        </View>
        <View style={styles.factCard}>
          <Text style={styles.factIcon}>🫀</Text>
          <View style={styles.factContent}>
            <Text style={styles.factTitle}>Heart Health</Text>
            <Text style={styles.factText}>
              Drinking enough water helps your heart pump blood more easily through your body.
            </Text>
          </View>
        </View>
        <View style={styles.factCard}>
          <Text style={styles.factIcon}>🔥</Text>
          <View style={styles.factContent}>
            <Text style={styles.factTitle}>Metabolism Boost</Text>
            <Text style={styles.factText}>
              Drinking cold water can temporarily boost your metabolism by up to 30%.
            </Text>
          </View>
        </View>
      </View>

      {/* Tips Section */}
      <View style={styles.tipsSection}>
        <TouchableOpacity
          style={styles.tipsHeader}
          onPress={() => setShowTips(!showTips)}
        >
          <Text style={styles.sectionTitle}>🎯 Hydration Tips</Text>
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
        <Text style={styles.boostTitle}>Stay Consistent!</Text>
        <Text style={styles.boostText}>
          Drinking water regularly is one of the simplest yet most powerful things you can do for your
          health. Keep going — every sip counts!
        </Text>
      </View>

      {/* Daily Challenge */}
      <View style={styles.challengeCard}>
        <Text style={styles.challengeIcon}>🏅</Text>
        <Text style={styles.challengeTitle}>Daily Challenge</Text>
        <Text style={styles.challengeText}>
          Try to drink a glass of water first thing in the morning before anything else. This kickstarts
          your metabolism and rehydrates your body after sleep!
        </Text>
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
