"use client";

import { useCallback, useRef, useMemo, useSyncExternalStore } from "react";

type SetValue<T> = (value: T | ((prev: T) => T)) => void;

const subscribers = new Set<() => void>();

function notifySubscribers() {
  subscribers.forEach((fn) => fn());
}

const emptySubscribe = () => () => { };

export function useIsClient() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, SetValue<T>] {
  const serializedInitial = useRef(JSON.stringify(initialValue));

  const subscribe = useCallback(
    (callback: () => void) => {
      subscribers.add(callback);
      const handleStorage = (e: StorageEvent) => {
        if (e.key === key) callback();
      };
      window.addEventListener("storage", handleStorage);
      return () => {
        subscribers.delete(callback);
        window.removeEventListener("storage", handleStorage);
      };
    },
    [key]
  );

  const getSnapshot = useCallback(() => {
    try {
      return localStorage.getItem(key) ?? serializedInitial.current;
    } catch {
      return serializedInitial.current;
    }
  }, [key]);

  const getServerSnapshot = useCallback(
    () => serializedInitial.current,
    []
  );

  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const value = useMemo(() => JSON.parse(raw) as T, [raw]);

  const setValue = useCallback<SetValue<T>>(
    (newValue) => {
      try {
        const currentRaw = localStorage.getItem(key);
        const current: T =
          currentRaw !== null
            ? JSON.parse(currentRaw)
            : JSON.parse(serializedInitial.current);
        const next =
          newValue instanceof Function ? newValue(current) : newValue;
        localStorage.setItem(key, JSON.stringify(next));
        notifySubscribers();
      } catch {
        // Quota exceeded or write error
      }
    },
    [key]
  );

  return [value, setValue];
}
