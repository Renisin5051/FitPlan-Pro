// ───────────────────────────────────────────────────────────────────────────
// Food Database Screen — Search and select from food database
// ───────────────────────────────────────────────────────────────────────────

import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, Pressable, StyleSheet, Alert } from 'react-native';
import { useStore } from '../../store';
import { FOOD_DATABASE, FoodItem } from '../../nutrition';
import { v4 as uuidv4 } from 'uuid';

export default function FoodDatabaseScreen({ navigation }: any) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [portionMultiplier, setPortionMultiplier] = useState('1');

  const addMeal = useStore((s) => s.addMealEntry);
  const activeUser = useStore((s) => s.activeUser());

  const categories = ['All', ...new Set(FOOD_DATABASE.map(f => f.category))];

  const filtered = FOOD_DATABASE.filter(f => {
    const matchSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCat = selectedCategory === 'All' || f.category === selectedCategory;
    return matchSearch && matchCat;
  });

  const addFood = (food: FoodItem, mult: number) => {
    const grams = food.servingSizes[0].grams * mult;
    const entry = {
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      foodName: food.name,
      calories: Math.round(food.calories * (grams / 100)),
      protein: Math.round(food.protein * (grams / 100) * 10) / 10,
      carbs: Math.round(food.carbs * (grams / 100) * 10) / 10,
      fat: Math.round(food.fat * (grams / 100) * 10) / 10,
      source: 'food_db',
    };
    if (activeUser) addMeal(activeUser.id, entry);
    setSelectedFood(null);
    setPortionMultiplier('1');
    Alert.alert('✅', `${food.name} added (${entry.calories} kcal)`);
  };

  if (selectedFood) {
    return (
      <View style={styles.container}>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{selectedFood.name}</Text>
            <Text style={styles.foodCategory}>{selectedFood.category}</Text>
            <Text style={styles.foodInfo}>
              Per 100g: {selectedFood.calories} kcal · {selectedFood.protein}g P · {selectedFood.carbs}g C · {selectedFood.fat}g F
              {selectedFood.fiber !== undefined ? ` · ${selectedFood.fiber}g Fiber` : ''}
              {selectedFood.sugar !== undefined ? ` · ${selectedFood.sugar}g Sugar` : ''}
            </Text>

            <View style={styles.portionRow}>
              <Text style={styles.portionLabel}>Portion:</Text>
              <Pressable onPress={() => setPortionMultiplier(m => String(Math.max(0.5, parseFloat(m) - 0.5)))} style={styles.portionBtn}>
                <Text style={styles.portionBtnText}>−</Text>
              </Pressable>
              <Text style={styles.portionValue}>{parseFloat(portionMultiplier).toFixed(1)}×</Text>
              <Pressable onPress={() => setPortionMultiplier(m => String(Math.min(10, parseFloat(m) + 0.5)))} style={styles.portionBtn}>
                <Text style={styles.portionBtnText}>+</Text>
              </Pressable>
            </View>

            <Text style={styles.portionTotal}>
              {selectedFood.servingSizes[0].label}: {Math.round(selectedFood.calories * (selectedFood.servingSizes[0].grams * parseFloat(portionMultiplier) / 100))} kcal
            </Text>

            {selectedFood.servingSizes.map((sz, i) => (
              <Pressable
                key={i}
                onPress={() => { setPortionMultiplier(String((sz.grams / selectedFood.servingSizes[0].grams).toFixed(2))); }}
                style={styles.servingSizeBtn}
              >
                <Text style={styles.servingSizeText}>{sz.label} ({sz.grams}g)</Text>
              </Pressable>
            ))}

            <Pressable onPress={() => addFood(selectedFood, parseFloat(portionMultiplier))} style={styles.saveBtn}>
              <Text style={styles.saveBtnText}>Add to Log</Text>
            </Pressable>
            <Pressable onPress={() => setSelectedFood(null)} style={styles.cancelBtn}>
              <Text style={styles.cancelBtnText}>← Back to Database</Text>
            </Pressable>
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Search */}
        <View style={styles.card}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search foods..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Category Filter */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
          {categories.map(cat => (
            <Pressable
              key={cat}
              onPress={() => setSelectedCategory(cat)}
              style={[styles.catChip, selectedCategory === cat && styles.catChipActive]}
            >
              <Text style={[styles.catChipText, selectedCategory === cat && styles.catChipTextActive]}>
                {cat}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Food List */}
        <View style={styles.card}>
          {filtered.map(food => (
            <Pressable key={food.id} onPress={() => setSelectedFood(food)} style={styles.foodItem}>
              <View style={styles.foodHeader}>
                <Text style={styles.foodName}>{food.name}</Text>
                <Text style={styles.foodCal}>{food.calories} kcal/100g</Text>
              </View>
              <Text style={styles.foodCat}>{food.category}</Text>
              <Text style={styles.foodMacros}>
                {food.protein}g P · {food.carbs}g C · {food.fat}g F
                {food.fiber !== undefined ? ` · ${food.fiber}g Fiber` : ''}
              </Text>
            </Pressable>
          ))}
          {filtered.length === 0 && <Text style={styles.emptyText}>No foods found.</Text>}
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
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#e94560', marginBottom: 4 },
  foodCategory: { fontSize: 13, color: '#e94560', marginBottom: 8 },
  foodInfo: { color: '#a0a0a0', fontSize: 13, lineHeight: 20 },
  searchInput: {
    backgroundColor: '#0f3460',
    color: '#fff',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
  },
  catScroll: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  catChip: {
    backgroundColor: '#0f3460',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  catChipActive: { backgroundColor: '#e94560' },
  catChipText: { color: '#fff', fontSize: 12 },
  catChipTextActive: { fontWeight: 'bold' },
  foodItem: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 12,
    marginBottom: 6,
  },
  foodHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  foodName: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  foodCal: { color: '#e94560', fontSize: 13, fontWeight: 'bold' },
  foodCat: { color: '#a0a0a0', fontSize: 11, marginTop: 4 },
  foodMacros: { color: '#a0a0a0', fontSize: 12, marginTop: 2 },
  portionRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 12 },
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
  portionValue: { color: '#fff', fontSize: 16, fontWeight: 'bold', minWidth: 50, textAlign: 'center' },
  portionTotal: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginTop: 12 },
  servingSizeBtn: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
    alignItems: 'center',
  },
  servingSizeText: { color: '#fff', fontSize: 14 },
  saveBtn: {
    backgroundColor: '#e94560',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  cancelBtn: { padding: 8, marginTop: 8, alignItems: 'center' },
  cancelBtnText: { color: '#a0a0a0', fontSize: 14 },
  emptyText: { color: '#a0a0a0', fontSize: 13 },
});
