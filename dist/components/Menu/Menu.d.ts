import React, { ReactNode } from "react";
import { StyleProp, TextStyle, ViewStyle } from "react-native";
import { LinearGradientPoint } from "../LinearGradient";
/**
 * Координаты точки на экране для позиционирования меню напрямую от места касания.
 */
export interface MenuAnchorPoint {
    x: number;
    y: number;
}
/**
 * Пропсы компонента выпадающего меню Menu.
 */
export interface MenuProps {
    /**
     * Управляет видимостью выпадающего меню.
     */
    visible: boolean;
    /**
     * Коллбек закрытия меню (вызывается при тапе вне меню, системной кнопке «Назад»
     * или при выборе пункта `Menu.Item` с `closeOnPress={true}`).
     */
    onDismiss: () => void;
    /**
     * Якорь, относительно которого открывается меню:
     * - `ReactNode` (например, `<Button />` или `<Icon />`) — меню автоматически измеряет его позицию на экране.
     * - `{ x, y }` — конкретные координаты точки нажатия (`pageX`, `pageY`).
     * - `false` / `null` / не передан — меню открывается по центру экрана (удобно для больших меню с группами).
     */
    anchor?: ReactNode | MenuAnchorPoint | false | null;
    /**
     * Опциональный заголовок вверху карточки меню (например, название объекта).
     */
    title?: string;
    /**
     * Стили заголовка меню.
     */
    titleStyle?: StyleProp<TextStyle>;
    /**
     * Содержимое меню (обычно элементы `<Menu.Item />` или группы `<Menu.Group />`).
     */
    children: ReactNode;
    /**
     * Открывать меню прямо в точке касания пальцем внутри `anchor`,
     * без ручного вычисления `{ x, y }` в коде приложения.
     * @default false
     */
    openAtTouchPoint?: boolean;
    /**
     * Направление выпадения меню:
     * - `'auto'` — автоматически вниз, а если снизу не хватает места — вверх (по умолчанию).
     * - `'bottom'` — всегда вниз от якоря.
     * - `'top'` — всегда вверх от якоря.
     * - `'center'` — по центру экрана (игнорируя позицию якоря).
     * @default 'auto'
     */
    position?: "auto" | "top" | "bottom" | "center";
    /**
     * Отступ между якорем и выпадающим меню в пикселях.
     * @default 4
     */
    anchorOffset?: number;
    /**
     * Минимальная ширина меню в пикселях.
     * @default 180
     */
    minWidth?: number;
    /**
     * Максимальная высота меню в пикселях (при превышении включается вертикальный скролл).
     * По умолчанию `320` для выпадающего меню и `80%` высоты экрана для центрированного.
     */
    maxHeight?: number;
    /**
     * Цвет полупрозрачного фона позади меню.
     * По умолчанию `'transparent'` для выпадающего меню и `'rgba(0, 0, 0, 0.5)'` для центрированного.
     */
    backdropColor?: string;
    /**
     * Стили контейнера-обёртки вокруг `anchor` (если `anchor` — ReactNode).
     */
    anchorContainerStyle?: StyleProp<ViewStyle>;
    /**
     * Стили карточки выпадающего меню.
     */
    contentStyle?: StyleProp<ViewStyle>;
    /**
     * Градиентный фон карточки меню (массив из 2+ цветов).
     */
    backgroundGradient?: string[];
    /** Начальная точка градиента (`{ x, y }`). @default { x: 0, y: 0 } */
    gradientStart?: LinearGradientPoint;
    /** Конечная точка градиента (`{ x, y }`). @default { x: 0, y: 1 } */
    gradientEnd?: LinearGradientPoint;
    /**
     * Идентификатор для автоматизированного тестирования.
     */
    testID?: string;
}
/**
 * Компонент выпадающего меню (`Menu`).
 * - При передаче `anchor` (элемент или `{ x, y }`) автоматически измеряет позицию и открывается вниз или вверх.
 * - При `anchor={false}` (или без `anchor`, или при `position="center"`) открывается по центру экрана.
 */
declare function Menu({ visible, onDismiss, anchor, openAtTouchPoint, title, titleStyle, children, position, anchorOffset, minWidth, maxHeight, backdropColor, anchorContainerStyle, contentStyle, backgroundGradient, gradientStart, gradientEnd, testID, }: MenuProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof Menu>;
export default _default;
