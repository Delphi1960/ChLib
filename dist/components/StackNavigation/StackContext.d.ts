import { ParamListBase, StackNavigationHelpers, StackRouteEntry } from './types';
export interface InternalStackContextValue {
    navigation: StackNavigationHelpers<ParamListBase>;
    hasScreen: (name: string) => boolean;
}
export declare const StackNavigationContext: import("react").Context<InternalStackContextValue>;
export declare const StackRouteContext: import("react").Context<StackRouteEntry<ParamListBase, string>>;
export declare const StackFocusContext: import("react").Context<boolean>;
/**
 * Хук для доступа к объекту `navigation` из любого компонента внутри `StackNavigation`.
 *
 * @example
 * const navigation = useNavigation<RootStackParamList>();
 * navigation.navigate('LibraryRoute', { screen: 'books' });
 */
export declare function useNavigation<ParamList extends ParamListBase = ParamListBase>(): StackNavigationHelpers<ParamList>;
/**
 * Хук для доступа к текущему маршруту (`route.name`, `route.params`)
 * из любого компонента внутри экрана `StackNavigation`.
 *
 * @example
 * const route = useRoute<RootStackParamList, 'LibraryRoute'>();
 * const screen = route.params?.screen;
 */
export declare function useRoute<ParamList extends ParamListBase = ParamListBase, RouteName extends keyof ParamList = keyof ParamList>(): StackRouteEntry<ParamList, RouteName>;
/**
 * Возвращает `true`, если текущий экран активен (находится на вершине своего `StackNavigation`
 * и его родительская вкладка `BottomNavigation`, если она есть, активна).
 */
export declare function useIsFocused(): boolean;
/**
 * Выполняет побочный эффект при получении экраном фокуса и вызывает функцию очистки
 * при потере фокуса или размонтировании (аналог `useFocusEffect` из `@react-navigation/native`).
 * Передавайте эффект, обёрнутый в `useCallback`.
 */
export declare function useFocusEffect(effect: () => void | (() => void)): void;
