import { Platform } from 'react-native';

// ─── Replace these with your real AdMob unit IDs from the AdMob console ────────
// Android: https://apps.admob.com → Your app → Ad units
// iOS:     https://apps.admob.com → Your app → Ad units
const REAL_IDS = {
  android: {
    banner: 'ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX',
    interstitial: 'ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX',
  },
  ios: {
    banner: 'ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX',
    interstitial: 'ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX',
  },
};

// Google's official test IDs (safe to use during development)
const TEST_IDS = {
  android: {
    banner: 'ca-app-pub-3940256099942544/6300978111',
    interstitial: 'ca-app-pub-3940256099942544/1033173712',
  },
  ios: {
    banner: 'ca-app-pub-3940256099942544/2934735716',
    interstitial: 'ca-app-pub-3940256099942544/4411468910',
  },
};

// Set to false when you have real Ad unit IDs and are ready to publish
export const USE_TEST_ADS = true;

const ids = USE_TEST_ADS ? TEST_IDS : REAL_IDS;

export const AD_UNIT_IDS = {
  banner: Platform.OS === 'ios' ? ids.ios.banner : ids.android.banner,
  interstitial: Platform.OS === 'ios' ? ids.ios.interstitial : ids.android.interstitial,
};
