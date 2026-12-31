import React, { ReactNode } from 'react';
import { DimensionValue, StyleProp, TextStyle, ViewStyle } from 'react-native';
import { LinearGradientPoint } from './LinearGradient';
/**
 * Координаты точки на экране для позиционирования `InfoModal` от места касания.
 */
export interface InfoModalAnchorPoint {
    x: number;
    y: number;
}
/**
 * Пропсы компонента `InfoModal` — информационного модального окна,
 * открывающегося от якоря, от точки нажатия или по центру экрана.
 */
export interface InfoModalProps {
    /** Управляет видимостью окна. */
    visible: boolean;
    /** Колбэк закрытия окна (при тапе вне окна, нажатии на крестик или кнопке «Назад»). */
    onDismiss: () => void;
    /**
     * Якорь, относительно которого открывается окно:
     * - `ReactNode` (например, кнопка или карточка) — позиция измеряется автоматически.
     * - `{ x, y }` — конкретные координаты точки нажатия (`pageX`, `pageY`).
     * - `false` / `null` / не передан — окно открывается по центру экрана.
     */
    anchor?: ReactNode | InfoModalAnchorPoint | false | null;
    /**
     * Открывать окно прямо в точке касания пальцем внутри `anchor`,
     * без ручного вычисления `{ x, y }`.
     * @default false
     */
    openAtTouchPoint?: boolean;
    /**
     * Направление открытия относительно якоря:
     * - `'auto'` — вниз, а при нехватке места — вверх (по умолчанию).
     * - `'bottom'` — всегда вниз от якоря.
     * - `'top'` — всегда вверх от якоря.
     * - `'center'` — по центру экрана.
     * @default 'auto'
     */
    position?: 'auto' | 'top' | 'bottom' | 'center';
    /** Отступ между якорем и окном в пикселях. @default 6 */
    anchorOffset?: number;
    /** Заголовок в шапке окна. */
    title?: string;
    /** Подзаголовок под заголовком (например, имя файла или дата). */
    subtitle?: string;
    /** Показывать кнопку закрытия «×» в правом верхнем углу. @default true */
    showCloseButton?: boolean;
    /** Цвет иконки крестика «×». */
    closeIconColor?: string;
    /** Показывать разделитель под шапкой (когда задан `title` или `subtitle`). @default true */
    headerDivider?: boolean;
    /** Цвет разделителя под шапкой. */
    headerDividerColor?: string;
    /** Толщина разделителя под шапкой в пикселях. @default 1 */
    headerDividerThickness?: number;
    /** Закрывать окно при нажатии на область вне окна. @default true */
    closeOnBackdropPress?: boolean;
    /** Цвет затемнения фона позади окна. По умолчанию `'rgba(0, 0, 0, 0.25)'` (для `center` — `'rgba(0, 0, 0, 0.45)'`). */
    backdropColor?: string;
    /** Ширина окна (число или проценты, например `'88%'`). */
    width?: DimensionValue;
    /** Минимальная ширина окна в пикселях. @default 240 */
    minWidth?: number;
    /** Максимальная ширина окна в пикселях. По умолчанию `screenWidth - 24`. */
    maxWidth?: number;
    /** Максимальная высота окна в пикселях (при превышении включается скролл). По умолчанию `80%` высоты экрана. */
    maxHeight?: number;
    /** Оборачивать содержимое в `ScrollView`. @default true */
    scrollable?: boolean;
    /** Содержимое информационного окна. */
    children?: ReactNode;
    /** Стили заголовка. */
    titleStyle?: StyleProp<TextStyle>;
    /** Стили подзаголовка. */
    subtitleStyle?: StyleProp<TextStyle>;
    /** Стили контейнера-обёртки вокруг `anchor`. */
    anchorContainerStyle?: StyleProp<ViewStyle>;
    /** Стили карточки окна. */
    contentStyle?: StyleProp<ViewStyle>;
    /** Градиентный фон карточки окна (массив из 2+ цветов). */
    backgroundGradient?: string[];
    /** Начальная точка градиента (`{ x, y }`). @default { x: 0, y: 0 } */
    gradientStart?: LinearGradientPoint;
    /** Конечная точка градиента (`{ x, y }`). @default { x: 0, y: 1 } */
    gradientEnd?: LinearGradientPoint;
    /** Стили области содержимого внутри окна. */
    bodyStyle?: StyleProp<ViewStyle>;
    /** Идентификатор для автоматизированного тестирования. */
    testID?: string;
}
/**
 * Информационное модальное окно (`InfoModal`).
 * Открывается как `Menu` — от якоря, от точки касания (`{ x, y }` или `openAtTouchPoint`)
 * либо по центру экрана. Закрывается по тапу вне окна, кнопке «Назад» или крестику «×».
 */
declare function InfoModal({ visible, onDismiss, anchor, openAtTouchPoint, position, anchorOffset, title, subtitle, showCloseButton, closeIconColor, headerDivider, headerDividerColor, headerDividerThickness, closeOnBackdropPress, backdropColor, width, minWidth, maxWidth, maxHeight, scrollable, children, titleStyle, subtitleStyle, anchorContainerStyle, contentStyle, backgroundGradient, gradientStart, gradientEnd, bodyStyle, testID, }: InfoModalProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof InfoModal>;
export default _default;
