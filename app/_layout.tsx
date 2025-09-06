import { Jersey10_400Regular, useFonts } from '@expo-google-fonts/jersey-10';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { MD3DarkTheme as DefaultTheme, PaperProvider } from 'react-native-paper';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';
// import MaterialBottomNav from './(tabs)/_layout';

const jerseyFontConfig = Object.fromEntries(
  [
    'displayLarge', 'displayMedium', 'displaySmall',
    'headlineLarge', 'headlineMedium', 'headlineSmall',
    'titleLarge', 'titleMedium', 'titleSmall',
    'labelLarge', 'labelMedium', 'labelSmall',
    'bodyLarge', 'bodyMedium', 'bodySmall',
  ].map(key => [key, { fontFamily: 'Jersey10_400Regular' }])
);

const theme = {
  ...DefaultTheme,
  fonts: jerseyFontConfig,
  colors: {
    ...DefaultTheme.colors,
    primary: '#B71C1C', // Red
    onPrimary: '#FFFFFF',
    primaryContainer: '#440000',
    onPrimaryContainer: '#FFCDD2',
    secondary: '#E91E63', // Pink
    onSecondary: '#FFFFFF',
    secondaryContainer: '#3B0017',
    onSecondaryContainer: '#F8BBD0',
    tertiary: '#F0F0F0', // White for contrast
    onTertiary: '#1A1A1A',
    tertiaryContainer: '#404040',
    onTertiaryContainer: '#F0F0F0',
    error: '#CF6679',
    onError: '#000000',
    errorContainer: '#93000A',
    onErrorContainer: '#FFDAD6',
    background: '#121212',
    onBackground: '#FFFFFF',
    surface: '#181818',
    onSurface: '#FFFFFF',
    surfaceVariant: '#232323',
    onSurfaceVariant: '#E0E0E0',
    outline: '#79747E',
    inverseOnSurface: '#181818',
    inverseSurface: '#F4EFF4',
    inversePrimary: '#FFB4AB',
    shadow: '#000000',
    surfaceTint: '#B71C1C',
    outlineVariant: '#49454E',
    scrim: '#000000',
  },
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [fontsLoaded] = useFonts({ Jersey10_400Regular });

  if (!fontsLoaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PaperProvider theme={theme}>
        <View style={{ flex: 1 }}>
          <Image
            source={require('../assets/back.png')}
            style={StyleSheet.absoluteFillObject}
            resizeMode="cover"
          />
          <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
            <Slot />
            <StatusBar style="light" />
          </View>
        </View>
      </PaperProvider>
    </GestureHandlerRootView>
  );
}
