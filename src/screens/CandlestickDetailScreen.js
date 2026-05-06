import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors } from '../theme/colors';

export default function CandlestickDetailScreen({ route, navigation }) {
  const { pattern } = route.params;

  const typeColor =
    pattern.type === 'Bullish' ? Colors.green :
    pattern.type === 'Bearish' ? Colors.red : Colors.gold;

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.emoji}>{pattern.emoji}</Text>
          <Text style={styles.name}>{pattern.name}</Text>
          <View style={[styles.typeBadge, { backgroundColor: typeColor + '22', borderColor: typeColor }]}>
            <Text style={[styles.typeText, { color: typeColor }]}>
              {pattern.type} • {pattern.signal}
            </Text>
          </View>
        </View>

        {/* Definition */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📖 Definition</Text>
          <View style={styles.card}>
            <Text style={styles.cardText}>{pattern.definition}</Text>
          </View>
        </View>

        {/* Chart Placeholder */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📊 Chart Example</Text>
          <View style={styles.chartPlaceholder}>
            <Text style={styles.chartEmoji}>{pattern.emoji}</Text>
            <Text style={styles.chartPlaceholderTitle}>{pattern.name} Pattern</Text>
            <Text style={styles.chartPlaceholderSub}>Chart image will be displayed here</Text>
          </View>
        </View>

        {/* Market Psychology */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🧠 Market Psychology</Text>
          <View style={[styles.card, { borderLeftWidth: 3, borderLeftColor: typeColor }]}>
            <Text style={styles.cardText}>{pattern.psychology}</Text>
          </View>
        </View>

        {/* Signal Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚡ Signal Summary</Text>
          <View style={styles.signalCard}>
            {[
              { label: 'Pattern Type', value: pattern.type, valueColor: typeColor },
              { label: 'Signal', value: pattern.signal },
              { label: 'Confirmation', value: 'Next candle close' },
            ].map((row, i, arr) => (
              <View key={i}>
                <View style={styles.signalRow}>
                  <Text style={styles.signalLabel}>{row.label}</Text>
                  <Text style={[styles.signalValue, row.valueColor ? { color: row.valueColor } : {}]}>
                    {row.value}
                  </Text>
                </View>
                {i < arr.length - 1 && <View style={styles.divider} />}
              </View>
            ))}
          </View>
        </View>

        {/* Disclaimer */}
        <View style={styles.section}>
          <View style={styles.disclaimerBox}>
            <Text style={styles.disclaimerText}>
              ⚠️ For educational purposes only. Not a buy/sell recommendation.
              Always use proper risk management.
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backBtnText}>← Back to Candlestick Master</Text>
        </TouchableOpacity>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    alignItems: 'center', paddingVertical: 30,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
  },
  emoji: { fontSize: 56, marginBottom: 10 },
  name: { color: Colors.textPrimary, fontSize: 24, fontWeight: '800', marginBottom: 10 },
  typeBadge: { borderRadius: 20, paddingHorizontal: 16, paddingVertical: 6, borderWidth: 1 },
  typeText: { fontSize: 13, fontWeight: '700' },
  section: { padding: 16, paddingBottom: 0 },
  sectionTitle: { color: Colors.textPrimary, fontSize: 15, fontWeight: '700', marginBottom: 10 },
  card: {
    backgroundColor: Colors.card, borderRadius: 12,
    padding: 16, borderWidth: 1, borderColor: Colors.border,
  },
  cardText: { color: Colors.textSecondary, fontSize: 14, lineHeight: 22 },
  chartPlaceholder: {
    backgroundColor: Colors.card, borderRadius: 12, height: 200,
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 1, borderColor: Colors.border, borderStyle: 'dashed',
  },
  chartEmoji: { fontSize: 40, marginBottom: 8 },
  chartPlaceholderTitle: { color: Colors.textPrimary, fontSize: 14, fontWeight: '600' },
  chartPlaceholderSub: { color: Colors.textSecondary, fontSize: 12, marginTop: 4 },
  signalCard: {
    backgroundColor: Colors.card, borderRadius: 12,
    borderWidth: 1, borderColor: Colors.border, overflow: 'hidden',
  },
  signalRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 14 },
  signalLabel: { color: Colors.textSecondary, fontSize: 13 },
  signalValue: { color: Colors.textPrimary, fontSize: 13, fontWeight: '600' },
  divider: { height: 1, backgroundColor: Colors.border },
  disclaimerBox: {
    backgroundColor: '#1A1200', borderRadius: 10,
    padding: 12, borderLeftWidth: 3, borderLeftColor: Colors.gold,
  },
  disclaimerText: { color: Colors.gold, fontSize: 12, lineHeight: 18 },
  backBtn: {
    margin: 16, marginTop: 20, backgroundColor: Colors.surface,
    borderRadius: 10, paddingVertical: 12, alignItems: 'center',
    borderWidth: 1, borderColor: Colors.border,
  },
  backBtnText: { color: Colors.primary, fontWeight: '600' },
});
