import { createContext, useContext } from 'react';
export const BottomNavigationContext = createContext(null);
export const BottomNavigationSceneContext = createContext(null);
/**
 * Хук для доступа к управлению вкладками `BottomNavigation` из любого дочернего компонента.
 */
export function useTabNavigation() {
    const ctx = useContext(BottomNavigationContext);
    if (!ctx) {
        throw new Error('useTabNavigation() must be used inside a <BottomNavigation> component.');
    }
    return ctx;
}
