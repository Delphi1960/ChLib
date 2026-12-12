import { createContext, useContext, useEffect } from 'react';
import { BottomNavigationSceneContext } from '../BottomNavigationContext';
export const StackNavigationContext = createContext(null);
export const StackRouteContext = createContext(null);
export const StackFocusContext = createContext(null);
/**
 * Хук для доступа к объекту `navigation` из любого компонента внутри `StackNavigation`.
 *
 * @example
 * const navigation = useNavigation<RootStackParamList>();
 * navigation.navigate('LibraryRoute', { screen: 'books' });
 */
export function useNavigation() {
    const ctx = useContext(StackNavigationContext);
    if (!ctx) {
        throw new Error('useNavigation() must be used inside a <StackNavigation> component.');
    }
    return ctx.navigation;
}
/**
 * Хук для доступа к текущему маршруту (`route.name`, `route.params`)
 * из любого компонента внутри экрана `StackNavigation`.
 *
 * @example
 * const route = useRoute<RootStackParamList, 'LibraryRoute'>();
 * const screen = route.params?.screen;
 */
export function useRoute() {
    const route = useContext(StackRouteContext);
    if (!route) {
        throw new Error('useRoute() must be used inside a screen rendered by <StackNavigation>.');
    }
    return route;
}
/**
 * Возвращает `true`, если текущий экран активен (находится на вершине своего `StackNavigation`
 * и его родительская вкладка `BottomNavigation`, если она есть, активна).
 */
export function useIsFocused() {
    const stackFocused = useContext(StackFocusContext);
    const tabScene = useContext(BottomNavigationSceneContext);
    if (stackFocused !== null) {
        return stackFocused;
    }
    if (tabScene !== null) {
        return tabScene.isActive;
    }
    return true;
}
/**
 * Выполняет побочный эффект при получении экраном фокуса и вызывает функцию очистки
 * при потере фокуса или размонтировании (аналог `useFocusEffect` из `@react-navigation/native`).
 * Передавайте эффект, обёрнутый в `useCallback`.
 */
export function useFocusEffect(effect) {
    const isFocused = useIsFocused();
    useEffect(() => {
        if (!isFocused) {
            return;
        }
        return effect();
    }, [isFocused, effect]);
}
