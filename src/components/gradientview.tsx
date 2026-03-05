import React, { memo, useState, useMemo } from 'react';
import { StyleSheet, View, type ViewStyle, type LayoutChangeEvent } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

type GradientViewProps = {
  colors: string[];
  style?: ViewStyle | ViewStyle[];
  borderRadius?: number;
  children?: React.ReactNode;
  gradientId?: string; // optional custom id
};

const GradientViewComponent = ({
  colors,
  style,
  borderRadius = 0,
  children,
  gradientId,
}: GradientViewProps) => {
  const [size, setSize] = useState({ width: 0, height: 0 });

  // Stable unique id (prevents conflicts)
  const id = useMemo(
    () => gradientId || `grad-${Math.random().toString(36).slice(2)}`,
    [gradientId]
  );

  // Memoize gradient stops
  const stops = useMemo(() => {
    const lastIndex = colors.length - 1;

    return colors.map((color, index) => (
      <Stop
        key={`${color}-${index}`}
        offset={`${(index / lastIndex) * 100}%`}
        stopColor={color}
        stopOpacity="1"
      />
    ));
  }, [colors]);

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setSize({ width, height });
  };

  return (
    <View style={style} onLayout={onLayout}>
      <Svg
        pointerEvents="none"
        style={StyleSheet.absoluteFillObject}
        width={size.width}
        height={size.height}
      >
        <Defs>
          <LinearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
            {stops}
          </LinearGradient>
        </Defs>

        <Rect
          x="0"
          y="0"
          width={size.width}
          height={size.height}
          fill={`url(#${id})`}
          rx={borderRadius}
        />
      </Svg>

      {children}
    </View>
  );
};

export const GradientView = memo(GradientViewComponent);
