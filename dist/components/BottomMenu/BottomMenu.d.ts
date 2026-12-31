import React from 'react';
import { DimensionValue, StyleProp, ViewStyle } from 'react-native';
import { LinearGradientPoint } from '../LinearGradient';
import { BottomMenuItemProps } from './BottomMenuItem';
/**
 * Конфигурация пункта меню при передаче массивом через проп `items`.
 */
export interface BottomMenuItemConfig extends BottomMenuItemProps {
    /** Уникальный ключ пункта (опционально, по умолчанию используется индекс). */
    key?: string;
}
/**
 * Пропсы компонента `BottomMenu` (выдвижное нижнее меню / Action Sheet / Bottom Sheet).
 */
export interface BottomMenuProps {
    /** Видимость нижнего меню. */
    visible: boolean;
    /** Колбэк закрытия меню. */
    onClose: () => void;
    /** Заголовок в шапке меню. */
    title?: string;
    /** Подзаголовок в шапке меню. */
    subtitle?: string;
    /** Быстрый способ передать пункты меню массивом. */
    items?: BottomMenuItemConfig[];
    /** Произвольное содержимое меню (например, `<BottomMenu.Item />` или кастомная форма). */
    children?: React.ReactNode;
    /** Показывать полоску-ручку для перетаскивания сверху. @default true */
    showHandle?: boolean;
    /** Разрешить закрытие свайпом вниз за шапку/ручку. @default true */
    swipeToClose?: boolean;
    /** Закрывать меню при нажатии на затемнённый фон. @default true */
    closeOnBackdropPress?: boolean;
    /** Показывать кнопку отмены внизу меню. @default false */
    showCancelButton?: boolean;
    /** Текст кнопки отмены. @default 'Отмена' */
    cancelText?: string;
    /** Максимальная высота шторки. @default '80%' */
    maxHeight?: DimensionValue;
    /** Оборачивать содержимое в `ScrollView` (если контент длинный). @default true */
    scrollable?: boolean;
    /** Нижний системный отступ (например, `insets.bottom`). @default 0 */
    bottomInset?: number;
    /** Дополнительный элемент справа в шапке (например, кнопка сброса или закрытия). */
    headerRight?: React.ReactNode;
    /** Дополнительные стили контейнера шторки. */
    style?: StyleProp<ViewStyle>;
    /** Градиентный фон шторки нижнего меню (массив из 2+ цветов). */
    backgroundGradient?: string[];
    /** Начальная точка градиента (`{ x, y }`). @default { x: 0, y: 0 } */
    gradientStart?: LinearGradientPoint;
    /** Конечная точка градиента (`{ x, y }`). @default { x: 0, y: 1 } */
    gradientEnd?: LinearGradientPoint;
    /** Дополнительные стили области содержимого. */
    contentStyle?: StyleProp<ViewStyle>;
    /** Цвет затемнения фона. */
    backdropColor?: string;
    /** Идентификатор для автоматизированного тестирования. */
    testID?: string;
}
/**
 * Выдвижное нижнее меню (`BottomMenu` / Bottom Sheet / Action Sheet) на чистом React Native.
 * Поддерживает плавную анимацию выезда, закрытие свайпом вниз, массив `items`,
 * декларативные `<BottomMenu.Item />` и произвольный контент (`children`).
 */
declare function BottomMenu({ visible, onClose, title, subtitle, items, children, showHandle, swipeToClose, closeOnBackdropPress, showCancelButton, cancelText, maxHeight, scrollable, bottomInset, headerRight, style, backgroundGradient, gradientStart, gradientEnd, contentStyle, backdropColor, testID, }: BottomMenuProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof BottomMenu>;
export default _default;
