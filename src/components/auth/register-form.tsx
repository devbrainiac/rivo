import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { Linking, useColorScheme } from 'react-native';
import * as z from 'zod';

import {
  Button,
  colors,
  ControlledInput,
  ControlledPasswordInputWithCriteria,
  ControlledPhoneInput,
  Text,
  View,
} from '@/components/ui';
import { typography } from '@/lib/typography-helpers';

/* -------------------------------------------------------------------------- */
/*                                   Schema                                   */
/* -------------------------------------------------------------------------- */

const schema = z.object({
  username: z
    .string()
    .min(1, 'Username is required')
    .min(4, 'Username must be at least 4 characters'),
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .min(10, 'Phone number must be at least 10 digits'),
  email: z.string().min(1, 'Email is required').email('Invalid email format'),
  password: z.string(),
  referral: z.string().optional(),
});

export type FormType = z.infer<typeof schema>;

export type RegisterFormProps = {
  onSubmit: SubmitHandler<FormType>;
};

/* -------------------------------------------------------------------------- */
/*                                   Helpers                                  */
/* -------------------------------------------------------------------------- */

const handleOpenURL = async (url: string) => {
  const supported = await Linking.canOpenURL(url);
  if (supported) {
    await Linking.openURL(url);
  } else {
    console.warn("Can't open URL:", url);
  }
};

/* -------------------------------------------------------------------------- */
/*                                   Form                                     */
/* -------------------------------------------------------------------------- */

export const RegisterForm = ({ onSubmit }: RegisterFormProps) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  const { handleSubmit, control } = useForm<FormType>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
  });

  return (
    <View>
      <ControlledInput
        testID="username"
        control={control}
        name="username"
        label="Username"
        leftIcon="user"
        placeholder="Enter your username..."
      />

      <ControlledInput
        testID="email-input"
        control={control}
        name="email"
        label="Email Address"
        leftIcon="email"
        placeholder="Enter your email..."
        keyboardType="email-address"
      />

      <ControlledPhoneInput
        testID="phone-input"
        label="Phone Number"
        name="phone"
        control={control}
      />

      <ControlledPasswordInputWithCriteria
        testID="password-input"
        control={control}
        name="password"
        label="Password"
        placeholder="Enter your password..."
      />

      <ControlledInput
        testID="referral-input"
        control={control}
        name="referral"
        label="Referral Code (Optional)"
      />

      <Button
        testID="register-button"
        color="primary"
        title="Next"
        onPress={handleSubmit(onSubmit)}
      />

      <View style={{ paddingVertical: 20 }}>
        <Text
          style={[
            typography.bodyMediumRegular,
            {
              color: modeColors.neutral.text.normal,
              textAlign: 'center',
            },
          ]}
        >
          By creating an account, you agree to{'\n'}
          <Text
            style={{ color: modeColors.primary[500] }}
            onPress={() => handleOpenURL('https://example.com/terms')}
          >
            Terms of Use
          </Text>{' '}
          and{' '}
          <Text
            style={{ color: modeColors.primary[500] }}
            onPress={() => handleOpenURL('https://example.com/privacy')}
          >
            Privacy Policy
          </Text>
        </Text>
      </View>
    </View>
  );
};
