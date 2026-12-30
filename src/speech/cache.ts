/**
 * The apps live on one site, so each needs names of its own.
 * Raise the number when recordings change, or returning players keep hearing the old ones.
 */
export const AUDIO_CACHES = {
  pt: { current: 'audio-6', old: ['audio', 'audio-2', 'audio-3', 'audio-4', 'audio-5'] },
  uk: { current: 'uk-audio-4', old: ['uk-audio-1', 'uk-audio-2', 'uk-audio-3'] },
  en: { current: 'en-audio-2', old: ['en-audio-1'] },
} satisfies Record<string, { current: string; old: string[] }>
