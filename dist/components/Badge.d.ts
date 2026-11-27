import React from 'react';
import { StyleProp, ViewStyle, TextStyle } from 'react-native';
/**
 * Пропсы компонента Badge.
 */
export interface BadgeProps {
    /**
     * Видимость бейджа. При `false` компонент не рендерится.
     * @default true
     */
    visible?: boolean;
    /**
     * Содержимое бейджа (число, строка или кастомный элемент, например Image/Icon).
     * Если не передано — отображается компактный бейдж-точка.
     */
    children?: React.ReactNode;
    /**
     * Базовый размер бейджа в пикселях (для бейджа-точки используется `size / 2`).
     * @default 20
     */
    size?: number;
    /**
     * Максимальное отображаемое число (если `children` — число больше `maxCount`,
     * отображается `${maxCount}+`, например `99+`).
     */
    maxCount?: number;
    /**
     * Цвет фона бейджа. По умолчанию берется `theme.colors.badge.background`.
     */
    backgroundColor?: string;
    /**
     * Цвет текста бейджа. По умолчанию берется `theme.colors.badge.text`.
     */
    textColor?: string;
    /**
     * Стили внешнего контейнера View.
     */
    style?: StyleProp<ViewStyle>;
    /**
     * Стили текста внутри бейджа.
     */
    textStyle?: StyleProp<TextStyle>;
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
 * Компонент бейджа (счётчик уведомлений, статус-метка или компактная точка).
 */
declare function Badge({ children, size, visible, maxCount, style, textStyle, backgroundColor, textColor, accessibilityLabel, testID, }: BadgeProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof Badge>;
export default _default;
