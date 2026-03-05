import { cssInterop } from 'nativewind';
import Svg from 'react-native-svg';

export * from '../modals/info-modal';
export * from '../settings/menu-item';
export * from './alert-banner';
export * from './banner';
export * from './button';
export * from './checkbox';
export { default as colors } from './colors';
export * from './focus-aware-status-bar';
export * from './gd-bg';
export * from './icon';
export * from './image';
export * from './input';
export * from './list';
export * from './loader';
export * from './modal';
export * from './numeric-keypad';
export * from './page-bg';
export * from './progress-bar';
export * from './search-bar';
export * from './select';
export * from './success-modal';
export * from './switch';
export * from './tab-bar';
export * from './text';
export type { ToastRef, ToastShowParams, ToastType } from './toast';
export { default as Toast } from './toast';
export * from './utils';

// export base components from react-native
export {
  ActivityIndicator,
  Pressable,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
// Note: Import SafeAreaView directly from 'react-native-safe-area-context' where needed
// Re-exporting it here causes issues with NativeWind's CSS interop

//Apply cssInterop to Svg to resolve className string into style
cssInterop(Svg, {
  className: {
    target: 'style',
  },
});
