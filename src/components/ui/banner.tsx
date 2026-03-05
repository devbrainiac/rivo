import { useColorScheme } from 'nativewind';
import { Image, View, type ViewProps } from 'react-native';

interface TopBannerProps extends ViewProps {
  height?: number;
}

export const TopBanner: React.FC<TopBannerProps> = ({
  height = 200,
  style,
  ...props
}) => {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';

  const imageSource = isDark
    ? require('../../../assets/images/topbg-dark.png')
    : require('../../../assets/images/topbg-light.png');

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

export default TopBanner;
