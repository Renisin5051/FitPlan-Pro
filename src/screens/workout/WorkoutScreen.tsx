// ───────────────────────────────────────────────────────────────────────────
// Workout Screen — Browse, build, and track workouts
// ───────────────────────────────────────────────────────────────────────────

import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, TextInput, Alert } from 'react-native';
import { useStore } from '../../store';
import { getSplitName, SPLIT_TEMPLATES, SplitCategory, getExercisesForCategory, generateWorkout } from '../../nutrition';
import { ALL_EXERCISES } from '../../exercises';

export default function WorkoutScreen({ navigation }: any) {
  const [activeTab, setActiveTab] = useState<'browse' | 'build' | 'history'>('browse');
  const [selectedCategory, setSelectedCategory] = useState<SplitCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const activeUser = useStore((s) => s.activeUser());

  const categories: SplitCategory[] = [
    'push', 'pull', 'legs', 'upper', 'lower', 'core', 'arms', 'shoulders', 'cardio', 'abs', 'full_body',
  ];

  const equipment = activeUser?.equipment || ['barbell', 'dumbbell', 'cable', 'machine', 'resistance_band', 'pull_up_bar', 'bench', 'bodyweight'];
  const duration = activeUser?.workoutDuration || '60';

  const filteredExercises = ALL_EXERCISES.filter(e => {
    const matchCategory = selectedCategory === 'all' || e.splitCategory === selectedCategory;
    const matchSearch = !searchQuery || e.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const exerciseCount = (category: SplitCategory) => ALL_EXERCISES.filter(e => e.splitCategory === category).length;

  return (
    <View style={styles.container}>
      {/* Tabs */}
      <View style={styles.tabBar}>
        {(['browse', 'build', 'history'] as const).map(tab => (
          <Pressable
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab === 'browse' ? 'Browse' : tab === 'build' ? 'Build' : 'History'}
            </Text>
          </Pressable>
        ))}
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* BROWSE TAB */}
        {activeTab === 'browse' && (
          <>
            {/* Search */}
            <View style={styles.card}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search exercises..."
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>

            {/* Category Filter */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
              <Pressable
                onPress={() => setSelectedCategory('all')}
                style={[styles.catChip, selectedCategory === 'all' && styles.catChipActive]}
              >
                <Text style={[styles.catChipText, selectedCategory === 'all' && styles.catChipTextActive]}>All</Text>
              </Pressable>
              {categories.map(cat => (
                <Pressable
                  key={cat}
                  onPress={() => setSelectedCategory(cat)}
                  style={[styles.catChip, selectedCategory === cat && styles.catChipActive]}
                >
                  <Text style={[styles.catChipText, selectedCategory === cat && styles.catChipTextActive]}>
                    {cat.toUpperCase()} ({exerciseCount(cat)})
                  </Text>
                </Pressable>
              ))}
            </ScrollView>

            {/* Exercise List */}
            <View style={styles.card}>
              {filteredExercises.map(ex => (
                <View key={ex.id} style={styles.exerciseItem}>
                  <View style={styles.exerciseHeader}>
                    <Text style={styles.exerciseName}>{ex.name}</Text>
                    <Text style={styles.exerciseSets}>{ex.sets}×{ex.reps}</Text>
                  </View>
                  <Text style={styles.exerciseMuscles}>{ex.muscleGroups.join(' · ')}</Text>
                  <Text style={styles.exerciseNotes}>{ex.notes}</Text>
                  <Text style={styles.exerciseRest}>Rest: {ex.restSeconds}s</Text>
                  <Text style={styles.exerciseDifficulty}>
                    {ex.difficulty.toUpperCase()} · {ex.requiresEquipment.join(', ')}
                  </Text>
                </View>
              ))}
              {filteredExercises.length === 0 && (
                <Text style={styles.emptyText}>No exercises found.</Text>
              )}
            </View>

            {/* Quick Build Buttons */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Quick Build</Text>
              <Text style={styles.subTitle}>Duration: {duration} min · Equipment: {equipment.length} types</Text>
              {categories.slice(0, 6).map(cat => (
                <Pressable
                  key={cat}
                  onPress={() => navigation.navigate('WorkoutBuilder', { category: cat })}
                  style={styles.quickBuildBtn}
                >
                  <Text style={styles.quickBuildText}>
                    {getSplitName(cat)} ({duration}min)
                  </Text>
                </Pressable>
              ))}
            </View>
          </>
        )}

        {/* BUILD TAB */}
        {activeTab === 'build' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Build a Workout</Text>
            <Text style={styles.buildDesc}>Choose a category to generate a workout based on your profile settings.</Text>
            {categories.map(cat => (
              <Pressable
                key={cat}
                onPress={() => navigation.navigate('WorkoutBuilder', { category: cat })}
                style={styles.buildBtn}
              >
                <Text style={styles.buildBtnText}>
                  {getSplitName(cat)}
                </Text>
                <Text style={styles.buildSub}>
                  {exerciseCount(cat)} exercises available
                </Text>
              </Pressable>
            ))}
          </View>
        )}

        {/* HISTORY TAB */}
        {activeTab === 'history' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Workout History</Text>
            {activeUser && (
              <View>
                {useStore((s) => s.workoutSessions).length === 0 ? (
                  <Text style={styles.emptyText}>No workouts completed yet. Start building!</Text>
                ) : (
                  useStore((s) => s.workoutSessions).map(session => (
                    <View key={session.id} style={styles.historyItem}>
                      <Text style={styles.historyDate}>{session.date}</Text>
                      <Text style={styles.historyName}>{getSplitName(session.category)}</Text>
                      <Text style={styles.historyDetail}>{session.exercises.length} exercises · {session.durationMinutes}min</Text>
                    </View>
                  ))
                )}
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1a' },
  tabBar: { flexDirection: 'row', backgroundColor: '#16213e' },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center' },
  tabActive: { backgroundColor: '#0f3460' },
  tabText: { color: '#a0a0a0', fontWeight: '600' },
  tabTextActive: { color: '#e94560' },
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 32 },
  card: { backgroundColor: '#16213e', borderRadius: 12, padding: 16, marginBottom: 12 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#e94560', marginBottom: 8 },
  searchInput: {
    backgroundColor: '#0f3460',
    color: '#fff',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#0f3460',
  },
  catScroll: { flexDirection: 'row', marginBottom: 12, paddingHorizontal: 2 },
  catChip: {
    backgroundColor: '#0f3460',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
  },
  catChipActive: { backgroundColor: '#e94560' },
  catChipText: { color: '#fff', fontSize: 13 },
  catChipTextActive: { fontWeight: 'bold' },
  exerciseItem: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  exerciseHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  exerciseName: { color: '#fff', fontSize: 15, fontWeight: 'bold', flex: 1 },
  exerciseSets: { color: '#e94560', fontWeight: 'bold', fontSize: 14 },
  exerciseMuscles: { color: '#a0a0a0', fontSize: 12, marginTop: 4 },
  exerciseNotes: { color: '#d0d0d0', fontSize: 12, marginTop: 4 },
  exerciseRest: { color: '#a0a0a0', fontSize: 11, marginTop: 4 },
  exerciseDifficulty: { color: '#e94560', fontSize: 11, marginTop: 4 },
  emptyText: { color: '#a0a0a0', fontSize: 13 },
  buildDesc: { color: '#a0a0a0', fontSize: 13, marginBottom: 12 },
  buildBtn: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 16,
    marginBottom: 8,
  },
  buildBtnText: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
  buildSub: { color: '#a0a0a0', fontSize: 12, marginTop: 4 },
  quickBuildBtn: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 12,
    marginBottom: 6,
  },
  quickBuildText: { color: '#fff', fontSize: 14 },
  subTitle: { color: '#a0a0a0', fontSize: 12, marginBottom: 8 },
  historyItem: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  historyDate: { color: '#a0a0a0', fontSize: 12 },
  historyName: { color: '#fff', fontSize: 15, fontWeight: 'bold', marginTop: 4 },
  historyDetail: { color: '#a0a0a0', fontSize: 12, marginTop: 4 },
});
