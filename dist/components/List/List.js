import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo } from 'react';
import { View, Text, StyleSheet, } from 'react-native';
import { useTheme } from '../../theme/chlibTheme';
/**
 * Базовый компонент-контейнер списка.
 * Объединяет элементы (`List.Item`, `List.Accordion`) в единый визуальный блок
 * с автоматической поддержкой светлой и тёмной темы.
 */
function List({ title, titleStyle, bordered = false, children, style, ...props }) {
    const { theme } = useTheme();
    return (_jsxs(View, { style: [
            styles.container,
            { backgroundColor: theme.colors.surface },
            bordered && {
                borderWidth: StyleSheet.hairlineWidth,
                borderColor: theme.colors.divider,
            },
            style,
        ], ...props, children: [title ? (_jsx(Text, { style: [
                    styles.title,
                    { color: theme.colors.secondaryText },
                    titleStyle,
                ], children: title })) : null, children] }));
}
const styles = StyleSheet.create({
    container: {
        width: '100%',
        borderRadius: 12,
        overflow: 'hidden',
    },
    title: {
        fontSize: 13,
        fontWeight: '600',
        paddingHorizontal: 12,
        paddingTop: 10,
        paddingBottom: 4,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
});
export default memo(List);
