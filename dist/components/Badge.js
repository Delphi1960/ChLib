import { jsx as _jsx } from "react/jsx-runtime";
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme/chlibTheme';
const defaultSize = 20;
const Badge = ({ children, size = defaultSize, visible = true, style, textStyle, backgroundColor, textColor, }) => {
    const { theme } = useTheme();
    const isDot = children === undefined || children === null;
    const badgeSize = isDot ? size / 2 : size;
    const paddingHorizontal = isDot ? 0 : 4;
    const opacity = visible ? 1 : 0;
    if (!visible) {
        return null;
    }
    const defaultBackgroundColor = theme.colors.button.error;
    const defaultTextColor = theme.colors.button.containedTextColor;
    return (_jsx(View, { style: [
            styles.container,
            {
                opacity,
                backgroundColor: backgroundColor || defaultBackgroundColor,
                height: badgeSize,
                minWidth: badgeSize,
                borderRadius: badgeSize / 2,
                paddingHorizontal,
            },
            style,
        ], children: !isDot && (typeof children === 'string' || typeof children === 'number' ? (_jsx(Text, { numberOfLines: 1, style: [
                styles.text,
                {
                    color: textColor || defaultTextColor,
                    fontSize: badgeSize * 0.5,
                    lineHeight: badgeSize,
                },
                textStyle,
            ], children: children })) : (children)) }));
};
const styles = StyleSheet.create({
    container: {
        alignSelf: 'flex-start',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    text: {
        textAlign: 'center',
        textAlignVertical: 'center',
    },
});
export default Badge;
