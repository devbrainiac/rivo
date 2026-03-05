import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { View } from 'react-native';
import * as z from 'zod';

import {
  Button,
  ControlledPasswordInput,
  ControlledPasswordInputWithCriteria,
} from '@/components/ui';

/* -------------------------------------------------------------------------- */
/*                                   Schema                                   */
/* -------------------------------------------------------------------------- */

const schema = z
  .object({
    password: z.string(),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

type FormType = z.infer<typeof schema>;

export type ResetPasswordFormProps = {
  onSubmit: (password: string) => void;
  isLoading?: boolean;
};

/* -------------------------------------------------------------------------- */
/*                                   Form                                     */
/* -------------------------------------------------------------------------- */

export function ResetPasswordForm({
  onSubmit,
  isLoading = false,
}: ResetPasswordFormProps) {
  const { handleSubmit, control } = useForm<FormType>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
  });

  const handleFormSubmit: SubmitHandler<FormType> = (data) => {
    onSubmit(data.password);
  };

  return (
    <View style={{ gap: 16 }}>
      <ControlledPasswordInputWithCriteria
        testID="new-password-input"
        control={control}
        name="password"
        label="New Password"
        placeholder="Enter your new password..."
      />

      <ControlledPasswordInput
        testID="confirm-password-input"
        control={control}
        name="confirmPassword"
        label="Confirm Password"
        placeholder="Confirm your new password..."
      />

      <Button
        testID="reset-password-button"
        color="primary"
        title="Reset Password"
        onPress={handleSubmit(handleFormSubmit)}
        loading={isLoading}
        disabled={isLoading}
      />
    </View>
  );
}
