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
 * По умолчанию компонент <Icon /> в вашей библиотеке умеет рисовать только иконки MaterialDesignIcons
 * (они вшиты как базовый набор или так называемый "фоллбэк").
 * Для того, чтобы использовать в приложении, например, FontAwesome или Ionicons,
 * не нужно в каждом файле импортировать эти пакеты напрямую. Вместо этого
 * в chlib-react-native реализован глобальный реестр иконок (iconRegistry).
 * Функция registerIconFamily  как раз и добавляет новые библиотеки в этот реестр:
 *
 * Пример использования в реальном проекте:
 * Обычно это делается один раз при старте приложения (например,
 * в самом начале
 * App.tsx или index.js
 *
 * import FontAwesome from 'react-native-vector-icons/FontAwesome';
 * import Ionicons from 'react-native-vector-icons/Ionicons';
 * import { registerIconFamily } from 'chlib-react-native';
 * // Регистрируем нужные наборы иконок:
 * registerIconFamily('FontAwesome', FontAwesome);
 * registerIconFamily('Ionicons', Ionicons);
 *
 * Глобальная конфигурация сторонней библиотеки иконок.
 * @param family Имя семейства (например, "FontAwesome")
 * @param Component Значение импорта (например, FontAwesome)
 */
export declare const registerIconFamily: (family: string, Component: ComponentType<any>) => void;
export default function Icon({ name, family, size, color, style, IconComponent }: IconProps): import("react/jsx-runtime").JSX.Element;
