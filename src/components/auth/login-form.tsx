import React from 'react';
import type { Control } from 'react-hook-form';
import { useColorScheme } from 'react-native';
import * as z from 'zod';

import {
  colors,
  ControlledInput,
  ControlledPasswordInput,
  View,
} from '@/components/ui';

const schema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Enter a valid email address'),
  password: z.string(),
});

export type FormType = z.infer<typeof schema>;

export type LoginFormProps = {
  control: Control<FormType>;
};

export const LoginForm = ({ control }: LoginFormProps) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;
  return (
    <View style={{ gap: 16 }}>
      <ControlledInput
        testID="email-input"
        control={control}
        name="email"
        label="Email Address"
        leftIcon="email"
        placeholder="Enter your email..."
        keyboardType="email-address"
      />

      <ControlledPasswordInput
        testID="password-input"
        control={control}
        name="password"
        label="Password"
        placeholder="Enter your password..."
      />
    </View>
  );
};
