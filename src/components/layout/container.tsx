import React from 'react';
import {
  ScrollView,
  type ScrollViewProps,
  useColorScheme,
  View,
  type ViewProps,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '../ui';

export interface ScreenContainerProps extends ViewProps {
  children: React.ReactNode;
  scrollable?: boolean;
  safeArea?: boolean;
  edges?: ('top' | 'right' | 'bottom' | 'left')[];
  scrollViewProps?: ScrollViewProps;
  backgroundColor?: string;
}

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  scrollable = false,
  safeArea = true,
  edges = ['top', 'right', 'bottom', 'left'],
  scrollViewProps,
  backgroundColor,
  style,
  ...props
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  const bg = backgroundColor ?? modeColors.neutral.background.white;

  const Content = scrollable ? (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      {...scrollViewProps}
    >
      {children}
    </ScrollView>
  ) : (
    children
  );

  const Wrapper = safeArea ? SafeAreaView : View;

  return (
    <Wrapper
      edges={safeArea ? edges : undefined}
      style={[{ flex: 1, backgroundColor: bg }, style]}
      {...props}
    >
      {Content}
    </Wrapper>
  );
};

export default ScreenContainer;
