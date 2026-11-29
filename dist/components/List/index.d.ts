/**
 * Составной компонент списка:
 * - `<List>` — контейнер-карточка списка
 * - `<List.Item>` — строка списка
 * - `<List.Accordion>` — раскрывающаяся секция списка
 */
declare const List: import("react").NamedExoticComponent<import("./List").ListProps> & {
    readonly type: ({ title, titleStyle, bordered, children, style, ...props }: import("./List").ListProps) => import("react").JSX.Element;
} & {
    Accordion: import("react").MemoExoticComponent<({ title, titleStyle, description, descriptionStyle, icon, iconSize, iconColor, iconStyle, iconPosition, left, right, showChevron, showShewron, chevronIcon, chevronIconExpanded, chevronColor, chevronSize, showDivider, dividerColor, dividerHeight, expanded: expandedProp, defaultExpanded, group, disabled, onPress, testID, style, headerStyle, titleContainerStyle, childrenContainerStyle, children, }: import("./ListAccordion").ListAccordionProps) => import("react").JSX.Element>;
    Item: import("react").MemoExoticComponent<({ title, titleStyle, titleNumberOfLines, description, descriptionStyle, descriptionNumberOfLines, leftIcon, leftIconSize, leftIconColor, leftIconStyle, left, rightIcon, rightIconSize, rightIconColor, rightIconStyle, right, onPress, onLongPress, disabled, showDivider, dividerColor, dividerHeight, paddingVertical, style, contentStyle, accessibilityLabel, testID, }: import("./ListItem").ListItemProps) => import("react").JSX.Element>;
};
export type { ListProps } from './List';
export type { ListAccordionProps, ListAccordionRenderProp, } from './ListAccordion';
export type { ListItemProps } from './ListItem';
export default List;
