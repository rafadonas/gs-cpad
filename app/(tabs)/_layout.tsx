import { FontAwesome } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#00ffff',
        tabBarInactiveTintColor: '#444',
        tabBarStyle: {
          backgroundColor: '#000',
          borderTopColor: '#333',
        },
        headerStyle: {
          backgroundColor: '#000',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontFamily: 'SpaceMono',
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color }) => <FontAwesome size={24} name="dashboard" color={color} />,
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          title: 'Update',
          tabBarIcon: ({ color }) => <FontAwesome size={24} name="edit" color={color} />,
        }}
      />
    </Tabs>
  );
}
