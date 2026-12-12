import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { BottomBarItem, BottomBarProps } from './BottomBar';
/**
 * Пропсы, передаваемые в экран внутри `BottomNavigation`.
 */
export interface BottomNavigationSceneProps {
    /** Текущий маршрут (вкладка). */
    route: BottomNavigationRoute;
    /** Активна ли эта вкладка в данный момент. */
    isActive: boolean;
    /** Программный переход на другую вкладку по её `key`. */
    jumpTo: (key: string) => void;
}
/**
 * Описание маршрута (экрана + вкладки) для `BottomNavigation`.
 */
export interface BottomNavigationRoute extends BottomBarItem {
    /** Функция рендера содержимого экрана. */
    renderScene?: (props: BottomNavigationSceneProps) => React.ReactNode;
    /** Компонент экрана (альтернатива `renderScene`). */
    component?: React.ComponentType<BottomNavigationSceneProps>;
    /** Скрыть вкладку из нижней панели (экран остаётся доступен программно через `jumpTo` / `navigate`). @default false */
    hidden?: boolean;
    /** Кастомное действие при нажатии на элемент в нижней панели (вместо переключения вкладки). */
    onPress?: () => void;
}
/**
 * Поведение системной кнопки «Назад» (Android) в `BottomNavigation`.
 * - `'initialRoute'` — возвращает на первую (начальную) вкладку
 * - `'history'` — возвращает по истории посещённых вкладок
 * - `'none'` — не перехватывает нажатие «Назад»
 */
export type BottomNavigationBackBehavior = 'none' | 'initialRoute' | 'history';
/**
 * Пропсы компонента `BottomNavigation`.
 */
export interface BottomNavigationProps {
    /** Список маршрутов (вкладок и их экранов). */
    routes: BottomNavigationRoute[];
    /** Ключ активной вкладки (контролируемый режим). */
    activeKey?: string;
    /** Ключ начальной вкладки (неконтролируемый режим). По умолчанию — первый маршрут. */
    defaultActiveKey?: string;
    /** Колбэк при смене активной вкладки. */
    onChange?: (key: string, index: number) => void;
    /**
     * Ленивое монтирование экранов: экран монтируется только при первом переходе на него.
     * @default true
     */
    lazy?: boolean;
    /**
     * Размонтировать неактивные экраны при переходе на другую вкладку.
     * При `false` (по умолчанию) состояние экранов и позиция скролла сохраняются.
     * @default false
     */
    unmountOnBlur?: boolean;
    /** Анимация переключения экранов (`'fade'` | `'none'`). @default 'fade' */
    animation?: 'none' | 'fade';
    /** Поведение системной кнопки «Назад» на Android. @default 'initialRoute' */
    backBehavior?: BottomNavigationBackBehavior;
    /** Автоматически скрывать нижнюю панель при открытии клавиатуры. @default false */
    hideOnKeyboard?: boolean;
    /** Дополнительные пропсы для встроенного `BottomBar`. */
    barProps?: Omit<BottomBarProps, 'items' | 'activeKey' | 'onChange'>;
    /** Кастомный рендер нижней панели вместо стандартного `BottomBar`. */
    renderBar?: (props: BottomBarProps) => React.ReactNode;
    /** Стили корневого контейнера `BottomNavigation`. */
    style?: StyleProp<ViewStyle>;
    /** Стили контейнера экранов. */
    sceneContainerStyle?: StyleProp<ViewStyle>;
    /** Идентификатор для автоматизированного тестирования. */
    testID?: string;
}
/**
 * Полноценная нижняя навигация (`BottomNavigation`) без сторонних зависимостей:
 * объединяет контейнер экранов (с сохранением состояния и ленивым монтированием)
 * и настраиваемую нижнюю панель `BottomBar`.
 */
declare function BottomNavigation({ routes, activeKey: controlledActiveKey, defaultActiveKey, onChange, lazy, unmountOnBlur, animation, backBehavior, hideOnKeyboard, barProps, renderBar, style, sceneContainerStyle, testID, }: BottomNavigationProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof BottomNavigation>;
export default _default;
