import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { useWater } from '@/store/WaterContext';
import { UserProfile } from '@/store/types';
import { DEFAULT_DAILY_GOAL } from '@/store/defaults';
import { clearAllData } from '@/store/storage';

export default function ProfileScreen() {
  const router = useRouter();
  const { profile, setProfile, streak, unlockedRewards, allRewards, logs, refreshData } = useWater();

  const [name, setName] = useState('');
  const [weight, setWeight] = useState('');
  const [dailyGoal, setDailyGoal] = useState('');
  const [editing, setEditing] = useState(!profile);

  useEffect(() => {
    if (profile) {
      setName(profile.name);
      setWeight(String(profile.weight));
      setDailyGoal(String(profile.dailyGoal));
    }
  }, [profile]);

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter your name.');
      return;
    }
    const w = parseFloat(weight);
    if (isNaN(w) || w <= 0) {
      Alert.alert('Error', 'Please enter a valid weight.');
      return;
    }
    const g = parseInt(dailyGoal, 10);
    if (isNaN(g) || g < 500 || g > 10000) {
      Alert.alert('Error', 'Daily goal must be between 500ml and 10000ml.');
      return;
    }

    const updatedProfile: UserProfile = {
      id: profile?.id || `user-${Date.now()}`,
      name: name.trim(),
      weight: w,
      dailyGoal: g,
      createdAt: profile?.createdAt || new Date().toISOString(),
    };
    await setProfile(updatedProfile);
    setEditing(false);
    Alert.alert('Success', `Profile saved, ${updatedProfile.name}! 🎉`);
  };

  const handleReset = () => {
    Alert.alert(
      'Reset All Data',
      'This will delete all your water logs, reminders, and profile data. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await clearAllData();
            await refreshData();
            setName('');
            setWeight('');
            setDailyGoal('');
            setEditing(true);
            Alert.alert('Done', 'All data has been reset.');
          },
        },
      ]
    );
  };

  const goalPresets = [1500, 2000, 2500, 3000, 3500];

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Avatar & Name */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {profile?.name ? profile.name.charAt(0).toUpperCase() : '?'}
            </Text>
          </View>
          {profile && !editing ? (
            <>
              <Text style={styles.profileName}>{profile.name}</Text>
              <Text style={styles.profileSub}>
                Goal: {profile.dailyGoal}ml · Weight: {profile.weight}kg
              </Text>
            </>
          ) : (
            <Text style={styles.profileName}>Set Up Your Profile</Text>
          )}
        </View>

        {/* Stats Cards */}
        {profile && (
          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: Colors.surfaceVariant }]}>
              <Text style={styles.statValue}>🔥 {streak.count}</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: Colors.goldLight }]}>
              <Text style={styles.statValue}>🏆 {unlockedRewards.length}</Text>
              <Text style={styles.statLabel}>Rewards</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: Colors.successLight }]}>
              <Text style={styles.statValue}>💧 {logs.length}</Text>
              <Text style={styles.statLabel}>Total Logs</Text>
            </View>
          </View>
        )}

        {/* Profile Form */}
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>
            {editing ? '✏️ Edit Profile' : '👤 Profile Details'}
          </Text>

          <Text style={styles.inputLabel}>Name</Text>
          <TextInput
            style={[styles.input, !editing && styles.inputDisabled]}
            value={name}
            onChangeText={setName}
            placeholder="Enter your name"
            placeholderTextColor={Colors.textLight}
            editable={editing}
          />

          <Text style={styles.inputLabel}>Weight (kg)</Text>
          <TextInput
            style={[styles.input, !editing && styles.inputDisabled]}
            value={weight}
            onChangeText={setWeight}
            placeholder="e.g. 70"
            keyboardType="numeric"
            placeholderTextColor={Colors.textLight}
            editable={editing}
          />

          <Text style={styles.inputLabel}>Daily Water Goal (ml)</Text>
          <TextInput
            style={[styles.input, !editing && styles.inputDisabled]}
            value={dailyGoal}
            onChangeText={setDailyGoal}
            placeholder={`e.g. ${DEFAULT_DAILY_GOAL}`}
            keyboardType="numeric"
            placeholderTextColor={Colors.textLight}
            editable={editing}
          />

          {editing && (
            <>
              <Text style={styles.presetLabel}>Quick Goal Presets:</Text>
              <View style={styles.presetRow}>
                {goalPresets.map((g) => (
                  <TouchableOpacity
                    key={g}
                    style={[
                      styles.presetChip,
                      dailyGoal === String(g) && styles.presetChipActive,
                    ]}
                    onPress={() => setDailyGoal(String(g))}
                  >
                    <Text
                      style={[
                        styles.presetChipText,
                        dailyGoal === String(g) && styles.presetChipTextActive,
                      ]}
                    >
                      {g}ml
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          )}

          {editing ? (
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveBtnText}>💾 Save Profile</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.editBtn} onPress={() => setEditing(true)}>
              <Text style={styles.editBtnText}>✏️ Edit Profile</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Quick Links */}
        {profile && (
          <View style={styles.linksSection}>
            <TouchableOpacity
              style={styles.linkCard}
              onPress={() => router.push('/rewards')}
            >
              <Text style={styles.linkIcon}>🏆</Text>
              <View style={styles.linkContent}>
                <Text style={styles.linkTitle}>Rewards & Achievements</Text>
                <Text style={styles.linkSub}>
                  {unlockedRewards.length} of {allRewards.length} unlocked
                </Text>
              </View>
              <Text style={styles.linkArrow}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.linkCard}
              onPress={() => router.push('/custom-drinks')}
            >
              <Text style={styles.linkIcon}>🥤</Text>
              <View style={styles.linkContent}>
                <Text style={styles.linkTitle}>Manage Custom Drinks</Text>
                <Text style={styles.linkSub}>Add or edit your drink options</Text>
              </View>
              <Text style={styles.linkArrow}>›</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Danger Zone */}
        {profile && (
          <View style={styles.dangerSection}>
            <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
              <Text style={styles.resetBtnText}>🗑️ Reset All Data</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  avatarSection: {
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: '800',
    color: Colors.white,
  },
  profileName: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.text,
  },
  profileSub: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    gap: 10,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 4,
    fontWeight: '600',
  },
  formSection: {
    marginHorizontal: 16,
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    backgroundColor: Colors.background,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  inputDisabled: {
    backgroundColor: Colors.surfaceVariant,
    color: Colors.textSecondary,
  },
  presetLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginTop: 14,
    marginBottom: 8,
  },
  presetRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  presetChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  presetChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  presetChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  presetChipTextActive: {
    color: Colors.white,
  },
  saveBtn: {
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  saveBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
  },
  editBtn: {
    backgroundColor: Colors.surfaceVariant,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  editBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary,
  },
  linksSection: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  linkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
  },
  linkIcon: {
    fontSize: 24,
    marginRight: 14,
  },
  linkContent: {
    flex: 1,
  },
  linkTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
  },
  linkSub: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  linkArrow: {
    fontSize: 24,
    color: Colors.textLight,
    fontWeight: '300',
  },
  dangerSection: {
    marginHorizontal: 16,
    marginTop: 8,
  },
  resetBtn: {
    backgroundColor: Colors.errorLight,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  resetBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.error,
  },
});
