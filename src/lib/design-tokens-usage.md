# Design Tokens Usage Guide

This guide shows how to use the Figma design tokens integrated into the project.

## Colors

### Using Colors in Tailwind Classes

```tsx
// Light mode (default)
<View className="bg-neutral-background-white text-neutral-text-loud" />
<View className="bg-primary-500 text-white" />
<View className="bg-error-500" />

// Dark mode (automatic with dark: prefix)
<View className="bg-neutral-background-white dark:bg-dark-neutral-background-white" />
<View className="text-neutral-text-normal dark:text-dark-neutral-text-normal" />
```

### Using Colors in JavaScript/TypeScript

```tsx
import colors from '@/components/ui/colors';

// Light mode colors
const bgColor = colors.light.neutral.background.white;
const textColor = colors.light.neutral.text.normal;
const primaryColor = colors.light.primary[500];

// Dark mode colors
const darkBgColor = colors.dark.neutral.background.white;
const darkTextColor = colors.dark.neutral.text.normal;
```

### Available Color Categories

- `neutral` - Background, text, icon, border colors
- `primary` - Primary brand colors (50-900)
- `secondary` - Secondary brand colors (50-900)
- `accent` - Accent colors (red, purple, orange, blue, lightBlue)
- `error` - Error state colors (50-900)
- `warning` - Warning state colors (50-900)
- `success` - Success state colors (50-900)

## Typography

### Using Typography Tokens

```tsx
import { getTypographyStyle, typography } from '@/lib';

// Method 1: Using pre-computed styles (recommended)
<Text style={typography.h1}>
  Heading 1
</Text>

<Text style={typography.bodyLarge}>
  Body text
</Text>

// Method 2: Using dynamic function with variant and weight
<Text style={getTypographyStyle('headingH1', 'semiBold')}>
  Heading 1
</Text>

<Text style={getTypographyStyle('bodyLarge', 'regular')}>
  Body text
</Text>

// Method 3: Direct token access from base tokens
import { typographyTokens } from '@/lib';

<Text
  style={{
    fontFamily: typographyTokens.headingH1.semiBold.fontFamily,
    fontWeight: typographyTokens.headingH1.semiBold.fontWeight,
    fontSize: typographyTokens.headingH1.semiBold.fontSize,
    lineHeight: typographyTokens.headingH1.semiBold.lineHeight,
  }}
>
  Heading 1
</Text>
```

### Available Typography Tokens

#### Headings
- `typography.h1` / `typography.h1Regular` / `typography.h1Medium` / `typography.h1SemiBold`
- `typography.h2` / `typography.h2Regular` / `typography.h2Medium` / `typography.h2SemiBold`
- `typography.h3` / `typography.h3Regular` / `typography.h3Medium` / `typography.h3SemiBold`
- `typography.h4` / `typography.h4Regular` / `typography.h4Medium` / `typography.h4SemiBold`

#### Body
- `typography.bodyLarge` / `typography.bodyLargeMedium` / `typography.bodyLargeSemiBold`
- `typography.bodyMedium` / `typography.bodyMediumMedium` / `typography.bodyMediumSemiBold`
- `typography.bodySmall` / `typography.bodySmallMedium` / `typography.bodySmallSemiBold`
- `typography.bodyXLarge` / `typography.bodyXLargeMedium` / `typography.bodyXLargeSemiBold`

#### Labels
- `typography.labelLarge` / `typography.labelLargeRegular` / `typography.labelLargeSemiBold`
- `typography.labelMedium` / `typography.labelMediumRegular` / `typography.labelMediumSemiBold`
- `typography.labelSmall` / `typography.labelSmallRegular` / `typography.labelSmallSemiBold`
- `typography.labelXSmall` / `typography.labelXSmallSemiBold`
- `typography.labelXLarge` / `typography.labelXLargeRegular` / `typography.labelXLargeSemiBold`

#### Mono
- `typography.monoMedium` / `typography.monoMediumRegular`
- `typography.monoSmall` / `typography.monoSmallRegular`
- `typography.monoXSmall` / `typography.monoXSmallRegular`
- `typography.monoXLarge` / `typography.monoXLargeRegular`

## Examples

### Complete Component Example

```tsx
import { Text, View } from '@/components/ui';
import { getTypographyStyle, typography } from '@/lib';

export function ExampleCard() {
  return (
    <View className="bg-neutral-background-white dark:bg-dark-neutral-background-white p-4 rounded-lg border border-neutral-border-normal">
      <Text
        style={getTypographyStyle(typography.h2)}
        className="text-neutral-text-loud dark:text-dark-neutral-text-loud mb-2"
      >
        Card Title
      </Text>
      <Text
        style={getTypographyStyle(typography.bodyMedium)}
        className="text-neutral-text-normal dark:text-dark-neutral-text-normal"
      >
        This is a card with proper typography and colors using design tokens.
      </Text>
    </View>
  );
}
```
