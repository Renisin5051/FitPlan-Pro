// ───────────────────────────────────────────────────────────────────────────
// Workout Day Selector — Pick workout type for each day of the week
// ───────────────────────────────────────────────────────────────────────────

import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useStore } from '../../store';
import { getSplitName, SPLIT_TEMPLATES, SplitCategory } from '../../nutrition';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function WorkoutDaySelector({ route, navigation }: any) {
  const activeUser = useStore((s) => s.activeUser());
  const updateProfile = useStore((s) => s.updateUser);
  const [selectedDays, setSelectedDays] = useState<SplitCategory[]>(
    route?.params?.selectedDays || new Array(7).fill(null) as SplitCategory[]
  );

  const categoryOptions: SplitCategory[] = [
    'push', 'pull', 'legs', 'upper', 'lower', 'arms', 'shoulders', 'abs', 'cardio', 'full_body',
  ];

  const toggleCategory = (dayIndex: number, category: SplitCategory) => {
    setSelectedDays(prev => {
      const updated = [...prev];
      // Toggle off if same, otherwise set
      updated[dayIndex] = updated[dayIndex] === category ? null : category;
      return updated;
    });
  };

  const applyToProfile = () => {
    if (!activeUser) return;
    updateProfile(activeUser.id, {
      preferredSplit: 'flexible',
    });
    navigation.goBack();
  };

  const applyTemplate = (template: typeof SPLIT_TEMPLATES[0]) => {
    setSelectedDays(template.days as SplitCategory[]);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Template Selector */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Apply a Template</Text>
          {SPLIT_TEMPLATES.filter(t => t.minDaysPerWeek <= (activeUser?.daysPerWeek || 4))
            .map(template => (
              <Pressable
                key={template.id}
                onPress={() => applyTemplate(template)}
                style={styles.templateBtn}
              >
                <Text style={styles.templateBtnText}>{template.name}</Text>
                <Text style={styles.templateDesc}>{template.description}</Text>
              </Pressable>
            ))}
        </View>

        {/* Day-by-Day Selector */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Select Workout for Each Day</Text>
          {DAYS.map((day, idx) => (
            <View key={day} style={styles.daySection}>
              <Text style={styles.dayLabel}>
                {day}: {selectedDays[idx] ? getSplitName(selectedDays[idx]) : 'Rest Day'}
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dayChips}>
                <Pressable
                  onPress={() => toggleCategory(idx, null as any)}
                  style={[styles.dayChip, selectedDays[idx] === null && styles.dayChipActive]}
                >
                  <Text style={[styles.dayChipText, selectedDays[idx] === null && styles.dayChipTextActive]}>Rest</Text>
                </Pressable>
                {categoryOptions.map(cat => (
                  <Pressable
                    key={cat}
                    onPress={() => toggleCategory(idx, cat)}
                    style={[styles.dayChip, selectedDays[idx] === cat && styles.dayChipActive]}
                  >
                    <Text style={[styles.dayChipText, selectedDays[idx] === cat && styles.dayChipTextActive]}>
                      {cat.toUpperCase()}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          ))}
        </View>

        {/* Summary */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Weekly Summary</Text>
          <View style={styles.summaryGrid}>
            {categoryOptions.map(cat => {
              const count = selectedDays.filter(d => d === cat).length;
              return (
                <View key={cat} style={styles.summaryItem}>
                  <Text style={styles.summaryCat}>{cat.toUpperCase()}</Text>
                  <Text style={styles.summaryCount}>{count} days</Text>
                </View>
              );
            })}
            <View style={styles.summaryItem}>
              <Text style={styles.summaryCat}>REST</Text>
              <Text style={styles.summaryCount}>{selectedDays.filter(d => !d).length} days</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <Pressable onPress={applyToProfile} style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>Apply & Save Plan</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1a' },
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 100 },
  card: { backgroundColor: '#16213e', borderRadius: 12, padding: 16, marginBottom: 12 },
  cardTitle: { fontSize: 15, fontWeight: 'bold', color: '#e94560', marginBottom: 8 },
  templateBtn: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  templateBtnText: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  templateDesc: { color: '#a0a0a0', fontSize: 12, marginTop: 4 },
  daySection: { marginBottom: 16 },
  dayLabel: { color: '#fff', fontSize: 14, fontWeight: '600', marginBottom: 6 },
  dayChips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  dayChip: {
    backgroundColor: '#0f3460',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  dayChipActive: { backgroundColor: '#e94560' },
  dayChipText: { color: '#fff', fontSize: 11 },
  dayChipTextActive: { fontWeight: 'bold', fontSize: 12 },
  summaryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  summaryItem: {
    backgroundColor: '#0f3460',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
    flex: '45%',
  },
  summaryCat: { color: '#e94560', fontSize: 12, fontWeight: 'bold' },
  summaryCount: { color: '#fff', fontSize: 14, fontWeight: 'bold', marginTop: 2 },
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
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
