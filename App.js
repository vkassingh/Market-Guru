import React, { useEffect, useRef } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import {
  registerForPushNotifications,
  scheduleDailyMarketReminder,
  addNotificationReceivedListener,
  addNotificationResponseListener,
} from './src/services/NotificationService';

export default function App() {
  const navigationRef = useRef(null);

  useEffect(() => {
    // Register device & get push token
    registerForPushNotifications();

    // Schedule daily 8 PM market reminder
    scheduleDailyMarketReminder();

    // Foreground notification received — just logs (handler shows the alert)
    const receivedSub = addNotificationReceivedListener(notification => {
      console.log('Notification received:', notification.request.content.title);
    });

    // User tapped a notification — navigate to correct screen
    const responseSub = addNotificationResponseListener(response => {
      const screen = response.notification.request.content.data?.screen;
      if (screen && navigationRef.current) {
        navigationRef.current.navigate(screen);
      }
    });

    return () => {
      receivedSub.remove();
      responseSub.remove();
    };
  }, []);

  return (
    <>
      <StatusBar style="light" backgroundColor="#0D1117" />
      <AppNavigator navigationRef={navigationRef} />
    </>
  );
}
