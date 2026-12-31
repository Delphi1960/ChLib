/**
 * Составной компонент выпадающего меню:
 * - `<Menu />` — выпадающее окно с автоматическим позиционированием вверх/вниз от якоря
 * - `<Menu.Group />` — группа пунктов с заголовком, скруглённой рамкой и разделителями
 * - `<Menu.Item />` — пункт меню с поддержкой иконок, `left`/`right`, `selected` и `destructive`
 */
declare const Menu: import("react").NamedExoticComponent<import("./Menu").MenuProps> & {
    readonly type: ({ visible, onDismiss, anchor, openAtTouchPoint, title, titleStyle, children, position, anchorOffset, minWidth, maxHeight, backdropColor, anchorContainerStyle, contentStyle, backgroundGradient, gradientStart, gradientEnd, testID, }: import("./Menu").MenuProps) => import("react").JSX.Element;
} & {
    Item: import("react").MemoExoticComponent<({ title, onPress, left, leadingIcon, leadingIconFamily, leadingIconColor, leadingIconSize, right, trailingIcon, trailingIconFamily, trailingIconColor, trailingIconSize, selected, disabled, destructive, closeOnPress, showDivider, dividerThickness, dividerColor, style, titleStyle, testID, }: import("./MenuItem").MenuItemProps) => import("react").JSX.Element>;
    Group: import("react").MemoExoticComponent<({ title, titleStyle, bordered, showDividers, dividerColor, style, containerStyle, children, }: import("./MenuGroup").MenuGroupProps) => import("react").JSX.Element>;
};
export type { MenuProps, MenuAnchorPoint } from './Menu';
export type { MenuItemProps } from './MenuItem';
export type { MenuGroupProps } from './MenuGroup';
export default Menu;
