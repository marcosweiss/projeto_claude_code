import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** `false` no HTML do servidor, `true` depois que o React assume a página. */
export function useIsHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
