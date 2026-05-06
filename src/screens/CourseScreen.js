import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../theme/colors';

const MODULES = [
  { id: '1', title: 'Module 1: Basics of Candlesticks' },
  { id: '2', title: 'Module 2: Support & Resistance' },
  { id: '3', title: 'Module 3: Chart Patterns' },
  { id: '4', title: 'Module 4: Risk Management' },
  { id: '5', title: 'Module 5: Live Trade Setup' },
];

export default function CourseScreen() {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingTop: insets.top + 16, paddingBottom: insets.bottom + 90 }}>
      <Text style={styles.title}>🎓 Trading Course</Text>
      <Text style={styles.sub}>Full LMS launching soon!</Text>

      <View style={styles.banner}>
        <Text style={styles.bannerEmoji}>🚀</Text>
        <Text style={styles.bannerTitle}>Course Modules Coming Soon</Text>
        <Text style={styles.bannerText}>
          A complete structured trading education program with video lessons,
          quizzes, and live sessions is on the way. Stay tuned!
        </Text>
      </View>

      {MODULES.map(m => (
        <View key={m.id} style={styles.moduleCard}>
          <Text style={styles.lockIcon}>🔒</Text>
          <Text style={styles.moduleTitle}>{m.title}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Coming Soon</Text>
          </View>
        </View>
      ))}

      <TouchableOpacity style={styles.notifyBtn}>
        <Text style={styles.notifyBtnText}>🔔 Notify Me When Live</Text>
      </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  title: { color: Colors.textPrimary, fontSize: 20, fontWeight: '800', marginTop: 4 },
  sub: { color: Colors.textSecondary, fontSize: 13, marginTop: 4, marginBottom: 20 },
  banner: {
    backgroundColor: Colors.card, borderRadius: 14,
    padding: 20, alignItems: 'center', marginBottom: 20,
    borderWidth: 1, borderColor: Colors.primary,
  },
  bannerEmoji: { fontSize: 40, marginBottom: 10 },
  bannerTitle: { color: Colors.textPrimary, fontSize: 16, fontWeight: '700', marginBottom: 8 },
  bannerText: { color: Colors.textSecondary, fontSize: 13, textAlign: 'center', lineHeight: 20 },
  moduleCard: {
    backgroundColor: Colors.surface, borderRadius: 10,
    padding: 14, flexDirection: 'row', alignItems: 'center',
    marginBottom: 10, borderWidth: 1, borderColor: Colors.border,
  },
  lockIcon: { marginRight: 10, fontSize: 16 },
  moduleTitle: { color: Colors.textSecondary, fontSize: 13, flex: 1 },
  badge: { backgroundColor: Colors.card, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4 },
  badgeText: { color: Colors.gold, fontSize: 11, fontWeight: '600' },
  notifyBtn: {
    backgroundColor: Colors.primary, borderRadius: 12,
    paddingVertical: 14, alignItems: 'center', marginTop: 10,
  },
  notifyBtnText: { color: Colors.white, fontWeight: '700', fontSize: 15 },
});
