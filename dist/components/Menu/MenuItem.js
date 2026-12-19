import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createContext, memo, useContext } from "react";
import { Pressable, StyleSheet, Text, View, } from "react-native";
import Icon from "../Icon";
import Divider from "../Divider";
import { useTheme } from "../../theme/chlibTheme";
export const MenuContext = createContext(null);
/**
 * Компонент одного пункта выпадающего меню (`Menu.Item`).
 */
function MenuItem({ title, onPress, left, leadingIcon, leadingIconFamily, leadingIconColor, leadingIconSize = 20, right, trailingIcon, trailingIconFamily, trailingIconColor, trailingIconSize = 20, selected = false, disabled = false, destructive = false, closeOnPress = true, showDivider = false, dividerThickness = StyleSheet.hairlineWidth, dividerColor, style, titleStyle, testID, }) {
    const { theme } = useTheme();
    const menuContext = useContext(MenuContext);
    const dangerColor = theme.colors.button.error;
    const textColor = disabled
        ? theme.colors.button.disabledTextColor
        : destructive
            ? dangerColor
            : selected
                ? theme.colors.primary
                : theme.colors.list.title;
    const defaultIconColor = disabled
        ? theme.colors.button.iconDisabledColor
        : destructive
            ? dangerColor
            : selected
                ? theme.colors.primary
                : theme.colors.list.icon;
    const resolvedTrailingIcon = trailingIcon ?? (selected && !right ? "check" : undefined);
    const handlePress = () => {
        if (disabled)
            return;
        onPress?.();
        if (closeOnPress) {
            menuContext?.onDismiss();
        }
    };
    return (_jsxs(View, { style: styles.wrapper, children: [_jsxs(Pressable, { testID: testID, onPress: handlePress, disabled: disabled, accessibilityRole: "menuitem", accessibilityState: { disabled, selected }, style: ({ pressed }) => [
                    styles.item,
                    disabled && styles.disabled,
                    !disabled && pressed && {
                        backgroundColor: theme.colors.tab.activeItemBackground,
                    },
                    style,
                ], children: [left ? (_jsx(View, { style: styles.leadingIcon, children: left })) : leadingIcon ? (_jsx(View, { style: styles.leadingIcon, children: _jsx(Icon, { name: leadingIcon, family: leadingIconFamily, size: leadingIconSize, color: leadingIconColor ?? defaultIconColor }) })) : null, _jsx(Text, { numberOfLines: 1, style: [
                            styles.title,
                            { color: textColor },
                            selected && styles.selectedTitle,
                            titleStyle,
                        ], children: title }), right ? (_jsx(View, { style: styles.trailingIcon, children: right })) : resolvedTrailingIcon ? (_jsx(View, { style: styles.trailingIcon, children: _jsx(Icon, { name: resolvedTrailingIcon, family: trailingIconFamily, size: trailingIconSize, color: trailingIconColor ?? defaultIconColor }) })) : null] }), showDivider ? _jsx(Divider, { height: dividerThickness, width: '95%', color: dividerColor }) : null] }));
}
const styles = StyleSheet.create({
    wrapper: {
        width: "100%",
    },
    item: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 11,
        paddingHorizontal: 14,
        minHeight: 44,
    },
    disabled: {
        opacity: 0.5,
    },
    leadingIcon: {
        marginRight: 12,
        justifyContent: "center",
        alignItems: "center",
    },
    trailingIcon: {
        marginLeft: 12,
        justifyContent: "center",
        alignItems: "center",
    },
    title: {
        flexGrow: 1,
        flexShrink: 1,
        fontSize: 15,
        fontWeight: "500",
    },
    selectedTitle: {
        fontWeight: "700",
    },
});
export default memo(MenuItem);
