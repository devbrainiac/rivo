import * as React from 'react';
import type { SvgProps } from 'react-native-svg';
import Svg, { Path } from 'react-native-svg';

interface HomeIconProps extends SvgProps {
  focused?: boolean;
  backgroundColor?: string;
}

export function Home({
  color = '#000',
  focused = false,
  backgroundColor,
  ...props
}: HomeIconProps) {
  // When active, hide the detail line by using background color
  const secondaryFill = focused ? (backgroundColor ?? color) : color;

  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" {...props}>
      {/* Main shape: faded when inactive, solid when active */}
      <Path
        fill={color}
        opacity={focused ? 1 : 0.5}
        d="M13.106 22h-2.212c-3.447 0-5.17 0-6.345-1.012s-1.419-2.705-1.906-6.093l-.279-1.937c-.38-2.637-.57-3.956-.029-5.083s1.691-1.813 3.992-3.183l1.385-.825C9.8 2.622 10.846 2 12 2s2.199.622 4.288 1.867l1.385.825c2.3 1.37 3.451 2.056 3.992 3.183s.35 2.446-.03 5.083l-.278 1.937c-.487 3.388-.731 5.081-1.906 6.093S16.553 22 13.106 22"
      />
      {/* Detail line: visible when inactive, hidden when active */}
      <Path
        fill={secondaryFill}
        d="M8.25 18a.75.75 0 0 1 .75-.75h6a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75"
      />
    </Svg>
  );
}
