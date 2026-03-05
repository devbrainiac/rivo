import * as React from 'react';
import type {
  Control,
  FieldValues,
  Path,
  RegisterOptions,
} from 'react-hook-form';
import { useController } from 'react-hook-form';
import type { TextInputProps, TextStyle, ViewStyle } from 'react-native';
import {
  I18nManager,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput as NTextInput,
  useColorScheme,
  View,
} from 'react-native';

import { typography } from '@/lib';

import colors from './colors';
import { Icon, type IconName } from './icon';

// ============================================================================
// Size Constants (same for light/dark)
// ============================================================================

const SIZES = {
  inputHeight: 50,
  inputBorderRadius: 24,
  inputBorderWidth: 1,
  inputPaddingHorizontal: 16,
  labelFontSize: 16,
  labelMarginBottom: 8,
  inputFontSize: 16,
  iconSize: 20,
  iconMarginRight: 8,
  rightIconsMarginLeft: 12,
  // Textarea
  textareaMinHeight: 160,
  textareaBorderRadius: 32,
  textareaPadding: 20,
  textareaInputMinHeight: 120,
  // Country button
  countryButtonPaddingVertical: 8,
  countryButtonPaddingHorizontal: 12,
  countryButtonGap: 4,
  countryCodeFontSize: 14,
  // Error & Counter
  errorFontSize: 14,
  counterFontSize: 12,
  counterIconSize: 14,
};

// ============================================================================
// Color Hook for Dark/Light Mode
// ============================================================================

interface InputColors {
  // Background colors
  inputBackground: string;
  inputBackgroundFocused: string;
  // Border colors
  borderTransparent: string;
  borderFocused: string;
  borderError: string;
  // Text colors
  labelText: string;
  inputText: string;
  placeholder: string;
  disabledText: string;
  errorText: string;
  // Icon colors
  iconColor: string;
  // Country button
  countryButtonBg: string;
  countryButtonBorder: string;
  countryCodeText: string;
  // Counter
  counterText: string;
  // Shadow
  shadowColor: string;
}

function useInputColors(): InputColors {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  return React.useMemo(
    () => ({
      // Background colors
      inputBackground: modeColors.neutral.background.white,
      inputBackgroundFocused: modeColors.neutral.background.white,
      // Border colors
      borderTransparent: isDark
        ? 'rgba(255, 255, 255, 0.03)'
        : 'rgba(0, 0, 6, 0.06)',
      borderFocused: modeColors.primary[700],
      borderError: modeColors.error[500],
      // Text colors
      labelText: modeColors.neutral.text.muted,
      inputText: modeColors.neutral.text.muted,
      placeholder: modeColors.neutral.text.subdued,
      disabledText: modeColors.neutral.text.disable,
      errorText: modeColors.error[500],
      // Icon colors
      iconColor: modeColors.neutral.icon.subdued,
      // Country button
      countryButtonBg: modeColors.neutral.background.white,
      countryButtonBorder: isDark
        ? 'rgba(255, 255, 255, 0.03)'
        : 'rgba(0, 0, 6, 0.06)',
      countryCodeText: modeColors.neutral.text.subdued,
      // Counter
      counterText: modeColors.neutral.text.subdued,
      // Shadow
      shadowColor: isDark ? '#FFFFFF' : '#000000',
    }),
    [isDark, modeColors]
  );
}

// ============================================================================
// Types
// ============================================================================

export interface NInputProps extends Omit<TextInputProps, 'secureTextEntry'> {
  label?: string;
  disabled?: boolean;
  error?: string;
  /** Left icon name from Icon component */
  leftIcon?: IconName;
  /** Right icon name from Icon component */
  rightIcon?: IconName;
  /** Callback when right icon is pressed */
  onRightIconPress?: () => void;
  /** Custom React node to render on the right (e.g. Verify button). Overrides rightIcon when set. */
  rightElement?: React.ReactNode;
}

export interface PasswordInputProps extends NInputProps {
  /** Enable the password visibility toggle (default: true for password inputs) */
  enablePasswordToggle?: boolean;
}

export interface PhoneInputProps extends NInputProps {
  /** Country flag icon name (e.g., 'ng-flag', 'gh-flag') */
  countryFlag?: IconName;
  /** Country dial code (e.g., '+234', '+1') */
  countryCode?: string;
}

export interface TextAreaProps extends NInputProps {
  /** Maximum character limit */
  maxLength?: number;
  /** Show character counter (default: true when maxLength is set) */
  showCounter?: boolean;
}

type TRule<T extends FieldValues> =
  | Omit<
      RegisterOptions<T>,
      'disabled' | 'valueAsNumber' | 'valueAsDate' | 'setValueAs'
    >
  | undefined;

export type RuleType<T extends FieldValues> = { [name in keyof T]: TRule<T> };
export type InputControllerType<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  rules?: RuleType<T>;
};

interface ControlledInputProps<T extends FieldValues>
  extends NInputProps, InputControllerType<T> {}

interface ControlledPasswordInputProps<T extends FieldValues>
  extends PasswordInputProps, InputControllerType<T> {}

interface ControlledPhoneInputProps<T extends FieldValues>
  extends PhoneInputProps, InputControllerType<T> {}

interface ControlledTextAreaProps<T extends FieldValues>
  extends TextAreaProps, InputControllerType<T> {}

// ============================================================================
// Style Generators (dynamic based on colors)
// ============================================================================

function createStyles(inputColors: InputColors) {
  return StyleSheet.create({
    container: {
      marginBottom: 8,
    },
    label: {
      marginBottom: SIZES.labelMarginBottom,
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      height: SIZES.inputHeight,
      borderRadius: SIZES.inputBorderRadius,
      borderWidth: SIZES.inputBorderWidth,
      borderColor: inputColors.borderTransparent,
      backgroundColor: inputColors.inputBackground,
      paddingHorizontal: SIZES.inputPaddingHorizontal,
    },
    inputContainerFocused: {
      backgroundColor: inputColors.inputBackgroundFocused,
      borderColor: inputColors.borderFocused,
    },
    inputContainerError: {
      backgroundColor: inputColors.inputBackgroundFocused,
      borderColor: inputColors.borderError,
    },
    inputContainerDisabled: {
      opacity: 0.5,
    },
    input: {
      flex: 1,
      backgroundColor: 'transparent',
      padding: 0,
    },
    inputDisabled: {
      color: inputColors.disabledText,
    },
    leftIconWrapper: {
      marginRight: SIZES.iconMarginRight,
      justifyContent: 'center',
      alignItems: 'center',
    },
    rightIconsWrapper: {
      marginLeft: SIZES.rightIconsMarginLeft,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    errorText: {
      marginTop: 4,
      color: inputColors.errorText,
    },
    // Country button styles
    countryButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SIZES.countryButtonGap,
      paddingVertical: SIZES.countryButtonPaddingVertical,
      paddingHorizontal: SIZES.countryButtonPaddingHorizontal,
      backgroundColor: inputColors.countryButtonBg,
      borderWidth: SIZES.inputBorderWidth,
      borderColor: inputColors.countryButtonBorder,
      borderRadius: 50,
      marginRight: SIZES.iconMarginRight,
    },
    countryCode: {
      color: inputColors.countryCodeText,
      fontWeight: '500',
      fontSize: SIZES.countryCodeFontSize,
    },
    // Textarea styles
    textareaContainer: {
      flexDirection: 'column',
      alignItems: 'stretch',
      minHeight: SIZES.textareaMinHeight,
      borderRadius: SIZES.textareaBorderRadius,
      borderWidth: SIZES.inputBorderWidth,
      borderColor: inputColors.borderTransparent,
      backgroundColor: inputColors.inputBackground,
      padding: SIZES.textareaPadding,
    },
    textareaContainerFocused: {
      backgroundColor: inputColors.inputBackgroundFocused,
      borderColor: inputColors.borderFocused,
    },
    textareaContainerError: {
      backgroundColor: inputColors.inputBackgroundFocused,
      borderColor: inputColors.borderError,
    },
    textareaInput: {
      flex: 1,
      backgroundColor: 'transparent',
      padding: 0,
      minHeight: SIZES.textareaInputMinHeight,
      textAlignVertical: 'top',
    },
    textareaFooter: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      alignItems: 'center',
      marginTop: 8,
    },
    characterCounter: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    characterCounterText: {},
  });
}

// ============================================================================
// Helper: Get container styles based on state
// ============================================================================

function getInputContainerStyle(
  styles: ReturnType<typeof createStyles>,
  isFocused: boolean,
  hasError: boolean,
  isDisabled: boolean
): ViewStyle[] {
  const styleArray: ViewStyle[] = [styles.inputContainer];

  if (hasError) {
    styleArray.push(styles.inputContainerError);
  } else if (isFocused) {
    styleArray.push(styles.inputContainerFocused);
  }

  if (isDisabled) {
    styleArray.push(styles.inputContainerDisabled);
  }

  return styleArray;
}

function getTextareaContainerStyle(
  styles: ReturnType<typeof createStyles>,
  isFocused: boolean,
  hasError: boolean,
  isDisabled: boolean
): ViewStyle[] {
  const styleArray: ViewStyle[] = [styles.textareaContainer];

  if (hasError) {
    styleArray.push(styles.textareaContainerError);
  } else if (isFocused) {
    styleArray.push(styles.textareaContainerFocused);
  }

  if (isDisabled) {
    styleArray.push(styles.inputContainerDisabled);
  }

  return styleArray;
}

function getInputStyle(
  styles: ReturnType<typeof createStyles>,
  isDisabled: boolean
): TextStyle[] {
  const styleArray: TextStyle[] = [styles.input];

  if (isDisabled) {
    styleArray.push(styles.inputDisabled);
  }

  return styleArray;
}

// ============================================================================
// Base Input Component
// ============================================================================

export const Input = React.forwardRef<NTextInput, NInputProps>((props, ref) => {
  const {
    label,
    error,
    testID,
    leftIcon,
    rightIcon,
    onRightIconPress,
    rightElement,
    disabled = false,
    style,
    ...inputProps
  } = props;

  const inputColors = useInputColors();
  const styles = React.useMemo(() => createStyles(inputColors), [inputColors]);

  const [isFocused, setIsFocused] = React.useState(false);

  const handleBlur = React.useCallback(
    (e: any) => {
      setIsFocused(false);
      inputProps.onBlur?.(e);
    },
    [inputProps]
  );

  const handleFocus = React.useCallback(
    (e: any) => {
      setIsFocused(true);
      inputProps.onFocus?.(e);
    },
    [inputProps]
  );

  const containerStyle = getInputContainerStyle(
    styles,
    isFocused,
    Boolean(error),
    disabled
  );
  const inputStyle = getInputStyle(styles, disabled);

  return (
    <View style={styles.container}>
      {label && (
        <Text
          testID={testID ? `${testID}-label` : undefined}
          style={[
            styles.label,
            typography.labelMediumMedium,
            { color: inputColors.labelText },
          ]}
        >
          {label}
        </Text>
      )}
      <View style={containerStyle}>
        {leftIcon && (
          <View style={styles.leftIconWrapper}>
            <Icon
              name={leftIcon}
              size={SIZES.iconSize}
              color={inputColors.iconColor}
            />
          </View>
        )}
        <NTextInput
          testID={testID}
          ref={ref}
          placeholderTextColor={inputColors.placeholder}
          style={StyleSheet.flatten([
            ...inputStyle,
            typography.labelSmallRegular,
            { color: inputColors.inputText },
            { writingDirection: I18nManager.isRTL ? 'rtl' : 'ltr' },
            { textAlign: I18nManager.isRTL ? 'right' : 'left' },
            style,
          ])}
          onBlur={handleBlur}
          onFocus={handleFocus}
          editable={!disabled}
          {...inputProps}
        />
        {rightElement ??
          (rightIcon && (
            <Pressable
              style={styles.rightIconsWrapper}
              onPress={onRightIconPress}
              disabled={!onRightIconPress || disabled}
              hitSlop={8}
            >
              <Icon
                name={rightIcon}
                size={SIZES.iconSize}
                color={inputColors.iconColor}
              />
            </Pressable>
          ))}
      </View>
      {error && (
        <Text
          testID={testID ? `${testID}-error` : undefined}
          style={styles.errorText}
        >
          {error}
        </Text>
      )}
    </View>
  );
});

Input.displayName = 'Input';

// ============================================================================
// Password Input Component
// ============================================================================

export const PasswordInput = React.forwardRef<NTextInput, PasswordInputProps>(
  (props, ref) => {
    const {
      label,
      error,
      testID,
      leftIcon = 'password',
      disabled = false,
      enablePasswordToggle = true,
      style,
      ...inputProps
    } = props;

    const inputColors = useInputColors();
    const styles = React.useMemo(
      () => createStyles(inputColors),
      [inputColors]
    );

    const [isFocused, setIsFocused] = React.useState(false);
    const [isSecure, setIsSecure] = React.useState(true);

    const handleBlur = React.useCallback(
      (e: any) => {
        setIsFocused(false);
        inputProps.onBlur?.(e);
      },
      [inputProps]
    );

    const handleFocus = React.useCallback(
      (e: any) => {
        setIsFocused(true);
        inputProps.onFocus?.(e);
      },
      [inputProps]
    );

    const toggleSecure = React.useCallback(() => {
      setIsSecure((prev) => !prev);
    }, []);

    const containerStyle = getInputContainerStyle(
      styles,
      isFocused,
      Boolean(error),
      disabled
    );
    const inputStyle = getInputStyle(styles, disabled);

    return (
      <View style={styles.container}>
        {label && (
          <Text
            testID={testID ? `${testID}-label` : undefined}
            style={[
              styles.label,
              typography.labelMediumMedium,
              { color: inputColors.labelText },
            ]}
          >
            {label}
          </Text>
        )}
        <View style={containerStyle}>
          {leftIcon && (
            <View style={styles.leftIconWrapper}>
              <Icon
                name={leftIcon}
                size={SIZES.iconSize}
                color={inputColors.iconColor}
              />
            </View>
          )}
          <NTextInput
            testID={testID}
            ref={ref}
            placeholderTextColor={inputColors.placeholder}
            style={StyleSheet.flatten([
              ...inputStyle,
              typography.labelSmallRegular,
              { color: inputColors.inputText },
              { writingDirection: I18nManager.isRTL ? 'rtl' : 'ltr' },
              { textAlign: I18nManager.isRTL ? 'right' : 'left' },
              style,
            ])}
            onBlur={handleBlur}
            onFocus={handleFocus}
            editable={!disabled}
            secureTextEntry={isSecure}
            autoCapitalize="none"
            autoCorrect={false}
            {...inputProps}
          />
          {enablePasswordToggle && (
            <Pressable
              style={styles.rightIconsWrapper}
              onPress={toggleSecure}
              disabled={disabled}
              hitSlop={8}
            >
              <Icon
                name={isSecure ? 'eye-off' : 'eye-on'}
                size={SIZES.iconSize}
                color={inputColors.iconColor}
              />
            </Pressable>
          )}
        </View>
        {error && (
          <Text
            testID={testID ? `${testID}-error` : undefined}
            style={styles.errorText}
          >
            {error}
          </Text>
        )}
      </View>
    );
  }
);

PasswordInput.displayName = 'PasswordInput';

// ============================================================================
// Password Criteria Component
// ============================================================================

type CriteriaState = 'neutral' | 'valid' | 'invalid';

interface PasswordCriterion {
  label: string;
  test: (password: string) => boolean;
}

const PASSWORD_CRITERIA: PasswordCriterion[] = [
  { label: 'Minimum of 8 characters', test: (p) => p.length >= 8 },
  { label: 'At least 1 uppercase', test: (p) => /[A-Z]/.test(p) },
  { label: 'At least 1 number', test: (p) => /[0-9]/.test(p) },
  { label: 'At least 1 lowercase', test: (p) => /[a-z]/.test(p) },
];

interface CriteriaColors {
  neutralBg: string;
  neutralBorder: string;
  neutralText: string;
  validBg: string;
  validBorder: string;
  validText: string;
  invalidBg: string;
  invalidBorder: string;
  invalidText: string;
}

function useCriteriaColors(): CriteriaColors {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  return React.useMemo(
    () => ({
      // Neutral state (empty/untouched)
      neutralBg: 'transparent',
      neutralBorder: modeColors.neutral.border.hover,
      neutralText: modeColors.neutral.text.subdued,
      // Valid state (criteria met)
      validBg: modeColors.secondary[500],
      validBorder: modeColors.secondary[500],
      validText: modeColors.neutral.text.loud,
      // Invalid state (criteria not met, user has typed)
      invalidBg: modeColors.error[50],
      invalidBorder: modeColors.error[500],
      invalidText: modeColors.error[500],
    }),
    [isDark, modeColors]
  );
}

const criteriaStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
    marginBottom: 8,
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '500',
  },
});

export interface PasswordCriteriaProps {
  /** Current password value to validate */
  password: string;
  /** Whether the user has started typing (to show invalid state) */
  hasInteracted?: boolean;
  /** Custom criteria (defaults to standard password rules) */
  criteria?: PasswordCriterion[];
  testID?: string;
}

export function PasswordCriteria({
  password,
  hasInteracted = false,
  criteria = PASSWORD_CRITERIA,
  testID,
}: PasswordCriteriaProps) {
  const criteriaColors = useCriteriaColors();

  const getCriteriaState = (criterion: PasswordCriterion): CriteriaState => {
    const isMet = criterion.test(password);
    if (isMet) return 'valid';
    if (hasInteracted && password.length > 0) return 'invalid';
    return 'neutral';
  };

  const getChipStyle = (state: CriteriaState) => {
    switch (state) {
      case 'valid':
        return {
          backgroundColor: criteriaColors.validBg,
          borderColor: criteriaColors.validBorder,
        };
      case 'invalid':
        return {
          backgroundColor: criteriaColors.invalidBg,
          borderColor: criteriaColors.invalidBorder,
        };
      default:
        return {
          backgroundColor: criteriaColors.neutralBg,
          borderColor: criteriaColors.neutralBorder,
        };
    }
  };

  const getTextStyle = (state: CriteriaState) => {
    switch (state) {
      case 'valid':
        return { color: criteriaColors.validText };
      case 'invalid':
        return { color: criteriaColors.invalidText };
      default:
        return { color: criteriaColors.neutralText };
    }
  };

  return (
    <View style={criteriaStyles.container} testID={testID}>
      {criteria.map((criterion, index) => {
        const state = getCriteriaState(criterion);
        return (
          <View
            key={index}
            testID={testID ? `${testID}-chip-${index}` : undefined}
            style={[
              criteriaStyles.chip,
              getChipStyle(state),
              {
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 6,
                paddingHorizontal: 10,
                borderRadius: 12,
              },
            ]}
          >
            <Icon
              name="check-all"
              size={12}
              color={getTextStyle(state).color}
              style={{ marginRight: 6 }}
            />

            <Text style={[criteriaStyles.chipText, getTextStyle(state)]}>
              {criterion.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

// ============================================================================
// Password Input With Criteria Component
// ============================================================================

export interface PasswordInputWithCriteriaProps extends PasswordInputProps {
  /** Custom criteria (defaults to standard password rules) */
  criteria?: PasswordCriterion[];
}

export const PasswordInputWithCriteria = React.forwardRef<
  NTextInput,
  PasswordInputWithCriteriaProps
>((props, ref) => {
  const { criteria, value, onChangeText, ...passwordInputProps } = props;

  const [internalValue, setInternalValue] = React.useState(value || '');
  const [hasInteracted, setHasInteracted] = React.useState(false);

  const currentValue = value ?? internalValue;

  const handleChangeText = React.useCallback(
    (text: string) => {
      setInternalValue(text);
      setHasInteracted(true);
      onChangeText?.(text);
    },
    [onChangeText]
  );

  const handleBlur = React.useCallback(
    (e: any) => {
      setHasInteracted(true);
      passwordInputProps.onBlur?.(e);
    },
    [passwordInputProps]
  );

  return (
    <View>
      <PasswordInput
        ref={ref}
        {...passwordInputProps}
        value={currentValue}
        onChangeText={handleChangeText}
        onBlur={handleBlur}
      />
      <PasswordCriteria
        password={currentValue}
        hasInteracted={hasInteracted}
        criteria={criteria}
        testID={
          passwordInputProps.testID
            ? `${passwordInputProps.testID}-criteria`
            : undefined
        }
      />
    </View>
  );
});

PasswordInputWithCriteria.displayName = 'PasswordInputWithCriteria';

// ============================================================================
// Phone Input Component
// ============================================================================

export const PhoneInput = React.forwardRef<NTextInput, PhoneInputProps>(
  (props, ref) => {
    const {
      label,
      error,
      testID,
      countryFlag = 'ng-flag',
      countryCode = '+234',
      rightIcon,
      onRightIconPress,
      rightElement,
      disabled = false,
      style,
      ...inputProps
    } = props;

    const inputColors = useInputColors();
    const styles = React.useMemo(
      () => createStyles(inputColors),
      [inputColors]
    );

    const [isFocused, setIsFocused] = React.useState(false);

    const handleBlur = React.useCallback(
      (e: any) => {
        setIsFocused(false);
        inputProps.onBlur?.(e);
      },
      [inputProps]
    );

    const handleFocus = React.useCallback(
      (e: any) => {
        setIsFocused(true);
        inputProps.onFocus?.(e);
      },
      [inputProps]
    );

    const containerStyle = getInputContainerStyle(
      styles,
      isFocused,
      Boolean(error),
      disabled
    );
    const inputStyle = getInputStyle(styles, disabled);

    return (
      <View style={styles.container}>
        {label && (
          <Text
            testID={testID ? `${testID}-label` : undefined}
            style={[
              styles.label,
              typography.labelMediumMedium,
              { color: inputColors.labelText },
            ]}
          >
            {label}
          </Text>
        )}
        <View style={containerStyle}>
          <View style={styles.countryButton}>
            <Icon name={countryFlag} size={SIZES.iconSize} />
            <Text style={styles.countryCode}>{countryCode}</Text>
          </View>
          <NTextInput
            testID={testID}
            ref={ref}
            placeholderTextColor={inputColors.placeholder}
            style={StyleSheet.flatten([
              ...inputStyle,
              typography.labelSmallRegular,
              { color: inputColors.inputText },
              { writingDirection: I18nManager.isRTL ? 'rtl' : 'ltr' },
              { textAlign: I18nManager.isRTL ? 'right' : 'left' },
              style,
            ])}
            onBlur={handleBlur}
            onFocus={handleFocus}
            editable={!disabled}
            keyboardType="phone-pad"
            {...inputProps}
          />
          {rightElement ??
            (rightIcon && (
              <Pressable
                style={styles.rightIconsWrapper}
                onPress={onRightIconPress}
                disabled={!onRightIconPress || disabled}
                hitSlop={8}
              >
                <Icon
                  name={rightIcon}
                  size={SIZES.iconSize}
                  color={inputColors.iconColor}
                />
              </Pressable>
            ))}
        </View>
        {error && (
          <Text
            testID={testID ? `${testID}-error` : undefined}
            style={styles.errorText}
          >
            {error}
          </Text>
        )}
      </View>
    );
  }
);

PhoneInput.displayName = 'PhoneInput';

// ============================================================================
// TextArea Component
// ============================================================================

export const TextArea = React.forwardRef<NTextInput, TextAreaProps>(
  (props, ref) => {
    const {
      label,
      error,
      testID,
      maxLength,
      showCounter = Boolean(maxLength),
      disabled = false,
      value,
      onChangeText,
      style,
      ...inputProps
    } = props;

    const inputColors = useInputColors();
    const styles = React.useMemo(
      () => createStyles(inputColors),
      [inputColors]
    );

    const [isFocused, setIsFocused] = React.useState(false);
    const [internalValue, setInternalValue] = React.useState(value || '');

    const currentLength = (value ?? internalValue).length;

    const handleBlur = React.useCallback(
      (e: any) => {
        setIsFocused(false);
        inputProps.onBlur?.(e);
      },
      [inputProps]
    );

    const handleFocus = React.useCallback(
      (e: any) => {
        setIsFocused(true);
        inputProps.onFocus?.(e);
      },
      [inputProps]
    );

    const handleChangeText = React.useCallback(
      (text: string) => {
        if (maxLength && text.length > maxLength) {
          text = text.substring(0, maxLength);
        }
        setInternalValue(text);
        onChangeText?.(text);
      },
      [maxLength, onChangeText]
    );

    const containerStyle = getTextareaContainerStyle(
      styles,
      isFocused,
      Boolean(error),
      disabled
    );

    return (
      <View style={styles.container}>
        {label && (
          <Text
            testID={testID ? `${testID}-label` : undefined}
            style={[
              styles.label,
              typography.labelMediumMedium,
              { color: inputColors.labelText },
            ]}
          >
            {label}
          </Text>
        )}
        <View style={containerStyle}>
          <NTextInput
            testID={testID}
            ref={ref}
            placeholderTextColor={inputColors.placeholder}
            style={StyleSheet.flatten([
              styles.textareaInput,
              disabled && styles.inputDisabled,
              typography.labelSmallRegular,
              { color: inputColors.inputText },
              { writingDirection: I18nManager.isRTL ? 'rtl' : 'ltr' },
              { textAlign: I18nManager.isRTL ? 'right' : 'left' },
              style,
            ])}
            onBlur={handleBlur}
            onFocus={handleFocus}
            editable={!disabled}
            multiline
            textAlignVertical="top"
            value={value ?? internalValue}
            onChangeText={handleChangeText}
            maxLength={maxLength}
            {...inputProps}
          />
          {showCounter && maxLength && (
            <View style={styles.textareaFooter}>
              <View style={styles.characterCounter}>
                <Icon
                  name="textarea"
                  size={SIZES.counterIconSize}
                  color={inputColors.counterText}
                />
                <Text style={styles.characterCounterText}>
                  {currentLength}/{maxLength}
                </Text>
              </View>
            </View>
          )}
        </View>
        {error && (
          <Text
            testID={testID ? `${testID}-error` : undefined}
            style={styles.errorText}
          >
            {error}
          </Text>
        )}
      </View>
    );
  }
);

TextArea.displayName = 'TextArea';

// ============================================================================
// Controlled Components (for react-hook-form)
// ============================================================================

export function ControlledInput<T extends FieldValues>(
  props: ControlledInputProps<T>
) {
  const { name, control, rules, ...inputProps } = props;
  const { field, fieldState } = useController({ control, name, rules });

  return (
    <Input
      ref={field.ref}
      autoCapitalize="none"
      onChangeText={field.onChange}
      onBlur={field.onBlur}
      value={(field.value as string) || ''}
      {...inputProps}
      error={fieldState.error?.message}
    />
  );
}

export function ControlledPasswordInput<T extends FieldValues>(
  props: ControlledPasswordInputProps<T>
) {
  const { name, control, rules, ...inputProps } = props;
  const { field, fieldState } = useController({ control, name, rules });

  return (
    <PasswordInput
      ref={field.ref}
      onChangeText={field.onChange}
      onBlur={field.onBlur}
      value={(field.value as string) || ''}
      {...inputProps}
      error={fieldState.error?.message}
    />
  );
}

interface ControlledPasswordInputWithCriteriaProps<T extends FieldValues>
  extends PasswordInputWithCriteriaProps, InputControllerType<T> {}

export function ControlledPasswordInputWithCriteria<T extends FieldValues>(
  props: ControlledPasswordInputWithCriteriaProps<T>
) {
  const { name, control, rules, ...inputProps } = props;
  const { field, fieldState } = useController({ control, name, rules });

  return (
    <PasswordInputWithCriteria
      ref={field.ref}
      onChangeText={field.onChange}
      onBlur={field.onBlur}
      value={(field.value as string) || ''}
      {...inputProps}
      error={fieldState.error?.message}
    />
  );
}

export function ControlledPhoneInput<T extends FieldValues>(
  props: ControlledPhoneInputProps<T>
) {
  const { name, control, rules, ...inputProps } = props;
  const { field, fieldState } = useController({ control, name, rules });

  return (
    <PhoneInput
      ref={field.ref}
      onChangeText={field.onChange}
      onBlur={field.onBlur}
      value={(field.value as string) || ''}
      {...inputProps}
      error={fieldState.error?.message}
    />
  );
}

export function ControlledTextArea<T extends FieldValues>(
  props: ControlledTextAreaProps<T>
) {
  const { name, control, rules, ...inputProps } = props;
  const { field, fieldState } = useController({ control, name, rules });

  return (
    <TextArea
      ref={field.ref}
      onChangeText={field.onChange}
      onBlur={field.onBlur}
      value={(field.value as string) || ''}
      {...inputProps}
      error={fieldState.error?.message}
    />
  );
}
// ============================================================================
// OTP Input Component
// ============================================================================

const OTP_SIZES = {
  cellSize: 48,
  cellBorderRadius: 12,
  cellBorderWidth: 1.5,
  cellGap: 8,
  separatorWidth: 16,
};

interface OtpInputColors {
  cellBackground: string;
  cellBackgroundFocused: string;
  cellBorder: string;
  cellBorderFocused: string;
  cellBorderError: string;
  cellBorderFilled: string;
  cellText: string;
  separatorColor: string;
  labelText: string;
  errorText: string;
}

function useOtpInputColors(): OtpInputColors {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  return React.useMemo(
    () => ({
      cellBackground: modeColors.neutral.background.white,
      cellBackgroundFocused: modeColors.neutral.background.white,
      cellBorder: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)',
      cellBorderFocused: modeColors.accent.blue[500],
      cellBorderError: modeColors.error[500],
      cellBorderFilled: modeColors.neutral.border.hover,
      cellText: modeColors.neutral.text.muted,
      separatorColor: modeColors.neutral.text.subdued,
      labelText: modeColors.neutral.text.muted,
      errorText: modeColors.error[500],
    }),
    [isDark, modeColors]
  );
}

const otpStyles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  label: {
    marginBottom: 12,
  },
  inputWrapper: {
    position: 'relative',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cell: {
    width: OTP_SIZES.cellSize,
    height: OTP_SIZES.cellSize,
    borderRadius: OTP_SIZES.cellBorderRadius,
    borderWidth: OTP_SIZES.cellBorderWidth,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: OTP_SIZES.cellGap / 2,
  },
  cellText: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
  },
  separator: {
    width: OTP_SIZES.separatorWidth,
    height: 2,
    marginHorizontal: 4,
  },
  hiddenInput: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0,
  },
  errorText: {
    marginTop: 8,
    textAlign: 'center',
  },
});

export interface OtpInputProps {
  /** Number of OTP digits (default: 6) */
  length?: number;
  /** Current OTP value */
  value?: string;
  /** Callback when OTP changes */
  onChangeText?: (value: string) => void;
  /** Callback when all digits are filled */
  onComplete?: (value: string) => void;
  /** Label text */
  label?: string;
  /** Error message */
  error?: string;
  /** Whether to show separator after middle digits */
  showSeparator?: boolean;
  /** Position to show separator (default: middle) */
  separatorPosition?: number;
  /** Disable input */
  disabled?: boolean;
  /** Auto focus on mount */
  autoFocus?: boolean;
  /** Test ID for testing */
  testID?: string;
}

export const OtpInput = React.forwardRef<NTextInput, OtpInputProps>(
  (props, ref) => {
    const {
      length = 6,
      value = '',
      onChangeText,
      onComplete,
      label,
      error,
      showSeparator = true,
      separatorPosition,
      disabled = false,
      autoFocus = false, // Changed default from true to false
      testID,
    } = props;

    const otpColors = useOtpInputColors();
    const inputRef = React.useRef<NTextInput>(null);
    const [focusedIndex, setFocusedIndex] = React.useState<number | null>(null); // Changed to null by default

    // Calculate separator position (default: middle)
    const sepPos = separatorPosition ?? Math.floor(length / 2);

    React.useImperativeHandle(ref, () => inputRef.current as NTextInput);

    const handlePress = () => {
      inputRef.current?.focus();
    };

    const handleFocus = () => {
      setFocusedIndex(value.length < length ? value.length : length - 1);
    };

    const handleBlur = () => {
      setFocusedIndex(null);
    };

    const handleChangeText = (text: string) => {
      // Only allow digits
      const cleaned = text.replace(/[^0-9]/g, '').slice(0, length);
      onChangeText?.(cleaned);

      // Removed auto-complete call here
      // if (cleaned.length === length) {
      //   onComplete?.(cleaned);
      // }
    };

    const handleKeyPress = (e: any) => {
      if (e.nativeEvent.key === 'Backspace' && value.length > 0) {
        onChangeText?.(value.slice(0, -1));
      }
    };

    const getCellStyle = (index: number) => {
      const isFocused = focusedIndex === index;
      const isFilled = index < value.length;
      const hasError = Boolean(error);

      let borderColor = otpColors.cellBorder;
      if (hasError) {
        borderColor = otpColors.cellBorderError;
      } else if (isFocused) {
        borderColor = otpColors.cellBorderFocused;
      } else if (isFilled) {
        borderColor = otpColors.cellBorderFilled;
      }

      return {
        backgroundColor: otpColors.cellBackground,
        borderColor,
      };
    };

    const renderCells = () => {
      const cells = [];

      for (let i = 0; i < length; i++) {
        // Add separator after specified position
        if (showSeparator && i === sepPos) {
          cells.push(
            <View
              key={`separator-${i}`}
              style={[
                otpStyles.separator,
                { backgroundColor: otpColors.separatorColor },
              ]}
            />
          );
        }

        cells.push(
          <View key={i} style={[otpStyles.cell, getCellStyle(i)]}>
            <Text style={[otpStyles.cellText, { color: otpColors.cellText }]}>
              {value[i] || ''}
            </Text>
          </View>
        );
      }

      return cells;
    };

    return (
      <View style={otpStyles.container}>
        {label && (
          <Text
            testID={testID ? `${testID}-label` : undefined}
            style={[
              otpStyles.label,
              typography.labelMediumMedium,
              { color: otpColors.labelText },
            ]}
          >
            {label}
          </Text>
        )}

        <Pressable style={otpStyles.inputWrapper} onPress={handlePress}>
          <View style={otpStyles.inputRow} pointerEvents="none">
            {renderCells()}
          </View>

          <NTextInput
            ref={inputRef}
            testID={testID}
            style={otpStyles.hiddenInput}
            value={value}
            onChangeText={handleChangeText}
            onKeyPress={handleKeyPress}
            onFocus={handleFocus}
            onBlur={handleBlur}
            keyboardType="number-pad"
            autoFocus={autoFocus}
            editable={!disabled}
            caretHidden
            // SMS Autofill support
            autoComplete={
              Platform.OS === 'android' ? 'sms-otp' : 'one-time-code'
            }
            textContentType="oneTimeCode"
          />
        </Pressable>

        {error && (
          <Text
            testID={testID ? `${testID}-error` : undefined}
            style={[
              otpStyles.errorText,
              typography.labelSmallRegular,
              { color: otpColors.errorText },
            ]}
          >
            {error}
          </Text>
        )}
      </View>
    );
  }
);

OtpInput.displayName = 'OtpInput';

// ============================================================================
// Controlled OTP Input (for react-hook-form)
// ============================================================================

interface ControlledOtpInputProps<T extends FieldValues>
  extends OtpInputProps, InputControllerType<T> {}

export function ControlledOtpInput<T extends FieldValues>(
  props: ControlledOtpInputProps<T>
) {
  const { name, control, rules, ...inputProps } = props;
  const { field, fieldState } = useController({ control, name, rules });

  return (
    <OtpInput
      ref={field.ref}
      onChangeText={field.onChange}
      value={(field.value as string) || ''}
      {...inputProps}
      error={fieldState.error?.message}
    />
  );
}
