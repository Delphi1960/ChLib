import React from "react";
import { StyleProp, ViewStyle, TextStyle, DimensionValue } from "react-native";
/**
 * Пропсы компонента разделителя Divider.
 */
export interface DividerProps {
    /**
     * Опциональный текст внутри разделителя (например, "ИЛИ", "Сегодня").
     */
    title?: string;
    /**
     * Дополнительные стили текста разделителя.
     */
    titleStyle?: StyleProp<TextStyle>;
    /**
     * Цвет линии разделителя.
     * По умолчанию берется `theme.colors.divider` из текущей темы.
     */
    color?: string;
    /**
     * Цвет текста разделителя.
     * По умолчанию берется `theme.colors.text` из текущей темы.
     */
    textColor?: string;
    /**
     * Ширина разделителя.
     * - В горизонтальном режиме по умолчанию растягивается по родителю (`alignSelf: "stretch"`).
     * - В вертикальном режиме (без текста) по умолчанию равна `thickness`.
     */
    width?: DimensionValue;
    /**
     * Высота разделителя.
     * - В горизонтальном режиме (без текста) по умолчанию равна `thickness`.
     * - В вертикальном режиме по умолчанию растягивается по родителю (`alignSelf: "stretch"`).
     */
    height?: DimensionValue;
    /**
     * Толщина линии в пикселях (работает как для горизонтального, так и для вертикального режима).
     * @default StyleSheet.hairlineWidth
     */
    thickness?: number;
    /**
     * Выравнивание самого контейнера разделителя (`alignSelf`), когда задан явный размер:
     * - Для горизонтального: `'left'` | `'center'` | `'right'`
     * - Для вертикального (внутри row): `'left'` (верх) | `'center'` | `'right'` (низ)
     * @default 'center'
     */
    position?: "left" | "center" | "right";
    /**
     * Расположение текста `title` вдоль линии:
     * - `'left'` — в начале линии (слева / сверху)
     * - `'center'` — по центру между двумя отрезками
     * - `'right'` — в конце линии (справа / снизу)
     * @default 'center'
     */
    textPosition?: "left" | "center" | "right";
    /**
     * Дополнительные стили внешнего контейнера разделителя (удобно задавать margin).
     */
    style?: StyleProp<ViewStyle>;
    /**
     * Ориентация разделителя:
     * - `false` — горизонтальная линия
     * - `true` — вертикальная линия
     * @default false
     */
    vertical?: boolean;
}
/**
 * Компонент визуального разделителя (горизонтального или вертикального),
 * с поддержкой опциональной текстовой подписи `title` и автоматической поддержкой тем.
 */
declare function Divider({ title, titleStyle, color, textColor, width, height, thickness, position, textPosition, style, vertical, }: DividerProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof Divider>;
export default _default;
