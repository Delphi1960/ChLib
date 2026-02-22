import { ComponentType } from "react";
import { StyleProp, TextStyle } from "react-native";
export type IconFamilyType = 'foundation' | 'ionicon' | 'material' | 'material-community' | (string & {});
export interface IconProps {
    name: string;
    family?: IconFamilyType;
    size?: number;
    color?: string;
    style?: StyleProp<TextStyle>;
    /**
     * Пользовательский компонент иконки для прямого рендера (переопределяет family)
     */
    IconComponent?: ComponentType<any>;
}
/**
 * Глобальная конфигурация сторонней библиотеки иконок.
 * @param family Имя семейства (например, "FontAwesome")
 * @param Component Значение импорта (например, FontAwesome)
 */
export declare const registerIconFamily: (family: string, Component: ComponentType<any>) => void;
export default function Icon({ name, family, size, color, style, IconComponent }: IconProps): import("react/jsx-runtime").JSX.Element;
