import { createContext, useCallback, useContext, useEffect, useRef } from 'react';

/**
 * Контекст блокировки прокрутки родительских контейнеров (например, `Tabs.TabView`).
 * Позволяет вложенным жестовым компонентам (`ImageZoomViewer`, карты, кастомные слайдеры)
 * временно отключать свайп и вертикальную прокрутку родителя, чтобы жесты не конфликтовали.
 */
export interface ScrollLockContextValue {
  /** Заблокирована ли сейчас прокрутка родителя. */
  locked: boolean;
  /** Увеличивает счётчик блокировок. */
  lock: () => void;
  /** Уменьшает счётчик блокировок. */
  unlock: () => void;
}

export const ScrollLockContext = createContext<ScrollLockContextValue | null>(null);

/**
 * Хук для временной блокировки прокрутки ближайшего родительского контейнера ChLib
 * (`Tabs.TabView` и его страниц). Безопасен вне такого контейнера (ничего не делает).
 *
 * @example
 * const { lockParent, unlockParent } = useParentScrollLock();
 * <View onTouchStart={lockParent} onTouchEnd={unlockParent} onTouchCancel={unlockParent} />
 */
export function useParentScrollLock(enabled: boolean = true) {
  const ctx = useContext(ScrollLockContext);
  const isLockedRef = useRef(false);
  const ctxRef = useRef(ctx);
  ctxRef.current = ctx;

  const lockParent = useCallback(() => {
    if (!enabled || isLockedRef.current || !ctxRef.current) return;
    isLockedRef.current = true;
    ctxRef.current.lock();
  }, [enabled]);

  const unlockParent = useCallback(() => {
    if (!isLockedRef.current || !ctxRef.current) return;
    isLockedRef.current = false;
    ctxRef.current.unlock();
  }, []);

  // Снимаем блокировку при размонтировании
  useEffect(() => () => unlockParent(), [unlockParent]);

  return { lockParent, unlockParent };
}
