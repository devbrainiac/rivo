import React from 'react';
import { Pressable, StyleSheet, useColorScheme, View } from 'react-native';

import { colors, Icon, Text } from '@/components/ui';
import { typography } from '@/lib';

interface NumericKeypadProps {
  onNumberPress: (number: string) => void;
  onDeletePress: () => void;
  disabled?: boolean;
}

export function NumericKeypad({
  onNumberPress,
  onDeletePress,
  disabled = false,
}: NumericKeypadProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  const handleNumberPress = (number: string) => {
    if (!disabled) {
      onNumberPress(number);
    }
  };

  const handleDeletePress = () => {
    if (!disabled) {
      onDeletePress();
    }
  };

  const keypadButtonStyle = [
    styles.keypadButton,
    {
      backgroundColor: modeColors.neutral.background.normal,
      borderColor: modeColors.neutral.border.normal,
      borderWidth: 1,
    },
  ];

  const keypadTextStyle = [
    typography.h3SemiBold,
    {
      color: modeColors.neutral.text.normal,
    },
  ];

  return (
    <View style={styles.container}>
      {/* Row 1: 1, 2, 3 */}
      <View style={styles.row}>
        {['1', '2', '3'].map((num) => (
          <Pressable
            key={num}
            style={({ pressed }) => [
              keypadButtonStyle,
              pressed && styles.keypadButtonPressed,
            ]}
            onPress={() => handleNumberPress(num)}
            disabled={disabled}
            hitSlop={8}
          >
            <Text style={keypadTextStyle}>{num}</Text>
          </Pressable>
        ))}
      </View>

      {/* Row 2: 4, 5, 6 */}
      <View style={styles.row}>
        {['4', '5', '6'].map((num) => (
          <Pressable
            key={num}
            style={({ pressed }) => [
              keypadButtonStyle,
              pressed && styles.keypadButtonPressed,
            ]}
            onPress={() => handleNumberPress(num)}
            disabled={disabled}
            hitSlop={8}
          >
            <Text style={keypadTextStyle}>{num}</Text>
          </Pressable>
        ))}
      </View>

      {/* Row 3: 7, 8, 9 */}
      <View style={styles.row}>
        {['7', '8', '9'].map((num) => (
          <Pressable
            key={num}
            style={({ pressed }) => [
              keypadButtonStyle,
              pressed && styles.keypadButtonPressed,
            ]}
            onPress={() => handleNumberPress(num)}
            disabled={disabled}
            hitSlop={8}
          >
            <Text style={keypadTextStyle}>{num}</Text>
          </Pressable>
        ))}
      </View>

      {/* Row 4: empty, 0, delete */}
      <View style={styles.row}>
        <View style={styles.emptyButton} />
        <Pressable
          style={({ pressed }) => [
            keypadButtonStyle,
            pressed && styles.keypadButtonPressed,
          ]}
          onPress={() => handleNumberPress('0')}
          disabled={disabled}
          hitSlop={8}
        >
          <Text style={keypadTextStyle}>0</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.keypadButton,
            keypadButtonStyle,
            pressed && styles.deleteButtonPressed,
          ]}
          onPress={handleDeletePress}
          disabled={disabled}
          hitSlop={8}
        >
          <Icon
            name="delete"
            size={24}
            color={modeColors.neutral.text.normal}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '80%',
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  keypadButton: {
    width: 80,
    height: 80,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keypadButtonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.95 }],
  },
  deleteButtonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.95 }],
  },
  emptyButton: {
    width: 80,
    height: 80,
  },
});
