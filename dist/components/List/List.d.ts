import React, { ReactNode } from 'react';
import { ViewProps, StyleProp, ViewStyle } from 'react-native';
/**
 * Пропсы компонента List.
 */
export interface ListProps extends ViewProps {
    /**
     * Дочерние элементы списка (List.Item, List.Accordion, Divider и т.д.).
     */
    children?: ReactNode;
    /**
     * Стили контейнера списка.
     */
    style?: StyleProp<ViewStyle>;
}
/**
 * Базовый компонент-контейнер списка.
 * Объединяет элементы списка в единый визуальный блок.
 */
export default function List({ children, style, ...props }: ListProps): React.JSX.Element;
