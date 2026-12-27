// ───────────────────────────────────────────────────────────────────────────
// Food Log Screen — Add food entries, view today's log
// ───────────────────────────────────────────────────────────────────────────

import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, Pressable, StyleSheet, Alert } from 'react-native';
import { useStore } from '../../store';
import { FOOD_DATABASE, FoodItem } from '../../nutrition';
import { v4 as uuidv4 } from 'uuid';

export default function FoodLogScreen({ navigation }: any) {
  const activeUser = useStore((s) => s.activeUser());
  const addMeal = useStore((s) => s.addMealEntry);
  const [showManual, setShowManual] = useState(false);
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [portionMultiplier, setPortionMultiplier] = useState('1');

  // Manual entry state
  const [manualCal, setManualCal] = useState('');
  const [manualPro, setManualPro] = useState('');
  const [manualCarb, setManualCarb] = useState('');
  const [manualFat, setManualFat] = useState('');

  const filteredFoods = FOOD_DATABASE.filter(f =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const todayStr = new Date().toISOString().substring(0, 10);
  const logKey = activeUser ? `${activeUser.id}_${todayStr}` : '';
  const log = useStore((s) => s.dailyLogs[logKey]);

  const addFoodEntry = (food: FoodItem, multiplier: number) => {
    const grams = food.servingSizes[0].grams * multiplier;
    const entry = {
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      foodName: food.name,
      calories: Math.round(food.calories * (grams / 100)),
      protein: Math.round(food.protein * (grams / 100) * 10) / 10,
      carbs: Math.round(food.carbs * (grams / 100) * 10) / 10,
      fat: Math.round(food.fat * (grams / 100) * 10) / 10,
      fiber: food.fiber ? Math.round(food.fiber * (grams / 100) * 10) / 10 : undefined,
      sugar: food.sugar ? Math.round(food.sugar * (grams / 100) * 10) / 10 : undefined,
      sodium: food.sodium ? Math.round(food.sodium * (grams / 100) * 10) / 10 : undefined,
      source: 'food_db',
    };

    if (activeUser) addMeal(activeUser.id, entry);
    setSelectedFood(null);
    setPortionMultiplier('1');
  };

  const addManualEntry = () => {
    if (!activeUser) return;
    const entry = {
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      foodName: 'Custom Entry',
      calories: parseInt(manualCal) || 0,
      protein: parseFloat(manualPro) || 0,
      carbs: parseFloat(manualCarb) || 0,
      fat: parseFloat(manualFat) || 0,
      source: 'manual',
    };
    addMeal(activeUser.id, entry);
    setManualCal('');
    setManualPro('');
    setManualCarb('');
    setManualFat('');
    setShowManual(false);
    setShowQuickAdd(false);
  };

  const quickAddCalories = (cal: number) => {
    if (!activeUser) return;
    const entry = {
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      foodName: `${cal} kcal (Quick Add)`,
      calories: cal,
      protein: 0,
      carbs: 0,
      fat: 0,
      source: 'quick_add',
    };
    addMeal(activeUser.id, entry);
    setShowQuickAdd(false);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Add Food Buttons */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Add Food</Text>
          <View style={styles.addGrid}>
            <Pressable style={styles.addBtn} onPress={() => { setShowManual(!showManual); setShowQuickAdd(false); }}>
              <Text style={styles.addBtnText}>📝 Manual Entry</Text>
            </Pressable>
            <Pressable style={styles.addBtn} onPress={() => { setShowQuickAdd(!showQuickAdd); setShowManual(false); }}>
              <Text style={styles.addBtnText}>⚡ Quick Add</Text>
            </Pressable>
            <Pressable style={styles.addBtn} onPress={() => navigation.navigate('FoodDatabase')}>
              <Text style={styles.addBtnText}>📋 Browse Database</Text>
            </Pressable>
            <Pressable style={styles.addBtn} onPress={() => Alert.alert('📸', 'Camera integration requires camera permissions. This can be enabled in app settings.')}>
              <Text style={styles.addBtnText}>📸 Photo Estimate</Text>
            </Pressable>
          </View>
        </View>

        {/* Manual Entry Form */}
        {showManual && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Custom Entry</Text>
            <View style={styles.inputRow}>
              <Text style={styles.inputLabel}>Calories</Text>
              <TextInput
                style={styles.input}
                value={manualCal}
                onChangeText={setManualCal}
                keyboardType="number-pad"
                placeholder="0"
              />
            </View>
            <View style={styles.inputRow}>
              <Text style={styles.inputLabel}>Protein (g)</Text>
              <TextInput
                style={styles.input}
                value={manualPro}
                onChangeText={setManualPro}
                keyboardType="number-pad"
                placeholder="0"
              />
            </View>
            <View style={styles.inputRow}>
              <Text style={styles.inputLabel}>Carbs (g)</Text>
              <TextInput
                style={styles.input}
                value={manualCarb}
                onChangeText={setManualCarb}
                keyboardType="number-pad"
                placeholder="0"
              />
            </View>
            <View style={styles.inputRow}>
              <Text style={styles.inputLabel}>Fat (g)</Text>
              <TextInput
                style={styles.input}
                value={manualFat}
                onChangeText={setManualFat}
                keyboardType="number-pad"
                placeholder="0"
              />
            </View>
            <Pressable onPress={addManualEntry} style={styles.saveBtn}>
              <Text style={styles.saveBtnText}>Add Entry</Text>
            </Pressable>
          </View>
        )}

        {/* Quick Add */}
        {showQuickAdd && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Quick Add Calories</Text>
            <View style={styles.quickGrid}>
              {[100, 200, 300, 400, 500, 700].map(cal => (
                <Pressable key={cal} onPress={() => quickAddCalories(cal)} style={styles.quickBtn}>
                  <Text style={styles.quickBtnText}>{cal} kcal</Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}

        {/* Selected Food Portion */}
        {selectedFood && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{selectedFood.name}</Text>
            <Text style={styles.foodInfo}>
              {selectedFood.calories} kcal per 100g · {selectedFood.protein}g P · {selectedFood.carbs}g C · {selectedFood.fat}g F
            </Text>
            <View style={styles.portionRow}>
              <Text style={styles.portionLabel}>Portion:</Text>
              <Pressable onPress={() => setPortionMultiplier(m => String(Math.max(0.5, parseInt(m) - 0.5)))} style={styles.portionBtn}>
                <Text style={styles.portionBtnText}>−</Text>
              </Pressable>
              <Text style={styles.portionValue}>{portionMultiplier}×</Text>
              <Pressable onPress={() => setPortionMultiplier(m => String(Math.min(10, parseInt(m) + 0.5)))} style={styles.portionBtn}>
                <Text style={styles.portionBtnText}>+</Text>
              </Pressable>
            </View>
            <Text style={styles.portionTotal}>
              = {Math.round(selectedFood.calories * (selectedFood.servingSizes[0].grams * parseFloat(portionMultiplier) / 100))} kcal
            </Text>
            <Pressable onPress={() => addFoodEntry(selectedFood, parseFloat(portionMultiplier))} style={styles.saveBtn}>
              <Text style={styles.saveBtnText}>Add to Log</Text>
            </Pressable>
            <Pressable onPress={() => setSelectedFood(null)} style={styles.cancelBtn}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </Pressable>
          </View>
        )}

        {/* Today's Log */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Today's Log ({log?.entries?.length || 0} entries)</Text>
          {(log?.entries || []).length === 0 ? (
            <Text style={styles.emptyText}>No meals logged today.</Text>
          ) : (
            log.entries.map((entry: any) => (
              <View key={entry.id} style={styles.logItem}>
                <View style={styles.logHeader}>
                  <Text style={styles.logName}>{entry.foodName}</Text>
                  <Text style={styles.logCal}>{entry.calories} kcal</Text>
                </View>
                <Text style={styles.logMacros}>
                  {entry.protein}g P · {entry.carbs}g C · {entry.fat}g F
                </Text>
                <Text style={styles.logSource}>{entry.source}</Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1a' },
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 32 },
  card: { backgroundColor: '#16213e', borderRadius: 12, padding: 16, marginBottom: 12 },
  cardTitle: { fontSize: 15, fontWeight: 'bold', color: '#e94560', marginBottom: 8 },
  addGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  addBtn: {
    flex: '48%',
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  addBtnText: { color: '#fff', fontSize: 13 },
  inputRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  inputLabel: { color: '#a0a0a0', fontSize: 13, flex: 1 },
  input: {
    backgroundColor: '#0f3460',
    color: '#fff',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    width: 100,
    textAlign: 'right',
  },
  foodInfo: { color: '#a0a0a0', fontSize: 13, marginBottom: 8 },
  portionRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 8 },
  portionLabel: { color: '#fff', fontSize: 14 },
  portionBtn: {
    backgroundColor: '#e94560',
    borderRadius: 20,
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  portionBtnText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  portionValue: { color: '#fff', fontSize: 16, fontWeight: 'bold', minWidth: 40, textAlign: 'center' },
  portionTotal: { color: '#e94560', fontSize: 16, fontWeight: 'bold', marginTop: 8 },
  saveBtn: {
    backgroundColor: '#e94560',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  cancelBtn: { padding: 8, marginTop: 4, alignItems: 'center' },
  cancelBtnText: { color: '#a0a0a0', fontSize: 14 },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  quickBtn: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 12,
    flex: '48%',
    alignItems: 'center',
  },
  quickBtnText: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  logItem: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 10,
    marginBottom: 6,
  },
  logHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  logName: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  logCal: { color: '#e94560', fontSize: 14, fontWeight: 'bold' },
  logMacros: { color: '#a0a0a0', fontSize: 12, marginTop: 4 },
  logSource: { color: '#e94560', fontSize: 11, marginTop: 4 },
  emptyText: { color: '#a0a0a0', fontSize: 13 },
});
