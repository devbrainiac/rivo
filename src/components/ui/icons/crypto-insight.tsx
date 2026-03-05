import * as React from 'react';
import type { SvgProps } from 'react-native-svg';
import Svg, { G, Path, Rect } from 'react-native-svg';

export const CryptoInsight = ({ color = '#000', ...props }: SvgProps) => {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
      <G fill="none">
        <Rect
          width={18}
          height={16}
          x={3}
          y={4}
          fill={color}
          fillOpacity={0.25}
          rx={2}
        />
        <Path
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.2}
          d="M8 10v6m4-4v4m4-8v8"
        />
      </G>
    </Svg>
  );
};
