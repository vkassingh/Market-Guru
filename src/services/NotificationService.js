import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Controls how notifications appear when app is in foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

// ── Register for push notifications & get Expo Push Token ──
export async function registerForPushNotifications() {
  if (!Device.isDevice) {
    console.log('Push notifications only work on physical devices.');
    return null;
  }

  // Check existing permission
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  // Request if not granted
  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    console.log('Notification permission denied.');
    return null;
  }

  // Android channel setup
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('market-guru', {
      name: 'Market Guru Alerts',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#3CE42F',
      sound: 'default',
    });
  }

  // Get Expo push token
  const projectId = Constants.expoConfig?.extra?.eas?.projectId
    ?? Constants.easConfig?.projectId;

  const tokenData = await Notifications.getExpoPushTokenAsync(
    projectId ? { projectId } : undefined
  );

  const token = tokenData.data;

  // Save token locally
  await AsyncStorage.setItem('expoPushToken', token);
  console.log('Expo Push Token:', token);
  return token;
}

// ── Send a LOCAL notification immediately (for testing) ──
export async function sendLocalNotification({ title, body, data = {} }) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
      data,
      sound: 'default',
      android: { channelId: 'market-guru' },
    },
    trigger: null, // null = fire immediately
  });
}

// ── Schedule a daily market reminder ──
export async function scheduleDailyMarketReminder() {
  // Cancel existing to avoid duplicates
  await Notifications.cancelAllScheduledNotificationsAsync();

  await Notifications.scheduleNotificationAsync({
    content: {
      title: '📊 Market Guru — Daily Analysis Ready',
      body: "Tomorrow's Nifty & Bank Nifty levels are live. Tap to view!",
      sound: 'default',
      android: { channelId: 'market-guru' },
    },
    trigger: {
      hour: 20,    // 8:00 PM
      minute: 0,
      repeats: true,
    },
  });

  console.log('Daily market reminder scheduled at 8:00 PM');
}

// ── Cancel all scheduled notifications ──
export async function cancelAllNotifications() {
  await Notifications.cancelAllScheduledNotificationsAsync();
}

// ── Get saved push token ──
export async function getSavedPushToken() {
  return await AsyncStorage.getItem('expoPushToken');
}

// ── Listen for incoming notifications (foreground) ──
export function addNotificationReceivedListener(callback) {
  return Notifications.addNotificationReceivedListener(callback);
}

// ── Listen for notification tap (user opens notification) ──
export function addNotificationResponseListener(callback) {
  return Notifications.addNotificationResponseReceivedListener(callback);
}
