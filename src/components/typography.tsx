import React from 'react';

import { Text, View } from '@/components/ui';

import { Title } from './title';

export const Typography = () => {
  return (
    <>
      <Title text="Typography" />
      <View className="mb-4 flex-col gap-4">
        {/* Headings */}
        <View className="gap-2">
          <Text className="text-sm font-medium text-neutral-text-subdued">
            Headings
          </Text>
        </View>
      </View>
    </>
  );
};
