// ───────────────────────────────────────────────────────────────────────────
// Workout Builder — Customize exercise, sets, reps, rest per session
// ───────────────────────────────────────────────────────────────────────────

import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, Switch } from 'react-native';
import { useStore } from '../../store';
import { ALL_EXERCISES, Equipment, TimeSlot, generateWorkout } from '../../exercises';
import { getSplitName, SplitCategory } from '../../nutrition';
import { v4 as uuidv4 } from 'uuid';

export default function WorkoutBuilderScreen({ route, navigation }: any) {
  const activeUser = useStore((s) => s.activeUser());
  const saveSession = useStore((s) => s.saveWorkoutSession);
  const [selectedCategory, setSelectedCategory] = useState<SplitCategory>(route.params?.category || 'push');
  const [timeSlot, setTimeSlot] = useState<TimeSlot>(activeUser?.workoutDuration || '60');
  const [selectedExercises, setSelectedExercises] = useState<any[]>([]);
  const [showAllExercises, setShowAllExercises] = useState(false);

  const equipment = activeUser?.equipment || ['barbell', 'dumbbell', 'cable', 'machine', 'resistance_band', 'pull_up_bar', 'bench', 'bodyweight'];

  // Get exercises for selected category & time slot
  const workoutExercises = generateWorkout(selectedCategory, equipment, timeSlot);

  // Filter all exercises for manual selection
  const allExercises = ALL_EXERCISES.filter(e => e.splitCategory === selectedCategory);

  const toggleExercise = (exercise: any) => {
    setSelectedExercises(prev => {
      const exists = prev.find((e: any) => e.id === exercise.id);
      if (exists) return prev.filter((e: any) => e.id !== exercise.id);
      return [...prev, { ...exercise, sets: exercise.sets, reps: exercise.reps }];
    });
  };

  const adjustSets = (exerciseId: string, delta: number) => {
    setSelectedExercises(prev => prev.map((e: any) => {
      if (e.id === exerciseId) {
        const newSets = Math.max(1, e.sets + delta);
        return { ...e, sets: newSets };
      }
      return e;
    }));
  };

  const saveWorkout = () => {
    if (selectedExercises.length === 0) return;

    const session = {
      id: uuidv4(),
      date: new Date().toISOString(),
      userId: activeUser?.id || '',
      category: selectedCategory,
      exercises: selectedExercises.map((e: any) => ({
        exercise: e,
        setsCompleted: e.sets,
      })),
      durationMinutes: parseInt(timeSlot),
    };

    saveSession(session);
    navigation.goBack();
  };

  const totalTime = selectedExercises.reduce((acc: number, e: any) => acc + (e.sets * e.restSeconds / 60), 0) + selectedExercises.length * 2;
  const estimatedCalories = Math.round(totalTime * (activeUser?.goal === 'cut' ? 8 : 6));

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>{getSplitName(selectedCategory)}</Text>
        <Text style={styles.subtitle}>Build your {timeSlot}-min workout</Text>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Time Slot Selector */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Workout Duration</Text>
          <View style={styles.timeSlotRow}>
            {(['30', '60', '90'] as const).map(slot => (
              <Pressable
                key={slot}
                onPress={() => setTimeSlot(slot)}
                style={[styles.timeSlotBtn, timeSlot === slot && styles.timeSlotBtnActive]}
              >
                <Text style={[styles.timeSlotText, timeSlot === slot && styles.timeSlotTextActive]}>
                  {slot}min
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Category Selector */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Category</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
            {['push', 'pull', 'legs', 'upper', 'lower', 'arms', 'shoulders', 'abs', 'cardio', 'full_body'].map(cat => (
              <Pressable
                key={cat}
                onPress={() => {
                  setSelectedCategory(cat as SplitCategory);
                  setSelectedExercises([]);
                }}
                style={[styles.catChip, selectedCategory === cat && styles.catChipActive]}
              >
                <Text style={[styles.catChipText, selectedCategory === cat && styles.catChipTextActive]}>
                  {cat.toUpperCase()}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Auto-Generated Exercises */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Auto-Generated ({workoutExercises.length} exercises)</Text>
          {workoutExercises.map((ex, idx) => (
            <View key={ex.id} style={styles.exerciseItem}>
              <View style={styles.exerciseHeader}>
                <Text style={styles.exerciseName}>{ex.name}</Text>
                <Pressable onPress={() => toggleExercise(ex)}>
                  <Text style={styles.toggleText}>
                    {selectedExercises.find((e: any) => e.id === ex.id) ? '✓ Remove' : '+ Add'}
                  </Text>
                </Pressable>
              </View>
              <Text style={styles.exerciseDetail}>
                {ex.sets} sets × {ex.reps} reps · {ex.restSeconds}s rest
              </Text>
            </View>
          ))}
        </View>

        {/* All Exercises (expandable) */}
        <Pressable onPress={() => setShowAllExercises(!showAllExercises)} style={styles.card}>
          <Text style={styles.cardTitle}>
            All {selectedCategory} Exercises ({allExercises.length})
          </Text>
          {showAllExercises && (
            allExercises.map((ex) => {
              const isSelected = selectedExercises.find((e: any) => e.id === ex.id);
              return (
                <View key={ex.id} style={styles.exerciseItem}>
                  <View style={styles.exerciseHeader}>
                    <Text style={styles.exerciseName}>{ex.name}</Text>
                    <Pressable onPress={() => toggleExercise(ex)}>
                      <Text style={[styles.toggleText, isSelected && { color: '#e94560' }]}>
                        {isSelected ? '✓ Selected' : '+ Add'}
                      </Text>
                    </Pressable>
                  </View>
                  <Text style={styles.exerciseDetail}>
                    {ex.sets}×{ex.reps} · {ex.difficulty.toUpperCase()} · {ex.muscleGroups.join(', ')}
                  </Text>
                </View>
              );
            })
          )}
        </Pressable>

        {/* Selected Exercises */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Selected ({selectedExercises.length} exercises)</Text>
          {selectedExercises.length === 0 ? (
            <Text style={styles.emptyText}>No exercises selected yet.</Text>
          ) : (
            selectedExercises.map((ex: any) => (
              <View key={ex.id} style={styles.selectedExItem}>
                <Text style={styles.selectedExName}>{ex.name}</Text>
                <View style={styles.exerciseControls}>
                  <Pressable onPress={() => adjustSets(ex.id, -1)} style={styles.controlBtn}>
                    <Text style={styles.controlBtnText}>−</Text>
                  </Pressable>
                  <Text style={styles.controlValue}>{ex.sets} sets × {ex.reps}</Text>
                  <Pressable onPress={() => adjustSets(ex.id, 1)} style={styles.controlBtn}>
                    <Text style={styles.controlBtnText}>+</Text>
                  </Pressable>
                  <Text style={styles.exerciseRest}>{ex.restSeconds}s rest</Text>
                </View>
              </View>
            ))
          )}
        </View>

        {/* Workout Summary */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Estimated Time:</Text>
            <Text style={styles.summaryValue}>{Math.round(totalTime)} min</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Est. Calories Burned:</Text>
            <Text style={styles.summaryValue}>{estimatedCalories} kcal</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Sets:</Text>
            <Text style={styles.summaryValue}>
              {selectedExercises.reduce((acc: number, e: any) => acc + e.sets, 0)}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Save Button */}
      <View style={styles.bottomBar}>
        <Pressable onPress={saveWorkout} disabled={selectedExercises.length === 0} style={[
          styles.saveBtn,
          selectedExercises.length === 0 && styles.saveBtnDisabled,
        ]}>
          <Text style={styles.saveBtnText}>
            Save Workout ({selectedExercises.length} exercises)
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1a' },
  header: { padding: 16, backgroundColor: '#16213e' },
  title: { fontSize: 20, fontWeight: 'bold', color: '#e94560' },
  subtitle: { fontSize: 14, color: '#a0a0a0', marginTop: 4 },
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 100 },
  card: { backgroundColor: '#16213e', borderRadius: 12, padding: 16, marginBottom: 12 },
  cardTitle: { fontSize: 15, fontWeight: 'bold', color: '#e94560', marginBottom: 8 },
  timeSlotRow: { flexDirection: 'row', gap: 8 },
  timeSlotBtn: {
    flex: 1,
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  timeSlotBtnActive: { backgroundColor: '#e94560' },
  timeSlotText: { color: '#fff', fontWeight: '600' },
  timeSlotTextActive: { fontWeight: 'bold' },
  catScroll: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  catChip: {
    backgroundColor: '#0f3460',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  catChipActive: { backgroundColor: '#e94560' },
  catChipText: { color: '#fff', fontSize: 12 },
  catChipTextActive: { fontWeight: 'bold' },
  exerciseItem: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 10,
    marginBottom: 6,
  },
  exerciseHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  exerciseName: { color: '#fff', fontSize: 14, fontWeight: '600', flex: 1 },
  toggleText: { color: '#e94560', fontSize: 13 },
  exerciseDetail: { color: '#a0a0a0', fontSize: 12, marginTop: 4 },
  selectedExItem: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 10,
    marginBottom: 6,
  },
  selectedExName: { color: '#fff', fontSize: 14, fontWeight: '600' },
  exerciseControls: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  controlBtn: {
    backgroundColor: '#e94560',
    borderRadius: 20,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlBtnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  controlValue: { color: '#fff', fontSize: 14, fontWeight: 'bold', marginHorizontal: 12 },
  exerciseRest: { color: '#a0a0a0', fontSize: 12, marginLeft: 'auto' },
  emptyText: { color: '#a0a0a0', fontSize: 13 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  summaryLabel: { color: '#a0a0a0', fontSize: 14 },
  summaryValue: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  bottomBar: {
    backgroundColor: '#16213e',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#0f3460',
  },
  saveBtn: {
    backgroundColor: '#e94560',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  saveBtnDisabled: { backgroundColor: '#4a4a5a' },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
