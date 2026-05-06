import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Colors } from '../theme/colors';
import { DISCLAIMER_TEXT } from '../data/constants';

export default function DisclaimerModal({ visible, onAccept }) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.box}>
          <Text style={styles.title}>⚠️ Important Disclaimer</Text>
          <ScrollView style={styles.scroll}>
            <Text style={styles.body}>{DISCLAIMER_TEXT}</Text>
            <Text style={styles.extra}>
              {'\n'}By continuing, you acknowledge that:{'\n\n'}
              • This app does NOT provide financial advice{'\n'}
              • All content is strictly for educational purposes{'\n'}
              • You are solely responsible for your trading decisions{'\n'}
              • Past analysis does not guarantee future results
            </Text>
          </ScrollView>
          <TouchableOpacity style={styles.btn} onPress={onAccept}>
            <Text style={styles.btnText}>I Understand & Accept</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.88)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  box: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: Colors.gold,
    maxHeight: '80%',
    width: '100%',
  },
  title: {
    color: Colors.gold,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
  },
  scroll: { maxHeight: 300 },
  body: { color: Colors.textPrimary, fontSize: 14, lineHeight: 22 },
  extra: { color: Colors.textSecondary, fontSize: 13, lineHeight: 22 },
  btn: {
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingVertical: 14,
    marginTop: 20,
    alignItems: 'center',
  },
  btnText: { color: Colors.white, fontWeight: '700', fontSize: 15 },
});
