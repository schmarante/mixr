/**
 * iOS/Safari spielt Web Audio standardmäßig in der Audio-Session-Kategorie „ambient“ –
 * die verstummt, sobald der Stummschalter (Klingeln/Lautlos) auf lautlos steht.
 * Mit `navigator.audioSession.type = 'playback'` (Safari/iOS ab 17) klingt mixr wie
 * ein Medienplayer, also auch im Lautlos-Modus. Vor dem Anlegen eines AudioContext aufrufen.
 */
export function preferPlaybackAudioSession(): void {
  if (typeof navigator === 'undefined') return;
  const session = (navigator as { audioSession?: { type: string } }).audioSession;
  if (!session || session.type === 'playback') return;
  try {
    session.type = 'playback';
  } catch {
    /* ältere Implementierung – egal */
  }
}
