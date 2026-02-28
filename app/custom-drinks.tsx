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
} from 'react-native';
import { Colors } from '@/constants/Colors';
import { useWater } from '@/store/WaterContext';
import { CustomDrink } from '@/store/types';

const DRINK_ICONS = ['💧', '🥤', '🍶', '🍵', '☕', '🧃', '🥛', '🥥', '🍺', '🧊', '🫗', '🍷'];
const DRINK_COLORS = [
  '#2196F3', '#03A9F4', '#00BCD4', '#8BC34A', '#795548',
  '#FF9800', '#E91E63', '#4CAF50', '#9C27B0', '#FF5722',
];

export default function CustomDrinksScreen() {
  const { drinks, setDrinks } = useWater();
  const [showAdd, setShowAdd] = useState(false);
  const [editingDrink, setEditingDrink] = useState<CustomDrink | null>(null);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('💧');
  const [selectedColor, setSelectedColor] = useState('#2196F3');

  const openAdd = () => {
    setEditingDrink(null);
    setName('');
    setAmount('');
    setSelectedIcon('💧');
    setSelectedColor('#2196F3');
    setShowAdd(true);
  };

  const openEdit = (drink: CustomDrink) => {
    setEditingDrink(drink);
    setName(drink.name);
    setAmount(String(drink.amount));
    setSelectedIcon(drink.icon);
    setSelectedColor(drink.color);
    setShowAdd(true);
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a drink name.');
      return;
    }
    const amt = parseInt(amount, 10);
    if (isNaN(amt) || amt < 10 || amt > 5000) {
      Alert.alert('Error', 'Amount must be between 10ml and 5000ml.');
      return;
    }

    if (editingDrink) {
      const updated = drinks.map((d) =>
        d.id === editingDrink.id
          ? { ...d, name: name.trim(), amount: amt, icon: selectedIcon, color: selectedColor }
          : d
      );
      await setDrinks(updated);
    } else {
      const newDrink: CustomDrink = {
        id: `drink-${Date.now()}`,
        name: name.trim(),
        amount: amt,
        icon: selectedIcon,
        color: selectedColor,
      };
      await setDrinks([...drinks, newDrink]);
    }
    setShowAdd(false);
  };

  const handleDelete = (drink: CustomDrink) => {
    Alert.alert('Delete Drink', `Delete "${drink.name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const updated = drinks.filter((d) => d.id !== drink.id);
          await setDrinks(updated);
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.addButton} onPress={openAdd}>
        <Text style={styles.addButtonText}>+ Add New Drink</Text>
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}>
        {drinks.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🥤</Text>
            <Text style={styles.emptyText}>No custom drinks yet</Text>
          </View>
        ) : (
          drinks.map((drink) => (
            <View key={drink.id} style={[styles.drinkCard, { borderLeftColor: drink.color }]}>
              <Text style={styles.drinkIcon}>{drink.icon}</Text>
              <View style={styles.drinkInfo}>
                <Text style={styles.drinkName}>{drink.name}</Text>
                <Text style={[styles.drinkAmount, { color: drink.color }]}>{drink.amount}ml</Text>
              </View>
              <TouchableOpacity style={styles.editBtn} onPress={() => openEdit(drink)}>
                <Text style={styles.editBtnText}>✏️</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(drink)}>
                <Text style={styles.deleteBtnText}>🗑️</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>

      {/* Add/Edit Modal */}
      <Modal visible={showAdd} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>
              {editingDrink ? 'Edit Drink' : 'New Drink'}
            </Text>

            <Text style={styles.inputLabel}>Name</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="e.g. Sparkling Water"
              placeholderTextColor={Colors.textLight}
            />

            <Text style={styles.inputLabel}>Amount (ml)</Text>
            <TextInput
              style={styles.input}
              value={amount}
              onChangeText={setAmount}
              placeholder="e.g. 250"
              keyboardType="numeric"
              placeholderTextColor={Colors.textLight}
            />

            <Text style={styles.inputLabel}>Icon</Text>
            <View style={styles.iconRow}>
              {DRINK_ICONS.map((icon) => (
                <TouchableOpacity
                  key={icon}
                  style={[styles.iconChip, selectedIcon === icon && styles.iconChipActive]}
                  onPress={() => setSelectedIcon(icon)}
                >
                  <Text style={styles.iconChipText}>{icon}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.inputLabel}>Color</Text>
            <View style={styles.colorRow}>
              {DRINK_COLORS.map((color) => (
                <TouchableOpacity
                  key={color}
                  style={[
                    styles.colorChip,
                    { backgroundColor: color },
                    selectedColor === color && styles.colorChipActive,
                  ]}
                  onPress={() => setSelectedColor(color)}
                />
              ))}
            </View>

            {/* Preview */}
            <View style={styles.preview}>
              <Text style={styles.previewLabel}>Preview:</Text>
              <View style={[styles.previewCard, { borderColor: selectedColor + '40' }]}>
                <Text style={{ fontSize: 24 }}>{selectedIcon}</Text>
                <Text style={styles.previewName}>{name || 'Drink Name'}</Text>
                <Text style={[styles.previewAmount, { color: selectedColor }]}>
                  {amount || '0'}ml
                </Text>
              </View>
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowAdd(false)}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                <Text style={styles.saveBtnText}>
                  {editingDrink ? 'Update' : 'Save'}
                </Text>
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
  addButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 16,
  },
  addButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  empty: {
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyIcon: {
    fontSize: 50,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginTop: 12,
  },
  drinkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderLeftWidth: 4,
    elevation: 1,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  drinkIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  drinkInfo: {
    flex: 1,
  },
  drinkName: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
  },
  drinkAmount: {
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
  },
  editBtn: {
    padding: 8,
  },
  editBtnText: {
    fontSize: 18,
  },
  deleteBtn: {
    padding: 8,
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
    width: '90%',
    maxHeight: '85%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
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
  iconRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  iconChip: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  iconChipActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.surfaceVariant,
  },
  iconChipText: {
    fontSize: 20,
  },
  colorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  colorChip: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 3,
    borderColor: 'transparent',
  },
  colorChipActive: {
    borderColor: Colors.text,
  },
  preview: {
    marginTop: 16,
    padding: 12,
    backgroundColor: Colors.background,
    borderRadius: 12,
  },
  previewLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 8,
    fontWeight: '600',
  },
  previewCard: {
    alignItems: 'center',
    padding: 12,
    backgroundColor: Colors.white,
    borderRadius: 10,
    borderWidth: 1.5,
  },
  previewName: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 4,
  },
  previewAmount: {
    fontSize: 14,
    fontWeight: '700',
    marginTop: 2,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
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
