import React, { ComponentType } from 'react';
import { StyleProp, TextStyle } from 'react-native';
export type IconFamilyType = 'foundation' | 'ionicon' | 'material' | 'material-community' | (string & {});
export interface IconProps {
    name: string;
    family?: IconFamilyType;
    size?: number;
    color?: string;
    style?: StyleProp<TextStyle>;
    /**
     * Пользовательский компонент иконки.
     * Имеет приоритет над family.
     */
    IconComponent?: ComponentType<any>;
}
/**
 * Регистрирует семейство иконок.
 *
 * Пример:
 * registerIconFamily('Ionicons', Ionicons);
 */
export declare const registerIconFamily: (family: string, Component: ComponentType<any>) => void;
export default function Icon({ name, family, size, color, style, IconComponent, }: IconProps): React.JSX.Element;
