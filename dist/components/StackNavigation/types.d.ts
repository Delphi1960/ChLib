import React from 'react';
import { StyleProp, TextStyle, ViewStyle } from 'react-native';
/**
 * Базовый тип карты экранов и их параметров (`RootStackParamList`).
 */
export type ParamListBase = Record<string, object | undefined>;
/**
 * Аргументы методов навигации (`navigate`, `push`, `replace`, `reset`).
 * Если параметры экрана допускают `undefined`, второй аргумент необязателен.
 */
export type NavigationArgs<ParamList extends ParamListBase, RouteName extends keyof ParamList> = undefined extends ParamList[RouteName] ? [screen: RouteName] | [screen: RouteName, params: ParamList[RouteName]] : [screen: RouteName, params: ParamList[RouteName]];
/**
 * Запись маршрута в стеке навигации.
 */
export interface StackRouteEntry<ParamList extends ParamListBase = ParamListBase, RouteName extends keyof ParamList = keyof ParamList> {
    /** Уникальный ключ экземпляра экрана в стеке. */
    key: string;
    /** Имя экрана из `ParamList`. */
    name: RouteName;
    /** Параметры, переданные при переходе на экран. */
    params: ParamList[RouteName];
}
/**
 * Тип анимации перехода между экранами.
 * - `'slide'` — сдвиг справа налево (по умолчанию)
 * - `'modal'` — выезд снизу вверх
 * - `'fade'` — плавное проявление
 * - `'none'` — мгновенное переключение
 */
export type StackAnimation = 'slide' | 'modal' | 'fade' | 'none';
/**
 * Настройки отображения конкретного экрана в `StackNavigation`.
 */
export interface StackScreenOptions {
    /** Заголовок экрана в шапке (по умолчанию — имя маршрута). */
    title?: string;
    /** Показывать ли встроенную шапку экрана. @default true */
    headerShown?: boolean;
    /** Кастомный заголовок (строка или React-элемент). */
    headerTitle?: string | React.ReactNode;
    /** Кастомный элемент слева в шапке (вместо стандартной кнопки «Назад»). */
    headerLeft?: React.ReactNode | ((props: {
        canGoBack: boolean;
        goBack: () => void;
        tintColor: string;
    }) => React.ReactNode);
    /** Кастомный элемент справа в шапке (например, кнопка действий). */
    headerRight?: React.ReactNode | ((props: {
        tintColor: string;
    }) => React.ReactNode);
    /** Цвет фона шапки. */
    headerBackgroundColor?: string;
    /** Цвет текста заголовка и кнопки «Назад». */
    headerTintColor?: string;
    /** Дополнительные стили контейнера шапки. */
    headerStyle?: StyleProp<ViewStyle>;
    /** Дополнительные стили текста заголовка шапки. */
    headerTitleStyle?: StyleProp<TextStyle>;
    /** Анимация открытия/закрытия этого экрана. @default 'slide' */
    animation?: StackAnimation;
    /** Верхний системный отступ для шапки (например, `insets.top`). @default 0 */
    topInset?: number;
}
/**
 * API объекта `navigation`, доступного в пропсах экрана и через `useNavigation()`.
 */
export interface StackNavigationHelpers<ParamList extends ParamListBase = ParamListBase> {
    /**
     * Переходит на экран `screen`.
     * Если экран уже есть в стеке — возвращается к нему и обновляет `params`,
     * иначе открывает его поверх текущего.
     */
    navigate: <RouteName extends keyof ParamList>(...args: NavigationArgs<ParamList, RouteName>) => void;
    /**
     * Всегда добавляет новый экземпляр экрана `screen` на вершину стека.
     */
    push: <RouteName extends keyof ParamList>(...args: NavigationArgs<ParamList, RouteName>) => void;
    /**
     * Заменяет текущий верхний экран стека на `screen`.
     */
    replace: <RouteName extends keyof ParamList>(...args: NavigationArgs<ParamList, RouteName>) => void;
    /** Возвращает на предыдущий экран в стеке. */
    goBack: () => void;
    /** Закрывает `count` верхних экранов стека (по умолчанию 1). */
    pop: (count?: number) => void;
    /** Возвращает к самому первому экрану стека. */
    popToTop: () => void;
    /** Сбрасывает стек до одного указанного экрана. */
    reset: <RouteName extends keyof ParamList>(...args: NavigationArgs<ParamList, RouteName>) => void;
    /** Обновляет (сливает) `route.params` текущего экрана. */
    setParams: (params: Record<string, unknown>) => void;
    /** Динамически обновляет `options` (например, `title`, `headerRight`) текущего экрана. */
    setOptions: (options: Partial<StackScreenOptions>) => void;
    /** Можно ли вернуться назад (`stack.length > 1` или есть родительский стек). */
    canGoBack: () => boolean;
    /** Возвращает текущий активный маршрут стека. */
    getCurrentRoute: () => StackRouteEntry<ParamList, keyof ParamList> | undefined;
}
/**
 * Пропсы, автоматически передаваемые в каждый экран `StackNavigation`.
 */
export interface StackScreenProps<ParamList extends ParamListBase = ParamListBase, RouteName extends keyof ParamList = keyof ParamList> {
    /** Текущий маршрут (`key`, `name`, `params`). */
    route: StackRouteEntry<ParamList, RouteName>;
    /** Объект управления навигацией (`navigate`, `push`, `goBack`, `setOptions` и др.). */
    navigation: StackNavigationHelpers<ParamList>;
}
/**
 * Компонент экрана в `StackNavigation`.
 */
export type StackScreenComponent<ParamList extends ParamListBase, RouteName extends keyof ParamList> = React.ComponentType<StackScreenProps<ParamList, RouteName>>;
/**
 * Конфигурация одного экрана: либо сам компонент, либо объект `{ component, options }`.
 */
export type StackScreenConfig<ParamList extends ParamListBase, RouteName extends keyof ParamList> = StackScreenComponent<ParamList, RouteName> | {
    component: StackScreenComponent<ParamList, RouteName>;
    options?: StackScreenOptions | ((props: StackScreenProps<ParamList, RouteName>) => StackScreenOptions);
};
/**
 * Карта всех экранов для `StackNavigation<ParamList>`.
 */
export type StackScreenMap<ParamList extends ParamListBase> = {
    [K in keyof ParamList]: StackScreenConfig<ParamList, K>;
};
/**
 * Пропсы компонента `StackNavigation`.
 */
export interface StackNavigationProps<ParamList extends ParamListBase = ParamListBase> {
    /** Карта зарегистрированных экранов, ключи которой соответствуют `ParamList`. */
    screens: StackScreenMap<ParamList>;
    /** Имя начального экрана стека. По умолчанию — первый ключ из `screens`. */
    initialRouteName?: keyof ParamList;
    /** Начальные параметры для `initialRouteName`. */
    initialParams?: ParamList[keyof ParamList];
    /** Общие настройки по умолчанию для всех экранов стека. */
    screenOptions?: StackScreenOptions;
    /**
     * Перехватывать системную кнопку «Назад» на Android, когда в стеке больше 1 экрана.
     * @default true
     */
    handleHardwareBack?: boolean;
    /**
     * Автоматически сбрасывать стек к корневому экрану (`popToTop`) при нажатии
     * на родительскую вкладку в `BottomNavigation`.
     * @default false
     */
    popToTopOnTabPress?: boolean;
    /** Колбэк при изменении активного маршрута. */
    onRouteChange?: (route: StackRouteEntry<ParamList, keyof ParamList>) => void;
    /** Дополнительные стили корневого контейнера. */
    style?: StyleProp<ViewStyle>;
    /** Идентификатор для автоматизированного тестирования. */
    testID?: string;
}
