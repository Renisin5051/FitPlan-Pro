// ───────────────────────────────────────────────────────────────────────────
// Calorie Calculator — BMR, TDEE, macro calculation based on goals
// ───────────────────────────────────────────────────────────────────────────

import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useStore } from '../../store';
import {
  calculateBMR, calculateTDEE, getCalorieTarget, calculateMacros,
  getDefaultMacrosForGoal, ACTIVITY_MULTIPLIERS, UserActivityLevel,
} from '../../nutrition';

export default function CalorieCalculatorScreen({ navigation }: any) {
  const activeUser = useStore((s) => s.activeUser());
  const updateUser = useStore((s) => s.updateUser);

  const [weight, setWeight] = useState(activeUser?.weightKg?.toString() || '');
  const [height, setHeight] = useState(activeUser?.heightCm?.toString() || '');
  const [age, setAge] = useState(activeUser?.age?.toString() || '');
  const [gender, setGender] = useState<'male' | 'female'>(activeUser?.gender || 'male');
  const [activity, setActivity] = useState<UserActivityLevel>(activeUser?.activityLevel || 'moderate');
  const [goal, setGoal] = useState<'bulk' | 'cut' | 'recomp' | 'maintain'>(activeUser?.goal || 'maintain');

  const bmr = weight && height && age ? calculateBMR(
    parseFloat(weight), parseFloat(height), parseInt(age), gender
  ) : 0;

  const tdee = bmr ? calculateTDEE(bmr, ACTIVITY_MULTIPLIERS[activity]) : 0;
  const targetCal = tdee ? getCalorieTarget(tdee, goal) : 0;

  const proteinG = parseFloat(weight) * (goal === 'cut' ? 2.3 : goal === 'bulk' ? 1.8 : 1.6);
  const fatG = parseFloat(weight) * 0.8;
  const proteinCal = proteinG * 4;
  const fatCal = fatG * 9;
  const carbCal = Math.max(0, targetCal - proteinCal - fatCal);
  const carbsG = Math.round(carbCal / 4);

  const proteinPct = targetCal ? Math.round((proteinCal / targetCal) * 100) : 0;
  const carbPct = targetCal ? Math.round((carbCal / targetCal) * 100) : 0;
  const fatPct = targetCal ? Math.round((fatCal / targetCal) * 100) : 0;

  const saveProfile = () => {
    if (!activeUser || !weight || !height || !age) return;
    updateUser(activeUser.id, {
      weightKg: parseFloat(weight),
      heightCm: parseFloat(height),
      age: parseInt(age),
      gender,
      activityLevel: activity,
      goal,
    });
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Input Form */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Your Details</Text>

          <View style={styles.inputRow}>
            <Text style={styles.inputLabel}>Weight (kg)</Text>
            <TextInput
              style={styles.input}
              value={weight}
              onChangeText={setWeight}
              keyboardType="number-pad"
              placeholder="e.g., 75"
            />
          </View>

          <View style={styles.inputRow}>
            <Text style={styles.inputLabel}>Height (cm)</Text>
            <TextInput
              style={styles.input}
              value={height}
              onChangeText={setHeight}
              keyboardType="number-pad"
              placeholder="e.g., 180"
            />
          </View>

          <View style={styles.inputRow}>
            <Text style={styles.inputLabel}>Age</Text>
            <TextInput
              style={styles.input}
              value={age}
              onChangeText={setAge}
              keyboardType="number-pad"
              placeholder="e.g., 25"
            />
          </View>

          <View style={styles.inputRow}>
            <Text style={styles.inputLabel}>Gender</Text>
            <View style={styles.genderRow}>
              <Pressable
                onPress={() => setGender('male')}
                style={[styles.genderBtn, gender === 'male' && styles.genderBtnActive]}
              >
                <Text style={[styles.genderText, gender === 'male' && styles.genderTextActive]}>Male</Text>
              </Pressable>
              <Pressable
                onPress={() => setGender('female')}
                style={[styles.genderBtn, gender === 'female' && styles.genderBtnActive]}
              >
                <Text style={[styles.genderText, gender === 'female' && styles.genderTextActive]}>Female</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.inputRow}>
            <Text style={styles.inputLabel}>Activity Level</Text>
          </View>
          <View style={styles.activityRow}>
            {(['sedentary', 'light', 'moderate', 'active', 'very_active'] as const).map(a => (
              <Pressable
                key={a}
                onPress={() => setActivity(a)}
                style={[styles.activityBtn, activity === a && styles.activityBtnActive]}
              >
                <Text style={[styles.activityText, activity === a && styles.activityTextActive]}>
                  {a === 'sedentary' ? 'Sedentary' : a === 'light' ? 'Light' : a === 'moderate' ? 'Moderate' : a === 'active' ? 'Active' : 'Very Active'}
                </Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.inputRow}>
            <Text style={styles.inputLabel}>Goal</Text>
          </View>
          <View style={styles.goalRow}>
            {(['bulk', 'cut', 'recomp', 'maintain'] as const).map(g => (
              <Pressable
                key={g}
                onPress={() => setGoal(g)}
                style={[styles.goalBtn, goal === g && styles.goalBtnActive]}
              >
                <Text style={[styles.goalText, goal === g && styles.goalTextActive]}>
                  {g === 'bulk' ? '🏋️ Bulk' : g === 'cut' ? '🔪 Cut' : g === 'recomp' ? '⚖️ Recomp' : '⚡ Maintain'}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Results */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Your Results</Text>

          {bmr > 0 ? (
            <>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>BMR</Text>
                <Text style={styles.resultValue}>{Math.round(bmr)} kcal</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>TDEE</Text>
                <Text style={styles.resultValue}>{tdee} kcal</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Target Calories</Text>
                <Text style={[styles.resultValue, { color: '#4CAF50' }]}>{targetCal} kcal</Text>
              </View>

              <View style={styles.macrosCard}>
                <Text style={styles.macrosTitle}>Daily Macros</Text>
                <View style={styles.macroRow}>
                  <View style={[styles.macroCircle, { borderColor: '#4CAF50' }]}>
                    <Text style={[styles.macroCircleValue, { color: '#4CAF50' }]}>
                      {Math.round(proteinG)}g
                    </Text>
                    <Text style={styles.macroCircleLabel}>Protein</Text>
                    <Text style={styles.macroCirclePct}>{proteinPct}%</Text>
                  </View>
                  <View style={[styles.macroCircle, { borderColor: '#FF9800' }]}>
                    <Text style={[styles.macroCircleValue, { color: '#FF9800' }]}>
                      {carbsG}g
                    </Text>
                    <Text style={styles.macroCircleLabel}>Carbs</Text>
                    <Text style={styles.macroCirclePct}>{carbPct}%</Text>
                  </View>
                  <View style={[styles.macroCircle, { borderColor: '#2196F3' }]}>
                    <Text style={[styles.macroCircleValue, { color: '#2196F3' }]}>
                      {Math.round(fatG)}g
                    </Text>
                    <Text style={styles.macroCircleLabel}>Fat</Text>
                    <Text style={styles.macroCirclePct}>{fatPct}%</Text>
                  </View>
                </View>

                <View style={styles.tipCard}>
                  <Text style={styles.tipText}>
                    📊 Goal: {goal === 'bulk' ? `Surplus: +${Math.round((targetCal - tdee))} kcal/day` :
                      goal === 'cut' ? `Deficit: -${Math.round(tdee - targetCal)} kcal/day` :
                      goal === 'recomp' ? `Slight Deficit: -${Math.round(tdee - targetCal)} kcal/day` :
                      'Maintenance'}
                  </Text>
                  <Text style={styles.tipText}>
                    💪 Protein: {Math.round(proteinG / parseFloat(weight || '1'))}g/kg body weight
                  </Text>
                  {goal === 'bulk' && (
                    <Text style={styles.tipText}>⚠️ Track weekly — adjust ±200 kcal if not gaining 0.25-0.5% body weight/week</Text>
                  )}
                  {goal === 'cut' && (
                    <Text style={styles.tipText}>⚠️ Track weekly — adjust if losing more than 1% body weight/week (too fast) or not losing at all</Text>
                  )}
                </View>
              </View>

              <Pressable onPress={saveProfile} style={styles.saveBtn}>
                <Text style={styles.saveBtnText}>Save to Profile</Text>
              </Pressable>
            </>
          ) : (
            <Text style={styles.emptyText}>Enter your details to calculate targets.</Text>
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
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#e94560', marginBottom: 8 },
  inputRow: { marginBottom: 12 },
  inputLabel: { color: '#a0a0a0', fontSize: 13, marginBottom: 4 },
  input: {
    backgroundColor: '#0f3460',
    color: '#fff',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
  },
  genderRow: { flexDirection: 'row', gap: 8 },
  genderBtn: {
    flex: 1,
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  genderBtnActive: { backgroundColor: '#e94560' },
  genderText: { color: '#fff', fontSize: 14 },
  genderTextActive: { fontWeight: 'bold' },
  activityRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  activityBtn: {
    backgroundColor: '#0f3460',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  activityBtnActive: { backgroundColor: '#e94560' },
  activityText: { color: '#fff', fontSize: 12 },
  activityTextActive: { fontWeight: 'bold' },
  goalRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  goalBtn: {
    backgroundColor: '#0f3460',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  goalBtnActive: { backgroundColor: '#e94560' },
  goalText: { color: '#fff', fontSize: 12 },
  goalTextActive: { fontWeight: 'bold' },
  resultRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  resultLabel: { color: '#a0a0a0', fontSize: 14 },
  resultValue: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  macrosCard: { backgroundColor: '#0f3460', borderRadius: 12, padding: 16, marginTop: 8 },
  macrosTitle: { color: '#e94560', fontSize: 16, fontWeight: 'bold', marginBottom: 12 },
  macroRow: { flexDirection: 'row', gap: 12 },
  macroCircle: {
    flex: 1,
    borderRadius: 30,
    borderWidth: 3,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  macroCircleValue: { fontSize: 16, fontWeight: 'bold' },
  macroCircleLabel: { fontSize: 11, color: '#a0a0a0', marginTop: 4 },
  macroCirclePct: { fontSize: 11, color: '#fff', marginTop: 2 },
  tipCard: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
  },
  tipText: { color: '#fff', fontSize: 13, marginBottom: 4 },
  saveBtn: {
    backgroundColor: '#e94560',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  emptyText: { color: '#a0a0a0', fontSize: 13 },
});
