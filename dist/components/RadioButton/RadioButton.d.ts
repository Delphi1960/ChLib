import React, { ReactNode } from 'react';
import { StyleProp, ViewStyle, TextStyle } from 'react-native';
import { RadioButtonValue } from './RadioButtonGroup';
/**
 * Пропсы компонента RadioButton.
 */
export interface RadioButtonProps {
    /**
     * Уникальное значение этой радиокнопки (строка или число).
     */
    value: RadioButtonValue;
    /**
     * Подпись рядом с радиокнопкой (строка или кастомный ReactNode).
     */
    label?: ReactNode;
    /**
     * Состояние выбора для автономного режима (вне RadioButton.Group).
     * Если кнопка находится внутри RadioButton.Group, состояние определяется автоматически.
     */
    checked?: boolean;
    /**
     * Коллбек при нажатии.
     * Внутри RadioButton.Group вызывается дополнительно к onValueChange группы.
     */
    onPress?: (value: RadioButtonValue) => void;
    /**
     * Отключает радиокнопку.
     * @default false
     */
    disabled?: boolean;
    /**
     * Цвет кольца и внутренней точки в выбранном состоянии.
     * По умолчанию берется из темы (theme.colors.checkbox.checkedColor).
     */
    color?: string;
    /**
     * Цвет внешнего кольца в невыбранном состоянии.
     * По умолчанию берется из темы (theme.colors.checkbox.uncheckedColor).
     */
    uncheckedColor?: string;
    /**
     * Диаметр внешнего круга радиокнопки в пикселях.
     * @default 22
     */
    size?: number;
    /**
     * Толщина границы внешнего кольца в пикселях.
     * @default 2
     */
    borderWidth?: number;
    /**
     * Расположение подписи относительно кружка: слева или справа.
     * @default 'right'
     */
    labelPosition?: 'left' | 'right';
    /**
     * Включает плавную анимацию появления внутренней точки.
     * @default true
     */
    animated?: boolean;
    /**
     * Стили контейнера радиокнопки (Pressable).
     */
    containerStyle?: StyleProp<ViewStyle>;
    /**
     * Стили текста подписи (если label передан строкой).
     */
    labelStyle?: StyleProp<TextStyle>;
    /**
     * Стили текста подписи в отключенном состоянии.
     */
    disabledLabelStyle?: StyleProp<TextStyle>;
}
/**
 * Компонент радиокнопки, отрисованный через View (внешнее кольцо + анимированная внутренняя точка).
 * Может использоваться как внутри RadioButton.Group, так и автономно.
 */
export default function RadioButton({ value, label, checked, onPress, disabled, color, uncheckedColor, size, borderWidth, labelPosition, animated, containerStyle, labelStyle, disabledLabelStyle, }: RadioButtonProps): React.JSX.Element;
