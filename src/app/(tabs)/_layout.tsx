import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import type { ColorValue } from 'react-native';

import { colors } from '@/theme';

type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

const tabIcon =
  (name: IconName) =>
  ({ color, size }: { color: ColorValue; size: number }) => <MaterialCommunityIcons name={name} color={color as string} size={size} />;

// Wyłączenie niedokończonej zakładki przy cięciu: usuń jej <Tabs.Screen> i plik trasy.
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarStyle: { backgroundColor: colors.bg, borderTopColor: colors.border },
        sceneStyle: { backgroundColor: colors.bg },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Start', tabBarIcon: tabIcon('home-variant-outline') }} />
      <Tabs.Screen name="service" options={{ title: 'Serwis', tabBarIcon: tabIcon('wrench-outline') }} />
      <Tabs.Screen name="assistant" options={{ title: 'Asystent', tabBarIcon: tabIcon('chat-processing-outline') }} />
      <Tabs.Screen name="documents" options={{ title: 'Dokumenty', tabBarIcon: tabIcon('file-document-outline') }} />
    </Tabs>
  );
}
