import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useColorScheme } from '@/hooks/use-color-scheme';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 1000 * 60 * 2, // 2 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes (formerly cacheTime)
    },
  },
});

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

// ============================================================================
// Storage Keys
// ============================================================================

const STORAGE_KEYS = {
  HAS_SEEN_ONBOARDING: '@maple:hasSeenOnboarding',
  AUTH_TOKEN: '@maple:authToken',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [isReady, setIsReady] = useState(false);
  const [initialRoute, setInitialRoute] = useState<string>('(tabs)');

  useEffect(() => {
    checkInitialRoute();
  }, []);

  const checkInitialRoute = async () => {
    try {
      const [hasSeenOnboarding, authToken] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.HAS_SEEN_ONBOARDING),
        AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN),
      ]);

      if (!hasSeenOnboarding) {
        setInitialRoute('onboarding');
      } else if (!authToken) {
        setInitialRoute('auth/login');
      } else {
        setInitialRoute('(tabs)');
      }
    } catch (error) {
      console.error('Failed to check initial route:', error);
    } finally {
      setIsReady(true);
    }
  };

  if (!isReady) {
    return null; // 또는 스플래시 스크린
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack initialRouteName={initialRoute}>
          {/* 온보딩 */}
          <Stack.Screen 
            name="onboarding" 
            options={{ 
              headerShown: false,
              animation: 'fade',
            }} 
          />
          
          {/* 인증 */}
          <Stack.Screen 
            name="auth" 
            options={{ 
              headerShown: false,
              animation: 'slide_from_right',
            }} 
          />
          
          {/* 메인 탭 */}
          <Stack.Screen 
            name="(tabs)" 
            options={{ 
              headerShown: false,
              animation: 'fade',
            }} 
          />
          
          {/* 모달 */}
          <Stack.Screen 
            name="modal" 
            options={{ 
              presentation: 'modal', 
              title: '일정 추가',
              headerStyle: {
                backgroundColor: colorScheme === 'dark' ? '#1a1a1a' : '#FFFFFF',
              },
            }} 
          />

          {/* 이벤트 상세 */}
          <Stack.Screen 
            name="event/[id]" 
            options={{ 
              title: '일정 상세',
              animation: 'slide_from_right',
            }} 
          />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
