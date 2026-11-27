import { jsx as _jsx } from "react/jsx-runtime";
import { memo } from 'react';
import { StyleSheet, Text, View, } from 'react-native';
import { useTheme } from '../theme/chlibTheme';
const DEFAULT_SIZE = 20;
/**
 * Компонент бейджа (счётчик уведомлений, статус-метка или компактная точка).
 */
function Badge({ children, size = DEFAULT_SIZE, visible = true, maxCount, style, textStyle, backgroundColor, textColor, accessibilityLabel, testID, }) {
    const { theme } = useTheme();
    if (!visible) {
        return null;
    }
    // Пустой children (undefined, null, '', boolean) рендерится как компактная точка
    const isDot = children === undefined ||
        children === null ||
        children === '' ||
        typeof children === 'boolean';
    const isTextContent = typeof children === 'string' || typeof children === 'number';
    const badgeSize = isDot ? size / 2 : size;
    const paddingHorizontal = isTextContent ? 4 : 0;
    // Форматирование числа с учётом maxCount (например, 150 -> "99+")
    const formattedContent = typeof children === 'number' &&
        maxCount !== undefined &&
        children > maxCount
        ? `${maxCount}+`
        : children;
    const defaultBackgroundColor = theme.colors.badge.background;
    const defaultTextColor = theme.colors.badge.text;
    return (_jsx(View, { testID: testID, accessible: true, accessibilityLabel: accessibilityLabel ??
            (isTextContent ? String(formattedContent) : undefined), style: [
            styles.container,
            {
                backgroundColor: backgroundColor || defaultBackgroundColor,
                height: badgeSize,
                minWidth: badgeSize,
                borderRadius: badgeSize / 2,
                paddingHorizontal,
            },
            style,
        ], children: !isDot &&
            (isTextContent ? (_jsx(Text, { numberOfLines: 1, style: [
                    styles.text,
                    {
                        color: textColor || defaultTextColor,
                        fontSize: badgeSize * 0.5,
                        lineHeight: badgeSize,
                    },
                    textStyle,
                ], children: formattedContent })) : (children)) }));
}
const styles = StyleSheet.create({
    container: {
        alignSelf: 'flex-start',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    text: {
        fontWeight: '600',
        textAlign: 'center',
        textAlignVertical: 'center',
        includeFontPadding: false,
    },
});
export default memo(Badge);
