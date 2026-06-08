import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { ThemeProviderCustom } from '@/components/context/themecontext';

import { useColorScheme } from '@/hooks/use-color-scheme';

import { PlayerProvider } from '@/components/context/playercontext';
import { FavoritesProvider } from '@/components/context/favoritescontext';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {

  const colorScheme = useColorScheme();

  return (
    <FavoritesProvider>
    <PlayerProvider>
      <ThemeProviderCustom>

      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>

        <Stack
          screenOptions={{
            headerShown:false,
          }}
        >

          <Stack.Screen name="(tabs)" />

          <Stack.Screen
            name="modal"
            options={{
              presentation:'modal',
              title:'Modal',
            }}
          />

        </Stack>

        <StatusBar style="auto" />

      </ThemeProvider>
      </ThemeProviderCustom>

    </PlayerProvider>
    </FavoritesProvider>

  );
}