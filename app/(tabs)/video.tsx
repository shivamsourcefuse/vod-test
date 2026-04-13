import { useCallback, useMemo, useState } from 'react';
import { Platform, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Video, { DRMType, ResizeMode } from 'react-native-video';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import {
  AXINOM_DASH_MANIFEST,
  AXINOM_FAIRPLAY_CERTIFICATE_URL,
  AXINOM_FAIRPLAY_LICENSE_SERVER,
  AXINOM_WIDEVINE_LICENSE_SERVER,
  axinomLicenseHeaders,
} from '@/constants/axinom-drm';

export default function VideoRnvScreen() {
  const insets = useSafeAreaInsets();
  const [error, setError] = useState<string | null>(null);

  const source = useMemo(
    () => ({
      uri: AXINOM_DASH_MANIFEST,
      drm:
        Platform.OS === 'ios'
          ? {
              type: DRMType.FAIRPLAY,
              licenseServer: AXINOM_FAIRPLAY_LICENSE_SERVER,
              certificateUrl: AXINOM_FAIRPLAY_CERTIFICATE_URL,
              headers: { ...axinomLicenseHeaders },
            }
          : {
              type: DRMType.WIDEVINE,
              licenseServer: AXINOM_WIDEVINE_LICENSE_SERVER,
              headers: { ...axinomLicenseHeaders },
            },
    }),
    [],
  );

  const onError = useCallback((e: { error?: { localizedDescription?: string; code?: number } }) => {
    const msg = e.error?.localizedDescription ?? JSON.stringify(e.error ?? e);
    setError(msg);
  }, []);

  const onLoad = useCallback(() => {
    setError(null);
  }, []);

  return (
    <ThemedView style={[styles.screen, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }]}>
      <ThemedText type="title">react-native-video</ThemedText>
      <ThemedText style={styles.hint}>
        Axinom multi-key CMAF (Widevine on Android, FairPlay on iOS). DRM needs a physical device — use a
        development build (`npx expo run:android` / `run:ios`). Expo Go may not include the native player.
      </ThemedText>

      <Video
        source={source}
        style={styles.video}
        resizeMode={ResizeMode.CONTAIN}
        controls
        onError={onError}
        onLoad={onLoad}
      />

      {error ? (
        <ThemedText style={styles.error} selectable>
          {error}
        </ThemedText>
      ) : null}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 16,
    gap: 12,
  },
  hint: {
    opacity: 0.85,
    fontSize: 14,
    lineHeight: 20,
  },
  video: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: '#000',
    borderRadius: 8,
    overflow: 'hidden',
  },
  error: {
    color: '#c62828',
    fontSize: 13,
  },
});
