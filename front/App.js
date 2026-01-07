import React, { useState } from 'react';
import { View, StatusBar, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ChatScreen } from './components/ChatScreen';
import { RemindersScreen } from './components/RemindersScreen';
import { FocusDashboard } from './components/FocusDashboard';
import { FocusModeOverlay } from './components/FocusModeOverlay';
import { EmotionalSupport } from './components/EmotionalSupport';
import { ProgressInsights } from './components/ProgressInsights';
import { GoalRoadmap } from './components/GoalRoadmap';
import { ProfileScreen } from './components/ProfileScreen';
import {
  Home,
  Map,
  MessageCircle,
  TrendingUp,
  User,
  Bell,
  Heart,
  Shield,
} from 'lucide-react-native';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#0f1433',
          borderTopWidth: 0,
          elevation: 0,
          height: 70,
          paddingBottom: 10,
          paddingTop: 10,
        },
        tabBarActiveTintColor: '#5b7fff',
        tabBarInactiveTintColor: '#8d92b3',
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
        },
      }}
    >
      <Tab.Screen
        name="Focus"
        component={FocusDashboard}
        options={{
          tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Roadmap"
        component={GoalRoadmap}
        options={{
          tabBarIcon: ({ color, size }) => <Map color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Chat"
        component={ChatScreen}
        options={{
          tabBarIcon: ({ color, size }) => <MessageCircle color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Progress"
        component={ProgressInsights}
        options={{
          tabBarIcon: ({ color, size }) => <TrendingUp color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#0a0e27" />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            cardStyle: { backgroundColor: '#0a0e27' },
            animationEnabled: true,
          }}
        >
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="Main" component={MainTabs} />
          <Stack.Screen name="Reminders" component={RemindersScreen} />
          <Stack.Screen name="FocusMode" component={FocusModeOverlay} />
          <Stack.Screen name="Support" component={EmotionalSupport} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
