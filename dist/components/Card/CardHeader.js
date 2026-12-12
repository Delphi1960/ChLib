import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo } from 'react';
import { StyleSheet, Text, View, } from 'react-native';
import Icon from '../Icon';
import { useTheme } from '../../theme/chlibTheme';
/**
 * Шапка карточки (`Card.Header`) с заголовком, подзаголовком и слотами `left`/`right`.
 */
function CardHeader({ title, subtitle, left, right, iconName, iconFamily, iconSize = 24, iconColor, divider = false, style, titleStyle, subtitleStyle, }) {
    const { theme } = useTheme();
    return (_jsxs(View, { style: [
            styles.header,
            divider && {
                borderBottomWidth: StyleSheet.hairlineWidth,
                borderBottomColor: theme.colors.card.border,
            },
            style,
        ], children: [left !== undefined ? (_jsx(View, { style: styles.leftSlot, children: left })) : iconName ? (_jsx(View, { style: styles.leftSlot, children: _jsx(Icon, { name: iconName, family: iconFamily, size: iconSize, color: iconColor ?? theme.colors.primary }) })) : null, _jsxs(View, { style: styles.textColumn, children: [typeof title === 'string' ? (_jsx(Text, { numberOfLines: 2, style: [
                            styles.title,
                            { color: theme.colors.card.title },
                            titleStyle,
                        ], children: title })) : (title), subtitle !== undefined &&
                        subtitle !== null &&
                        (typeof subtitle === 'string' ? (_jsx(Text, { numberOfLines: 2, style: [
                                styles.subtitle,
                                { color: theme.colors.card.subtitle },
                                subtitleStyle,
                            ], children: subtitle })) : (subtitle))] }), right !== undefined && _jsx(View, { style: styles.rightSlot, children: right })] }));
}
const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 14,
    },
    leftSlot: {
        marginRight: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    textColumn: {
        flex: 1,
        justifyContent: 'center',
    },
    title: {
        fontSize: 17,
        fontWeight: '700',
        lineHeight: 22,
    },
    subtitle: {
        fontSize: 13,
        marginTop: 2,
        lineHeight: 18,
    },
    rightSlot: {
        marginLeft: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
export default memo(CardHeader);
