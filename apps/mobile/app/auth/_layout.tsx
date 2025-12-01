// ============================================================================
// Maple Mobile - Auth Layout
// 인증 관련 화면 레이아웃
// ============================================================================

import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}
    >
      <Stack.Screen name="login" />
    </Stack>
  );
}
