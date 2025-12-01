// ============================================================================
// Maple Mobile - Onboarding Slider Component
// 온보딩 슬라이더 (3장 + 애니메이션)
// ============================================================================

import React, { useRef, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  FlatList,
  Animated,
  TouchableOpacity,
  ViewToken,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';

const { width, height } = Dimensions.get('window');

// ============================================================================
// Onboarding Data
// ============================================================================

interface OnboardingItem {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  gradient: readonly [string, string];
  highlights: string[];
}

const ONBOARDING_DATA: OnboardingItem[] = [
  {
    id: '1',
    icon: '🍁',
    title: '아이돌 스케줄',
    subtitle: '한 번에 관리',
    description: '좋아하는 아이돌의 모든 일정을\n한 곳에서 확인하세요',
    gradient: ['#FEF7F3', '#FFE8DC'] as const,
    highlights: ['콘서트', '팬미팅', '방송', '컴백'],
  },
  {
    id: '2',
    icon: '💜',
    title: '캘린더 구독',
    subtitle: '팬덤과 함께',
    description: '공식 캘린더를 구독하고\n팬들과 일정을 공유하세요',
    gradient: ['#F5F0FF', '#E8DFFF'] as const,
    highlights: ['구독', '공유', '초대코드', '팬덤'],
  },
  {
    id: '3',
    icon: '✨',
    title: 'AI가 자동으로',
    subtitle: '일정 인식',
    description: '텍스트나 음성으로 말하면\nAI가 일정을 자동 등록해요',
    gradient: ['#FFF8E8', '#FFEFD5'] as const,
    highlights: ['음성입력', '자동분류', '중요도분석', 'D-Day'],
  },
];

// ============================================================================
// Animated Slide Component
// ============================================================================

interface SlideProps {
  item: OnboardingItem;
  index: number;
  scrollX: Animated.Value;
}

const Slide: React.FC<SlideProps> = ({ item, index, scrollX }) => {
  const inputRange = [(index - 1) * width, index * width, (index + 1) * width];

  const scale = scrollX.interpolate({
    inputRange,
    outputRange: [0.8, 1, 0.8],
    extrapolate: 'clamp',
  });

  const opacity = scrollX.interpolate({
    inputRange,
    outputRange: [0.5, 1, 0.5],
    extrapolate: 'clamp',
  });

  const translateY = scrollX.interpolate({
    inputRange,
    outputRange: [50, 0, 50],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.slide}>
      <LinearGradient
        colors={item.gradient}
        style={styles.gradientBackground}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      <Animated.View
        style={[
          styles.content,
          {
            opacity,
            transform: [{ scale }, { translateY }],
          },
        ]}
      >
        {/* Main Icon */}
        <View style={styles.iconContainer}>
          <Text style={styles.mainIcon}>{item.icon}</Text>
        </View>

        {/* Title */}
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>{item.subtitle}</Text>

        {/* Description */}
        <Text style={styles.description}>{item.description}</Text>

        {/* Highlight Tags */}
        <View style={styles.highlightsContainer}>
          {item.highlights.map((tag, idx) => (
            <Animated.View
              key={tag}
              style={[
                styles.highlightTag,
                {
                  opacity: scrollX.interpolate({
                    inputRange,
                    outputRange: [0, 1, 0],
                    extrapolate: 'clamp',
                  }),
                  transform: [
                    {
                      translateX: scrollX.interpolate({
                        inputRange,
                        outputRange: [30 * (idx + 1), 0, -30 * (idx + 1)],
                        extrapolate: 'clamp',
                      }),
                    },
                  ],
                },
              ]}
            >
              <Text style={styles.highlightText}>{tag}</Text>
            </Animated.View>
          ))}
        </View>
      </Animated.View>
    </View>
  );
};

// ============================================================================
// Pagination Dots
// ============================================================================

interface PaginationProps {
  data: OnboardingItem[];
  scrollX: Animated.Value;
}

const Pagination: React.FC<PaginationProps> = ({ data, scrollX }) => {
  return (
    <View style={styles.paginationContainer}>
      {data.map((_, index) => {
        const inputRange = [(index - 1) * width, index * width, (index + 1) * width];

        const dotWidth = scrollX.interpolate({
          inputRange,
          outputRange: [8, 24, 8],
          extrapolate: 'clamp',
        });

        const dotOpacity = scrollX.interpolate({
          inputRange,
          outputRange: [0.4, 1, 0.4],
          extrapolate: 'clamp',
        });

        const backgroundColor = scrollX.interpolate({
          inputRange,
          outputRange: ['#D4C4B8', '#D97757', '#D4C4B8'],
          extrapolate: 'clamp',
        });

        return (
          <Animated.View
            key={index}
            style={[
              styles.dot,
              {
                width: dotWidth,
                opacity: dotOpacity,
                backgroundColor,
              },
            ]}
          />
        );
      })}
    </View>
  );
};

// ============================================================================
// Main Component
// ============================================================================

export function OnboardingSlider() {
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const viewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        setCurrentIndex(viewableItems[0].index);
      }
    },
    []
  );

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const handleNext = () => {
    if (currentIndex < ONBOARDING_DATA.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      handleGetStarted();
    }
  };

  const handleSkip = () => {
    router.replace('/auth/login');
  };

  const handleGetStarted = () => {
    router.replace('/auth/login');
  };

  const isLastSlide = currentIndex === ONBOARDING_DATA.length - 1;

  return (
    <View style={styles.container}>
      {/* Skip Button */}
      {!isLastSlide && (
        <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
          <Text style={styles.skipText}>건너뛰기</Text>
        </TouchableOpacity>
      )}

      {/* Slides */}
      <FlatList
        ref={flatListRef}
        data={ONBOARDING_DATA}
        renderItem={({ item, index }) => (
          <Slide item={item} index={index} scrollX={scrollX} />
        )}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        onViewableItemsChanged={viewableItemsChanged}
        viewabilityConfig={viewConfig}
        scrollEventThrottle={16}
      />

      {/* Bottom Section */}
      <View style={styles.bottomSection}>
        {/* Pagination */}
        <Pagination data={ONBOARDING_DATA} scrollX={scrollX} />

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          {isLastSlide ? (
            <TouchableOpacity
              style={styles.getStartedButton}
              onPress={handleGetStarted}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#D97757', '#CD6344']}
                style={styles.buttonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.getStartedText}>시작하기</Text>
                <Text style={styles.buttonIcon}>🚀</Text>
              </LinearGradient>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.nextButton}
              onPress={handleNext}
              activeOpacity={0.8}
            >
              <Text style={styles.nextText}>다음</Text>
              <Text style={styles.nextIcon}>→</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}

// ============================================================================
// Styles
// ============================================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFBF8',
  },
  skipButton: {
    position: 'absolute',
    top: 60,
    right: 24,
    zIndex: 10,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  skipText: {
    fontSize: 15,
    color: '#8B7355',
    fontWeight: '500',
  },
  slide: {
    width,
    height: height * 0.75,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradientBackground: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
    shadowColor: '#D97757',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 8,
  },
  mainIcon: {
    fontSize: 56,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#2D1B14',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#D97757',
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  description: {
    fontSize: 16,
    color: '#6B5C4C',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  highlightsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
  },
  highlightTag: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: 'rgba(217, 119, 87, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(217, 119, 87, 0.2)',
  },
  highlightText: {
    fontSize: 14,
    color: '#D97757',
    fontWeight: '600',
  },
  bottomSection: {
    flex: 1,
    justifyContent: 'space-between',
    paddingBottom: 50,
    paddingHorizontal: 24,
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 24,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  buttonContainer: {
    alignItems: 'center',
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(217, 119, 87, 0.1)',
    gap: 8,
  },
  nextText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#D97757',
  },
  nextIcon: {
    fontSize: 18,
    color: '#D97757',
  },
  getStartedButton: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#D97757',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 10,
  },
  getStartedText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  buttonIcon: {
    fontSize: 18,
  },
});

export default OnboardingSlider;
