import React, { ReactNode } from 'react';
import { TextStyle, ViewStyle, StyleProp } from 'react-native';
export interface ListAccordionProps {
    /**
     * Заголовок аккордеона.
     */
    title: string;
    /**
     * Стили текста заголовка.
     */
    titleStyle?: StyleProp<TextStyle>;
    /**
     * Иконка (например, 'folder', 'account', 'file').
     */
    icon?: string;
    /**
     * Размер иконки.
     * @default 24
     */
    iconSize?: number;
    /**
     * Цвет иконки.
     */
    iconColor?: string;
    /**
     * Стили иконки.
     */
    iconStyle?: StyleProp<TextStyle>;
    /**
     * Расположение иконки: слева от текста или справа.
     * @default 'left'
     */
    iconPosition?: 'left' | 'right';
    /**
     * Показывать ли шеврон (стрелку раскрытия) справа в конце.
     * @default true
     */
    showChevron?: boolean;
    /**
     * Алиас для showChevron (для обратной совместимости).
     */
    showShewron?: boolean;
    /**
     * Иконка шеврона в закрытом состоянии.
     * @default 'chevron-down'
     */
    chevronIcon?: string;
    /**
     * Иконка шеврона в раскрытом состоянии.
     * @default 'chevron-up'
     */
    chevronIconExpanded?: string;
    /**
     * Цвет шеврона. По умолчанию совпадает с iconColor или #666.
     */
    chevronColor?: string;
    /**
     * Размер шеврона.
     * @default 24
     */
    chevronSize?: number;
    /**
     * Контролируемое состояние раскрытия.
     */
    expanded?: boolean;
    /**
     * Коллбек при нажатии на заголовок аккордеона.
     */
    onPress?: () => void;
    /**
     * Стили контейнера всего компонента.
     */
    style?: StyleProp<ViewStyle>;
    /**
     * Стили строки заголовка (кнопки).
     */
    headerStyle?: StyleProp<ViewStyle>;
    /**
     * Стили контейнера дочерних элементов.
     */
    childrenContainerStyle?: StyleProp<ViewStyle>;
    /**
     * Дочерние элементы (например, List.Item).
     */
    children?: ReactNode;
}
export default function ListAccordion({ title, titleStyle, icon, iconSize, iconColor, iconStyle, iconPosition, showChevron, showShewron, chevronIcon, chevronIconExpanded, chevronColor, chevronSize, expanded: expandedProp, onPress, style, headerStyle, childrenContainerStyle, children, }: ListAccordionProps): React.JSX.Element;
