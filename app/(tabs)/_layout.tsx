import { Tabs } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import BottomBar from '../../components/bottombar';
import Profile from '@/components/profile';
import { usePathname } from 'expo-router';

export default function TabLayout() {
  const pathname = usePathname();
  return (
    <View style={{ flex: 1 }}>
      <Tabs screenOptions={{
        headerShown: false,
        tabBarStyle: { display: 'none' }
      }} />
      <BottomBar />
      {pathname !== "/reproducer" && (
        <Profile />
      )}
    </View>
  );
}
