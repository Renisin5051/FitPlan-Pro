// ───────────────────────────────────────────────────────────────────────────
// Settings Screen — App configuration
// ───────────────────────────────────────────────────────────────────────────

import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, Switch, StyleSheet } from 'react-native';
import { useStore } from '../../store';

export default function SettingsScreen() {
  const settings = useStore((s) => s.settings);
  const updateSettings = useStore((s) => s.updateSettings);
  const users = useStore((s) => s.users);
  const sessions = useStore((s) => s.workoutSessions);
  const dailyLogs = Object.keys(useStore((s) => s.dailyLogs));

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📱 App Info</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>App Name:</Text>
            <Text style={styles.infoValue}>FitPlan Pro v1.0</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Users:</Text>
            <Text style={styles.infoValue}>{users.length}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Total Workouts:</Text>
            <Text style={styles.infoValue}>{sessions.length}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Days with Logs:</Text>
            <Text style={styles.infoValue}>{dailyLogs.length}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>🎨 Appearance</Text>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Dark Mode</Text>
            <Switch
              value={settings.theme === 'dark'}
              onValueChange={(v) => updateSettings({ theme: v ? 'dark' : 'light' })}
              trackColor={{ false: '#4a4a5a', true: '#e94560' }}
              thumbColor="#fff"
            />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>📊 Data</Text>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Notifications</Text>
            <Switch
              value={settings.notificationsEnabled}
              onValueChange={(v) => updateSettings({ notificationsEnabled: v })}
              trackColor={{ false: '#4a4a5a', true: '#e94560' }}
              thumbColor="#fff"
            />
          </View>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Workout Reminders</Text>
            <Switch
              value={settings.workoutReminders}
              onValueChange={(v) => updateSettings({ workoutReminders: v })}
              trackColor={{ false: '#4a4a5a', true: '#e94560' }}
              thumbColor="#fff"
            />
          </View>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Meal Reminders</Text>
            <Switch
              value={settings.mealReminders}
              onValueChange={(v) => updateSettings({ mealReminders: v })}
              trackColor={{ false: '#4a4a5a', true: '#e94560' }}
              thumbColor="#fff"
            />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>ℹ️ About</Text>
          <Text style={styles.aboutText}>
            FitPlan Pro is a science-based fitness tracking app.
          </Text>
          <Text style={styles.aboutText}>
            Workouts are based on ACSM guidelines: 10+ sets/week per muscle group, compound lifts first, 60-120s rest, full range of motion.
          </Text>
          <Text style={styles.aboutText}>
            Nutrition follows evidence-based macro targets: protein 1.6-2.3g/kg, fat 20-35% of calories, carbs fill the rest.
          </Text>
          <Text style={styles.aboutText}>
            Calorie targets: bulk (+15%), cut (-20%), recomp (-10%), maintain (TDEE).
          </Text>
          <Text style={styles.aboutText}>
            Supports multiple user profiles with personalized plans.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>🔧 Features</Text>
          <View style={styles.featureList}>
            <Text style={styles.featureText}>✅ 80+ exercises across 11 categories</Text>
            <Text style={styles.featureText}>✅ 10+ split templates (PPL, U/L, bro split, etc.)</Text>
            <Text style={styles.featureText}>✅ 30/60/90 minute workout durations</Text>
            <Text style={styles.featureText}>✅ 40+ foods in database with macros</Text>
            <Text style={styles.featureText}>✅ BMR/TDEE calculation (Harris-Benedict)</Text>
            <Text style={styles.featureText}>✅ Goal-based macro targets (bulk/cut/recomp/maintain)</Text>
            <Text style={styles.featureText}>✅ Multi-user support with individual profiles</Text>
            <Text style={styles.featureText}>✅ Calorie & macro tracking with daily logs</Text>
            <Text style={styles.featureText}>✅ Manual & quick-add calorie entry</Text>
            <Text style={styles.featureText}>✅ Food portion sizing</Text>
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
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  infoLabel: { color: '#a0a0a0', fontSize: 13 },
  infoValue: { color: '#fff', fontSize: 13, fontWeight: 'bold' },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
  settingLabel: { color: '#fff', fontSize: 14 },
  aboutText: { color: '#a0a0a0', fontSize: 13, marginBottom: 8, lineHeight: 20 },
  featureList: { padding: 4 },
  featureText: { color: '#fff', fontSize: 13, marginBottom: 4 },
});
