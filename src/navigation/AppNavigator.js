import React from 'react';
import { Text, View, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import LevelsScreen from '../screens/LevelsScreen';
import CourseScreen from '../screens/CourseScreen';
import ProfileScreen from '../screens/ProfileScreen';
import CandlestickDetailScreen from '../screens/CandlestickDetailScreen';
import { Colors } from '../theme/colors';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const TABS = [
  { name: 'Home',    icon: '🏠', label: 'HOME' },
  { name: 'Levels',  icon: '📉', label: 'LEVELS' },
  { name: 'Course',  icon: '🎓', label: 'COURSE' },
  { name: 'Profile', icon: '👤', label: 'PROFILE' },
];

function CustomTabBar({ state, descriptors, navigation }) {
  const insets = useSafeAreaInsets();
  const bottomPad = insets.bottom > 0 ? insets.bottom : 12;
  return (
    <View style={[tabStyles.bar, { paddingBottom: bottomPad }]}>
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const tab = TABS.find(t => t.name === route.name);
        return (
          <TouchableOpacity
            key={route.key}
            style={[tabStyles.tabItem, focused && tabStyles.tabItemActive]}
            onPress={() => navigation.navigate(route.name)}
            activeOpacity={0.7}>
            <Text style={[tabStyles.tabIcon, { opacity: focused ? 1 : 0.45 }]}>{tab.icon}</Text>
            <Text style={[tabStyles.tabLabel, focused ? tabStyles.tabLabelActive : tabStyles.tabLabelInactive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const tabStyles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingTop: 10,
    backgroundColor: 'rgba(26,28,46,0.95)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 20,
  },
  tabItem: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    paddingVertical: 12, borderRadius: 10,
  },
  tabItemActive: {
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  tabIcon: { fontSize: 22 },
  tabLabel: { fontSize: 9, fontWeight: '600', marginTop: 4, letterSpacing: 0.8 },
  tabLabelActive: { color: '#FFFFFF' },
  tabLabelInactive: { color: '#64748B' },
});

function HomeTabs() {
  return (
    <Tab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Levels" component={LevelsScreen} />
      <Tab.Screen name="Course" component={CourseScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator({ navigationRef }) {
  return (
    <SafeAreaProvider>
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: Colors.surface },
          headerTintColor: Colors.textPrimary,
          headerTitleStyle: { fontWeight: '700' },
        }}>
        <Stack.Screen name="Main" component={HomeTabs} options={{ headerShown: false }} />
        <Stack.Screen
          name="CandlestickDetail"
          component={CandlestickDetailScreen}
          options={({ route }) => ({ title: route.params?.pattern?.name || 'Pattern Detail' })}
        />
      </Stack.Navigator>
    </NavigationContainer>
    </SafeAreaProvider>
  );
}
