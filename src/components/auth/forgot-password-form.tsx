import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { View } from 'react-native';
import * as z from 'zod';

import { Button, ControlledInput } from '@/components/ui';

/* -------------------------------------------------------------------------- */
/*                                   Schema                                   */
/* -------------------------------------------------------------------------- */

const schema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email format'),
});

type FormType = z.infer<typeof schema>;

export type ForgotPasswordFormProps = {
  onSubmit: (email: string) => void;
};

/* -------------------------------------------------------------------------- */
/*                                   Form                                     */
/* -------------------------------------------------------------------------- */

export function ForgotPasswordForm({ onSubmit }: ForgotPasswordFormProps) {
  const { handleSubmit, control } = useForm<FormType>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
  });

  const handleFormSubmit: SubmitHandler<FormType> = (data) => {
    onSubmit(data.email);
  };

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

      <Button
        testID="send-code-button"
        color="primary"
        title="Send Reset Code"
        onPress={handleSubmit(handleFormSubmit)}
      />
    </View>
  );
}
