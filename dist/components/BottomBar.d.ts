import React from 'react';
import { StyleProp, TextStyle, ViewStyle } from 'react-native';
/**
 * Описание одной вкладки в `BottomBar`.
 */
export interface BottomBarItem {
    /** Уникальный ключ вкладки. */
    key: string;
    /** Подпись под иконкой. */
    label?: string;
    /** Имя векторной иконки (используется по умолчанию / в неактивном состоянии). */
    iconName?: string;
    /** Имя векторной иконки в активном состоянии (если не задано — используется `iconName`). */
    activeIconName?: string;
    /** Семейство векторных иконок (например, `'MaterialCommunityIcons'`, `'FontAwesome'`). */
    iconFamily?: string;
    /** Кастомный рендер иконки (элемент или функция `(active, color, size) => ReactNode`). */
    icon?: React.ReactNode | ((active: boolean, color: string, size: number) => React.ReactNode);
    /**
     * Бейдж на иконке:
     * - `true` — компактная точка
     * - число > 0 или непустая строка — текстовый бейдж
     * - `false`, `0`, `''`, `undefined` — бейдж скрыт
     */
    badge?: number | string | boolean;
    /** Максимальное число для числового бейджа (например, `99` -> `99+`). @default 99 */
    badgeMaxCount?: number;
    /** Цвет фона бейджа. */
    badgeBackgroundColor?: string;
    /** Отключает нажатие на вкладку. @default false */
    disabled?: boolean;
    /** Описание для скринридеров (TalkBack / VoiceOver). */
    accessibilityLabel?: string;
    /** Идентификатор для автоматизированного тестирования. */
    testID?: string;
}
/**
 * Вариант оформления нижней панели.
 * - `'default'` — классическая панель во всю ширину внизу экрана
 * - `'floating'` — парящая скруглённая панель с отступами и тенью
 */
export type BottomBarVariant = 'default' | 'floating';
/**
 * Стиль индикатора активной вкладки.
 * - `'pill'` — мягкая «пилюля» вокруг иконки (Material 3)
 * - `'line'` — тонкая полоска сверху вкладки
 * - `'none'` — без индикатора (только цвет иконки и текста)
 */
export type BottomBarIndicatorStyle = 'pill' | 'line' | 'none';
/**
 * Пропсы компонента `BottomBar`.
 */
export interface BottomBarProps {
    /** Список вкладок нижней панели. */
    items: BottomBarItem[];
    /** Ключ текущей активной вкладки. */
    activeKey: string;
    /** Колбэк при выборе вкладки. */
    onChange: (key: string, index: number) => void;
    /** Колбэк при долгом нажатии на вкладку. */
    onLongPress?: (key: string, index: number) => void;
    /** Вариант оформления панели (`'default'` | `'floating'`). @default 'default' */
    variant?: BottomBarVariant;
    /** Стиль индикатора активной вкладки (`'pill'` | `'line'` | `'none'`). @default 'pill' */
    indicatorStyle?: BottomBarIndicatorStyle;
    /**
     * Отображение подписей вкладок:
     * - `true` — показывать всегда
     * - `false` — скрыть все подписи
     * - `'active-only'` — показывать только у активной вкладки
     * @default true
     */
    showLabels?: boolean | 'active-only';
    /** Цвет активной иконки и подписи. */
    activeColor?: string;
    /** Цвет неактивной иконки и подписи. */
    inactiveColor?: string;
    /** Цвет фона/полоски индикатора активной вкладки. */
    indicatorColor?: string;
    /** Цвет фона панели. */
    backgroundColor?: string;
    /** Цвет границы панели. */
    borderColor?: string;
    /** Размер иконки в пикселях. @default 24 */
    iconSize?: number;
    /** Базовая высота панели (без учёта `bottomInset`). @default 64 */
    height?: number;
    /**
     * Нижний системный отступ (например, `insets.bottom` из `react-native-safe-area-context`).
     * @default 0
     */
    bottomInset?: number;
    /** Включает плавную анимацию индикатора. @default true */
    animated?: boolean;
    /** Дополнительные стили внешнего контейнера панели. */
    style?: StyleProp<ViewStyle>;
    /** Дополнительные стили каждой вкладки. */
    itemStyle?: StyleProp<ViewStyle>;
    /** Дополнительные стили текста подписи. */
    labelStyle?: StyleProp<TextStyle>;
    /** Дополнительные стили текста подписи активной вкладки. */
    activeLabelStyle?: StyleProp<TextStyle>;
    /** Идентификатор для автоматизированного тестирования. */
    testID?: string;
}
/**
 * Нижняя панель навигации (`BottomBar`) на чистых примитивах React Native.
 * Поддерживает иконки, подписи, `Badge`, режимы `'default'` и `'floating'`,
 * анимированный индикатор (`'pill'`, `'line'`, `'none'`) и автоматическую тему.
 */
declare function BottomBar({ items, activeKey, onChange, onLongPress, variant, indicatorStyle, showLabels, activeColor, inactiveColor, indicatorColor, backgroundColor, borderColor, iconSize, height, bottomInset, animated, style, itemStyle, labelStyle, activeLabelStyle, testID, }: BottomBarProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof BottomBar>;
export default _default;
