import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  Image, Linking, Modal, Dimensions, StatusBar,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CANDLESTICK_PATTERNS } from '../data/constants';
import DisclaimerModal from '../components/DisclaimerModal';
import { sendLocalNotification } from '../services/NotificationService';
import IndexCard from '../components/IndexCard';
import useIndices from '../hooks/useIndices';

const { width } = Dimensions.get('window');

const C = {
  bg: '#121212',
  surface: '#1A1C2E',
  card: 'rgba(26,28,46,0.6)',
  border: 'rgba(255,255,255,0.1)',
  borderHover: 'rgba(255,255,255,0.2)',
  green: '#3CE42F',
  greenDim: '#00C705',
  red: '#FFB4AA',
  redBg: '#93000A',
  white: '#FFFFFF',
  textPrimary: '#E5E2E1',
  textMuted: '#82849A',
  textSecondary: '#C7C5CD',
  primary: '#C4C5DD',
  gold: '#D29922',
};

const MARKET_ANALYSIS = {
  imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-pw4DcdgwYrcRgBJEPwDKXgNpwobDq772vXFQSZ5x3suytzhfOIHtp0IwZPtHnafDfaeFZlNTH8W26bt2qUpC-vMsI_FR9Mlk5SfpEn_At2HVtyYcU-_j2xlQLLig8lnnCgywYLtTSJ0YS_QMcHrh5IYTlWb5-x5toSY9W4oJ7MVmimo72Rfs9O1ld02T_mShJxp0kcI_QIOKsMDRsqV9H4lkiioOUWE-egEA6IHB_5EVHkLKh9tuLrqPwdjO0optZ6srhHVG-aCo',
  resistance: '22,450.75',
  support: '22,120.30',
};

const VIDEO = {
  thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCv_R7iVZWEVxi9UF9cm7Gan5MxFhUNcslDgmJzw4D4fsNQxVzgIrVjKCnQau7UmYZTgmLtdXJTxAytSucbjtCfme4i2p1TGJaEyl1a83sZyY3OHRgocGf7XqbggcxaEbppHInPPnMzrL1I6pJAjMl9i714DRXS8zG9a5NFUVluMvvQK8m23aQ3u4RwsLOEWKcO9t2V-LcE3f-LhJc5zMBKVM5br0MPWFaybC3J2wBIocYeKTN0gCqaDwM-6SoqxMHDYY1mkmNQU_6t',
  title: 'Mastering Option Greeks in Volatile Markets',
  meta: '45:12 • 12.4k Students Watching',
  videoId: 'dQw4w9WgXcQ',
};

const CANDLE_CARDS = [
  { id: '1', icon: '🔨', name: 'Hammer',           type: 'Bullish Reversal',     accent: C.green },
  { id: '2', icon: '⭐', name: 'Shooting Star',    type: 'Bearish Reversal',     accent: C.red },
  { id: '3', icon: '➕', name: 'Doji',             type: 'Indecision Signal',    accent: C.white },
  { id: '4', icon: '📊', name: 'Bullish Engulfing', type: 'Trend Confirmation',  accent: C.green },
];

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [showImageViewer, setShowImageViewer] = useState(false);
  const { data: indices, loading, error, retry } = useIndices();

  useEffect(() => {
    AsyncStorage.getItem('disclaimer_accepted').then(val => {
      if (!val) setShowDisclaimer(true);
    });
  }, []);

  const handleAccept = async () => {
    await AsyncStorage.setItem('disclaimer_accepted', 'true');
    setShowDisclaimer(false);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />
      <DisclaimerModal visible={showDisclaimer} onAccept={handleAccept} />

      {/* Full Image Viewer */}
      <Modal visible={showImageViewer} transparent animationType="fade">
        <View style={styles.imgOverlay}>
          <TouchableOpacity style={styles.closeBtn} onPress={() => setShowImageViewer(false)}>
            <Text style={styles.closeBtnText}>✕  Close</Text>
          </TouchableOpacity>
          <Image source={{ uri: MARKET_ANALYSIS.imageUrl }} style={styles.fullImage} resizeMode="contain" />
        </View>
      </Modal>

      {/* ── Top App Bar ── */}
      <View style={styles.topBar}>
        <View style={styles.topBarLeft}>
          <View style={styles.avatarRing}>
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEaSy9HJFpdyp5pHFqscuj-KneafCpoTbiTErBU5pAZh4hNdM2LNIfqnKmLNazji7xokryJ8uD4uQ6n-BoI1XAvwvMCwett2hfjm_ADD4f1hm4BMb3x8-xfnsMF3meqBOzOhvZzvoQ7wHnoTBh9ZSzCE6U3a6Ip1aqiJy07J_3jsPG7_5EMHqe3OuOndXOysjy-kATyPatEEgiFRtz8Lcsj7UzYev34HZ4iU9e2dG_dv1f5QnGxvUZUYlDTnIYitURWnGMTgzfK6dz' }}
              style={styles.avatarImg}
            />
          </View>
          <Text style={styles.topBarTitle}>Market Guru</Text>
        </View>
        <TouchableOpacity style={styles.notifBtn} onPress={() =>
            sendLocalNotification({
              title: '📊 Market Guru — New Analysis Posted',
              body: "Tomorrow's Nifty & Bank Nifty levels are live. Tap to view!",
              data: { screen: 'Levels' },
            })
          }>
          <Text style={styles.notifIcon}>🔔</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* ── Hero Banner ── */}
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>
            Learn the language of charts, understand the logic of the market!
          </Text>
          <View style={styles.heroButtons}>
            <TouchableOpacity style={styles.heroBtnGlass} onPress={() => navigation.navigate('Course')}>
              <Text style={styles.heroBtnGlassText}>View Courses</Text>
            </TouchableOpacity>
          </View>
          {/* Decorative */}
          <Text style={styles.heroDecor}>📈</Text>
        </View>

        {/* ── Live Indices ── */}
        <View style={styles.indicesSection}>
          <View style={styles.indicesHeader}>
            <Text style={styles.indicesTitle}>Live Market</Text>
            <View style={styles.liveIndicator}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>LIVE</Text>
            </View>
          </View>

          {loading ? (
            <View style={styles.indicesLoader}>
              <ActivityIndicator color="#3CE42F" size="small" />
              <Text style={styles.indicesLoaderText}>Fetching market data...</Text>
            </View>
          ) : error ? (
            <TouchableOpacity style={styles.errorBox} onPress={retry}>
              <Text style={styles.errorText}>⚠️ {error}</Text>
              <Text style={styles.retryText}>Tap to retry</Text>
            </TouchableOpacity>
          ) : (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.indicesScroll}>
              {indices.map(idx => (
                <IndexCard
                  key={idx.symbol}
                  label={idx.label}
                  price={idx.price}
                  change={idx.change}
                />
              ))}
            </ScrollView>
          )}

          <Text style={styles.delayedText}>⏱ Data delayed by 15 mins • Refreshes every 5 mins</Text>
        </View>

        {/* ── Bento Grid ── */}
        {/* Market View Card */}
        <TouchableOpacity style={styles.glassCard} onPress={() => setShowImageViewer(true)} activeOpacity={0.85}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.cardTitle}>Tomorrow's Market View</Text>
              <Text style={styles.cardSubtitle}>Nifty & Bank Nifty Deep Analysis</Text>
            </View>
            <View style={styles.liveBadge}>
              <Text style={styles.liveBadgeText}>LIVE UPDATE</Text>
            </View>
          </View>
          <View style={styles.chartImgWrap}>
            <Image source={{ uri: MARKET_ANALYSIS.imageUrl }} style={styles.chartImg} resizeMode="cover" />
            {/* Gradient overlay */}
            <View style={styles.chartOverlay} />
            {/* Levels */}
            <View style={styles.levelsRow}>
              <View>
                <Text style={styles.levelLabel}>Resistance Level</Text>
                <Text style={[styles.levelValue, { color: C.green }]}>{MARKET_ANALYSIS.resistance}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.levelLabel}>Support Level</Text>
                <Text style={[styles.levelValue, { color: C.red }]}>{MARKET_ANALYSIS.support}</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>

        {/* Today's Live Class */}
        <View style={[styles.glassCard, { marginTop: 12 }]}>
          <View style={[styles.cardHeader, { borderBottomWidth: 1, borderBottomColor: C.border, paddingBottom: 12, marginBottom: 0 }]}>
            <Text style={styles.cardTitle}>Today's Live Class</Text>
          </View>
          <TouchableOpacity
            style={styles.videoWrap}
            activeOpacity={0.85}
            onPress={() => Linking.openURL(`https://www.youtube.com/watch?v=${VIDEO.videoId}`)}>
            <Image source={{ uri: VIDEO.thumbnail }} style={styles.videoThumb} resizeMode="cover" />
            {/* Play overlay */}
            <View style={styles.playOverlay}>
              <View style={styles.playBtn}>
                <Text style={styles.playIcon}>▶</Text>
              </View>
            </View>
            <View style={styles.replayBadge}>
              <Text style={styles.replayBadgeText}>LIVE REPLAY</Text>
            </View>
          </TouchableOpacity>
          <View style={styles.videoMeta}>
            <Text style={styles.videoTitle}>{VIDEO.title}</Text>
            <Text style={styles.videoMetaText}>{VIDEO.meta}</Text>
          </View>
        </View>

        {/* ── Candlestick Master ── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Candlestick Master</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('CandlestickDetail', { pattern: CANDLESTICK_PATTERNS[0] })}>
            <Text style={styles.viewAll}>View All →</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.candleGrid}>
          {CANDLE_CARDS.map(item => (
            <TouchableOpacity
              key={item.id}
              style={styles.candleCard}
              activeOpacity={0.8}
              onPress={() => {
                const pattern = CANDLESTICK_PATTERNS.find(p => p.name === item.name) || CANDLESTICK_PATTERNS[0];
                navigation.navigate('CandlestickDetail', { pattern });
              }}>
              <View style={[styles.candleIconCircle, { borderColor: item.accent + '55', backgroundColor: item.accent + '18' }]}>
                <Text style={styles.candleIcon}>{item.icon}</Text>
              </View>
              <Text style={styles.candleName}>{item.name}</Text>
              <Text style={[styles.candleType, { color: C.textMuted }]}>{item.type}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 32 }} />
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
    backgroundColor: C.bg,
    borderBottomWidth: 1, borderBottomColor: C.border,
  },
  topBarLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatarRing: {
    width: 40, height: 40, borderRadius: 20,
    overflow: 'hidden', borderWidth: 1, borderColor: C.border,
  },
  avatarImg: { width: '100%', height: '100%' },
  topBarTitle: { color: C.white, fontSize: 16, fontWeight: '800', letterSpacing: 2 },
  notifBtn: {
    width: 40, height: 40, borderRadius: 10,
    justifyContent: 'center', alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  notifIcon: { fontSize: 18 },

  /* Hero */
  hero: {
    marginTop: 16,
    backgroundColor: C.surface,
    borderRadius: 12,
    padding: 24,
    borderWidth: 1,
    borderColor: C.border,
    overflow: 'hidden',
    shadowColor: C.green,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 6,
  },
  heroTitle: {
    color: C.white, fontSize: 22, fontWeight: '700',
    lineHeight: 30, marginBottom: 20,
  },
  heroButtons: { flexDirection: 'row', gap: 12 },
  heroBtnGlass: {
    borderRadius: 8, paddingHorizontal: 20, paddingVertical: 10,
    borderWidth: 1, borderColor: C.border,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  heroBtnGlassText: { color: C.white, fontWeight: '600', fontSize: 13 },
  heroDecor: {
    position: 'absolute', right: -10, bottom: -10,
    fontSize: 80, opacity: 0.12,
  },

  /* Indices */
  indicesSection: { marginTop: 20 },
  indicesHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 12,
  },
  indicesTitle: { color: C.white, fontSize: 16, fontWeight: '700' },
  liveIndicator: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  liveDot: {
    width: 7, height: 7, borderRadius: 4,
    backgroundColor: '#3CE42F',
  },
  liveText: { color: '#3CE42F', fontSize: 11, fontWeight: '700', letterSpacing: 0.5 },
  indicesScroll: { paddingRight: 4 },
  indicesLoader: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    paddingVertical: 20,
  },
  indicesLoaderText: { color: C.textMuted, fontSize: 13 },
  errorBox: {
    backgroundColor: 'rgba(248,81,73,0.08)',
    borderRadius: 10, borderWidth: 1,
    borderColor: 'rgba(248,81,73,0.2)',
    padding: 14, alignItems: 'center',
  },
  errorText: { color: '#F85149', fontSize: 13, fontWeight: '600' },
  retryText: { color: C.textMuted, fontSize: 12, marginTop: 4 },
  delayedText: {
    color: C.textMuted, fontSize: 11,
    marginTop: 8, letterSpacing: 0.3,
  },

  /* Glass Card */
  glassCard: {
    marginTop: 16,
    backgroundColor: C.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.border,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', padding: 14,
  },
  cardTitle: { color: C.white, fontSize: 16, fontWeight: '700' },
  cardSubtitle: { color: C.textMuted, fontSize: 13, marginTop: 2 },
  liveBadge: {
    backgroundColor: 'rgba(60,228,47,0.1)',
    borderWidth: 1, borderColor: 'rgba(60,228,47,0.2)',
    borderRadius: 4, paddingHorizontal: 8, paddingVertical: 4,
  },
  liveBadgeText: { color: C.green, fontSize: 10, fontWeight: '700', letterSpacing: 0.5 },

  /* Chart */
  chartImgWrap: { position: 'relative' },
  chartImg: { width: '100%', height: 200 },
  chartOverlay: {
    position: 'absolute', bottom: 0, left: 0, right: 0, height: 100,
    backgroundColor: 'transparent',
    // gradient simulation via a semi-transparent dark layer at bottom
    backgroundImage: undefined,
  },
  levelsRow: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', justifyContent: 'space-between',
    padding: 14,
    backgroundColor: 'rgba(26,28,46,0.75)',
  },
  levelLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 11, marginBottom: 2 },
  levelValue: { fontSize: 18, fontWeight: '700' },

  /* Video */
  videoWrap: { position: 'relative' },
  videoThumb: { width: '100%', height: 180 },
  playOverlay: {
    position: 'absolute', inset: 0, top: 0, left: 0, right: 0, bottom: 0,
    justifyContent: 'center', alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  playBtn: {
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: C.white,
    justifyContent: 'center', alignItems: 'center',
  },
  playIcon: { fontSize: 22, color: '#2D2F42', marginLeft: 4 },
  replayBadge: {
    position: 'absolute', bottom: 8, left: 8,
    backgroundColor: C.redBg,
    borderRadius: 4, paddingHorizontal: 8, paddingVertical: 3,
  },
  replayBadgeText: { color: C.white, fontSize: 10, fontWeight: '700' },
  videoMeta: { padding: 14 },
  videoTitle: { color: C.textPrimary, fontSize: 14, fontWeight: '600' },
  videoMetaText: { color: C.textMuted, fontSize: 12, marginTop: 4 },

  /* Candlestick */
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginTop: 28, marginBottom: 14,
  },
  sectionTitle: { color: C.white, fontSize: 20, fontWeight: '700' },
  viewAll: { color: C.green, fontSize: 13, fontWeight: '600' },
  candleGrid: {
    flexDirection: 'row', flexWrap: 'wrap',
    justifyContent: 'space-between', gap: 12,
  },
  candleCard: {
    backgroundColor: C.card,
    borderRadius: 12, borderWidth: 1, borderColor: C.border,
    padding: 16, alignItems: 'center',
    width: (width - 44) / 2,
  },
  candleIconCircle: {
    width: 56, height: 56, borderRadius: 28,
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 1, marginBottom: 10,
  },
  candleIcon: { fontSize: 26 },
  candleName: { color: C.white, fontSize: 14, fontWeight: '700', textAlign: 'center' },
  candleType: { fontSize: 12, marginTop: 4, textAlign: 'center' },

  /* Image Viewer */
  imgOverlay: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' },
  closeBtn: {
    position: 'absolute', top: 50, right: 20, zIndex: 10,
    backgroundColor: C.surface, paddingHorizontal: 14,
    paddingVertical: 8, borderRadius: 8,
  },
  closeBtnText: { color: C.white, fontWeight: '600' },
  fullImage: { width, height: 400 },
});
