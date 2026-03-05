import { BlurView } from 'expo-blur';
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  type StyleProp,
  StyleSheet,
  useColorScheme,
  View,
  type ViewStyle,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useAppTheme } from '@/hooks/use-app-theme';

const AnimatedView = Animated.createAnimatedComponent(View);

const RINGS = [
  {
    insetPercent: 0.4,
    borderOpacity: 1,
    bgOpacity: 0.15,
    delay: 0,
    zIndex: 99,
  },
  {
    insetPercent: 0.3,
    borderOpacity: 0.8,
    bgOpacity: 0.12,
    delay: 200,
    zIndex: 98,
  },
  {
    insetPercent: 0.2,
    borderOpacity: 0.6,
    bgOpacity: 0.09,
    delay: 400,
    zIndex: 97,
  },
  {
    insetPercent: 0.1,
    borderOpacity: 0.4,
    bgOpacity: 0.06,
    delay: 600,
    zIndex: 96,
  },
  {
    insetPercent: 0.0,
    borderOpacity: 0.2,
    bgOpacity: 0.03,
    delay: 800,
    zIndex: 95,
  },
];

type LoaderProps = {
  visible?: boolean;
  size?: number;
  duration?: number;
  logoColor?: string;
  blurIntensity?: number;
  containerStyle?: StyleProp<ViewStyle>;
  overlayStyle?: StyleProp<ViewStyle>;
};

export function Loader({
  visible = false,
  size = 250,
  duration = 2000,
  logoColor = '#8A8A8A',
  blurIntensity = 30,
  containerStyle,
  overlayStyle,
}: LoaderProps) {
  const scheme = useColorScheme();
  const { modeColors } = useAppTheme();
  const primaryColor = modeColors.primary[500]; // e.g. "#6366F1"

  const ringAnims = useRef(RINGS.map(() => new Animated.Value(0))).current;
  const logoAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!visible) return;

    const ringLoops = ringAnims.map((value, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(RINGS[index].delay),
          Animated.timing(value, {
            toValue: 1,
            duration: duration / 2,
            useNativeDriver: true,
          }),
          Animated.timing(value, {
            toValue: 0,
            duration: duration / 2,
            useNativeDriver: true,
          }),
        ])
      )
    );

    const logoLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(logoAnim, {
          toValue: 1,
          duration: duration / 2,
          useNativeDriver: true,
        }),
        Animated.timing(logoAnim, {
          toValue: 0,
          duration: duration / 2,
          useNativeDriver: true,
        }),
      ])
    );

    ringLoops.forEach((loop) => loop.start());
    logoLoop.start();

    return () => {
      ringLoops.forEach((loop) => loop.stop());
      logoLoop.stop();
      ringAnims.forEach((value) => value.setValue(0));
      logoAnim.setValue(0);
    };
  }, [duration, logoAnim, ringAnims, visible]);

  if (!visible) return null;

  // Helper: convert hex + opacity to rgba string
  const hexToRgba = (hex: string, opacity: number) => {
    const clean = hex.replace('#', '');
    const r = parseInt(clean.substring(0, 2), 16);
    const g = parseInt(clean.substring(2, 4), 16);
    const b = parseInt(clean.substring(4, 6), 16);
    return `rgba(${r},${g},${b},${opacity})`;
  };

  return (
    <View style={[styles.overlay, overlayStyle]} pointerEvents="auto">
      <BlurView
        intensity={blurIntensity}
        tint="systemThickMaterialDark"
        experimentalBlurMethod="dimezisBlurView"
        style={StyleSheet.absoluteFill}
      />

      <View
        style={[
          styles.overlayTint,
          {
            backgroundColor:
              scheme === 'dark' ? 'rgba(0,0,0,0.35)' : 'rgba(255,255,255,0.35)',
          },
        ]}
      />

      <View
        style={[
          styles.container,
          { width: size, height: size },
          containerStyle,
        ]}
      >
        {RINGS.map((ring, index) => {
          const inset = size * ring.insetPercent;
          const scale = ringAnims[index].interpolate({
            inputRange: [0, 1],
            outputRange: [1, 1.3],
          });

          return (
            <AnimatedView
              key={`ring-${ring.insetPercent}`}
              style={[
                styles.ring,
                {
                  top: inset,
                  right: inset,
                  bottom: inset,
                  left: inset,
                  zIndex: ring.zIndex,
                  borderTopColor: hexToRgba(primaryColor, ring.borderOpacity),
                  backgroundColor: hexToRgba(primaryColor, ring.bgOpacity),
                  transform: [{ scale }],
                },
              ]}
            >
              {index === 0 ? (
                <AnimatedView
                  style={[
                    styles.logoWrap,
                    {
                      opacity: logoAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.7, 1],
                      }),
                    },
                  ]}
                >
                  <Svg
                    width="100%"
                    height="100%"
                    viewBox="0 0 94 94"
                    fill="none"
                  >
                    <Path
                      fill={logoColor}
                      d="M38.0481 4.82927C38.0481 2.16214 40.018 0 42.4481 0H51.2391C53.6692 0 55.6391 2.16214 55.6391 4.82927V40.1401C55.6391 48.8912 53.2343 55.6657 48.4248 60.4636C43.6153 65.2277 36.7304 67.6098 27.7701 67.6098C18.8099 67.6098 11.925 65.2953 7.11548 60.6663C2.37183 56.0036 3.8147e-06 49.2967 3.8147e-06 40.5456V4.82927C3.8147e-06 2.16213 1.96995 0 4.4 0H13.2405C15.6705 0 17.6405 2.16214 17.6405 4.82927V39.1265C17.6405 43.7892 18.4805 47.2018 20.1605 49.3642C21.8735 51.5267 24.4759 52.6079 27.9678 52.6079C31.4596 52.6079 34.0127 51.5436 35.6268 49.4149C37.241 47.2863 38.0481 43.8399 38.0481 39.0758V4.82927Z"
                    />
                    <Path
                      fill={logoColor}
                      d="M86.9 61.8682C86.9 64.5353 84.9301 66.6975 82.5 66.6975H73.6595C71.2295 66.6975 69.2595 64.5353 69.2595 61.8682V4.82927C69.2595 2.16214 71.2295 0 73.6595 0H82.5C84.9301 0 86.9 2.16214 86.9 4.82927V61.8682Z"
                    />
                    <Path
                      fill={logoColor}
                      d="M2.86102e-06 83.2195C2.86102e-06 80.5524 1.96995 78.3902 4.4 78.3902H83.6C86.0301 78.3902 88 80.5524 88 83.2195V89.1707C88 91.8379 86.0301 94 83.6 94H4.4C1.96995 94 0 91.8379 0 89.1707L2.86102e-06 83.2195Z"
                    />
                  </Svg>
                </AnimatedView>
              ) : null}
            </AnimatedView>
          );
        })}
      </View>
    </View>
  );
}

export default Loader;

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlayTint: {
    ...StyleSheet.absoluteFillObject,
  },
  container: {
    position: 'relative',
  },
  ring: {
    position: 'absolute',
    borderRadius: 9999,
    borderTopWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
    overflow: 'hidden',
  },
  logoWrap: {
    ...StyleSheet.absoluteFillObject,
    padding: '30%',
  },
});
