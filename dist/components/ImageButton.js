import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo } from 'react';
import { Image, Pressable, StyleSheet, Text, View, } from 'react-native';
import { useTheme } from '../theme/chlibTheme';
function ImageButton({ image, inactiveImage, active = true, onPress, onLongPress, disabled = false, size, imageStyle, style, buttonStyle, showBorder = false, borderColor, borderWidth = 1, borderRadius, backgroundColor = 'transparent', padding = 2, label, inactiveLabel, labelStyle, inactiveLabelStyle, accessibilityLabel, testID, }) {
    const { theme } = useTheme();
    const resolvedBorderColor = borderColor ?? theme.colors.button.borderColor;
    const currentImage = active ? image : (inactiveImage ?? image);
    const currentLabel = active
        ? label
        : inactiveLabel !== undefined
            ? inactiveLabel
            : label;
    const currentLabelStyle = active
        ? labelStyle
        : (inactiveLabelStyle ?? labelStyle);
    const hasLabelSlots = label !== undefined || inactiveLabel !== undefined;
    const button = (_jsx(Pressable, { testID: testID, accessible: true, accessibilityRole: "button", accessibilityLabel: accessibilityLabel ?? currentLabel, accessibilityState: { disabled, selected: active }, disabled: disabled, hitSlop: 10, onPress: onPress, onLongPress: onLongPress, style: ({ pressed }) => [
            styles.container,
            {
                backgroundColor,
                padding,
                borderRadius,
                borderWidth: showBorder ? borderWidth : 0,
                borderColor: resolvedBorderColor,
                transform: [{ scale: pressed && !disabled ? 0.9 : 1 }],
                opacity: disabled ? 0.4 : pressed ? 0.6 : 1,
            },
            !hasLabelSlots && style,
            buttonStyle,
        ], children: _jsx(Image, { style: [
                size !== undefined ? { width: size, height: size } : null,
                imageStyle,
            ], source: currentImage }) }));
    if (!hasLabelSlots) {
        return button;
    }
    return (_jsxs(View, { style: [styles.wrapper, style], children: [button, currentLabel ? (_jsx(Text, { style: [
                    styles.label,
                    {
                        color: active
                            ? theme.colors.text
                            : theme.colors.secondaryText,
                    },
                    currentLabelStyle,
                ], children: currentLabel })) : null] }));
}
const styles = StyleSheet.create({
    wrapper: {
        flexDirection: 'column',
        alignItems: 'center',
    },
    container: {
        alignSelf: 'flex-start',
        alignItems: 'center',
        justifyContent: 'center',
        margin: 5,
    },
    label: {
        fontSize: 12,
        color: 'grey',
        textAlign: 'center',
    },
});
export default memo(ImageButton);
