import React from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import RingkasanScreen from './src/screens/RingkasanScreen';
import PertemuanScreen from './src/screens/PertemuanScreen';
import JadwalScreen from './src/screens/JadwalScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor="#2C3E50" translucent={false} />
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#3498DB',
          tabBarInactiveTintColor: '#95A5A6',
          tabBarStyle: {
            backgroundColor: '#ffffff',
            borderTopWidth: 1,
            borderTopColor: '#ECEFF1',
            paddingBottom: 6,
            paddingTop: 8,
            height: 60,
            elevation: 8,
            shadowColor: '#000000',
            shadowOffset: { width: 0, height: -3 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
            marginTop: 2,
            marginBottom: 2,
          },
        }}
      >
        <Tab.Screen
          name="Ringkasan"
          component={RingkasanScreen}
          options={{
            tabBarLabel: 'Ringkasan',
            tabBarIcon: ({ focused }) => (
              <Text style={{ fontSize: 24 }}>📚</Text>
            ),
          }}
        />
        <Tab.Screen
          name="Pertemuan"
          component={PertemuanScreen}
          options={{
            tabBarLabel: 'Pertemuan',
            tabBarIcon: ({ focused }) => (
              <Text style={{ fontSize: 24 }}>📖</Text>
            ),
          }}
        />
        <Tab.Screen
          name="Jadwal"
          component={JadwalScreen}
          options={{
            tabBarLabel: 'Jadwal',
            tabBarIcon: ({ focused }) => (
              <Text style={{ fontSize: 24 }}>🗓️</Text>
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}