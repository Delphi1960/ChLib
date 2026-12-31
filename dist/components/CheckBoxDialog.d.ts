import React from 'react';
import { StyleProp, TextStyle, ViewStyle } from 'react-native';
import type { LinearGradientPoint } from './LinearGradient';
/**
 * Вариант выбора в `CheckBoxDialog`.
 */
export interface CheckBoxDialogOption<T extends string | number = string> {
    /** Основной текст пункта. */
    label: string;
    /** Уникальное значение пункта (строка или число). */
    value: T;
    /** Дополнительное пояснение под основным текстом. */
    description?: string;
    /** Отключает изменение этого пункта. @default false */
    disabled?: boolean;
}
/**
 * Пропсы компонента `CheckBoxDialog` — готового модального диалога множественного выбора.
 */
export interface CheckBoxDialogProps<T extends string | number = string> {
    /** Управляет видимостью диалога. */
    visible: boolean;
    /** Заголовок диалога. */
    title?: string;
    /** Дополнительное пояснение под заголовком. */
    message?: string;
    /** Список вариантов выбора. */
    options: CheckBoxDialogOption<T>[];
    /** Текущий массив выбранных значений. */
    values: T[];
    /** Колбэк подтверждения выбора (возвращает итоговый массив выбранных значений). */
    onConfirm?: (values: T[]) => void;
    /** Колбэк отмены / закрытия диалога (сбрасывает неподтверждённые изменения). */
    onCancel?: () => void;
    /** Показывать строку «Выбрать все» вверху списка. @default false */
    showSelectAll?: boolean;
    /** Текст строки «Выбрать все». @default 'Выбрать все' */
    selectAllText?: string;
    /** Минимальное количество выбранных пунктов (подсказка и защита подтверждения). */
    minSelected?: number;
    /** Максимальное количество выбранных пунктов (блокирует выбор лишних). */
    maxSelected?: number;
    /** Текст кнопки подтверждения. @default 'Готово' */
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
    /** Цвет отмеченного чекбокса (перекрывает тему). */
    checkBoxColor?: string;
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
 * Готовый модальный диалог множественного выбора (`CheckBoxDialog`) на базе `ModalDialog` и `CheckBox`.
 * Сам хранит временный список выбранных элементов до подтверждения, поддерживает «Выбрать все»
 * и ограничения `minSelected` / `maxSelected`.
 */
declare function CheckBoxDialog<T extends string | number = string>({ visible, title, message, options, values, onConfirm, onCancel, showSelectAll, selectAllText, minSelected, maxSelected, confirmText, cancelText, animationType, backdropColor, closeOnBackdropPress, maxListHeight, showDividers, checkBoxColor, modalStyle, backgroundGradient, gradientStart, gradientEnd, titleStyle, messageStyle, testID, }: CheckBoxDialogProps<T>): React.JSX.Element;
export default CheckBoxDialog;
