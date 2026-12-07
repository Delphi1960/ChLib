import { createContext, useContext } from 'react';
import {
  ParamListBase,
  StackNavigationHelpers,
  StackRouteEntry,
} from './types';

export interface InternalStackContextValue {
  navigation: StackNavigationHelpers<ParamListBase>;
  hasScreen: (name: string) => boolean;
}

export const StackNavigationContext =
  createContext<InternalStackContextValue | null>(null);

export const StackRouteContext = createContext<StackRouteEntry<
  ParamListBase,
  string
> | null>(null);

/**
 * Хук для доступа к объекту `navigation` из любого компонента внутри `StackNavigation`.
 *
 * @example
 * const navigation = useNavigation<RootStackParamList>();
 * navigation.navigate('LibraryRoute', { screen: 'books' });
 */
export function useNavigation<
  ParamList extends ParamListBase = ParamListBase,
>(): StackNavigationHelpers<ParamList> {
  const ctx = useContext(StackNavigationContext);
  if (!ctx) {
    throw new Error(
      'useNavigation() must be used inside a <StackNavigation> component.',
    );
  }
  return ctx.navigation as unknown as StackNavigationHelpers<ParamList>;
}

/**
 * Хук для доступа к текущему маршруту (`route.name`, `route.params`)
 * из любого компонента внутри экрана `StackNavigation`.
 *
 * @example
 * const route = useRoute<RootStackParamList, 'LibraryRoute'>();
 * const screen = route.params?.screen;
 */
export function useRoute<
  ParamList extends ParamListBase = ParamListBase,
  RouteName extends keyof ParamList = keyof ParamList,
>(): StackRouteEntry<ParamList, RouteName> {
  const route = useContext(StackRouteContext);
  if (!route) {
    throw new Error(
      'useRoute() must be used inside a screen rendered by <StackNavigation>.',
    );
  }
  return route as unknown as StackRouteEntry<ParamList, RouteName>;
}
