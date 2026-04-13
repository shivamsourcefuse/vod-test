/**
 * Axinom multi-key CMAF test stream — config aligned with Axinom tools.
 * @see https://tools.axinom.com/players/Shaka
 */
export const AXINOM_DASH_MANIFEST =
  'https://media.axprod.net/TestVectors/MultiKey/Cmaf_h264_1080p_cbcs/manifest.mpd';

export const AXINOM_WIDEVINE_LICENSE_SERVER =
  'https://drm-widevine-licensing.axprod.net/AcquireLicense';

export const AXINOM_FAIRPLAY_LICENSE_SERVER =
  'https://drm-fairplay-licensing.axprod.net/AcquireLicense';

export const AXINOM_FAIRPLAY_CERTIFICATE_URL = 'https://tools.axinom.com/FPScert/fairplay.cer';

/** Axinom entitlement JWT (`X-AxDRM-Message`). */
export const AXINOM_DRM_MESSAGE_JWT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ2ZXJzaW9uIjogMSwiY29tX2tleV9pZCI6ICI2OGRhM2JjOC0wZDNiLTQ4YjctYjJkZi1iNDBkMDAwNWRkNTkiLCJtZXNzYWdlIjogeyAgInR5cGUiOiAiZW50aXRsZW1lbnRfbWVzc2FnZSIsICAidmVyc2lvbiI6IDIsICAiY29udGVudF9rZXlzX3NvdXJjZSI6IHsgICAgImlubGluZSI6IFsgICAgICB7ICAgICAgICAiaWQiOiAiYjU0ZWM5MTQtMTkyZC00ZWExLWFjMTktZjQyOWViNDk4MjY4IiwgICAgICAgICJlbmNyeXB0ZWRfa2V5IjogIjdsVVc3MWNKZndQc2tMUWhVeE1jU1E9PSIgICAgICB9LCAgICAgIHsgICAgICAgICJpZCI6ICJjODNjNGVhOC0wZjJhLTQ1MjMtODUxYy1mYmVjY2RjMGYyMDIiLCAgICAgICAgImVuY3J5cHRlZF9rZXkiOiAiRkk3N0tEY01QMEZBSE02RERzSm1PZz09IiAgICAgIH0sICAgICAgeyAgICAgICAgImlkIjogImM4NjhjNzAyLWM3MWItNDA2NC1hZTJiLWMyNGY3Y2MxMDc5MiIsICAgICAgICAiZW5jcnlwdGVkX2tleSI6ICJHb21aTCtwMitQY0V6RU1lKzZscHd3PT0iICAgICAgfSAgICBdICB9fX0.-tMVC72zCxdH3Khc01SnAG5-__LGTc7OzFjne8DAYQs';

export const axinomLicenseHeaders: Record<string, string> = {
  'Content-Type': 'application/octet-stream',
  'X-AxDRM-Message': AXINOM_DRM_MESSAGE_JWT,
};
