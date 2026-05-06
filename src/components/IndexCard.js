import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const C = {
  card: 'rgba(26,28,46,0.85)',
  border: 'rgba(255,255,255,0.1)',
  white: '#FFFFFF',
  muted: '#8B949E',
  green: '#3CE42F',
  greenBg: 'rgba(60,228,47,0.1)',
  greenBorder: 'rgba(60,228,47,0.2)',
  red: '#F85149',
  redBg: 'rgba(248,81,73,0.1)',
  redBorder: 'rgba(248,81,73,0.2)',
};

function formatPrice(price) {
  return price?.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) ?? '--';
}

export default function IndexCard({ label, price, change }) {
  const isPositive = change >= 0;
  const color = isPositive ? C.green : C.red;
  const badgeBg = isPositive ? C.greenBg : C.redBg;
  const badgeBorder = isPositive ? C.greenBorder : C.redBorder;
  const arrow = isPositive ? '▲' : '▼';

  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.price, { color }]}>{formatPrice(price)}</Text>
      <View style={[styles.badge, { backgroundColor: badgeBg, borderColor: badgeBorder }]}>
        <Text style={[styles.change, { color }]}>
          {arrow} {Math.abs(change).toFixed(2)}%
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: C.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.border,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginRight: 12,
    minWidth: 140,
    alignItems: 'flex-start',
  },
  label: {
    color: C.muted,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  price: {
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: -0.3,
    marginBottom: 8,
  },
  badge: {
    borderRadius: 6,
    borderWidth: 1,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  change: {
    fontSize: 12,
    fontWeight: '700',
  },
});
