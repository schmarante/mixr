import { useRef, type MouseEvent, type PointerEvent } from 'react';

/**
 * Schließt ein <dialog> beim Klick auf den abgedunkelten Hintergrund – aber nur, wenn der
 * Klick dort auch begonnen hat. Sonst schlösse er sich, wenn man im Dialog Text markiert
 * und die Maus erst daneben loslässt (der Browser meldet den Klick dann am <dialog>).
 */
export function useBackdropClose(onClose: () => void) {
  const pressed = useRef(false);
  return {
    onPointerDown: (e: PointerEvent<HTMLDialogElement>) => {
      pressed.current = e.target === e.currentTarget;
    },
    onClick: (e: MouseEvent<HTMLDialogElement>) => {
      if (pressed.current && e.target === e.currentTarget) onClose();
      pressed.current = false;
    },
  };
}
