import React from 'react';
import { View, Text, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { calendarColors } from '@/constants/theme';

export interface AvatarProps {
  name?: string;
  fallback?: string;
  src?: string | null;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  style?: StyleProp<ViewStyle>;
}

const sizeMap = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 48,
  xl: 64,
};

const fontSizeMap = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 18,
  xl: 24,
};

function getInitials(text: string): string {
  return text
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

function getColorFromName(name: string): string {
  const colorKeys = Object.keys(calendarColors) as (keyof typeof calendarColors)[];
  const index = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return calendarColors[colorKeys[index % colorKeys.length]];
}

export function Avatar({ name = '?', fallback, size = 'md', style }: AvatarProps) {
  const dimension = sizeMap[size];
  const textSize = fontSizeMap[size];
  const displayText = fallback || (name ? getInitials(name) : '?');
  const bgColor = getColorFromName(name || displayText);

  return (
    <View
      style={[
        styles.container,
        {
          width: dimension,
          height: dimension,
          borderRadius: dimension / 2,
          backgroundColor: bgColor,
        },
        style,
      ]}
    >
      <Text style={[styles.text, { fontSize: textSize }]}>
        {displayText}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
