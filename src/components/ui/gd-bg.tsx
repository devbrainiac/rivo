import { Image, useColorScheme, View, type ViewProps } from 'react-native';

interface GdBgProps extends ViewProps {
  height?: number;
}

export const GdBg: React.FC<GdBgProps> = ({
  height = 200,
  style,
  ...props
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const imageSource = isDark
    ? require('../../../assets/images/gd-bg-dark.png')
    : require('../../../assets/images/gd-bg-light.png');

  return (
    <View
      style={[
        {
          position: 'absolute',
          inset: 0,
          zIndex: 0,
        },
        style,
      ]}
      {...props}
    >
      <Image
        source={imageSource}
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          height,
        }}
        resizeMode="cover"
      />
    </View>
  );
};

export default GdBg;
