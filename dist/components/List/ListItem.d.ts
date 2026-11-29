import React, { ReactNode } from 'react';
import { TextStyle, ViewStyle, StyleProp } from 'react-native';
/**
 * Пропсы компонента элемента списка ListItem.
 */
export interface ListItemProps {
    /**
     * Заголовок элемента списка (строка или кастомный ReactNode).
     */
    title?: ReactNode;
    /**
     * Стили текста заголовка (применяются, если `title` передан строкой).
     */
    titleStyle?: StyleProp<TextStyle>;
    /**
     * Максимальное количество строк заголовка (обрезка с `...`).
     */
    titleNumberOfLines?: number;
    /**
     * Подзаголовок / описание (строка или кастомный ReactNode).
     */
    description?: ReactNode;
    /**
     * Стили текста описания (применяются, если `description` передан строкой).
     */
    descriptionStyle?: StyleProp<TextStyle>;
    /**
     * Максимальное количество строк описания (обрезка с `...`).
     */
    descriptionNumberOfLines?: number;
    /**
     * Имя векторной иконки слева.
     */
    leftIcon?: string;
    /**
     * Размер векторной иконки слева в пикселях.
     * @default 24
     */
    leftIconSize?: number;
    /**
     * Цвет векторной иконки слева (по умолчанию `theme.colors.icon`).
     */
    leftIconColor?: string;
    /**
     * Дополнительные стили векторной иконки слева.
     */
    leftIconStyle?: StyleProp<TextStyle>;
    /**
     * Кастомный элемент слева (компонент, картинка, аватарка).
     * Имеет приоритет над `leftIcon`.
     */
    left?: ReactNode;
    /**
     * Имя векторной иконки справа (например, `'chevron-right'`).
     */
    rightIcon?: string;
    /**
     * Размер векторной иконки справа в пикселях.
     * @default 24
     */
    rightIconSize?: number;
    /**
     * Цвет векторной иконки справа (по умолчанию `theme.colors.icon`).
     */
    rightIconColor?: string;
    /**
     * Дополнительные стили векторной иконки справа.
     */
    rightIconStyle?: StyleProp<TextStyle>;
    /**
     * Кастомный элемент справа (бейдж, переключатель `Switch`, кнопка).
     * Имеет приоритет над `rightIcon`.
     */
    right?: ReactNode;
    /**
     * Коллбек при нажатии на элемент списка.
     * Если передан, элемент становится кликабельным (`Pressable`).
     */
    onPress?: () => void;
    /**
     * Коллбек при долгом нажатии на элемент списка.
     */
    onLongPress?: () => void;
    /**
     * Отключает взаимодействие с элементом и визуально приглушает его.
     * @default false
     */
    disabled?: boolean;
    /**
     * Показывать ли горизонтальный разделитель (`Divider`) под элементом.
     * @default false
     */
    showDivider?: boolean;
    /**
     * Цвет нижнего разделителя (при `showDivider={true}`).
     */
    dividerColor?: string;
    /**
     * Толщина нижнего разделителя в пикселях.
     * @default 1
     */
    dividerHeight?: number;
    /**
     * Вертикальные внутренние отступы строки в пикселях.
     * Перекрывается, если `paddingVertical` явно задан в `style`.
     * @default 8
     */
    paddingVertical?: number;
    /**
     * Стили контейнера строки элемента.
     */
    style?: StyleProp<ViewStyle>;
    /**
     * Стили контейнера заголовка и описания.
     */
    contentStyle?: StyleProp<ViewStyle>;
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
 * Компонент строки списка (`List.Item`).
 * Поддерживает иконки и кастомные слоты слева/справа, описание, нажатия,
 * состояние `disabled`, встроенный `Divider` и автоматическую адаптацию к теме.
 */
declare function ListItem({ title, titleStyle, titleNumberOfLines, description, descriptionStyle, descriptionNumberOfLines, leftIcon, leftIconSize, leftIconColor, leftIconStyle, left, rightIcon, rightIconSize, rightIconColor, rightIconStyle, right, onPress, onLongPress, disabled, showDivider, dividerColor, dividerHeight, paddingVertical, style, contentStyle, accessibilityLabel, testID, }: ListItemProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof ListItem>;
export default _default;
