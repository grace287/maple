// ============================================================================
// Maple Mobile - Login Screen
// SNS 로그인 (Kakao, Google, Apple)
// ============================================================================

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Platform,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import Animated, {
  FadeInDown,
  FadeInUp,
} from 'react-native-reanimated';

// ============================================================================
// Types
// ============================================================================

type SocialProvider = 'kakao' | 'google' | 'apple';

interface SocialButtonConfig {
  provider: SocialProvider;
  label: string;
  icon: string;
  backgroundColor: string;
  textColor: string;
  borderColor?: string;
}

// ============================================================================
// Social Login Button Configs
// ============================================================================

const SOCIAL_BUTTONS: SocialButtonConfig[] = [
  {
    provider: 'kakao',
    label: '카카오로 시작하기',
    icon: '💬',
    backgroundColor: '#FEE500',
    textColor: '#191919',
  },
  {
    provider: 'google',
    label: 'Google로 시작하기',
    icon: '🔵',
    backgroundColor: '#FFFFFF',
    textColor: '#3C4043',
    borderColor: '#DADCE0',
  },
  ...(Platform.OS === 'ios'
    ? [
        {
          provider: 'apple' as SocialProvider,
          label: 'Apple로 시작하기',
          icon: '🍎',
          backgroundColor: '#000000',
          textColor: '#FFFFFF',
        },
      ]
    : []),
];

// ============================================================================
// Main Component
// ============================================================================

export default function LoginScreen() {
  const [loadingProvider, setLoadingProvider] = useState<SocialProvider | null>(null);

  const handleSocialLogin = async (provider: SocialProvider) => {
    setLoadingProvider(provider);

    try {
      // TODO: Implement actual social login logic
      // For now, simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Navigate to main app
      router.replace('/(tabs)');
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setLoadingProvider(null);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#FEF7F3', '#FFF9F5', '#FFFBF8']}
        style={styles.gradient}
      >
        {/* Logo Section */}
        <Animated.View
          entering={FadeInDown.delay(200).duration(600)}
          style={styles.logoSection}
        >
          <View style={styles.logoContainer}>
            <Text style={styles.logoEmoji}>🍁</Text>
          </View>
          <Text style={styles.logoText}>Maple</Text>
          <Text style={styles.tagline}>아이돌 스케줄의 모든 것</Text>
        </Animated.View>

        {/* Features Preview */}
        <Animated.View
          entering={FadeInDown.delay(400).duration(600)}
          style={styles.featuresSection}
        >
          <View style={styles.featureRow}>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>📅</Text>
              <Text style={styles.featureText}>일정 구독</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>🔔</Text>
              <Text style={styles.featureText}>알림</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>💜</Text>
              <Text style={styles.featureText}>팬덤</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>✨</Text>
              <Text style={styles.featureText}>AI</Text>
            </View>
          </View>
        </Animated.View>

        {/* Login Buttons */}
        <View style={styles.loginSection}>
          <Animated.Text
            entering={FadeInUp.delay(500).duration(600)}
            style={styles.loginTitle}
          >
            3초 만에 시작하기
          </Animated.Text>

          {SOCIAL_BUTTONS.map((button, index) => (
            <Animated.View
              key={button.provider}
              entering={FadeInUp.delay(600 + index * 100).duration(500)}
            >
              <TouchableOpacity
                style={[
                  styles.socialButton,
                  {
                    backgroundColor: button.backgroundColor,
                    borderColor: button.borderColor || button.backgroundColor,
                    borderWidth: button.borderColor ? 1 : 0,
                  },
                ]}
                onPress={() => handleSocialLogin(button.provider)}
                disabled={loadingProvider !== null}
                activeOpacity={0.8}
              >
                {loadingProvider === button.provider ? (
                  <ActivityIndicator
                    size="small"
                    color={button.textColor}
                    style={styles.buttonIcon}
                  />
                ) : (
                  <Text style={styles.buttonIcon}>{button.icon}</Text>
                )}
                <Text style={[styles.buttonText, { color: button.textColor }]}>
                  {button.label}
                </Text>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>

        {/* Terms */}
        <Animated.View
          entering={FadeInUp.delay(900).duration(600)}
          style={styles.termsSection}
        >
          <Text style={styles.termsText}>
            계속 진행하면{' '}
            <Text style={styles.termsLink}>이용약관</Text>
            {' '}및{' '}
            <Text style={styles.termsLink}>개인정보 처리방침</Text>에
          </Text>
          <Text style={styles.termsText}>동의하는 것으로 간주됩니다.</Text>
        </Animated.View>

        {/* Guest Mode */}
        <Animated.View
          entering={FadeInUp.delay(1000).duration(600)}
          style={styles.guestSection}
        >
          <TouchableOpacity
            style={styles.guestButton}
            onPress={() => router.push('/explore')}
          >
            <Text style={styles.guestText}>먼저 둘러볼게요</Text>
            <Text style={styles.guestArrow}>→</Text>
          </TouchableOpacity>
        </Animated.View>
      </LinearGradient>
    </SafeAreaView>
  );
}

// ============================================================================
// Styles
// ============================================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FEF7F3',
  },
  gradient: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 32,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#D97757',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  logoEmoji: {
    fontSize: 52,
  },
  logoText: {
    fontSize: 36,
    fontWeight: '800',
    color: '#D97757',
    letterSpacing: -1,
  },
  tagline: {
    fontSize: 16,
    color: '#8B7355',
    marginTop: 4,
  },
  featuresSection: {
    marginBottom: 40,
  },
  featureRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  featureItem: {
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 16,
    minWidth: 70,
  },
  featureIcon: {
    fontSize: 24,
    marginBottom: 6,
  },
  featureText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B5C4C',
  },
  loginSection: {
    marginBottom: 24,
  },
  loginTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#8B7355',
    textAlign: 'center',
    marginBottom: 20,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  buttonIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  termsSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  termsText: {
    fontSize: 12,
    color: '#A89888',
    textAlign: 'center',
    lineHeight: 18,
  },
  termsLink: {
    color: '#D97757',
    fontWeight: '500',
  },
  guestSection: {
    alignItems: 'center',
  },
  guestButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  guestText: {
    fontSize: 14,
    color: '#8B7355',
    fontWeight: '500',
  },
  guestArrow: {
    fontSize: 14,
    color: '#8B7355',
    marginLeft: 6,
  },
});
