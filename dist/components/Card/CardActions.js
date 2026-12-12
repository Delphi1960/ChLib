import { jsx as _jsx } from "react/jsx-runtime";
import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../theme/chlibTheme';
const ALIGN_MAP = {
    left: 'flex-start',
    right: 'flex-end',
    center: 'center',
    between: 'space-between',
};
/**
 * Панель действий внизу карточки (`Card.Actions`).
 */
function CardActions({ children, align = 'right', gap = 8, divider = false, style, }) {
    const { theme } = useTheme();
    return (_jsx(View, { style: [
            styles.actions,
            { justifyContent: ALIGN_MAP[align], gap },
            divider && {
                borderTopWidth: StyleSheet.hairlineWidth,
                borderTopColor: theme.colors.card.border,
            },
            style,
        ], children: children }));
}
const styles = StyleSheet.create({
    actions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
});
export default memo(CardActions);
