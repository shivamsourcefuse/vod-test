import { useEventListener } from 'expo';
import { useMemo, useState } from 'react';
import { Platform, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { type VideoSource, VideoView, useVideoPlayer } from 'expo-video';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import {
  AXINOM_DASH_MANIFEST,
  AXINOM_FAIRPLAY_CERTIFICATE_URL,
  AXINOM_FAIRPLAY_LICENSE_SERVER,
  AXINOM_WIDEVINE_LICENSE_SERVER,
  axinomLicenseHeaders,
} from '@/constants/axinom-drm';

function buildAxinomDrmSource(): VideoSource {
  if (Platform.OS === 'ios') {
    return {
      uri: AXINOM_DASH_MANIFEST,
      contentType: 'dash',
      drm: {
        type: 'fairplay',
        licenseServer: AXINOM_FAIRPLAY_LICENSE_SERVER,
        certificateUrl: AXINOM_FAIRPLAY_CERTIFICATE_URL,
        headers: { ...axinomLicenseHeaders },
      },
    };
  }
  return {
    uri: AXINOM_DASH_MANIFEST,
    contentType: 'dash',
    drm: {
      type: 'widevine',
      licenseServer: AXINOM_WIDEVINE_LICENSE_SERVER,
      headers: { ...axinomLicenseHeaders },
      multiKey: true,
    },
  };
}

export default function VideoExpoScreen() {
  const insets = useSafeAreaInsets();
  const source = useMemo<VideoSource>(() => buildAxinomDrmSource(), []);

  const player = useVideoPlayer(source, (p) => {
    p.loop = false;
  });

  const [error, setError] = useState<string | null>(null);

  useEventListener(player, 'statusChange', ({ status, error: err }) => {
    if (status === 'error') {
      setError(err?.message ?? 'Playback error');
    } else if (status === 'readyToPlay') {
      setError(null);
    }
  });

  if (Platform.OS === 'web') {
    return (
      <ThemedView style={[styles.screen, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }]}>
        <ThemedText type="title">expo-video</ThemedText>
        <ThemedText style={styles.hint}>
          expo-video DRM is not supported on web in this demo. Use the iOS or Android app.
        </ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={[styles.screen, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }]}>
      <ThemedText type="title">expo-video</ThemedText>
      <ThemedText style={styles.hint}>
        Same Axinom stream as the other tab. DRM is configured via{' '}
        <ThemedText type="defaultSemiBold">VideoSource.drm</ThemedText> (see{' '}
        <ThemedText type="defaultSemiBold">constants/axinom-drm.ts</ThemedText>). Test on a real device.
      </ThemedText>

      <VideoView player={player} style={styles.video} contentFit="contain" nativeControls />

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
