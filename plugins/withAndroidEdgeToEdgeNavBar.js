const {
  withAndroidStyles,
  withAndroidColors,
  AndroidConfig,
} = require('@expo/config-plugins');

const { assignStylesValue, getAppThemeGroup } = AndroidConfig.Styles;
const { assignColorValue } = AndroidConfig.Colors;

const NAV_BAR_COLOR_NAME = 'navigationBarColor';
const TRANSPARENT_HEX = '#00000001';

/**
 * Config plugin to fix Android edge-to-edge: transparent nav bar and no contrast scrim.
 * Persists across prebuild so the nav bar area shows app content instead of white.
 */
function withAndroidEdgeToEdgeNavBar(config) {
  config = withAndroidColors(config, (c) => {
    c.modResults = assignColorValue(c.modResults, {
      name: NAV_BAR_COLOR_NAME,
      value: TRANSPARENT_HEX,
    });
    return c;
  });

  config = withAndroidStyles(config, (c) => {
    let styles = c.modResults;
    const parent = getAppThemeGroup();

    // Disable contrast scrim so content shows through (no white bar)
    styles = assignStylesValue(styles, {
      add: true,
      parent,
      name: 'android:enforceNavigationBarContrast',
      value: 'false',
      targetApi: '29',
    });

    // Transparent nav bar color
    styles = assignStylesValue(styles, {
      add: true,
      parent,
      name: 'android:navigationBarColor',
      value: `@color/${NAV_BAR_COLOR_NAME}`,
    });

    // Window background transparent so content draws edge-to-edge
    styles = assignStylesValue(styles, {
      add: true,
      parent,
      name: 'android:windowBackground',
      value: `@color/${NAV_BAR_COLOR_NAME}`,
    });

    c.modResults = styles;
    return c;
  });

  return config;
}

module.exports = withAndroidEdgeToEdgeNavBar;
