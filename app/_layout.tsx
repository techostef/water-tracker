import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { WaterProvider } from '@/store/WaterContext';
import { LanguageProvider } from '@/store/LanguageContext';

export default function RootLayout() {
  return (
    <LanguageProvider>
    <WaterProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="rewards"
          options={{
            headerShown: true,
            title: 'Rewards & Achievements',
            presentation: 'modal',
            headerStyle: { backgroundColor: '#F0F8FF' },
            headerTintColor: '#1976D2',
          }}
        />
        <Stack.Screen
          name="custom-drinks"
          options={{
            headerShown: true,
            title: 'Manage Drinks',
            presentation: 'modal',
            headerStyle: { backgroundColor: '#F0F8FF' },
            headerTintColor: '#1976D2',
          }}
        />
      </Stack>
    </WaterProvider>
    </LanguageProvider>
  );
}
