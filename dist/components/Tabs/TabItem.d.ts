import React, { ReactNode } from "react";
import { StyleProp, ViewStyle, TextStyle, LayoutChangeEvent } from "react-native";
/**
 * Пропсы отдельной вкладки (`Tabs.Tab.Item`).
 */
export interface ChTabItemProps {
    /**
     * Текст заголовка вкладки.
     */
    title: string;
    /**
     * Активна ли вкладка (устанавливается автоматически компонентом `Tabs.Tab`).
     * @default false
     */
    isActive?: boolean;
    /**
     * Отключает вкладку и блокирует переключение на неё.
     * @default false
     */
    disabled?: boolean;
    /**
     * Обработчик нажатия (устанавливается автоматически компонентом `Tabs.Tab`).
     */
    onPress?: () => void;
    /**
     * Коллбек измерения размеров и позиции вкладки (используется `Tabs.Tab` для автопрокрутки).
     */
    onLayout?: (event: LayoutChangeEvent) => void;
    /**
     * Расположение дочернего элемента (иконки) относительно текста.
     * @default 'left'
     */
    iconPosition?: "left" | "right" | "top";
    /**
     * Стили контейнера вкладки.
     */
    itemStyle?: StyleProp<ViewStyle>;
    /**
     * Стили контейнера активной вкладки.
     */
    activeItemStyle?: StyleProp<ViewStyle>;
    /**
     * Стили текста вкладки.
     */
    itemTextStyle?: StyleProp<TextStyle>;
    /**
     * Стили текста активной вкладки.
     */
    activeItemTextStyle?: StyleProp<TextStyle>;
    /**
     * Дополнительный элемент (например, `<Icon />` или `<Badge />`).
     */
    children?: ReactNode;
    /**
     * Идентификатор для автоматизированного тестирования.
     */
    testID?: string;
}
/**
 * Компонент одной вкладки внутри `Tabs.Tab`.
 */
declare function ChTabItem({ title, isActive, disabled, onPress, onLayout, iconPosition, itemStyle, activeItemStyle, itemTextStyle, activeItemTextStyle, children, testID, }: ChTabItemProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof ChTabItem>;
export default _default;
