import React from "react";
import { ViewStyle, TextStyle, GestureResponderEvent, StyleProp, ImageSourcePropType, ImageStyle } from "react-native";
/**
 * Режим отображения кнопки.
 * - `'standart'` — залитая кнопка с тенью (по умолчанию)
 * - `'outlined'` — прозрачная кнопка с рамкой
 * - `'text'` — текстовая кнопка без фона и рамки
 * - `'icon'` — кнопка-иконка без отступов и фона
 * - `'image'` — кнопка с фоновым изображением
 */
export type ButtonMode = "text" | "outlined" | "standart" | "icon" | "image";
/**
 * Размер кнопки.
 * - `'small'` — компактная кнопка для рядов на узких экранах
 * - `'medium'` — стандартный размер (по умолчанию)
 * - `'large'` — крупная акцентная кнопка
 */
export type ButtonSize = "small" | "medium" | "large";
/**
 * Пропсы компонента Button.
 */
export interface ButtonProps {
    /** Текст на кнопке. */
    title?: string;
    /** Обработчик нажатия. */
    onPress?: (event: GestureResponderEvent) => void;
    /** Обработчик долгого нажатия. */
    onLongPress?: (event: GestureResponderEvent) => void;
    /** Стили контейнера кнопки (алиас: `style`). */
    buttonStyle?: StyleProp<ViewStyle>;
    /** Стили контейнера кнопки (стандартный проп React Native). */
    style?: StyleProp<ViewStyle>;
    /** Стили текста кнопки. */
    textStyle?: StyleProp<TextStyle>;
    /** Выделяет кнопку активным цветом фона (`theme.colors.button.activeBackground`). */
    isActive?: boolean;
    /** Имя векторной иконки. */
    iconName?: string;
    /** Семейство векторных иконок (например, `'MaterialCommunityIcons'`, `'FontAwesome'`). */
    iconFamily?: string;
    /** Размер иконки (или картинки) в пикселях. */
    iconSize?: number;
    /** Цвет иконки (перекрывает цвет из темы). */
    iconColor?: string;
    /** Источник изображения (для иконки-картинки или фона в `mode="image"`). */
    imageSource?: ImageSourcePropType;
    /** Стили изображения. */
    imageStyle?: StyleProp<ImageStyle>;
    /** Расположение иконки / картинки относительно текста. @default 'left' */
    iconPosition?: "left" | "right";
    /** Отключает кнопку. @default false */
    disabled?: boolean;
    /** Показывает индикатор загрузки и блокирует нажатия. @default false */
    loading?: boolean;
    /** Стили контейнера кнопки в отключённом состоянии. */
    styleDisabled?: StyleProp<ViewStyle>;
    /** Режим отображения кнопки. @default 'standart' */
    mode?: ButtonMode;
    /** Размер кнопки (`'small'` | `'medium'` | `'large'`). @default 'medium' */
    size?: ButtonSize;
    /** Описание для скринридеров (TalkBack / VoiceOver). */
    accessibilityLabel?: string;
    /** Идентификатор для автоматизированного тестирования. */
    testID?: string;
}
/**
 * Универсальный компонент кнопки с поддержкой 5 режимов (`standart`, `outlined`, `text`, `icon`, `image`),
 * иконок, изображений, состояния загрузки (`loading`) и автоматической адаптацией к теме.
 */
declare function Button({ title, onPress, onLongPress, buttonStyle, style, textStyle, isActive, iconName, iconFamily, iconSize, iconColor, imageSource, imageStyle, iconPosition, disabled, loading, styleDisabled, mode, size, accessibilityLabel, testID, }: ButtonProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof Button>;
export default _default;
