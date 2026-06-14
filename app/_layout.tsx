import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { ThemeProviderCustom } from '@/components/context/themecontext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { PlayerProvider } from '@/components/context/playercontext';
import { FavoritesProvider } from '@/components/context/favoritescontext';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <FavoritesProvider>
      <PlayerProvider>
        <ThemeProviderCustom>
          <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>

            <Stack screenOptions={{ headerShown: false, gestureEnabled: false }}>

              <Stack.Screen name="(tabs)" />
              <Stack.Screen name="search" />
              <Stack.Screen name="likes" />
              <Stack.Screen name="reproducer" />
              <Stack.Screen name="playlist" />
              <Stack.Screen name="playlistsongs" />
              <Stack.Screen name="changepassword" />
              <Stack.Screen name="createplaylist" />
              <Stack.Screen name="editnombre" />
              <Stack.Screen name="editprofile" />
              <Stack.Screen name="generos" />
              <Stack.Screen name="preferences" />
              <Stack.Screen name="register" />
              <Stack.Screen name="login" />
              <Stack.Screen name="songsbygenre" />
              <Stack.Screen name="foryou" />
              <Stack.Screen 
                name="modal"
                options={{ presentation: 'modal', title: 'Modal' }}
              />

            </Stack>

            <StatusBar style="auto" />

          </ThemeProvider>
        </ThemeProviderCustom>
      </PlayerProvider>
    </FavoritesProvider>
  );
}