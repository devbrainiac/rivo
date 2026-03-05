import React from 'react';

import { Text, View } from '@/components/ui';
import colors from '@/components/ui/colors';

import { Title } from './title';

export const Colors = () => {
  return (
    <>
      <Title text="Colors" />
      <View className="flex-col gap-6">
        {/* Neutral Colors */}
        <ColorSection
          title="Neutral - Background"
          colorMap={colors.light.neutral.background}
        />
        <ColorSection
          title="Neutral - Text"
          colorMap={colors.light.neutral.text}
        />
        <ColorSection
          title="Neutral - Icon"
          colorMap={colors.light.neutral.icon}
        />
        <ColorSection
          title="Neutral - Border"
          colorMap={colors.light.neutral.border}
        />

        {/* Primary Colors */}
        <ColorSection title="Primary" colorMap={colors.light.primary} />

        {/* Secondary Colors */}
        <ColorSection title="Secondary" colorMap={colors.light.secondary} />

        {/* Accent Colors */}
        <ColorSection title="Accent - Red" colorMap={colors.light.accent.red} />

        <ColorSection
          title="Accent - Purple"
          colorMap={colors.light.accent.purple}
        />
        <ColorSection
          title="Accent - Orange"
          colorMap={colors.light.accent.orange}
        />
        <ColorSection
          title="Accent - Blue"
          colorMap={colors.light.accent.blue}
        />
        <ColorSection
          title="Accent - Light Blue"
          colorMap={colors.light.accent.lightBlue}
        />

        {/* Semantic Colors */}
        <ColorSection title="Error" colorMap={colors.light.error} />
        <ColorSection title="Warning" colorMap={colors.light.warning} />
        <ColorSection title="Success" colorMap={colors.light.success} />
      </View>
    </>
  );
};

type ColorMap = Record<string, string>;

const ColorSection = ({
  title,
  colorMap,
}: {
  title: string;
  colorMap: ColorMap;
}) => {
  return (
    <View className="gap-2">
      <Text className="text-base font-medium text-neutral-text-loud">
        {title}
      </Text>
      <View className="flex-row flex-wrap gap-2">
        {Object.entries(colorMap).map(([key, value]) => (
          <ColorCard key={key} name={key} color={value} />
        ))}
      </View>
    </View>
  );
};

const ColorCard = ({ color, name }: { name: string; color: string }) => {
  return (
    <View className="w-[100px] gap-1">
      <View
        className="h-16 w-full rounded-sm border border-neutral-border-normal"
        style={{ backgroundColor: color }}
      />
      <Text className="text-xs text-neutral-text-subdued">{name}</Text>
      <Text className="font-mono text-xs text-neutral-text-muted">{color}</Text>
    </View>
  );
};
