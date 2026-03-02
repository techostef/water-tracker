import { useEffect, useRef, useCallback } from 'react';
import { Platform } from 'react-native';
import {
  InterstitialAd,
  AdEventType,
} from 'react-native-google-mobile-ads';
import { AD_UNIT_IDS } from '@/store/admob';

/**
 * Hook that loads an interstitial ad and provides a `showAd()` function.
 * The ad is preloaded immediately and reloaded after each display so it's
 * always ready for the next call.
 *
 * @param showEveryN  Show the ad only every N calls to showAd(). Default = 3.
 */
export function useInterstitialAd(showEveryN = 3) {
  const interstitial = useRef<InterstitialAd | null>(null);
  const loaded = useRef(false);
  const callCount = useRef(0);

  const loadAd = useCallback(() => {
    if (Platform.OS === 'web') return;
    const ad = InterstitialAd.createForAdRequest(AD_UNIT_IDS.interstitial, {
      requestNonPersonalizedAdsOnly: false,
    });
    const unsubscribeLoaded = ad.addAdEventListener(AdEventType.LOADED, () => {
      loaded.current = true;
    });
    const unsubscribeClosed = ad.addAdEventListener(AdEventType.CLOSED, () => {
      loaded.current = false;
      unsubscribeLoaded();
      unsubscribeClosed();
      loadAd();
    });
    ad.load();
    interstitial.current = ad;
  }, []);

  useEffect(() => {
    loadAd();
    return () => {
      interstitial.current = null;
    };
  }, [loadAd]);

  const showAd = useCallback(() => {
    if (Platform.OS === 'web') return;
    callCount.current += 1;
    if (callCount.current % showEveryN !== 0) return;
    if (loaded.current && interstitial.current) {
      interstitial.current.show();
    }
  }, [showEveryN]);

  return { showAd };
}
