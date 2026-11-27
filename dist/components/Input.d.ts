import React from "react";
import { ViewStyle, TextStyle, TextInputProps, StyleProp } from "react-native";
/**
 * Пропсы компонента Input.
 * Наследует все стандартные пропсы `TextInputProps` из React Native.
 */
export interface InputProps extends TextInputProps {
    /**
     * Заголовок (лейбл), отображаемый над полем ввода.
     */
    label?: string;
    /**
     * Текст ошибки под полем. При наличии подсвечивает рамку цветом ошибки.
     */
    errorText?: string;
    /**
     * Текст-подсказка под полем (отображается, если не задан `errorText`).
     */
    helperText?: string;
    /**
     * Иконка или любой ReactNode слева внутри поля ввода.
     */
    leftIcon?: React.ReactNode;
    /**
     * Иконка или любой ReactNode справа внутри поля ввода (например, кнопка показа пароля).
     */
    rightIcon?: React.ReactNode;
    /**
     * Показывает кнопку быстрой очистки (`close-circle`), когда в поле есть текст (`value`)
     * и поле доступно для редактирования.
     * @default false
     */
    clearable?: boolean;
    /**
     * Коллбек при нажатии на кнопку очистки (вызывается дополнительно к `onChangeText?.('')`).
     */
    onClear?: () => void;
    /**
     * Отключает поле ввода (`editable = false`) и визуально приглушает его.
     * @default false
     */
    disabled?: boolean;
    /**
     * Стили внешнего контейнера всего компонента (включая лейбл и ошибку).
     */
    containerStyle?: StyleProp<ViewStyle>;
    /**
     * Стили рамки/обёртки поля ввода (включая иконки).
     */
    inputContainerStyle?: StyleProp<ViewStyle>;
    /**
     * Стили самого `TextInput` (объединяются со стандартным пропом `style`).
     */
    inputStyle?: StyleProp<TextStyle>;
    /**
     * Стили текста заголовка (`label`).
     */
    labelStyle?: StyleProp<TextStyle>;
    /**
     * Стили текста ошибки (`errorText`).
     */
    errorStyle?: StyleProp<TextStyle>;
    /**
     * Стили текста подсказки (`helperText`).
     */
    helperStyle?: StyleProp<TextStyle>;
}
declare const _default: React.NamedExoticComponent<InputProps & React.RefAttributes<any>>;
export default _default;
