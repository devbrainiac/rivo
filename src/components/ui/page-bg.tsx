import { Image, useColorScheme, View, type ViewProps } from 'react-native';

interface PageBgProps extends ViewProps {
  height?: number;
}

export const PageBg: React.FC<PageBgProps> = ({
  height = 200,
  style,
  ...props
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  // Determine which image to use based on theme
  const imageSource = isDark
    ? require('../../../assets/images/bg-head-new2.png')
    : require('../../../assets/images/bg-head-new.png');

  return (
    <View
      style={[
        { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 0 },
        style,
      ]}
      {...props}
    >
      <Image
        source={imageSource}
        style={{
          width: '100%',
          height: height,
          resizeMode: 'cover',
        }}
      />
    </View>
  );
};

export default PageBg;
