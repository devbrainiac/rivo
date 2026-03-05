import * as React from 'react';
import type { SvgProps } from 'react-native-svg';
import Svg, { Circle, Path } from 'react-native-svg';

interface ProfileIconProps extends SvgProps {
  focused?: boolean;
  backgroundColor?: string;
}

export function Profile({
  color = '#000',
  focused = false,
  backgroundColor,
  ...props
}: ProfileIconProps) {
  // When active, hide detail parts by using background color
  const secondaryFill = focused ? (color ?? color) : color;

  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" {...props}>
      {/* Detail: head - visible when inactive, hidden when active */}
      <Circle cx={12} cy={6} r={4} fill={secondaryFill} />
      {/* Main shape: body - faded when inactive, solid when active */}
      <Path
        fill={color}
        opacity={focused ? 1 : 0.5}
        d="M20 17.5c0 2.485 0 4.5-8 4.5s-8-2.015-8-4.5S7.582 13 12 13s8 2.015 8 4.5"
      />
    </Svg>
  );
}
