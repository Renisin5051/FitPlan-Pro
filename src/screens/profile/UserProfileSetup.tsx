// ───────────────────────────────────────────────────────────────────────────
// User Profile Setup — First-time profile creation with all options
// ───────────────────────────────────────────────────────────────────────────

import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useStore } from '../../store';
import { v4 as uuidv4 } from 'uuid';

type EquipmentType = 'barbell' | 'dumbbell' | 'cable' | 'machine' | 'resistance_band' | 'pull_up_bar' | 'bench' | 'kettlebell' | 'bodyweight' | 'foam_roller' | 'medicine_ball';

export default function UserProfileSetup({ navigation }: any) {
  const addUser = useStore((s) => s.addUser);
  const users = useStore((s) => s.users);

  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [heightCm, setHeightCm] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [goal, setGoal] = useState<'bulk' | 'cut' | 'recomp' | 'maintain'>('bulk');
  const [experience, setExperience] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [daysPerWeek, setDaysPerWeek] = useState<1 | 2 | 3 | 4 | 5 | 6 | 7>(3);
  const [workoutDuration, setWorkoutDuration] = useState<'30' | '60' | '90'>('60');
  const [activityLevel, setActivityLevel] = useState<'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'>('moderate');
  const [preferredSplit, setPreferredSplit] = useState<string>('ppl');
  const [selectedEquipment, setSelectedEquipment] = useState<EquipmentType[]>(['barbell', 'dumbbell', 'bodyweight', 'cable', 'machine']);

  const EQUIPMENT_OPTIONS: { value: EquipmentType; label: string; icon: string }[] = [
    { value: 'barbell', label: 'Barbell', icon: '🏋️' },
    { value: 'dumbbell', label: 'Dumbbell', icon: '🏆' },
    { value: 'cable', label: 'Cable', icon: '🔗' },
    { value: 'machine', label: 'Machine', icon: '⚙️' },
    { value: 'resistance_band', label: 'Resistance Band', icon: '🔵' },
    { value: 'pull_up_bar', label: 'Pull-up Bar', icon: '🔝' },
    { value: 'bench', label: 'Bench', icon: '🛏️' },
    { value: 'kettlebell', label: 'Kettlebell', icon: '🔔' },
    { value: 'bodyweight', label: 'Bodyweight', icon: '🤸' },
    { value: 'foam_roller', label: 'Foam Roller', icon: '🌀' },
    { value: 'medicine_ball', label: 'Medicine Ball', icon: '⚾' },
  ];

  const SPLIT_OPTIONS = [
    { id: 'ppl', label: 'Push / Pull / Legs (3-6 day)', desc: 'Classic 3-way split' },
    { id: 'upper_lower', label: 'Upper / Lower (4 day)', desc: 'Upper and lower body days' },
    { id: 'full_body', label: 'Full Body (3 day)', desc: 'Full body every session' },
    { id: 'bro_split', label: 'Bro Split (5 day)', desc: 'Chest, back, legs, shoulders, arms' },
    { id: 'push_pull_abs', label: 'Push / Pull / Cardio / Abs (4 day)', desc: 'Balanced with cardio' },
    { id: 'hiit_cardio', label: 'HIIT / Cardio (3 day)', desc: 'Fat loss focused' },
    { id: 'flexible_custom', label: 'Custom', desc: 'Pick any day any category' },
  ];

  const toggleEquipment = (eq: EquipmentType) => {
    setSelectedEquipment(prev =>
      prev.includes(eq) ? prev.filter(e => e !== eq) : [...prev, eq]
    );
  };

  const saveProfile = () => {
    if (!name || !age || !heightCm || !weightKg) {
      alert('Please fill in all fields.');
      return;
    }

    const profile = {
      id: uuidv4(),
      name,
      age: parseInt(age),
      gender,
      heightCm: parseFloat(heightCm),
      weightKg: parseFloat(weightKg),
      activityLevel,
      goal,
      experience,
      daysPerWeek,
      preferredSplit: preferredSplit as any,
      workoutDuration,
      equipment: selectedEquipment,
      createdAt: new Date().toISOString(),
    };

    addUser(profile);
    navigation.goBack();
  };

  const GOAL_INFO: Record<string, string> = {
    'bulk': 'Muscle gain. Eat in a surplus (~15% above TDEE). More carbs, moderate fat.',
    'cut': 'Fat loss. Eat in a deficit (~20% below TDEE). Higher protein, lower carbs.',
    'recomp': 'Build muscle + lose fat. Slight deficit. High protein, moderate everything.',
    'maintain': 'Stay fit. Eat at maintenance calories. Balanced macros.',
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Step Indicator */}
        <View style={styles.stepBar}>
          {[1, 2, 3].map(s => (
            <View key={s} style={styles.stepIndicator}>
              <View style={[styles.stepDot, step >= s && styles.stepDotActive]} />
              <Text style={[styles.stepText, step === s && styles.stepTextActive]}>Step {s}</Text>
            </View>
          ))}
        </View>

        {/* STEP 1: Basic Info */}
        {step === 1 && (
          <>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>👤 Basic Info</Text>

              <View style={styles.inputRow}>
                <Text style={styles.inputLabel}>Name</Text>
                <TextInput
                  style={styles.input}
                  value={name}
                  onChangeText={setName}
                  placeholder="Your name"
                  placeholderTextColor="#606070"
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
                  placeholderTextColor="#606070"
                />
              </View>

              <View style={styles.inputRow}>
                <Text style={styles.inputLabel}>Gender</Text>
                <View style={styles.genderRow}>
                  <Pressable
                    onPress={() => setGender('male')}
                    style={[styles.genderBtn, gender === 'male' && styles.genderBtnActive]}
                  >
                    <Text style={[styles.genderText, gender === 'male' && styles.genderTextActive]}>👨 Male</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => setGender('female')}
                    style={[styles.genderBtn, gender === 'female' && styles.genderBtnActive]}
                  >
                    <Text style={[styles.genderText, gender === 'female' && styles.genderTextActive]}>👩 Female</Text>
                  </Pressable>
                </View>
              </View>

              <View style={styles.inputRow}>
                <Text style={styles.inputLabel}>Height (cm)</Text>
                <TextInput
                  style={styles.input}
                  value={heightCm}
                  onChangeText={setHeightCm}
                  keyboardType="number-pad"
                  placeholder="e.g., 180"
                  placeholderTextColor="#606070"
                />
              </View>

              <View style={styles.inputRow}>
                <Text style={styles.inputLabel}>Weight (kg)</Text>
                <TextInput
                  style={styles.input}
                  value={weightKg}
                  onChangeText={setWeightKg}
                  keyboardType="number-pad"
                  placeholder="e.g., 75"
                  placeholderTextColor="#606070"
                />
              </View>
            </View>

            <Pressable onPress={() => setStep(2)} style={styles.nextBtn}>
              <Text style={styles.nextBtnText}>Next →</Text>
            </Pressable>
          </>
        )}

        {/* STEP 2: Goals & Preferences */}
        {step === 2 && (
          <>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>🎯 Goal</Text>
              {(['bulk', 'cut', 'recomp', 'maintain'] as const).map(g => (
                <Pressable
                  key={g}
                  onPress={() => setGoal(g)}
                  style={[styles.goalBtn, goal === g && styles.goalBtnActive]}
                >
                  <Text style={[styles.goalText, goal === g && styles.goalTextActive]}>
                    {g === 'bulk' ? '🏋️ Muscle Gain (Bulk)' : g === 'cut' ? '🔪 Fat Loss (Cut)' : g === 'recomp' ? '⚖️ Body Recomposition' : '⚡ Stay Fit (Maintain)'}
                  </Text>
                  <Text style={styles.goalDesc}>{GOAL_INFO[g]}</Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>💪 Experience</Text>
              {(['beginner', 'intermediate', 'advanced'] as const).map(exp => (
                <Pressable
                  key={exp}
                  onPress={() => setExperience(exp)}
                  style={[styles.expBtn, experience === exp && styles.expBtnActive]}
                >
                  <Text style={[styles.expText, experience === exp && styles.expTextActive]}>
                    {exp === 'beginner' ? '🌱 Beginner (0-6 months)' : exp === 'intermediate' ? '🌿 Intermediate (6 months - 2 years)' : '🌳 Advanced (2+ years)'}
                  </Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>📅 Days Per Week</Text>
              <View style={styles.daysRow}>
                {[1, 2, 3, 4, 5, 6, 7].map(d => (
                  <Pressable
                    key={d}
                    onPress={() => setDaysPerWeek(d as typeof daysPerWeek)}
                    style={[styles.dayBtn, daysPerWeek === d && styles.dayBtnActive]}
                  >
                    <Text style={[styles.dayText, daysPerWeek === d && styles.dayTextActive]}>{d}</Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>⏱️ Workout Duration</Text>
              {(['30', '60', '90'] as const).map(d => (
                <Pressable
                  key={d}
                  onPress={() => setWorkoutDuration(d)}
                  style={[styles.durationBtn, workoutDuration === d && styles.durationBtnActive]}
                >
                  <Text style={[styles.durationText, workoutDuration === d && styles.durationTextActive]}>
                    {d} minutes
                  </Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>🏃 Activity Level</Text>
              {(['sedentary', 'light', 'moderate', 'active', 'very_active'] as const).map(a => (
                <Pressable
                  key={a}
                  onPress={() => setActivityLevel(a)}
                  style={[styles.activityBtn, activityLevel === a && styles.activityBtnActive]}
                >
                  <Text style={[styles.activityText, activityLevel === a && styles.activityTextActive]}>
                    {a === 'sedentary' ? '🛋️ Sedentary (desk job)' :
                      a === 'light' ? '🚶 Light (1-3 days exercise)' :
                      a === 'moderate' ? '🚴 Moderate (3-5 days exercise)' :
                      a === 'active' ? '🏃 Active (6-7 days exercise)' :
                      '🔥 Very Active (athlete)'}
                  </Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>📊 Training Split</Text>
              {SPLIT_OPTIONS.map(opt => (
                <Pressable
                  key={opt.id}
                  onPress={() => setPreferredSplit(opt.id)}
                  style={[styles.splitBtn, preferredSplit === opt.id && styles.splitBtnActive]}
                >
                  <Text style={[styles.splitText, preferredSplit === opt.id && styles.splitTextActive]}>
                    {opt.label}
                  </Text>
                  <Text style={styles.splitDesc}>{opt.desc}</Text>
                </Pressable>
              ))}
            </View>

            <Pressable onPress={() => setStep(3)} style={styles.nextBtn}>
              <Text style={styles.nextBtnText}>Next →</Text>
            </Pressable>
          </>
        )}

        {/* STEP 3: Equipment & Finalize */}
        {step === 3 && (
          <>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>🔧 Equipment Available</Text>
              <Text style={styles.subText}>Tap to toggle. Select what you have access to.</Text>
              {EQUIPMENT_OPTIONS.map(opt => (
                <Pressable
                  key={opt.value}
                  onPress={() => toggleEquipment(opt.value)}
                  style={[styles.equipBtn, selectedEquipment.includes(opt.value) && styles.equipBtnActive]}
                >
                  <Text style={[styles.equipText, selectedEquipment.includes(opt.value) && styles.equipTextActive]}>
                    {opt.icon} {opt.label} {selectedEquipment.includes(opt.value) ? '✓' : ''}
                  </Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>📋 Profile Summary</Text>
              <View style={styles.summaryGrid}>
                <Text style={styles.summaryText}>👤 {name} · {age}y · {gender}</Text>
                <Text style={styles.summaryText}>📏 {heightCm}cm · {weightKg}kg</Text>
                <Text style={styles.summaryText}>🎯 {goal.toUpperCase()} · {experience.toUpperCase()}</Text>
                <Text style={styles.summaryText}>📅 {daysPerWeek} days/wk · {workoutDuration}min</Text>
                <Text style={styles.summaryText}>🏃 {activityLevel} · {preferredSplit.replace(/_/g, ' ')}</Text>
                <Text style={styles.summaryText}>🔧 {selectedEquipment.length} equipment types</Text>
              </View>
            </View>

            <Pressable onPress={saveProfile} style={[styles.saveBtn, { backgroundColor: '#4CAF50' }]}>
              <Text style={styles.saveBtnText}>✅ Create Profile</Text>
            </Pressable>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1a' },
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 32 },
  stepBar: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 12, backgroundColor: '#16213e' },
  stepIndicator: { alignItems: 'center' },
  stepDot: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#0f3460', alignItems: 'center', justifyContent: 'center' },
  stepDotActive: { backgroundColor: '#e94560' },
  stepText: { color: '#a0a0a0', fontSize: 12, marginTop: 4 },
  stepTextActive: { color: '#e94560', fontWeight: 'bold' },
  card: { backgroundColor: '#16213e', borderRadius: 12, padding: 16, marginBottom: 12 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#e94560', marginBottom: 8 },
  subText: { color: '#a0a0a0', fontSize: 12, marginBottom: 8 },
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
  goalBtn: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 12,
    marginBottom: 6,
  },
  goalBtnActive: { backgroundColor: '#e94560' },
  goalText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  goalTextActive: { fontWeight: 'bold' },
  goalDesc: { color: '#a0a0a0', fontSize: 11, marginTop: 4 },
  expBtn: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 12,
    marginBottom: 6,
  },
  expBtnActive: { backgroundColor: '#e94560' },
  expText: { color: '#fff', fontSize: 14 },
  expTextActive: { fontWeight: 'bold' },
  daysRow: { flexDirection: 'row', gap: 6 },
  dayBtn: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
    flex: 1,
  },
  dayBtnActive: { backgroundColor: '#e94560' },
  dayText: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  dayTextActive: { fontWeight: 'bold' },
  durationBtn: {
    flex: 1,
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  durationBtnActive: { backgroundColor: '#e94560' },
  durationText: { color: '#fff', fontSize: 14 },
  durationTextActive: { fontWeight: 'bold' },
  activityBtn: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 12,
    marginBottom: 6,
  },
  activityBtnActive: { backgroundColor: '#e94560' },
  activityText: { color: '#fff', fontSize: 13 },
  activityTextActive: { fontWeight: 'bold' },
  splitBtn: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 12,
    marginBottom: 6,
  },
  splitBtnActive: { backgroundColor: '#e94560' },
  splitText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  splitTextActive: { fontWeight: 'bold' },
  splitDesc: { color: '#a0a0a0', fontSize: 11, marginTop: 2 },
  equipBtn: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 10,
    marginBottom: 4,
  },
  equipBtnActive: { backgroundColor: '#e94560' },
  equipText: { color: '#fff', fontSize: 13 },
  equipTextActive: { fontWeight: 'bold' },
  summaryGrid: { padding: 8 },
  summaryText: { color: '#fff', fontSize: 13, marginBottom: 4 },
  nextBtn: {
    backgroundColor: '#e94560',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  nextBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  saveBtn: {
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
