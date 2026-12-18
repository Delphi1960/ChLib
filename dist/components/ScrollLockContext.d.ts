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
export declare const ScrollLockContext: import("react").Context<ScrollLockContextValue>;
/**
 * Хук для временной блокировки прокрутки ближайшего родительского контейнера ChLib
 * (`Tabs.TabView` и его страниц). Безопасен вне такого контейнера (ничего не делает).
 *
 * @example
 * const { lockParent, unlockParent } = useParentScrollLock();
 * <View onTouchStart={lockParent} onTouchEnd={unlockParent} onTouchCancel={unlockParent} />
 */
export declare function useParentScrollLock(enabled?: boolean): {
    lockParent: () => void;
    unlockParent: () => void;
};
