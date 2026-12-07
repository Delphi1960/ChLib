import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo } from 'react';
import { Pressable, StyleSheet, Text, View, } from 'react-native';
import Icon from '../Icon';
import { useTheme } from '../../theme/chlibTheme';
import { useBottomMenuContext } from './BottomMenuContext';
/**
 * Пункт выдвижного нижнего меню (`BottomMenu.Item`).
 */
function BottomMenuItem({ title, description, iconName, iconFamily, iconSize = 22, iconColor, left, right, selected = false, destructive = false, disabled = false, divider = false, closeOnPress = true, onPress, style, titleStyle, descriptionStyle, testID, }) {
    const { theme } = useTheme();
    const { onClose } = useBottomMenuContext();
    const resolvedTitleColor = destructive
        ? theme.colors.bottomMenu.destructive
        : selected
            ? theme.colors.primary
            : theme.colors.bottomMenu.itemText;
    const resolvedIconColor = iconColor ??
        (destructive
            ? theme.colors.bottomMenu.destructive
            : selected
                ? theme.colors.primary
                : theme.colors.bottomMenu.itemIcon);
    const handlePress = () => {
        if (disabled)
            return;
        onPress?.();
        if (closeOnPress) {
            onClose?.();
        }
    };
    return (_jsxs(Pressable, { testID: testID, disabled: disabled, onPress: handlePress, accessibilityRole: "menuitem", accessibilityLabel: title, accessibilityState: { disabled, selected }, style: ({ pressed }) => [
            styles.item,
            selected && {
                backgroundColor: theme.colors.bottomBar.indicatorBackground,
            },
            divider && {
                borderBottomWidth: StyleSheet.hairlineWidth,
                borderBottomColor: theme.colors.bottomMenu.border,
            },
            disabled && styles.disabled,
            pressed && !disabled && styles.pressed,
            style,
        ], children: [left !== undefined ? (_jsx(View, { style: styles.leftSlot, children: left })) : iconName ? (_jsx(View, { style: styles.leftSlot, children: _jsx(Icon, { name: iconName, family: iconFamily, size: iconSize, color: resolvedIconColor }) })) : null, _jsxs(View, { style: styles.textColumn, children: [_jsx(Text, { numberOfLines: 1, style: [
                            styles.title,
                            { color: resolvedTitleColor },
                            selected && styles.titleSelected,
                            titleStyle,
                        ], children: title }), description ? (_jsx(Text, { numberOfLines: 2, style: [
                            styles.description,
                            { color: theme.colors.bottomMenu.itemDescription },
                            descriptionStyle,
                        ], children: description })) : null] }), right !== undefined ? (_jsx(View, { style: styles.rightSlot, children: right })) : selected ? (_jsx(View, { style: styles.rightSlot, children: _jsx(Icon, { name: "check", size: 20, color: theme.colors.primary }) })) : null] }));
}
const styles = StyleSheet.create({
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 13,
        minHeight: 48,
    },
    disabled: {
        opacity: 0.45,
    },
    pressed: {
        opacity: 0.68,
    },
    leftSlot: {
        marginRight: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    textColumn: {
        flex: 1,
        justifyContent: 'center',
    },
    title: {
        fontSize: 16,
        fontWeight: '500',
    },
    titleSelected: {
        fontWeight: '600',
    },
    description: {
        fontSize: 13,
        marginTop: 2,
    },
    rightSlot: {
        marginLeft: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
export default memo(BottomMenuItem);
