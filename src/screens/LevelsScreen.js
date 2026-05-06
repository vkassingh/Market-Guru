import React, { useState } from 'react';
import {
  View, Text, StyleSheet, Image, TouchableOpacity,
  Modal, Dimensions, ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const C = {
  bg: '#121212',
  surface: '#1A1C2E',
  card: 'rgba(26,28,46,0.6)',
  border: 'rgba(255,255,255,0.1)',
  borderVariant: 'rgba(70,70,76,0.3)',
  green: '#3CE42F',
  greenDim: 'rgba(60,228,47,0.1)',
  greenBorder: 'rgba(60,228,47,0.2)',
  red: '#FFB4AB',
  redDim: 'rgba(147,0,10,0.1)',
  redBorder: 'rgba(147,0,10,0.2)',
  white: '#FFFFFF',
  textPrimary: '#E5E2E1',
  textMuted: '#82849A',
  textVariant: '#C7C5CD',
  outline: '#919097',
  containerLow: '#1C1B1B',
  containerLowest: '#0E0E0E',
};

const ASSETS = {
  NIFTY: {
    label: 'NIFTY 50',
    chartUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgM1AbW1mlNG1M03KYeIEoRur3hK7uD1TM5RvY79x2tL4IA9ZXg9xqfIyngp3EkHd8jnHufHEzHx2toWP3SDnuqyw2JS_7IGYGWBWEpkOBT0qVDlV_xSj5Jak40vrTZ_3d4xSmfnlE1yp1ZDX_XIIoh_NfAKA1Fj_Tn64rpIy83zDRY4f5lypkGegmz2lujwVUor4j23lWBbMJPfBlknuW67pZ84DekBZR81CznFqiGC1v0Mu4JRYt1Z6K-HyMzIJjBN_KVHJA_R_Y',
    resistance: [
      { label: 'R3', value: '22,650' },
      { label: 'R2', value: '22,580' },
      { label: 'R1', value: '22,500' },
    ],
    support: [
      { label: 'S1', value: '22,300' },
      { label: 'S2', value: '22,220' },
      { label: 'S3', value: '22,150' },
    ],
    plan: 'Price is currently hovering near a historical supply zone. Bullish momentum is expected above R1, targeting R3. However, look for price action at S1 for potential reversals if the opening candle shows weakness. Institutional volume is favoring a range-bound morning followed by a directional breakout.',
    planBull: 'Bullish momentum',
  },
  BANKNIFTY: {
    label: 'BANK NIFTY',
    chartUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgM1AbW1mlNG1M03KYeIEoRur3hK7uD1TM5RvY79x2tL4IA9ZXg9xqfIyngp3EkHd8jnHufHEzHx2toWP3SDnuqyw2JS_7IGYGWBWEpkOBT0qVDlV_xSj5Jak40vrTZ_3d4xSmfnlE1yp1ZDX_XIIoh_NfAKA1Fj_Tn64rpIy83zDRY4f5lypkGegmz2lujwVUor4j23lWBbMJPfBlknuW67pZ84DekBZR81CznFqiGC1v0Mu4JRYt1Z6K-HyMzIJjBN_KVHJA_R_Y',
    resistance: [
      { label: 'R3', value: '48,500' },
      { label: 'R2', value: '48,200' },
      { label: 'R1', value: '47,900' },
    ],
    support: [
      { label: 'S1', value: '47,400' },
      { label: 'S2', value: '47,100' },
      { label: 'S3', value: '46,800' },
    ],
    plan: 'Bank Nifty is consolidating near a key demand zone. Watch for a breakout above R1 for bullish continuation. A rejection at current levels could push price toward S1 and S2. PSU bank stocks are showing relative strength — monitor for sector rotation signals.',
    planBull: 'bullish continuation',
  },
};

export default function LevelsScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('NIFTY');
  const [showImageViewer, setShowImageViewer] = useState(false);
  const data = ASSETS[activeTab];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>

      {/* Full Image Viewer */}
      <Modal visible={showImageViewer} transparent animationType="fade">
        <View style={styles.imgOverlay}>
          <TouchableOpacity style={styles.closeBtn} onPress={() => setShowImageViewer(false)}>
            <Text style={styles.closeBtnText}>✕  Close</Text>
          </TouchableOpacity>
          <Image source={{ uri: data.chartUrl }} style={styles.fullImage} resizeMode="contain" />
          <Text style={styles.zoomHint}>Pinch to zoom</Text>
        </View>
      </Modal>

      {/* Top Bar */}
      <View style={styles.topBar}>
        <View style={styles.topBarLeft}>
          <Text style={styles.menuIcon}>☰</Text>
          <Text style={styles.topBarTitle}>TRADING TERMINAL</Text>
        </View>
        <View style={styles.avatarRing}>
          <Image
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJl6TUxlhi58ewn49udAX1-bb6UGd8GeoViC6hKxgSw2mz2D8YlETOwDkokAVYxIyUZbs-LsnFNsGo_zQGZgtFmZe7YhwHv95AuTXU8PV3a78GoPTVBrNnM0Usoq0efO1t_yc-TTBgmD5C0BJEvM5Kea5Zcyq0YcbJUDWvQbzJHelwLbMgG90QacxDn7IjPCwWt8FptHBbbhc24dwxUB6VtkpOYyQyiF3ARcYX_zYwWSnN868d8szNnphShSs0MRDt4VMY3zx1Q15n' }}
            style={styles.avatarImg}
          />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Screen Header */}
        <View style={styles.screenHeader}>
          <Text style={styles.screenTitle}>Daily Analysis</Text>
          <Text style={styles.screenSub}>Market structure & key institutional levels</Text>
        </View>

        {/* Asset Toggle Tabs */}
        <View style={styles.tabRow}>
          {['NIFTY', 'BANKNIFTY'].map(key => (
            <TouchableOpacity
              key={key}
              style={[styles.tabBtn, activeTab === key && styles.tabBtnActive]}
              onPress={() => setActiveTab(key)}
              activeOpacity={0.8}>
              <Text style={[styles.tabBtnText, activeTab === key && styles.tabBtnTextActive]}>
                {ASSETS[key].label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Chart Section */}
        <View style={styles.glassCard}>
          <View style={styles.chartCardHeader}>
            <Text style={styles.chartCardTitle}>Tomorrow's View</Text>
            <View style={styles.liveBadge}>
              <Text style={styles.liveBadgeText}>LIVE</Text>
            </View>
          </View>

          <TouchableOpacity activeOpacity={0.9} onPress={() => setShowImageViewer(true)}>
            <View style={styles.chartImgWrap}>
              <Image source={{ uri: data.chartUrl }} style={styles.chartImg} resizeMode="cover" />
              {/* Zoom hint overlay */}
              <View style={styles.zoomOverlay}>
                <Text style={styles.zoomOverlayIcon}>🔍</Text>
                <Text style={styles.zoomOverlayText}>Tap to zoom</Text>
              </View>
            </View>
          </TouchableOpacity>

          <View style={styles.chartFooter}>
            <Text style={styles.chartFooterIcon}>ℹ️</Text>
            <Text style={styles.chartFooterText}>
              Showing Hourly timeframe with institutional order blocks.
            </Text>
          </View>
        </View>

        {/* Key Levels Grid */}
        <View style={styles.levelsGrid}>
          {/* Resistance */}
          <View style={[styles.levelsCard, styles.resistanceCard]}>
            <View style={styles.levelsCardHeader}>
              <Text style={styles.resistanceIcon}>📈</Text>
              <Text style={styles.levelsCardTitle}>Resistance</Text>
            </View>
            {data.resistance.map((item, i) => (
              <View
                key={item.label}
                style={[
                  styles.levelRow,
                  { backgroundColor: i === 0 ? 'rgba(147,0,10,0.12)' : 'rgba(147,0,10,0.05)',
                    borderColor: i === 0 ? 'rgba(147,0,10,0.25)' : 'rgba(147,0,10,0.1)' },
                ]}>
                <Text style={styles.levelLabel}>{item.label}</Text>
                <Text style={[styles.levelValue, { color: i === 0 ? C.red : C.red + 'BB' }]}>
                  {item.value}
                </Text>
              </View>
            ))}
          </View>

          {/* Support */}
          <View style={[styles.levelsCard, styles.supportCard]}>
            <View style={styles.levelsCardHeader}>
              <Text style={styles.supportIcon}>📉</Text>
              <Text style={styles.levelsCardTitle}>Support</Text>
            </View>
            {data.support.map((item, i) => (
              <View
                key={item.label}
                style={[
                  styles.levelRow,
                  { backgroundColor: i === 0 ? 'rgba(60,228,47,0.1)' : 'rgba(60,228,47,0.04)',
                    borderColor: i === 0 ? 'rgba(60,228,47,0.22)' : 'rgba(60,228,47,0.08)' },
                ]}>
                <Text style={styles.levelLabel}>{item.label}</Text>
                <Text style={[styles.levelValue, { color: i === 0 ? C.green : C.green + 'BB' }]}>
                  {item.value}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Trading Plan / Expert Note */}
        <View style={[styles.glassCard, styles.planCard]}>
          <Text style={styles.planDecorIcon}>🧠</Text>
          <View style={styles.planHeader}>
            <Text style={styles.planHeaderIcon}>📝</Text>
            <Text style={styles.planTitle}>Trading Plan</Text>
          </View>
          <Text style={styles.planText}>
            {data.plan.split(data.planBull).map((part, i, arr) =>
              i < arr.length - 1 ? (
                <Text key={i}>
                  {part}
                  <Text style={styles.planHighlight}>{data.planBull}</Text>
                </Text>
              ) : (
                <Text key={i}>{part}</Text>
              )
            )}
          </Text>
        </View>

        {/* Disclaimer Footer */}
        <View style={styles.disclaimerFooter}>
          <Text style={styles.disclaimerText}>
            NOT SEBI REGISTERED • EDUCATIONAL PURPOSES ONLY
          </Text>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  scroll: { paddingHorizontal: 16, paddingBottom: 100 },

  /* Top Bar */
  topBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 10,
    backgroundColor: 'rgba(26,28,46,0.85)',
    borderBottomWidth: 1, borderBottomColor: C.border,
  },
  topBarLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  menuIcon: { color: C.green, fontSize: 20, fontWeight: '700' },
  topBarTitle: { color: C.white, fontSize: 15, fontWeight: '900', letterSpacing: 2 },
  avatarRing: {
    width: 32, height: 32, borderRadius: 16,
    overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
  },
  avatarImg: { width: '100%', height: '100%' },

  /* Screen Header */
  screenHeader: { marginTop: 20, marginBottom: 16, gap: 4 },
  screenTitle: { color: C.textPrimary, fontSize: 28, fontWeight: '700', letterSpacing: -0.5 },
  screenSub: { color: C.textMuted, fontSize: 13 },

  /* Tabs */
  tabRow: {
    flexDirection: 'row',
    backgroundColor: C.containerLow,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.borderVariant,
    padding: 4,
    marginBottom: 16,
  },
  tabBtn: {
    flex: 1, paddingVertical: 10, paddingHorizontal: 12,
    borderRadius: 8, alignItems: 'center',
  },
  tabBtnActive: {
    backgroundColor: '#1A1C2E',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3, shadowRadius: 4, elevation: 4,
  },
  tabBtnText: { color: C.textMuted, fontSize: 13, fontWeight: '600', letterSpacing: 0.5 },
  tabBtnTextActive: { color: C.textPrimary },

  /* Glass Card */
  glassCard: {
    backgroundColor: C.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.border,
    overflow: 'hidden',
    marginBottom: 16,
  },
  chartCardHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    padding: 14, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  chartCardTitle: { color: C.textPrimary, fontSize: 18, fontWeight: '700' },
  liveBadge: {
    backgroundColor: 'rgba(60,228,47,0.1)',
    borderWidth: 1, borderColor: 'rgba(60,228,47,0.2)',
    borderRadius: 4, paddingHorizontal: 8, paddingVertical: 4,
  },
  liveBadgeText: { color: C.green, fontSize: 11, fontWeight: '700', letterSpacing: 0.5 },

  /* Chart */
  chartImgWrap: { position: 'relative', aspectRatio: 16 / 9 },
  chartImg: { width: '100%', height: '100%' },
  zoomOverlay: {
    position: 'absolute', inset: 0, top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0)', justifyContent: 'center', alignItems: 'center',
  },
  zoomOverlayIcon: { fontSize: 28, opacity: 0.7 },
  zoomOverlayText: { color: C.white, fontSize: 12, marginTop: 4, opacity: 0.7 },
  chartFooter: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    padding: 12, backgroundColor: 'rgba(14,14,14,0.5)',
  },
  chartFooterIcon: { fontSize: 14 },
  chartFooterText: { color: C.textMuted, fontSize: 12, fontStyle: 'italic', flex: 1 },

  /* Levels Grid */
  levelsGrid: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  levelsCard: {
    flex: 1, backgroundColor: C.card,
    borderRadius: 12, borderWidth: 1, borderColor: C.border,
    padding: 14, borderTopWidth: 2,
  },
  resistanceCard: { borderTopColor: 'rgba(255,180,171,0.3)' },
  supportCard: { borderTopColor: 'rgba(60,228,47,0.3)' },
  levelsCardHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 12 },
  resistanceIcon: { fontSize: 16 },
  supportIcon: { fontSize: 16 },
  levelsCardTitle: { color: C.textPrimary, fontSize: 16, fontWeight: '700' },
  levelRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    padding: 10, borderRadius: 8, borderWidth: 1, marginBottom: 8,
  },
  levelLabel: { color: C.textVariant, fontSize: 13, fontWeight: '600' },
  levelValue: { fontSize: 18, fontWeight: '700' },

  /* Trading Plan */
  planCard: { padding: 16, position: 'relative', overflow: 'hidden' },
  planDecorIcon: {
    position: 'absolute', right: 12, top: 8,
    fontSize: 60, opacity: 0.08,
  },
  planHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  planHeaderIcon: { fontSize: 16 },
  planTitle: { color: C.textPrimary, fontSize: 18, fontWeight: '700' },
  planText: { color: C.textVariant, fontSize: 14, lineHeight: 22 },
  planHighlight: { color: C.green, fontWeight: '700' },

  /* Disclaimer */
  disclaimerFooter: {
    paddingVertical: 20, alignItems: 'center',
    borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)',
    marginTop: 4,
  },
  disclaimerText: {
    color: C.outline, fontSize: 11, fontWeight: '600',
    letterSpacing: 1.5, textAlign: 'center',
  },

  /* Image Viewer */
  imgOverlay: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' },
  closeBtn: {
    position: 'absolute', top: 50, right: 20, zIndex: 10,
    backgroundColor: '#1A1C2E', paddingHorizontal: 14,
    paddingVertical: 8, borderRadius: 8,
  },
  closeBtnText: { color: C.white, fontWeight: '600' },
  fullImage: { width, height: 400 },
  zoomHint: { position: 'absolute', bottom: 60, color: C.textMuted, fontSize: 12 },
});
