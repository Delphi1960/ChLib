import React from "react";
import { ViewStyle, TextStyle, ImageSourcePropType, ImageStyle, StyleProp } from "react-native";
/**
 * Значение размера или отступа в пикселях либо в процентах от базового размера (например, `20` или `'8%'`).
 */
export type ProgressBarSizeValue = number | `${number}%`;
export interface ProgressBarProps {
    /**
     * Режим отображения прогресса.
     * @default 'bar'
     */
    mode?: "bar" | "circle";
    /**
     * Минимальное значение диапазона.
     * @default 0
     */
    min?: number;
    /**
     * Максимальное значение диапазона.
     * @default 1
     */
    max?: number;
    /**
     * Текущее значение прогресса.
     * Если min и max не заданы, должно быть в диапазоне от 0 до 1.
     */
    value: number;
    /**
     * Общая высота компонента (включая рамку/фон).
     * Для `mode="circle"` задаёт диаметр круга.
     * @default 8
     */
    height?: number;
    /**
     * Высота внутренней заливки (прогресса) в пикселях или процентах от `height` (например, `18` или `'75%'`).
     * - Если не указано: равна `height` (100% высоты).
     * - Если меньше `height`: полоса будет уже и автоматически отцентрована по вертикали.
     * Полезно для эффекта "жидкости внутри трубки".
     * Для `mode="circle"` задаёт толщину кольца.
     */
    fillHeight?: ProgressBarSizeValue;
    /**
     * Отступ слева для трека в пикселях или процентах от ширины полосы
     * (например, `30` или `'9%'` — адаптивно для `trackImage` с рамкой на любых экранах).
     * @default 0
     */
    trackPaddingLeft?: ProgressBarSizeValue;
    /**
     * Отступ справа для трека в пикселях или процентах от ширины полосы
     * (например, `20` или `'6%'` — адаптивно для `trackImage` с рамкой на любых экранах).
     * @default 0
     */
    trackPaddingRight?: ProgressBarSizeValue;
    /**
     * Цвет активной полосы (прогресса).
     * Отрисовывается на САМОМ НИЖНЕМ слое (Слой 1).
     */
    activeColor?: string;
    /**
     * Опциональная градиентная заливка активной полосы или кругового кольца (массив из 2+ цветов).
     */
    fillGradient?: string[];
    /**
     * Цвет фона трека (пустой части).
     * Отрисовывается под всем компонентом.
     */
    inactiveColor?: string;
    /**
     * Цвет "вуали" (тонировки).
     * Отрисовывается на СРЕДНЕМ слое (Слой 2):
     * - Поверх активной заливки (`activeColor`).
     * - Но ПОД рамкой (`trackImage`).
     *
     * Если не задан, слой вуали не отрисовывается.
     */
    overlayColor?: string;
    /**
     * Радиус закругления краев всего компонента.
     * По умолчанию `0` при наличии `trackImage`, иначе `height / 2`.
     */
    borderRadius?: number;
    /**
     * Флаг отображения текстового значения под баром (или по центру круга).
     * @default false
     */
    showValue?: boolean;
    /**
     * Отключённое (неактивное) состояние — делает индикатор полупрозрачным.
     * @default false
     */
    disabled?: boolean;
    /**
     * Функция для форматирования текста значения.
     * Пример: `(val) => val.toFixed(1)`
     */
    formatValue?: (value: number) => string;
    /** Стили внешнего контейнера. */
    style?: StyleProp<ViewStyle>;
    /** Стили текста значения. */
    valueTextStyle?: StyleProp<TextStyle>;
    /** Стили самого трека (контейнера полосы). */
    trackStyle?: StyleProp<ViewStyle>;
    /** Стили контейнера заливки. */
    progressStyle?: StyleProp<ViewStyle>;
    /** Аналог progressStyle (для совместимости со Slider). */
    fillStyle?: StyleProp<ViewStyle>;
    /**
     * Изображение рамки/трека.
     * Отрисовывается на САМОМ ВЕРХНЕМ слое (Слой 3).
     * Должно быть PNG с прозрачностью, чтобы сквозь него была видна заливка.
     */
    trackImage?: ImageSourcePropType;
    /** Стили изображения рамки/трека. */
    trackImageStyle?: StyleProp<ImageStyle>;
    /**
     * Изображение текстуры заливки.
     * Отрисовывается внутри контейнера прогресса (Слой 1).
     */
    fillImage?: ImageSourcePropType;
    /** Стили изображения текстуры заливки. */
    fillImageStyle?: StyleProp<ImageStyle>;
    /** Общие стили для изображений (resizeMode и т.д.). */
    imageStyle?: StyleProp<ImageStyle>;
    /** Описание для скринридеров. */
    accessibilityLabel?: string;
    /** Идентификатор для тестирования. */
    testID?: string;
}
declare function ProgressBar({ mode, min, max, value, height, fillHeight, trackPaddingLeft, trackPaddingRight, activeColor, fillGradient, inactiveColor, overlayColor, borderRadius, showValue, disabled, formatValue, style, valueTextStyle, trackStyle, progressStyle, fillStyle, trackImage, trackImageStyle, fillImage, fillImageStyle, imageStyle, accessibilityLabel, testID, }: ProgressBarProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof ProgressBar>;
export default _default;
