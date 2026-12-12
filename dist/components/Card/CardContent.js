import { jsx as _jsx } from "react/jsx-runtime";
import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
/**
 * Основная область содержимого карточки (`Card.Content`).
 */
function CardContent({ children, gap = 8, style }) {
    return _jsx(View, { style: [styles.content, { gap }, style], children: children });
}
const styles = StyleSheet.create({
    content: {
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
});
export default memo(CardContent);
