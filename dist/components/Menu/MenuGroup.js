import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { memo } from "react";
import { StyleSheet, Text, View, } from "react-native";
import Divider from "../Divider";
import { useTheme } from "../../theme/chlibTheme";
/**
 * Группа пунктов выпадающего меню (`Menu.Group`) с опциональным заголовком,
 * скруглённой рамкой и автоматическими разделителями между пунктами.
 */
function MenuGroup({ title, titleStyle, bordered = true, showDividers = false, dividerColor, style, containerStyle, children, }) {
    const { theme } = useTheme();
    const items = React.Children.toArray(children);
    return (_jsxs(View, { style: [styles.wrapper, style], children: [title ? (_jsx(Text, { numberOfLines: 1, style: [
                    styles.title,
                    { color: theme.colors.list.sectionTitle },
                    titleStyle,
                ], children: title })) : null, _jsx(View, { style: [
                    styles.container,
                    bordered && [
                        styles.bordered,
                        { borderColor: theme.colors.list.border },
                    ],
                    containerStyle,
                ], children: showDividers
                    ? items.map((child, index) => (_jsxs(React.Fragment, { children: [child, index < items.length - 1 ? (_jsx(Divider, { color: dividerColor ?? theme.colors.list.border, height: StyleSheet.hairlineWidth, style: styles.divider })) : null] }, index)))
                    : children })] }));
}
const styles = StyleSheet.create({
    wrapper: {
        width: "100%",
        paddingHorizontal: 10,
        marginVertical: 5,
    },
    title: {
        fontSize: 13,
        fontWeight: "600",
        marginBottom: 6,
        marginLeft: 4,
    },
    container: {
        width: "100%",
        overflow: "hidden",
    },
    bordered: {
        borderWidth: 1,
        borderRadius: 12,
    },
    divider: {
        marginHorizontal: 10,
        width: undefined,
    },
});
export default memo(MenuGroup);
