import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
  TextInput,
  Switch,
} from 'react-native';
import { Colors } from '@/constants/Colors';
import { useWater } from '@/store/WaterContext';
import { Reminder, SortOption } from '@/store/types';
import { useLanguage } from '@/store/LanguageContext';

export default function RemindersScreen() {
  const { reminders, setReminders, deleteReminder, toggleReminder } = useWater();
  const { t, tArr } = useLanguage();
  const DAY_LABELS = tArr('dayNames');
  const [sortBy, setSortBy] = useState<SortOption>('time-asc');
  const [showSort, setShowSort] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newHour, setNewHour] = useState('08');
  const [newMinute, setNewMinute] = useState('00');
  const [newDays, setNewDays] = useState<number[]>([0, 1, 2, 3, 4, 5, 6]);

  const sortedReminders = [...reminders].sort((a, b) => {
    switch (sortBy) {
      case 'time-asc':
        return a.time.localeCompare(b.time);
      case 'time-desc':
        return b.time.localeCompare(a.time);
      case 'label-asc':
        return a.label.localeCompare(b.label);
      case 'label-desc':
        return b.label.localeCompare(a.label);
      default:
        return 0;
    }
  });

  const handleDelete = (id: string, label: string) => {
    Alert.alert(t('deleteReminder'), `${t('deleteConfirm')} "${label}"?`, [
      { text: t('cancel'), style: 'cancel' },
      {
        text: t('deleteConfirm'),
        style: 'destructive',
        onPress: () => deleteReminder(id),
      },
    ]);
  };

  const handleAdd = async () => {
    if (!newLabel.trim()) {
      Alert.alert(t('error'), t('pleaseEnterLabel'));
      return;
    }
    const h = parseInt(newHour, 10);
    const m = parseInt(newMinute, 10);
    if (isNaN(h) || h < 0 || h > 23 || isNaN(m) || m < 0 || m > 59) {
      Alert.alert(t('error'), t('pleaseEnterValidTime'));
      return;
    }
    if (newDays.length === 0) {
      Alert.alert(t('error'), t('pleaseSelectDay'));
      return;
    }
    const reminder: Reminder = {
      id: `rem-${Date.now()}`,
      time: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`,
      label: newLabel.trim(),
      enabled: true,
      days: newDays,
    };
    await setReminders([...reminders, reminder]);
    setShowAdd(false);
    setNewLabel('');
    setNewHour('08');
    setNewMinute('00');
    setNewDays([0, 1, 2, 3, 4, 5, 6]);
  };

  const toggleDay = (day: number) => {
    setNewDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const sortOptions: { key: SortOption; label: string }[] = [
    { key: 'time-asc', label: t('sortTimeAsc') },
    { key: 'time-desc', label: t('sortTimeDesc') },
    { key: 'label-asc', label: t('sortLabelAsc') },
    { key: 'label-desc', label: t('sortLabelDesc') },
  ];

  return (
    <View style={styles.container}>
      {/* Header Actions */}
      <View style={styles.headerActions}>
        <TouchableOpacity style={styles.actionBtn} onPress={() => setShowSort(true)}>
          <Text style={styles.actionBtnText}>{t('sort')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionBtn, styles.addBtn]}
          onPress={() => setShowAdd(true)}
        >
          <Text style={[styles.actionBtnText, { color: Colors.white }]}>{t('addReminder')}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}>
        {sortedReminders.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🔔</Text>
            <Text style={styles.emptyText}>{t('noReminders')}</Text>
            <Text style={styles.emptySub}>{t('addReminderSub')}</Text>
          </View>
        ) : (
          sortedReminders.map((rem) => (
            <View key={rem.id} style={[styles.reminderCard, !rem.enabled && styles.reminderDisabled]}>
              <View style={styles.reminderLeft}>
                <Text style={styles.reminderTime}>{rem.time}</Text>
                <Text style={styles.reminderLabel}>{rem.label}</Text>
                <View style={styles.reminderDays}>
                  {DAY_LABELS.map((day, i) => (
                    <Text
                      key={i}
                      style={[
                        styles.reminderDay,
                        rem.days.includes(i) && styles.reminderDayActive,
                      ]}
                    >
                      {day}
                    </Text>
                  ))}
                </View>
              </View>
              <View style={styles.reminderRight}>
                <Switch
                  value={rem.enabled}
                  onValueChange={() => toggleReminder(rem.id)}
                  trackColor={{ false: Colors.border, true: Colors.primaryLight }}
                  thumbColor={rem.enabled ? Colors.primary : Colors.textLight}
                />
                <TouchableOpacity
                  style={styles.deleteBtn}
                  onPress={() => handleDelete(rem.id, rem.label)}
                >
                  <Text style={styles.deleteBtnText}>🗑️</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      {/* Sort Modal */}
      <Modal visible={showSort} transparent animationType="fade">
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setShowSort(false)}
        >
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>{t('sortReminders')}</Text>
            {sortOptions.map((opt) => (
              <TouchableOpacity
                key={opt.key}
                style={[styles.sortOption, sortBy === opt.key && styles.sortOptionActive]}
                onPress={() => {
                  setSortBy(opt.key);
                  setShowSort(false);
                }}
              >
                <Text
                  style={[styles.sortOptionText, sortBy === opt.key && styles.sortOptionTextActive]}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Add Modal */}
      <Modal visible={showAdd} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.addModal}>
            <Text style={styles.modalTitle}>{t('newReminder')}</Text>

            <Text style={styles.inputLabel}>{t('label')}</Text>
            <TextInput
              style={styles.input}
              value={newLabel}
              onChangeText={setNewLabel}
              placeholder={t('labelPlaceholder')}
              placeholderTextColor={Colors.textLight}
            />

            <Text style={styles.inputLabel}>{t('time')}</Text>
            <View style={styles.timeRow}>
              <TextInput
                style={[styles.input, styles.timeInput]}
                value={newHour}
                onChangeText={setNewHour}
                placeholder="HH"
                keyboardType="number-pad"
                maxLength={2}
                placeholderTextColor={Colors.textLight}
              />
              <Text style={styles.timeSeparator}>:</Text>
              <TextInput
                style={[styles.input, styles.timeInput]}
                value={newMinute}
                onChangeText={setNewMinute}
                placeholder="MM"
                keyboardType="number-pad"
                maxLength={2}
                placeholderTextColor={Colors.textLight}
              />
            </View>

            <Text style={styles.inputLabel}>{t('days')}</Text>
            <View style={styles.daysRow}>
              {DAY_LABELS.map((day, i) => (
                <TouchableOpacity
                  key={i}
                  style={[styles.dayChip, newDays.includes(i) && styles.dayChipActive]}
                  onPress={() => toggleDay(i)}
                >
                  <Text
                    style={[styles.dayChipText, newDays.includes(i) && styles.dayChipTextActive]}
                  >
                    {day}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setShowAdd(false)}
              >
                <Text style={styles.cancelBtnText}>{t('cancel')}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={handleAdd}>
                <Text style={styles.saveBtnText}>{t('save')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 16,
  },
  headerActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 16,
    gap: 12,
  },
  actionBtn: {
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  addBtn: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  actionBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyIcon: {
    fontSize: 50,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 12,
  },
  emptySub: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  reminderCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    elevation: 2,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  reminderDisabled: {
    opacity: 0.5,
  },
  reminderLeft: {
    flex: 1,
  },
  reminderTime: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.primaryDark,
  },
  reminderLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 4,
  },
  reminderDays: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 8,
  },
  reminderDay: {
    fontSize: 11,
    color: Colors.textLight,
    fontWeight: '500',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: Colors.border,
    overflow: 'hidden',
  },
  reminderDayActive: {
    backgroundColor: Colors.primaryLight,
    color: Colors.primaryDark,
    fontWeight: '700',
  },
  reminderRight: {
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  deleteBtn: {
    padding: 6,
  },
  deleteBtnText: {
    fontSize: 18,
  },
  overlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 24,
    width: '85%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 16,
  },
  sortOption: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginBottom: 6,
  },
  sortOptionActive: {
    backgroundColor: Colors.surfaceVariant,
  },
  sortOptionText: {
    fontSize: 15,
    color: Colors.text,
  },
  sortOptionTextActive: {
    color: Colors.primary,
    fontWeight: '700',
  },
  addModal: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 24,
    width: '90%',
    maxHeight: '80%',
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 6,
    marginTop: 12,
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
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  timeInput: {
    width: 70,
    textAlign: 'center',
  },
  timeSeparator: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
  },
  daysRow: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
  },
  dayChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dayChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  dayChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  dayChipTextActive: {
    color: Colors.white,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: Colors.background,
    alignItems: 'center',
  },
  cancelBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  saveBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    alignItems: 'center',
  },
  saveBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.white,
  },
});
