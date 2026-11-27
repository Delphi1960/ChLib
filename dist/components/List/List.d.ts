import React, { ReactNode } from 'react';
import { ViewProps, StyleProp, ViewStyle, TextStyle } from 'react-native';
/**
 * Пропсы компонента-контейнера List.
 */
export interface ListProps extends ViewProps {
    /**
     * Опциональный заголовок секции списка (отображается над элементами).
     */
    title?: string;
    /**
     * Стили заголовка секции списка.
     */
    titleStyle?: StyleProp<TextStyle>;
    /**
     * Добавляет тонкую рамку `theme.colors.divider` вокруг контейнера списка.
     * @default false
     */
    bordered?: boolean;
    /**
     * Дочерние элементы списка (`List.Item`, `List.Accordion`, `Divider` и т.д.).
     */
    children?: ReactNode;
    /**
     * Стили контейнера списка.
     */
    style?: StyleProp<ViewStyle>;
}
/**
 * Базовый компонент-контейнер списка.
 * Объединяет элементы (`List.Item`, `List.Accordion`) в единый визуальный блок
 * с автоматической поддержкой светлой и тёмной темы.
 */
declare function List({ title, titleStyle, bordered, children, style, ...props }: ListProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof List>;
export default _default;
