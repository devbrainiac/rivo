import { useRouter } from 'expo-router';
import React, { useMemo, useRef } from 'react';
import {
  Dimensions,
  Image,
  StyleSheet,
  Text as RNText,
  useColorScheme,
  View,
} from 'react-native';
import Animated, {
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import {
  Button,
  colors,
  FocusAwareStatusBar,
  Icon,
  TopBanner,
} from '@/components/ui';
import { useIsFirstTime } from '@/lib/hooks';
import { typography } from '@/lib/typography-helpers';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface OnboardingStep {
  image: any;
  title: string;
  highlight: string;
}

const getOnboardingSteps = (isDark: boolean): OnboardingStep[] => [
  {
    image: require('../../assets/images/illustration.png'),
    title: 'Sell and swap your crypto at the best',
    highlight: 'market rates.',
  },
  {
    image: require('../../assets/images/illustration2.png'),
    title: 'Automatic fund transfers to your',
    highlight: 'bank account.',
  },
  {
    image: require('../../assets/images/illustration3.png'),
    title: 'Exchange your gift cards safely at',
    highlight: 'top rates.',
  },
];

export default function OnboardingScreen() {
  const [_, setIsFirstTime] = useIsFirstTime();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  const onboardingSteps = useMemo(() => getOnboardingSteps(isDark), [isDark]);

  const flatListRef = useRef<any>(null);
  const scrollX = useSharedValue(0);

  // Pre-calculate colors for animations to avoid worklet issues
  const animationColors = useMemo(
    () => ({
      active: isDark ? modeColors.secondary[500] : modeColors.primary[500],
      inactive: isDark ? 'rgba(255,255,255,0.25)' : '#ACB88B',
    }),
    [isDark, modeColors.secondary, modeColors.primary]
  );

  // Title color
  const titleColor = isDark ? '#ffffff' : modeColors.primary[500];

  // Icon color
  const iconColor = isDark ? '#ffffff' : modeColors.primary[500];

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  /** ----------------------------
   * Pagination dot component
   * ---------------------------- */
  const PaginationDot = ({ index }: { index: number }) => {
    const animatedStyle = useAnimatedStyle(() => {
      const isActive = Math.round(scrollX.value / SCREEN_WIDTH) === index;
      return {
        width: isActive ? 32 : 8,
        backgroundColor: isActive
          ? animationColors.active
          : animationColors.inactive,
      };
    });

    return <Animated.View style={[styles.dot, animatedStyle]} />;
  };

  /** ----------------------------
   * Render slide item
   * ---------------------------- */
  const renderSlide = ({ item }: { item: OnboardingStep }) => {
    return (
      <View style={[styles.slide, { width: SCREEN_WIDTH }]}>
        <View style={styles.imageWrapper}>
          <Image source={item.image} style={styles.image} />
        </View>

        <View style={styles.textContent}>
          <Animated.Text
            style={[
              typography.h2SemiBold,
              {
                color: titleColor,
                textAlign: 'center',
              },
            ]}
          >
            {item.title}{' '}
            <RNText
              style={{
                color: '#4ecad6',
              }}
            >
              {item.highlight}
            </RNText>
          </Animated.Text>
        </View>
      </View>
    );
  };

  const bannerHeight = SCREEN_HEIGHT + insets.top + insets.bottom + 50;
  const bannerBg = isDark ? '#01011f' : '#E6F4F5';

  return (
    <SafeAreaView
      style={[styles.page, { backgroundColor: bannerBg }]}
      edges={['top', 'left', 'right']}
    >
      <TopBanner height={bannerHeight} style={{ top: 0 }} />
      <FocusAwareStatusBar />

      {/* Pagination dots - moved to top */}
      <View style={styles.pagination}>
        {onboardingSteps.map((_, index) => (
          <PaginationDot key={index} index={index} />
        ))}
      </View>

      {/* Animated FlatList for slides */}
      <Animated.FlatList
        ref={flatListRef}
        data={onboardingSteps}
        renderItem={renderSlide}
        keyExtractor={(_, index) => index.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        contentContainerStyle={styles.flatListContent}
      />

      {/* Footer buttons */}
      <View style={[styles.footer, { paddingBottom: insets.bottom }]}>
        <Button
          color="primary"
          title="Get Started"
          backgroundImage={require('../../assets/images/star.png')}
          backgroundImageStyle={{
            // or use transform for positioning
            transform: [{ scale: 0.9 }],
          }}
          onPress={() => {
            setIsFirstTime(false);
            router.replace('/register');
          }}
        />
        <Button
          icon={<Icon name="double-right" size={20} color={iconColor} />}
          iconPosition="right"
          title="I already have an account"
          color="link"
          textColor={iconColor}
          onPress={() => {
            setIsFirstTime(false);
            router.replace('/login');
          }}
        />
      </View>
    </SafeAreaView>
  );
}

/** ----------------------------
 * Styles
 * ---------------------------- */
const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 10,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 6,
  },
  flatListContent: {
    flexGrow: 1,
  },
  slide: {
    flex: 1,
    paddingHorizontal: 24,
  },
  imageWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    maxHeight: SCREEN_HEIGHT * 0.45,
    marginTop: 26,
  },
  image: {
    width: SCREEN_WIDTH * 0.9,
    height: '100%',
    resizeMode: 'contain',
  },
  textContent: {
    alignItems: 'center',
    paddingHorizontal: 8,
    marginTop: 42,
    marginBottom: 24,
  },
  footer: {
    paddingHorizontal: 24,
    gap: 2,
  },
});
