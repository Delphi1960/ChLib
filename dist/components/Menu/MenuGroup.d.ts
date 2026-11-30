import React, { ReactNode } from "react";
import { StyleProp, TextStyle, ViewStyle } from "react-native";
/**
 * Пропсы группы пунктов меню (`Menu.Group`).
 */
export interface MenuGroupProps {
    /**
     * Заголовок группы (отображается над рамкой группы, например «Действия»).
     */
    title?: string;
    /**
     * Стили текста заголовка группы.
     */
    titleStyle?: StyleProp<TextStyle>;
    /**
     * Отображать ли скруглённую рамку вокруг пунктов группы.
     * @default true
     */
    bordered?: boolean;
    /**
     * Автоматически добавлять тонкий разделитель между пунктами внутри группы.
     * @default false
     */
    showDividers?: boolean;
    /**
     * Цвет разделителей внутри группы (при `showDividers={true}`).
     */
    dividerColor?: string;
    /**
     * Стили внешней обёртки группы (включая заголовок и отступы).
     */
    style?: StyleProp<ViewStyle>;
    /**
     * Стили внутреннего контейнера-рамки вокруг пунктов.
     */
    containerStyle?: StyleProp<ViewStyle>;
    /**
     * Пункты меню (`Menu.Item`) внутри группы.
     */
    children: ReactNode;
}
/**
 * Группа пунктов выпадающего меню (`Menu.Group`) с опциональным заголовком,
 * скруглённой рамкой и автоматическими разделителями между пунктами.
 */
declare function MenuGroup({ title, titleStyle, bordered, showDividers, dividerColor, style, containerStyle, children, }: MenuGroupProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof MenuGroup>;
export default _default;
