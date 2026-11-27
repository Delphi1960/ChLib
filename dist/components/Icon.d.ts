import React, { ComponentType } from "react";
import { StyleProp, TextStyle } from "react-native";
/**
 * Имя семейства векторных иконок.
 * Поддерживает встроенные алиасы (`'materialdesignicons'`, `'material'`, `'material-community'`)
 * и любые пользовательские семейства, зарегистрированные через `registerIconFamily`.
 */
export type IconFamilyType = "foundation" | "ionicon" | "material" | "material-community" | "materialdesignicons" | (string & {});
/**
 * Пропсы компонента Icon.
 */
export interface IconProps {
    /**
     * Имя иконки в выбранном семействе (например, `'home'`, `'account'`, `'heart'`).
     */
    name: string;
    /**
     * Семейство иконок (например, `'material-community'`, `'ionicon'`, `'FontAwesome'`).
     * Если не указано, используется `MaterialDesignIcons`.
     */
    family?: IconFamilyType;
    /**
     * Размер иконки в пикселях.
     * @default 20
     */
    size?: number;
    /**
     * Цвет иконки.
     * По умолчанию берется `theme.colors.icon` из текущей темы.
     */
    color?: string;
    /**
     * Дополнительные стили иконки.
     */
    style?: StyleProp<TextStyle>;
    /**
     * Пользовательский компонент иконки для прямого рендера (переопределяет `family`).
     * Удобно для SVG-иконок и кастомных векторных компонентов.
     */
    IconComponent?: ComponentType<any>;
    /**
     * Описание иконки для скринридеров (TalkBack / VoiceOver).
     */
    accessibilityLabel?: string;
    /**
     * Идентификатор для автоматизированного тестирования.
     */
    testID?: string;
}
/**
 * Глобально регистрирует стороннее семейство иконок в реестре библиотеки `cherrylib-react-native`.
 * Обычно вызывается один раз при старте приложения (в `App.tsx` или `index.js`).
 *
 * @example
 * import { Ionicons } from '@react-native-vector-icons/ionicons';
 * import { registerIconFamily } from 'cherrylib-react-native';
 * registerIconFamily('ionicon', Ionicons);
 *
 * @param family Имя семейства (регистронезависимо, например `'FontAwesome'`)
 * @param Component Компонент иконок
 */
export declare const registerIconFamily: (family: string, Component: ComponentType<any>) => void;
/**
 * Проверяет, зарегистрировано ли указанное семейство иконок.
 */
export declare const hasIconFamily: (family: string) => boolean;
/**
 * Универсальный компонент векторной иконки с поддержкой глобального реестра семейств
 * (`registerIconFamily`), кастомных компонентов (`IconComponent`) и автоматической адаптацией к теме.
 */
declare function Icon({ name, family, size, color, style, IconComponent, accessibilityLabel, testID, }: IconProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof Icon>;
export default _default;
