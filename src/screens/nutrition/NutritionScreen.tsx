// ───────────────────────────────────────────────────────────────────────────
// Nutrition Screen — Calorie/macro overview, food log, calculator links
// ───────────────────────────────────────────────────────────────────────────

import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useStore } from '../../store';
import {
  calculateBMR, calculateTDEE, getCalorieTarget, calculateMacros,
  getDefaultMacrosForGoal, ACTIVITY_MULTIPLIERS, UserActivityLevel,
} from '../../nutrition';

export default function NutritionScreen({ navigation }: any) {
  const activeUser = useStore((s) => s.activeUser());
  const [showMealLog, setShowMealLog] = useState(false);
  const todayStr = new Date().toISOString().substring(0, 10);
  const logKey = activeUser ? `${activeUser.id}_${todayStr}` : null;
  const log = useStore((s) => s.dailyLogs[logKey || '']);

  // Calculate targets
  const bmr = activeUser ? calculateBMR(
    activeUser.weightKg,
    activeUser.heightCm,
    activeUser.age,
    activeUser.gender
  ) : 0;

  const tdee = activeUser ? calculateTDEE(
    bmr,
    ACTIVITY_MULTIPLIERS[activeUser.activityLevel as UserActivityLevel] || 1.55
  ) : 0;

  const targetCal = activeUser ? getCalorieTarget(tdee, activeUser.goal) : 0;
  const macros = activeUser ? calculateMacros(
    targetCal,
    activeUser.goal,
    activeUser.weightKg,
    getDefaultMacrosForGoal(activeUser.goal).protein
  ) : null;

  const remainingCal = Math.max(0, targetCal - (log?.totalCalories || 0));
  const remainingPro = Math.max(0, (macros?.protein || 0) - (log?.totalProtein || 0));
  const remainingCarb = Math.max(0, (macros?.carbs || 0) - (log?.totalCarbs || 0));
  const remainingFat = Math.max(0, (macros?.fat || 0) - (log?.totalFat || 0));

  // Progress helper
  const progressPct = (used: number, total: number) => Math.min(100, Math.round((used / total) * 100));

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {!activeUser ? (
          <View style={styles.card}>
            <Text style={styles.emptyText}>Create a user profile first to see nutrition targets.</Text>
            <Pressable onPress={() => navigation.navigate('UserProfileSetup')} style={styles.setupBtn}>
              <Text style={styles.setupBtnText}>Set Up Profile</Text>
            </Pressable>
          </View>
        ) : (
          <>
            {/* Targets */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Today's Targets</Text>
              <View style={styles.calCard}>
                <Text style={styles.calValue}>{remainingCal}</Text>
                <Text style={styles.calLabel}>kcal remaining</Text>
                <Text style={styles.calTotal}>of {targetCal}</Text>
              </View>
            </View>

            {/* Macros */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Macros Breakdown</Text>
              {macros && (
                <View style={styles.macroGrid}>
                  <View style={[styles.macroBox, { borderColor: '#4CAF50' }]}>
                    <Text style={[styles.macroValue, { color: '#4CAF50' }]}>
                      {(log?.totalProtein || 0)}g / {macros.protein}g
                    </Text>
                    <Text style={styles.macroLabel}>Protein</Text>
                    <View style={styles.macroBar}>
                      <View style={[styles.macroFill, { backgroundColor: '#4CAF50', width: `${progressPct(log?.totalProtein || 0, macros.protein)}%` }]} />
                    </View>
                  </View>
                  <View style={[styles.macroBox, { borderColor: '#FF9800' }]}>
                    <Text style={[styles.macroValue, { color: '#FF9800' }]}>
                      {(log?.totalCarbs || 0)}g / {macros.carbs}g
                    </Text>
                    <Text style={styles.macroLabel}>Carbs</Text>
                    <View style={styles.macroBar}>
                      <View style={[styles.macroFill, { backgroundColor: '#FF9800', width: `${progressPct(log?.totalCarbs || 0, macros.carbs)}%` }]} />
                    </View>
                  </View>
                  <View style={[styles.macroBox, { borderColor: '#2196F3' }]}>
                    <Text style={[styles.macroValue, { color: '#2196F3' }]}>
                      {(log?.totalFat || 0)}g / {macros.fat}g
                    </Text>
                    <Text style={styles.macroLabel}>Fat</Text>
                    <View style={styles.macroBar}>
                      <View style={[styles.macroFill, { backgroundColor: '#2196F3', width: `${progressPct(log?.totalFat || 0, macros.fat)}%` }]} />
                    </View>
                  </View>
                </View>
              )}
              {macros && (
                <View style={styles.macroTips}>
                  <Text style={styles.macroTip}>💪 Protein: {(macros.protein / activeUser.weightKg).toFixed(1)}g/kg</Text>
                  <Text style={styles.macroTip}>🔥 {activeUser.goal === 'bulk' ? 'Surplus' : activeUser.goal === 'cut' ? 'Deficit' : 'Maintenance'}: {remainingCal > 0 ? '+' : ''}{remainingCal} kcal left</Text>
                </View>
              )}
            </View>

            {/* Detailed Calories */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Detailed Intake</Text>
              <View style={styles.detailGrid}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailValue}>{log?.totalCalories || 0}</Text>
                  <Text style={styles.detailLabel}>Calories</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailValue}>{log?.totalProtein || 0}g</Text>
                  <Text style={styles.detailLabel}>Protein</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailValue}>{log?.totalCarbs || 0}g</Text>
                  <Text style={styles.detailLabel}>Carbs</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailValue}>{log?.totalFat || 0}g</Text>
                  <Text style={styles.detailLabel}>Fat</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailValue}>{log?.totalFiber || 0}g</Text>
                  <Text style={styles.detailLabel}>Fiber</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailValue}>{log?.totalSugar || 0}g</Text>
                  <Text style={styles.detailLabel}>Sugar</Text>
                </View>
              </View>
            </View>

            {/* Meal Log Preview */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Today's Meals</Text>
              {(log?.entries || []).length === 0 ? (
                <Text style={styles.emptyText}>No meals logged yet.</Text>
              ) : (
                log.entries.slice(0, 3).map((entry: any) => (
                  <View key={entry.id} style={styles.mealItem}>
                    <Text style={styles.mealName}>{entry.foodName}</Text>
                    <Text style={styles.mealCal}>{entry.calories} kcal · {entry.protein}g P · {entry.carbs}g C · {entry.fat}g F</Text>
                    <Text style={styles.mealSource}>{entry.source}</Text>
                  </View>
                ))
              )}
              {showMealLog && (log?.entries || []).length > 3 && (
                <Pressable onPress={() => navigation.navigate('FoodLog')} style={styles.seeAll}>
                  <Text style={styles.seeAllText}>See all {log.entries.length} entries →</Text>
                </Pressable>
              )}
            </View>
          </>
        )}

        {/* Quick Actions */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Quick Actions</Text>
          <View style={styles.actionGrid}>
            <Pressable style={styles.actionBtn} onPress={() => navigation.navigate('CalorieCalculator')}>
              <Text style={styles.actionIcon}>📊</Text>
              <Text style={styles.actionLabel}>Calculate Macros</Text>
            </Pressable>
            <Pressable style={styles.actionBtn} onPress={() => navigation.navigate('FoodLog')}>
              <Text style={styles.actionIcon}>➕</Text>
              <Text style={styles.actionLabel}>Add Calories</Text>
            </Pressable>
            <Pressable style={styles.actionBtn} onPress={() => navigation.navigate('FoodDatabase')}>
              <Text style={styles.actionIcon}>📋</Text>
              <Text style={styles.actionLabel}>Food Database</Text>
            </Pressable>
            <Pressable style={styles.actionBtn} onPress={() => navigation.navigate('Settings')}>
              <Text style={styles.actionIcon}>⚙️</Text>
              <Text style={styles.actionLabel}>Settings</Text>
            </Pressable>
          </View>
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
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#e94560', marginBottom: 8 },
  calCard: { alignItems: 'center', padding: 16 },
  calValue: { fontSize: 48, fontWeight: 'bold', color: '#fff' },
  calLabel: { fontSize: 14, color: '#a0a0a0' },
  calTotal: { fontSize: 14, color: '#e94560', marginTop: 4 },
  macroGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  macroBox: {
    flex: '31%',
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
    borderWidth: 2,
  },
  macroValue: { fontSize: 14, fontWeight: 'bold' },
  macroLabel: { fontSize: 11, color: '#a0a0a0', marginTop: 4 },
  macroBar: {
    width: '100%',
    height: 6,
    backgroundColor: '#0f3460',
    borderRadius: 3,
    marginTop: 6,
    overflow: 'hidden',
  },
  macroFill: { height: '100%', borderRadius: 3 },
  macroTips: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 10,
    marginTop: 8,
  },
  macroTip: { color: '#fff', fontSize: 13, marginBottom: 4 },
  detailGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  detailItem: {
    flex: '45%',
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
  },
  detailValue: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  detailLabel: { color: '#a0a0a0', fontSize: 11, marginTop: 4 },
  emptyText: { color: '#a0a0a0', fontSize: 13 },
  setupBtn: {
    backgroundColor: '#e94560',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  setupBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  mealItem: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 10,
    marginBottom: 6,
  },
  mealName: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  mealCal: { color: '#a0a0a0', fontSize: 12, marginTop: 4 },
  mealSource: { color: '#e94560', fontSize: 11, marginTop: 4 },
  seeAll: { marginTop: 8, padding: 8 },
  seeAllText: { color: '#e94560', fontSize: 14 },
  actionGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  actionBtn: {
    flex: '48%',
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  actionIcon: { fontSize: 24 },
  actionLabel: { color: '#fff', fontSize: 12, marginTop: 4 },
});
