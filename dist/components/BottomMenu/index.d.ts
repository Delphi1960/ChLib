/**
 * Составной компонент выдвижного нижнего меню (Bottom Sheet / Action Sheet):
 * - `<BottomMenu />` — модальная шторка с анимацией выезда и закрытием свайпом вниз
 * - `<BottomMenu.Item />` — пункт меню с иконкой, описанием, `selected` и `destructive`
 */
declare const BottomMenu: import("react").NamedExoticComponent<import("./BottomMenu").BottomMenuProps> & {
    readonly type: ({ visible, onClose, title, subtitle, items, children, showHandle, swipeToClose, closeOnBackdropPress, showCancelButton, cancelText, maxHeight, scrollable, bottomInset, headerRight, style, backgroundGradient, gradientStart, gradientEnd, contentStyle, backdropColor, testID, }: import("./BottomMenu").BottomMenuProps) => import("react").JSX.Element;
} & {
    Item: import("react").MemoExoticComponent<({ title, description, iconName, iconFamily, iconSize, iconColor, left, right, selected, destructive, disabled, divider, closeOnPress, onPress, style, titleStyle, descriptionStyle, testID, }: import("./BottomMenuItem").BottomMenuItemProps) => import("react").JSX.Element>;
};
export type { BottomMenuProps, BottomMenuItemConfig } from './BottomMenu';
export type { BottomMenuItemProps } from './BottomMenuItem';
export default BottomMenu;
