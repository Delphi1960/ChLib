import React from 'react';
import { StyleProp, TextStyle, ViewStyle } from 'react-native';
import type { LinearGradientPoint } from './LinearGradient';
/**
 * Вариант выбора в `RadioDialog`.
 */
export interface RadioDialogOption<T extends string | number = string> {
    /** Основной текст пункта. */
    label: string;
    /** Уникальное значение пункта (строка или число). */
    value: T;
    /** Дополнительное пояснение под основным текстом. */
    description?: string;
    /** Отключает выбор этого пункта. @default false */
    disabled?: boolean;
}
/**
 * Пропсы компонента `RadioDialog` — готового модального диалога одиночного выбора.
 */
export interface RadioDialogProps<T extends string | number = string> {
    /** Управляет видимостью диалога. */
    visible: boolean;
    /** Заголовок диалога. */
    title?: string;
    /** Дополнительное пояснение под заголовком. */
    message?: string;
    /** Список вариантов выбора. */
    options: RadioDialogOption<T>[];
    /** Текущее выбранное значение. */
    value?: T;
    /**
     * Колбэк подтверждения выбора (возвращает выбранное значение).
     * При `confirmOnSelect={true}` вызывается сразу при нажатии на пункт.
     */
    onConfirm?: (value: T) => void;
    /** Колбэк отмены / закрытия диалога (сбрасывает неподтверждённый выбор). */
    onCancel?: () => void;
    /**
     * Мгновенное подтверждение при нажатии на вариант (без кнопки «Выбрать»).
     * @default false
     */
    confirmOnSelect?: boolean;
    /** Текст кнопки подтверждения. @default 'Выбрать' */
    confirmText?: string;
    /** Текст кнопки отмены. @default 'Отмена' */
    cancelText?: string;
    /** Анимация появления модального окна. @default 'fade' */
    animationType?: 'none' | 'slide' | 'fade';
    /** Цвет затемнения фона. */
    backdropColor?: string;
    /** Закрывать диалог при нажатии на фон снаружи. @default true */
    closeOnBackdropPress?: boolean;
    /** Максимальная высота прокручиваемого списка вариантов. @default 320 */
    maxListHeight?: number;
    /** Показывать тонкие разделители между пунктами. @default true */
    showDividers?: boolean;
    /** Цвет активной радиокнопки (перекрывает тему). */
    radioColor?: string;
    /** Стили карточки модального окна. */
    modalStyle?: StyleProp<ViewStyle>;
    /** Градиентный фон карточки диалога (массив из 2+ цветов). */
    backgroundGradient?: string[];
    /** Начальная точка градиента (`{ x, y }`). @default { x: 0, y: 0 } */
    gradientStart?: LinearGradientPoint;
    /** Конечная точка градиента (`{ x, y }`). @default { x: 0, y: 1 } */
    gradientEnd?: LinearGradientPoint;
    /** Стили заголовка. */
    titleStyle?: StyleProp<TextStyle>;
    /** Стили пояснения. */
    messageStyle?: StyleProp<TextStyle>;
    /** Идентификатор для автоматизированного тестирования. */
    testID?: string;
}
/**
 * Готовый модальный диалог одиночного выбора (`RadioDialog`) на базе `ModalDialog` и `RadioButton`.
 * Сам управляет временным выбором до подтверждения и поддерживает мгновенный выбор (`confirmOnSelect`).
 */
declare function RadioDialog<T extends string | number = string>({ visible, title, message, options, value, onConfirm, onCancel, confirmOnSelect, confirmText, cancelText, animationType, backdropColor, closeOnBackdropPress, maxListHeight, showDividers, radioColor, modalStyle, backgroundGradient, gradientStart, gradientEnd, titleStyle, messageStyle, testID, }: RadioDialogProps<T>): React.JSX.Element;
export default RadioDialog;
