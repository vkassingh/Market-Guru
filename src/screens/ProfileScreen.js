import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Linking,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../theme/colors';
import { DISCLAIMER_TEXT } from '../data/constants';
import DisclaimerModal from '../components/DisclaimerModal';

const SOCIAL_LINKS = [
  { label: '📱 Telegram', url: 'https://t.me/yourchannel', color: '#229ED9' },
  { label: '📸 Instagram', url: 'https://instagram.com/yourhandle', color: '#E1306C' },
  { label: '▶️ YouTube', url: 'https://youtube.com/@yourchannel', color: '#FF0000' },
  { label: '✉️ Email', url: 'mailto:youremail@gmail.com', color: Colors.green },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [expandStory, setExpandStory] = useState(false);

  return (
    <View style={styles.container}>
      <DisclaimerModal visible={showDisclaimer} onAccept={() => setShowDisclaimer(false)} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: insets.bottom + 90 }}>
        {/* Profile Banner */}
        <View style={styles.profileBanner}>
          <View style={styles.avatar}>
            <Text style={styles.avatarEmoji}>👨‍💼</Text>
          </View>
          <Text style={styles.name}>Market Guru</Text>
          <Text style={styles.tagline}>Trader • Educator • Chart Analyst</Text>
          <View style={styles.notSebiTag}>
            <Text style={styles.notSebiText}>⚠️ NOT SEBI REGISTERED</Text>
          </View>
        </View>

        {/* About Me */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About Me</Text>
          <View style={styles.card}>
            <Text style={styles.cardText}>
              I am a passionate retail trader and educator dedicated to helping everyday people
              understand the language of financial markets.{'\n\n'}
              My mission is to simplify candlestick patterns, support/resistance, and market
              psychology so anyone can read charts with confidence.{'\n\n'}
              <Text style={styles.highlight}>
                ⚠️ I do not provide financial advice. All content is strictly for educational purposes.
              </Text>
            </Text>
          </View>
        </View>

        {/* My Struggle Story */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Struggle Story</Text>
          <View style={styles.card}>
            <Text style={styles.cardText}>
              Like many of you, I started trading without any proper knowledge. I lost money,
              felt frustrated, and almost gave up.{' '}
              {!expandStory && (
                <Text style={styles.readMore} onPress={() => setExpandStory(true)}>
                  Read more...
                </Text>
              )}
            </Text>
            {expandStory && (
              <Text style={styles.cardText}>
                {'\n'}After years of learning from my mistakes, studying charts every single day,
                and understanding market psychology — I finally found consistency.{'\n\n'}
                I created this app because I wish someone had taught me these things when I started.
                My goal is to save you from the painful lessons I had to learn the hard way.{'\n\n'}
                Remember: The market rewards patience, discipline, and knowledge — not luck.{' '}
                <Text style={styles.readMore} onPress={() => setExpandStory(false)}>
                  Show less
                </Text>
              </Text>
            )}
          </View>
        </View>

        {/* Contact Us */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Us</Text>
          <View style={styles.socialGrid}>
            {SOCIAL_LINKS.map((link, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.socialBtn, { borderColor: link.color }]}
                onPress={() => Linking.openURL(link.url)}>
                <Text style={[styles.socialBtnText, { color: link.color }]}>{link.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Legal Disclaimer */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Legal Disclaimer</Text>
          <View style={styles.disclaimerBox}>
            <Text style={styles.disclaimerText}>{DISCLAIMER_TEXT}</Text>
          </View>
          <TouchableOpacity style={styles.viewDisclaimerBtn} onPress={() => setShowDisclaimer(true)}>
            <Text style={styles.viewDisclaimerBtnText}>📋 View Full Disclaimer</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>© {new Date().getFullYear()} Market Guru • Educational Use Only</Text>
          <Text style={styles.footerText}>Not SEBI Registered</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  profileBanner: {
    backgroundColor: Colors.surface, alignItems: 'center',
    paddingVertical: 30, borderBottomWidth: 1, borderBottomColor: Colors.border,
  },
  avatar: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: Colors.card, justifyContent: 'center', alignItems: 'center',
    borderWidth: 2, borderColor: Colors.primary, marginBottom: 12,
  },
  avatarEmoji: { fontSize: 40 },
  name: { color: Colors.textPrimary, fontSize: 20, fontWeight: '800' },
  tagline: { color: Colors.textSecondary, fontSize: 13, marginTop: 4 },
  notSebiTag: {
    marginTop: 10, backgroundColor: '#2D1B00', borderRadius: 6,
    paddingHorizontal: 12, paddingVertical: 5,
    borderWidth: 1, borderColor: Colors.gold,
  },
  notSebiText: { color: Colors.gold, fontSize: 11, fontWeight: '700' },
  section: { padding: 16, paddingBottom: 0 },
  sectionTitle: { color: Colors.textPrimary, fontSize: 16, fontWeight: '700', marginBottom: 10 },
  card: {
    backgroundColor: Colors.card, borderRadius: 12,
    padding: 16, borderWidth: 1, borderColor: Colors.border,
  },
  cardText: { color: Colors.textSecondary, fontSize: 14, lineHeight: 22 },
  highlight: { color: Colors.gold, fontWeight: '600' },
  readMore: { color: Colors.primary, fontWeight: '600' },
  socialGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  socialBtn: {
    borderWidth: 1, borderRadius: 10,
    paddingHorizontal: 16, paddingVertical: 10,
    minWidth: '45%', alignItems: 'center',
  },
  socialBtnText: { fontSize: 14, fontWeight: '600' },
  disclaimerBox: {
    backgroundColor: '#1A1200', borderRadius: 10,
    padding: 14, borderLeftWidth: 3, borderLeftColor: Colors.gold,
  },
  disclaimerText: { color: Colors.gold, fontSize: 12, lineHeight: 20 },
  viewDisclaimerBtn: {
    marginTop: 10, backgroundColor: Colors.surface, borderRadius: 10,
    paddingVertical: 12, alignItems: 'center',
    borderWidth: 1, borderColor: Colors.border,
  },
  viewDisclaimerBtnText: { color: Colors.textPrimary, fontWeight: '600' },
  footer: { alignItems: 'center', padding: 24, marginTop: 10 },
  footerText: { color: Colors.textSecondary, fontSize: 12, marginBottom: 2 },
});
