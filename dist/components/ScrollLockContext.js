import { createContext, useCallback, useContext, useEffect, useRef } from 'react';
export const ScrollLockContext = createContext(null);
/**
 * Хук для временной блокировки прокрутки ближайшего родительского контейнера ChLib
 * (`Tabs.TabView` и его страниц). Безопасен вне такого контейнера (ничего не делает).
 *
 * @example
 * const { lockParent, unlockParent } = useParentScrollLock();
 * <View onTouchStart={lockParent} onTouchEnd={unlockParent} onTouchCancel={unlockParent} />
 */
export function useParentScrollLock(enabled = true) {
    const ctx = useContext(ScrollLockContext);
    const isLockedRef = useRef(false);
    const ctxRef = useRef(ctx);
    ctxRef.current = ctx;
    const lockParent = useCallback(() => {
        if (!enabled || isLockedRef.current || !ctxRef.current)
            return;
        isLockedRef.current = true;
        ctxRef.current.lock();
    }, [enabled]);
    const unlockParent = useCallback(() => {
        if (!isLockedRef.current || !ctxRef.current)
            return;
        isLockedRef.current = false;
        ctxRef.current.unlock();
    }, []);
    // Снимаем блокировку при размонтировании
    useEffect(() => () => unlockParent(), [unlockParent]);
    return { lockParent, unlockParent };
}
