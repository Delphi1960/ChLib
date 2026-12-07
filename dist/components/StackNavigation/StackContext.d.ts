import { ParamListBase, StackNavigationHelpers, StackRouteEntry } from './types';
export interface InternalStackContextValue {
    navigation: StackNavigationHelpers<ParamListBase>;
    hasScreen: (name: string) => boolean;
}
export declare const StackNavigationContext: import("react").Context<InternalStackContextValue>;
export declare const StackRouteContext: import("react").Context<StackRouteEntry<ParamListBase, string>>;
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
