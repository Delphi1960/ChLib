import React from "react";
import { ViewStyle, TextStyle, StyleProp, GestureResponderEvent } from "react-native";
import { IconFamilyType } from "./Icon";
/**
 * Пропсы компонента переключателя ButtonSwitch.
 */
export interface ButtonSwitchProps {
    /**
     * Обработчик нажатия. Получает новое состояние переключения (`nextPressed`).
     */
    onPress?: (nextPressed: boolean) => void;
    /**
     * Обработчик долгого нажатия.
     */
    onLongPress?: (event: GestureResponderEvent) => void;
    /**
     * Семейство иконки в выключенном состоянии.
     * Если не указано, используется `iconOnFamily`.
     */
    iconOffFamily?: IconFamilyType;
    /**
     * Имя иконки в выключенном состоянии.
     * Если не указано, используется `nameIconOn`.
     */
    nameIconOff?: string;
    /**
     * Цвет иконки в выключенном состоянии.
     * По умолчанию берется `theme.colors.buttonSwitch.colorIconOff`.
     */
    colorIconOff?: string;
    /**
     * Подпись под иконкой в выключенном состоянии.
     */
    textIconOff?: string;
    /**
     * Стили подписи в выключенном состоянии.
     */
    textOffStyle?: StyleProp<TextStyle>;
    /**
     * Семейство иконки во включённом состоянии.
     */
    iconOnFamily?: IconFamilyType;
    /**
     * Имя иконки во включённом состоянии.
     */
    nameIconOn: string;
    /**
     * Цвет иконки во включённом состоянии.
     * По умолчанию берется `theme.colors.buttonSwitch.colorIconOn`.
     */
    colorIconOn?: string;
    /**
     * Подпись под иконкой во включённом состоянии.
     */
    textIconOn?: string;
    /**
     * Стили подписи во включённом состоянии.
     */
    textOnStyle?: StyleProp<TextStyle>;
    /**
     * Размер иконки в пикселях.
     * @default 40
     */
    sizeIcon?: number;
    /**
     * Контролируемое состояние переключения (передаётся снаружи).
     * Если не указано, компонент управляет состоянием самостоятельно.
     */
    pressed?: boolean;
    /**
     * Начальное состояние для неконтролируемого режима (когда `pressed` не передан).
     * @default false
     */
    defaultPressed?: boolean;
    /**
     * Отключает переключатель и блокирует нажатия.
     * @default false
     */
    disabled?: boolean;
    /**
     * Стили контейнера кнопки (алиас: `style`).
     */
    buttonStyle?: StyleProp<ViewStyle>;
    /**
     * Стили контейнера кнопки (стандартный проп React Native).
     */
    style?: StyleProp<ViewStyle>;
    /**
     * Описание для скринридеров (TalkBack / VoiceOver).
     */
    accessibilityLabel?: string;
    /**
     * Идентификатор для автоматизированного тестирования.
     */
    testID?: string;
}
/**
 * Кнопка-переключатель на базе иконки с опциональной подписью.
 * Поддерживает контролируемый (`pressed`) и неконтролируемый (`defaultPressed`) режимы,
 * разные иконки/цвета/тексты для состояний вкл/выкл и автоматическую адаптацию к теме.
 */
declare function ButtonSwitch({ onPress, onLongPress, iconOffFamily, nameIconOff, colorIconOff, textIconOff, textOffStyle, iconOnFamily, nameIconOn, colorIconOn, textIconOn, textOnStyle, sizeIcon, pressed: pressedProp, defaultPressed, disabled, buttonStyle, style, accessibilityLabel, testID, }: ButtonSwitchProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof ButtonSwitch>;
export default _default;
