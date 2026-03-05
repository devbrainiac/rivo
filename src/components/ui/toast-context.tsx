import React, {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { typography } from '@/lib/typography-helpers';

import type { ToastShowParams, ToastType } from './toast';

const TOP_VALUE = 60;

const SUCCESS_BG = require('../../../assets/images/success.png');
const SUCCESS_ICON = require('../../../assets/images/verification.png');
const ERROR_BG = require('../../../assets/images/error.png');
const ERROR_ICON = require('../../../assets/images/info_image.png');

/* -------------------------------------------------------------------------- */
/*                                   TYPES                                    */
/* -------------------------------------------------------------------------- */

export interface ToastContextValue {
  show: (params: ToastShowParams) => void;
  success: (text: string, title?: string, duration?: number) => void;
  error: (text: string, title?: string, duration?: number) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

/* -------------------------------------------------------------------------- */
/*                                    HOOK                                    */
/* -------------------------------------------------------------------------- */

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return ctx;
}

/* -------------------------------------------------------------------------- */
/*                                 PROVIDER                                   */
/* -------------------------------------------------------------------------- */

const ToastProviderInner = forwardRef<{ show: (p: ToastShowParams) => void }>(
  function ToastProviderInner(_, ref) {
    const toastTopAnimation = useSharedValue(-200);
    const context = useSharedValue(0);
    const [showing, setShowing] = useState(false);
    const [toastType, setToastType] = useState<ToastType>('success');
    const [toastTitle, setToastTitle] = useState<string | undefined>();
    const [toastText, setToastText] = useState('');
    const [toastDuration, setToastDuration] = useState(4000);

    const show = useCallback(
      ({ type, title, text, duration = 4000 }: ToastShowParams) => {
        setShowing(true);
        setToastType(type);
        setToastTitle(title);
        setToastText(text);
        setToastDuration(duration);
        toastTopAnimation.value = withSequence(
          withTiming(TOP_VALUE, { duration: 300 }),
          withDelay(
            duration,
            withTiming(-200, { duration: 300 }, (finished) => {
              if (finished) {
                runOnJS(setShowing)(false);
              }
            })
          )
        );
      },
      [toastTopAnimation]
    );

    useImperativeHandle(ref, () => ({ show }), [show]);

    const animatedTopStyles = useAnimatedStyle(() => ({
      top: toastTopAnimation.value,
    }));

    const pan = Gesture.Pan()
      .onBegin(() => {
        context.value = toastTopAnimation.value;
      })
      .onUpdate((event) => {
        if (event.translationY < 100) {
          toastTopAnimation.value = withSpring(
            context.value + event.translationY,
            { damping: 600, stiffness: 100 }
          );
        }
      })
      .onEnd((event) => {
        if (event.translationY < 0) {
          toastTopAnimation.value = withTiming(
            -200,
            { duration: 300 },
            (finished) => {
              if (finished) runOnJS(setShowing)(false);
            }
          );
        } else if (event.translationY > 0) {
          toastTopAnimation.value = withSequence(
            withTiming(TOP_VALUE),
            withDelay(
              toastDuration,
              withTiming(-200, { duration: 300 }, (finished) => {
                if (finished) runOnJS(setShowing)(false);
              })
            )
          );
        }
      });

    const isSuccess = toastType === 'success';
    const backgroundSource = isSuccess ? SUCCESS_BG : ERROR_BG;
    const iconSource = isSuccess ? SUCCESS_ICON : ERROR_ICON;

    return (
      <>
        {showing && (
          <GestureDetector gesture={pan}>
            <Animated.View
              style={[styles.wrapper, animatedTopStyles]}
              pointerEvents="box-none"
            >
              <ImageBackground
                source={backgroundSource}
                style={styles.toastContainer}
                imageStyle={styles.backgroundImage}
                resizeMode="cover"
              >
                <Image
                  source={iconSource}
                  style={styles.toastIcon}
                  resizeMode="contain"
                />
                <View style={styles.content}>
                  {toastTitle ? (
                    <Text
                      style={[
                        typography.labelSmallSemiBold,
                        isSuccess ? styles.successTitle : styles.errorTitle,
                      ]}
                      numberOfLines={1}
                    >
                      {toastTitle}
                    </Text>
                  ) : null}
                  <Text
                    style={[typography.bodySmallRegular, styles.messageText]}
                    numberOfLines={3}
                  >
                    {toastText}
                  </Text>
                </View>
              </ImageBackground>
            </Animated.View>
          </GestureDetector>
        )}
      </>
    );
  }
);

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 20,
    right: 20,
    zIndex: 9999,
    alignItems: 'stretch',
  },
  toastContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    overflow: 'hidden',
  },
  backgroundImage: {
    borderRadius: 16,
  },
  toastIcon: {
    width: 34,
    height: 34,
    marginRight: 12,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    minWidth: 0,
    paddingRight: 8,
  },
  successTitle: {
    color: '#008080',
    marginBottom: 2,
  },
  errorTitle: {
    color: '#d9100a',
    marginBottom: 2,
  },
  messageText: {
    color: '#6B7280',
    fontSize: 12,
    lineHeight: 16,
  },
});

/* -------------------------------------------------------------------------- */
/*                         ToastProvider (wrapper)                             */
/* -------------------------------------------------------------------------- */

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const toastRef = useRef<{ show: (p: ToastShowParams) => void }>(null);

  const show = useCallback((params: ToastShowParams) => {
    toastRef.current?.show(params);
  }, []);

  const success = useCallback(
    (text: string, title?: string, duration?: number) => {
      show({ type: 'success', text, title, duration });
    },
    [show]
  );

  const error = useCallback(
    (text: string, title?: string, duration?: number) => {
      show({ type: 'error', text, title, duration });
    },
    [show]
  );

  const value: ToastContextValue = {
    show,
    success,
    error,
  };

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastProviderInner ref={toastRef} />
    </ToastContext.Provider>
  );
}
