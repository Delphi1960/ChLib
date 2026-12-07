import { createContext, useContext } from 'react';
export const StackNavigationContext = createContext(null);
export const StackRouteContext = createContext(null);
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
