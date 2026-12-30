/**
 * Both apps live on one site, so each needs names of its own.
 * Raise the number when recordings change, or returning players keep hearing the old ones.
 */
export const AUDIO_CACHES = {
  pt: { current: 'audio-3', old: ['audio', 'audio-2'] },
  uk: { current: 'uk-audio-1', old: [] },
} satisfies Record<string, { current: string; old: string[] }>
