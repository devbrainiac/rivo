import * as React from 'react';
import type { SvgProps } from 'react-native-svg';
import Svg, { Path } from 'react-native-svg';

interface TransactionsIconProps extends SvgProps {
  focused?: boolean;
  backgroundColor?: string;
}

export function Transactions({
  color = '#000',
  focused = false,
  backgroundColor,
  ...props
}: TransactionsIconProps) {
  // When active, hide detail parts by using background color
  const secondaryFill = focused ? (backgroundColor ?? color) : color;

  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" {...props}>
      {/* Main shape: document body - faded when inactive, solid when active */}
      <Path
        fill={color}
        opacity={focused ? 1 : 0.5}
        d="M7.245 2h9.51c1.159 0 1.738 0 2.206.163a3.05 3.05 0 0 1 1.881 1.936C21 4.581 21 5.177 21 6.37v14.004c0 .858-.985 1.314-1.608.744a.946.946 0 0 0-1.284 0l-.483.442a1.657 1.657 0 0 1-2.25 0a1.657 1.657 0 0 0-2.25 0a1.657 1.657 0 0 1-2.25 0a1.657 1.657 0 0 0-2.25 0a1.657 1.657 0 0 1-2.25 0l-.483-.442a.946.946 0 0 0-1.284 0c-.623.57-1.608.114-1.608-.744V6.37c0-1.193 0-1.79.158-2.27c.3-.913.995-1.629 1.881-1.937C5.507 2 6.086 2 7.245 2"
      />
      {/* Detail: lines - visible when inactive, hidden when active */}
      <Path
        fill={secondaryFill}
        d="M7 6.75a.75.75 0 0 0 0 1.5h.5a.75.75 0 0 0 0-1.5zm3.5 0a.75.75 0 0 0 0 1.5H17a.75.75 0 0 0 0-1.5zM7 10.25a.75.75 0 0 0 0 1.5h.5a.75.75 0 0 0 0-1.5zm3.5 0a.75.75 0 0 0 0 1.5H17a.75.75 0 0 0 0-1.5zM7 13.75a.75.75 0 0 0 0 1.5h.5a.75.75 0 0 0 0-1.5zm3.5 0a.75.75 0 0 0 0 1.5H17a.75.75 0 0 0 0-1.5z"
      />
    </Svg>
  );
}
