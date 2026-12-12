import React from 'react';
import { GestureResponderEvent, StyleProp, ViewStyle } from 'react-native';
/**
 * Вариант оформления карточки `Card`.
 * - `'elevated'` — карточка с мягкой тенью (по умолчанию)
 * - `'outlined'` — плоская карточка с рамкой
 * - `'filled'` — карточка с контрастной заливкой без тени
 */
export type CardVariant = 'elevated' | 'outlined' | 'filled';
/**
 * Пропсы компонента `Card`.
 */
export interface CardProps {
    /** Вариант оформления карточки (`'elevated'` | `'outlined'` | `'filled'`). @default 'elevated' */
    variant?: CardVariant;
    /** Радиус скругления углов в пикселях. @default 14 */
    radius?: number;
    /**
     * Внутренний отступ карточки. По умолчанию `0` (для работы с `Card.Cover`, `Card.Header`, `Card.Content`),
     * но для простых карточек удобно передать, например, `padding={16}`.
     */
    padding?: number;
    /** Быстрый заголовок карточки (автоматически рендерит `Card.Header`). */
    title?: string;
    /** Быстрый подзаголовок карточки (используется вместе с `title`). */
    subtitle?: string;
    /** Обработчик нажатия — превращает карточку в интерактивную (`Pressable`). */
    onPress?: (event: GestureResponderEvent) => void;
    /** Обработчик долгого нажатия. */
    onLongPress?: (event: GestureResponderEvent) => void;
    /** Отключает нажатие на интерактивную карточку. @default false */
    disabled?: boolean;
    /** Переопределяет цвет фона карточки. */
    backgroundColor?: string;
    /** Переопределяет цвет рамки карточки. */
    borderColor?: string;
    /** Сила тени на Android для `variant="elevated"`. @default 3 */
    elevation?: number;
    /** Дополнительные стили внешнего контейнера карточки. */
    style?: StyleProp<ViewStyle>;
    /** Содержимое карточки (`Card.Cover`, `Card.Header`, `Card.Content`, `Card.Actions` или произвольный JSX). */
    children?: React.ReactNode;
    /** Описание для скринридеров (TalkBack / VoiceOver). */
    accessibilityLabel?: string;
    /** Идентификатор для автоматизированного тестирования. */
    testID?: string;
}
/**
 * Универсальный компонент карточки (`Card`) с вариантами `elevated`, `outlined`, `filled`,
 * поддержкой нажатия (`onPress`) и подкомпонентами `Card.Header`, `Card.Cover`, `Card.Content`, `Card.Actions`.
 */
declare function Card({ variant, radius, padding, title, subtitle, onPress, onLongPress, disabled, backgroundColor, borderColor, elevation, style, children, accessibilityLabel, testID, }: CardProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof Card>;
export default _default;
