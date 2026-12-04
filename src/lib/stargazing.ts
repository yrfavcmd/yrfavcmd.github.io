import { useSyncExternalStore } from "react";

/*
  Stargazing mode: a small shared on/off switch.
  Any component can turn it on (the telescope card, Orbi, the S key) and the background reacts.
*/
let isOn = false;
const listeners = new Set<() => void>();

export function setStargazing(value: boolean) {
  isOn = value;
  document.documentElement.classList.toggle("stargazing", value);
  listeners.forEach((notify) => notify());
}

export const toggleStargazing = () => setStargazing(!isOn);

export function useStargazing() {
  return useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    () => isOn
  );
}
