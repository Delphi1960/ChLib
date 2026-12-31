import React, { ReactNode } from "react";
import { ViewStyle, TextStyle, StyleProp } from "react-native";
import { LinearGradientPoint } from "./LinearGradient";
/**
 * Пропсы компонента модального окна ChModal.
 */
export interface ModalDialogProps {
    /**
     * Управляет видимостью модального окна.
     */
    visible: boolean;
    /**
     * Тип анимации появления модального окна.
     * @default 'slide'
     */
    animationType?: "none" | "slide" | "fade";
    /**
     * Цвет полупрозрачного затемнения позади модального окна.
     * Передайте `'transparent'`, чтобы убрать затемнение.
     * @default 'rgba(0, 0, 0, 0.5)'
     */
    backdropColor?: string;
    /**
     * Закрывать ли модальное окно при нажатии на затемнённый фон снаружи
     * (вызывает `onCancel` или `onIgnore`).
     * @default false
     */
    closeOnBackdropPress?: boolean;
    /**
     * Заголовок модального окна.
     */
    title?: string;
    /**
     * Текст сообщения внутри модального окна.
     */
    message?: string;
    /**
     * Стили контейнера (карточки) модального окна.
     */
    modalStyle?: StyleProp<ViewStyle>;
    /**
     * Градиентный фон карточки окна (массив из 2+ цветов, например `['#EFF6FF', '#DBEAFE']`).
     */
    backgroundGradient?: string[];
    /** Начальная точка градиента (`{ x, y }`). @default { x: 0, y: 0 } */
    gradientStart?: LinearGradientPoint;
    /** Конечная точка градиента (`{ x, y }`). @default { x: 0, y: 1 } */
    gradientEnd?: LinearGradientPoint;
    /**
     * Стили заголовка.
     */
    titleStyle?: StyleProp<TextStyle>;
    /**
     * Стили текста сообщения.
     */
    messageStyle?: StyleProp<TextStyle>;
    /**
     * Текст кнопки подтверждения (`onConfirm`).
     * @default 'Да'
     */
    confirmText?: string;
    /**
     * Текст кнопки отмены (`onCancel`).
     * @default 'Отменить'
     */
    cancelText?: string;
    /**
     * Текст кнопки отказа (`onNo`).
     * @default 'Нет'
     */
    noText?: string;
    /**
     * Общие стили текста на кнопках действий.
     */
    textButtonStyle?: StyleProp<TextStyle>;
    /**
     * Стили кнопки подтверждения.
     */
    buttonStyleConfirm?: StyleProp<ViewStyle>;
    /**
     * Стили кнопки отказа (`onNo`).
     */
    buttonStyleNo?: StyleProp<ViewStyle>;
    /**
     * Стили кнопки отмены (`onCancel`).
     */
    buttonStyleCancel?: StyleProp<ViewStyle>;
    /**
     * Стили круглой кнопки закрытия в углу (`onIgnore`).
     */
    buttonStyleIgnore?: StyleProp<ViewStyle>;
    /**
     * Цвет иконок на кнопках действий (по умолчанию `theme.colors.button.textColor`).
     */
    iconColor?: string;
    /**
     * Имя иконки кнопки подтверждения.
     * @default 'check-all'
     */
    iconConfirm?: string;
    /**
     * Алиас для `iconConfirm` (сохранен для обратной совместимости).
     */
    iconCoonfirm?: string;
    /**
     * Имя иконки кнопки отказа (`onNo`).
     * @default 'close-thick'
     */
    iconNo?: string;
    /**
     * Имя иконки кнопки отмены (`onCancel`).
     * @default 'cancel'
     */
    iconCancel?: string;
    /**
     * Обработчик кнопки подтверждения (при передаче отображается кнопка `confirmText`).
     */
    onConfirm?: () => void;
    /**
     * Обработчик кнопки отказа (при передаче отображается кнопка `noText`).
     */
    onNo?: () => void;
    /**
     * Обработчик кнопки отмены (при передаче отображается кнопка `cancelText` и привязывается к системной кнопке «Назад»).
     */
    onCancel?: () => void;
    /**
     * Обработчик круглой кнопки закрытия `×` в левом верхнем углу окна.
     */
    onIgnore?: () => void;
    /**
     * Произвольное содержимое, отображаемое внутри модального окна под сообщением.
     */
    children?: ReactNode;
    /**
     * Идентификатор для автоматизированного тестирования.
     */
    testID?: string;
}
/**
 * Универсальное модальное окно с поддержкой заголовка, сообщения, произвольного контента (`children`),
 * гибкой панели из 1–3 кнопок (`onConfirm`, `onCancel`, `onNo`), кнопки закрытия `×` (`onIgnore`),
 * затемнённого фона и автоматической адаптацией к светлой/тёмной теме.
 */
declare function ModalDialog({ visible, animationType, backdropColor, closeOnBackdropPress, modalStyle, backgroundGradient, gradientStart, gradientEnd, title, message, titleStyle, messageStyle, confirmText, cancelText, noText, textButtonStyle, buttonStyleConfirm, buttonStyleNo, buttonStyleCancel, buttonStyleIgnore, iconColor, iconConfirm, iconCoonfirm, iconNo, iconCancel, onConfirm, onNo, onCancel, onIgnore, children, testID, }: ModalDialogProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof ModalDialog>;
export default _default;
