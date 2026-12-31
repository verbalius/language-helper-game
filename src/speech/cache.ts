/**
 * The apps live on one site, so each needs names of its own.
 * Raise the number when recordings change, or returning players keep hearing the old ones.
 */
export const AUDIO_CACHES = {
  pt: { current: 'audio-7', old: ['audio', 'audio-2', 'audio-3', 'audio-4', 'audio-5', 'audio-6'] },
  uk: { current: 'uk-audio-6', old: ['uk-audio-1', 'uk-audio-2', 'uk-audio-3', 'uk-audio-4', 'uk-audio-5'] },
  en: { current: 'en-audio-3', old: ['en-audio-1', 'en-audio-2'] },
} satisfies Record<string, { current: string; old: string[] }>
