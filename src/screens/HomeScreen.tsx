// ───────────────────────────────────────────────────────────────────────────
// Home Screen — Dashboard with weekly plan, quick stats, user selector
// ───────────────────────────────────────────────────────────────────────────

import React, { useState } from 'react';
import {
  View, Text, ScrollView, Pressable, StyleSheet, Alert,
} from 'react-native';
import { useStore } from '../store';
import { getSplitName, SPLIT_TEMPLATES, SplitCategory } from '../nutrition';

export default function HomeScreen({ navigation }: any) {
  const activeUser = useStore((s) => s.activeUser());
  const users = useStore((s) => s.users);
  const setActiveUser = useStore((s) => s.setActiveUser);
  const [showUserList, setShowUserList] = useState(false);
  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  // Generate a simple weekly view from templates
  const currentTemplate = activeUser?.preferredSplit || 'ppl';

  const dayWorkouts: Record<string, SplitCategory | null> = (() => {
    const template = SPLIT_TEMPLATES.find(t => t.id === currentTemplate);
    if (template) {
      return {
        'Monday': template.days[0],
        'Tuesday': template.days[1],
        'Wednesday': template.days[2],
        'Thursday': template.days[3],
        'Friday': template.days[4],
        'Saturday': template.days[5],
        'Sunday': template.days[6],
      };
    }
    return {};
  })();

  // Stats
  const todayWorkout = dayWorkouts[new Date().toLocaleDateString('en-US', { weekday: 'long' })];
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const tomorrowDay = tomorrow.toLocaleDateString('en-US', { weekday: 'long' });
  const tomorrowWorkout = dayWorkouts[tomorrowDay] || null;

  const weeklyCalories = activeUser ? Math.round(activeUser.weightKg * 30 * (activeUser.goal === 'bulk' ? 1.15 : activeUser.goal === 'cut' ? 0.8 : 1)) : 0;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>FitPlan Pro</Text>
        <Text style={styles.subtitle}>Your fitness companion</Text>
      </View>

      {/* User Selector */}
      <View style={styles.card}>
        <Pressable onPress={() => setShowUserList(!showUserList)} style={styles.userSelector}>
          <Text style={styles.userSelectorText}>
            👤 {activeUser?.name || 'Select User'} {showUserList ? '▼' : '▲'}
          </Text>
        </Pressable>
        {showUserList && (
          <View style={styles.userList}>
            {users.map((user) => (
              <Pressable
                key={user.id}
                onPress={() => {
                  setActiveUser(user.id);
                  setShowUserList(false);
                }}
                style={[
                  styles.userItem,
                  user.id === activeUser?.id && styles.userItemActive,
                ]}
              >
                <Text style={styles.userItemText}>
                  {user.name} {user.id === activeUser?.id && '✓'}
                </Text>
              </Pressable>
            ))}
            {users.length === 0 && <Text style={styles.emptyText}>No users yet. Tap Profile to create one.</Text>}
          </View>
        )}
      </View>

      {/* Quick Stats */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Quick Stats</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{weeklyCalories || '-'}</Text>
            <Text style={styles.statLabel}>Target kcal/day</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{activeUser?.goal === 'bulk' ? 'Surplus' : activeUser?.goal === 'cut' ? 'Deficit' : 'Maintain'}</Text>
            <Text style={styles.statLabel}>Goal Phase</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{activeUser?.daysPerWeek || 3} days</Text>
            <Text style={styles.statLabel}>Weekly Days</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{activeUser?.experience || '-'}</Text>
            <Text style={styles.statLabel}>Experience</Text>
          </View>
        </View>
      </View>

      {/* Today's Workout */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Today</Text>
        {todayWorkout ? (
          <View style={styles.workoutDay}>
            <Text style={styles.workoutDayName}>{getSplitName(todayWorkout)}</Text>
            <Pressable
              onPress={() => navigation.navigate('WorkoutBuilder', { category: todayWorkout })}
              style={styles.btnPrimary}
            >
              <Text style={styles.btnText}>Start Workout →</Text>
            </Pressable>
          </View>
        ) : (
          <Text style={styles.emptyText}>No workout scheduled for today. Tap below to schedule.</Text>
        )}
      </View>

      {/* Tomorrow's Preview */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Tomorrow</Text>
        {tomorrowWorkout ? (
          <Text style={styles.workoutDayName}>{getSplitName(tomorrowWorkout)}</Text>
        ) : (
          <Text style={styles.restText}>😴 Rest Day</Text>
        )}
      </View>

      {/* Action Buttons */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Actions</Text>
        <View style={styles.actionGrid}>
          <Pressable style={styles.actionBtn} onPress={() => navigation.navigate('WorkoutBuilder')}>
            <Text style={styles.actionIcon}>🏋️</Text>
            <Text style={styles.actionLabel}>Build Workout</Text>
          </Pressable>
          <Pressable style={styles.actionBtn} onPress={() => navigation.navigate('CalorieCalculator')}>
            <Text style={styles.actionIcon}>📊</Text>
            <Text style={styles.actionLabel}>Calculate Macros</Text>
          </Pressable>
          <Pressable style={styles.actionBtn} onPress={() => navigation.navigate('FoodLog')}>
            <Text style={styles.actionIcon}>🍽️</Text>
            <Text style={styles.actionLabel}>Log Food</Text>
          </Pressable>
          <Pressable style={styles.actionBtn} onPress={() => navigation.navigate('Settings')}>
            <Text style={styles.actionIcon}>⚙️</Text>
            <Text style={styles.actionLabel}>Settings</Text>
          </Pressable>
        </View>
      </View>

      {/* Training Template Info */}
      {activeUser && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Your Training Split</Text>
          <Text style={styles.templateName}>{activeUser.preferredSplit?.replace(/_/g, ' ').toUpperCase()}</Text>
          <Text style={styles.templateDesc}>
            {activeUser.daysPerWeek} days/week · {activeUser.workoutDuration} min sessions · {activeUser.experience}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1a' },
  content: { padding: 16, paddingBottom: 32 },
  header: { marginBottom: 16 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#e94560' },
  subtitle: { fontSize: 14, color: '#a0a0a0', marginTop: 4 },
  card: {
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#e94560', marginBottom: 8 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  statBox: {
    flex: '48%',
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  statValue: { fontSize: 16, fontWeight: 'bold', color: '#fff' },
  statLabel: { fontSize: 11, color: '#a0a0a0', marginTop: 4 },
  userSelector: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  userSelectorText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  userList: { marginTop: 8 },
  userItem: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 12,
    marginBottom: 4,
  },
  userItemActive: { backgroundColor: '#e94560' },
  userItemText: { color: '#fff', fontSize: 14 },
  emptyText: { color: '#a0a0a0', fontSize: 13 },
  workoutDay: { alignItems: 'center' },
  workoutDayName: { fontSize: 18, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
  restText: { fontSize: 18, color: '#a0a0a0' },
  btnPrimary: {
    backgroundColor: '#e94560',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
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
  templateDesc: { color: '#a0a0a0', fontSize: 13, marginTop: 4 },
  templateName: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
