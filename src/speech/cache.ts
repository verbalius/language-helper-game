/**
 * Both apps live on one site, so each needs names of its own.
 * Raise the number when recordings change, or returning players keep hearing the old ones.
 */
export const AUDIO_CACHES = {
  pt: { current: 'audio-4', old: ['audio', 'audio-2', 'audio-3'] },
  uk: { current: 'uk-audio-2', old: ['uk-audio-1'] },
} satisfies Record<string, { current: string; old: string[] }>
