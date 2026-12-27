// ───────────────────────────────────────────────────────────────────────────
// Profile Screen — Manage users, view profiles, switch users
// ───────────────────────────────────────────────────────────────────────────

import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, Alert } from 'react-native';
import { useStore } from '../../store';
import {
  calculateBMR, calculateTDEE, getCalorieTarget, calculateMacros,
  getDefaultMacrosForGoal, ACTIVITY_MULTIPLIERS, UserActivityLevel,
} from '../../nutrition';

export default function ProfileScreen({ navigation }: any) {
  const activeUser = useStore((s) => s.activeUser());
  const users = useStore((s) => s.users);
  const setActiveUser = useStore((s) => s.setActiveUser);
  const deleteUser = useStore((s) => s.deleteUser);
  const updateUser = useStore((s) => s.updateUser);
  const [showDelete, setShowDelete] = useState<string | null>(null);

  // Stats
  const bmr = activeUser ? calculateBMR(activeUser.weightKg, activeUser.heightCm, activeUser.age, activeUser.gender) : 0;
  const tdee = activeUser ? calculateTDEE(bmr, ACTIVITY_MULTIPLIERS[activeUser.activityLevel as UserActivityLevel] || 1.55) : 0;
  const targetCal = activeUser ? getCalorieTarget(tdee, activeUser.goal) : 0;
  const macros = activeUser ? calculateMacros(targetCal, activeUser.goal, activeUser.weightKg, getDefaultMacrosForGoal(activeUser.goal).protein) : null;

  const sessions = useStore((s) => s.workoutSessions.filter(ws => ws.userId === activeUser?.id));
  const logs = useStore((s) =>
    Object.values(s.dailyLogs).filter(log => log.date.startsWith(new Date().toISOString().substring(0, 7)))
  );

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* User Selector */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>👥 Users ({users.length})</Text>
          {users.map(user => (
            <View key={user.id} style={[
              styles.userRow,
              user.id === activeUser?.id && styles.userRowActive,
            ]}>
              <Pressable onPress={() => setActiveUser(user.id)} style={styles.userRowLeft}>
                <Text style={styles.userRowName}>
                  {user.name} {user.id === activeUser?.id && '✓'}
                </Text>
                <Text style={styles.userRowMeta}>
                  {user.age}y · {user.gender} · {user.experience} · {user.goal}
                </Text>
              </Pressable>
              <Pressable onPress={() => {
                Alert.alert('Delete User', `Delete ${user.name}'s profile?`, [
                  { text: 'Cancel', style: 'cancel' },
                  {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => deleteUser(user.id),
                  },
                ]);
              }} style={styles.deleteBtn}>
                <Text style={styles.deleteBtnText}>🗑️</Text>
              </Pressable>
            </View>
          ))}
          {users.length === 0 && <Text style={styles.emptyText}>No profiles yet.</Text>}
        </View>

        {/* Active User Profile */}
        {activeUser && (
          <>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>👤 {activeUser.name}'s Profile</Text>
              <View style={styles.profileGrid}>
                <View style={styles.profileStat}>
                  <Text style={styles.profileStatValue}>{activeUser.age}</Text>
                  <Text style={styles.profileStatLabel}>Age</Text>
                </View>
                <View style={styles.profileStat}>
                  <Text style={styles.profileStatValue}>{activeUser.heightCm}cm</Text>
                  <Text style={styles.profileStatLabel}>Height</Text>
                </View>
                <View style={styles.profileStat}>
                  <Text style={styles.profileStatValue}>{activeUser.weightKg}kg</Text>
                  <Text style={styles.profileStatLabel}>Weight</Text>
                </View>
                <View style={styles.profileStat}>
                  <Text style={styles.profileStatValue}>{activeUser.experience}</Text>
                  <Text style={styles.profileStatLabel}>Level</Text>
                </View>
              </View>
            </View>

            {/* Nutrition Targets */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>📊 Nutrition Targets</Text>
              {macros && (
                <>
                  <View style={styles.targetRow}>
                    <Text style={styles.targetLabel}>Daily Calories</Text>
                    <Text style={styles.targetValue}>{targetCal} kcal</Text>
                  </View>
                  <View style={styles.targetRow}>
                    <Text style={styles.targetLabel}>Protein</Text>
                    <Text style={[styles.targetValue, { color: '#4CAF50' }]}>{macros.protein}g ({Math.round(macros.protein / activeUser.weightKg * 10) / 10}g/kg)</Text>
                  </View>
                  <View style={styles.targetRow}>
                    <Text style={styles.targetLabel}>Carbs</Text>
                    <Text style={[styles.targetValue, { color: '#FF9800' }]}>{macros.carbs}g</Text>
                  </View>
                  <View style={styles.targetRow}>
                    <Text style={styles.targetLabel}>Fat</Text>
                    <Text style={[styles.targetValue, { color: '#2196F3' }]}>{macros.fat}g</Text>
                  </View>
                </>
              )}
            </View>

            {/* Stats */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>📈 Stats</Text>
              <View style={styles.statsGrid}>
                <View style={styles.statBox}>
                  <Text style={styles.statValue}>{sessions.length}</Text>
                  <Text style={styles.statLabel}>Workouts</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statValue}>{targetCal ? Math.round(targetCal / (getDefaultMacrosForGoal(activeUser.goal).protein * 4)) : '-'}</Text>
                  <Text style={styles.statLabel}>Meal Days</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statValue}>{activeUser.daysPerWeek}</Text>
                  <Text style={styles.statLabel}>Days/Wk</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statValue}>{activeUser.workoutDuration}min</Text>
                  <Text style={styles.statLabel}>Session</Text>
                </View>
              </View>
            </View>

            {/* Actions */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>⚡ Actions</Text>
              <View style={styles.actionGrid}>
                <Pressable style={styles.actionBtn} onPress={() => navigation.navigate('UserProfileSetup')}>
                  <Text style={styles.actionIcon}>✏️</Text>
                  <Text style={styles.actionLabel}>Edit Profile</Text>
                </Pressable>
                <Pressable style={styles.actionBtn} onPress={() => navigation.navigate('CalorieCalculator')}>
                  <Text style={styles.actionIcon}>📊</Text>
                  <Text style={styles.actionLabel}>Recalculate</Text>
                </Pressable>
              </View>
            </View>
          </>
        )}

        {/* Add User Button */}
        <View style={styles.card}>
          <Pressable onPress={() => navigation.navigate('UserProfileSetup')} style={[styles.addUserBtn, { backgroundColor: '#4CAF50' }]}>
            <Text style={styles.addUserBtnText}>➕ Add New User</Text>
          </Pressable>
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
  userRow: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 12,
    marginBottom: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userRowActive: { backgroundColor: '#e94560' },
  userRowLeft: { flex: 1 },
  userRowName: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
  userRowMeta: { color: '#a0a0a0', fontSize: 12, marginTop: 4 },
  deleteBtn: { padding: 8 },
  deleteBtnText: { fontSize: 18 },
  emptyText: { color: '#a0a0a0', fontSize: 13 },
  profileGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  profileStat: {
    flex: '48%',
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  profileStatValue: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  profileStatLabel: { color: '#a0a0a0', fontSize: 12, marginTop: 4 },
  targetRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  targetLabel: { color: '#a0a0a0', fontSize: 14 },
  targetValue: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  statBox: {
    flex: '48%',
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  statValue: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  statLabel: { color: '#a0a0a0', fontSize: 11, marginTop: 4 },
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
  addUserBtn: {
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  addUserBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
