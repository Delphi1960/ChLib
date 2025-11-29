import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../theme/chlibTheme";
export default function ProgressBar({ value, height = 8, activeColor, inactiveColor, borderRadius = 10, showValue = false, formatValue, style, valueTextStyle, trackStyle, progressStyle, }) {
    const { theme } = useTheme();
    const defaultActiveColor = activeColor || theme.colors.progress.activeColor;
    const defaultInactiveColor = inactiveColor || theme.colors.progress.inactiveColor;
    // Значение уже нормировано, поэтому просто ограничиваем его
    const progress = useMemo(() => {
        return Math.min(Math.max(value, 0), 1);
    }, [value]);
    const valueDisplay = useMemo(() => {
        if (formatValue) {
            return formatValue(progress);
        }
        return `${Math.round(progress * 100)}%`;
    }, [progress, formatValue]);
    return (_jsxs(View, { style: [styles.container, style], children: [_jsx(View, { style: [
                    styles.track,
                    {
                        backgroundColor: defaultInactiveColor,
                        height,
                        borderRadius,
                    },
                    trackStyle,
                ], children: _jsx(View, { style: [
                        styles.progress,
                        {
                            width: `${progress * 100}%`,
                            backgroundColor: defaultActiveColor,
                            borderRadius,
                        },
                        progressStyle,
                    ] }) }), showValue && _jsx(Text, { style: [styles.valueText, valueTextStyle], children: valueDisplay })] }));
}
const styles = StyleSheet.create({
    container: {
        width: "100%",
        alignItems: "center",
        padding: 5,
    },
    track: {
        width: "100%",
        overflow: "hidden",
    },
    progress: {
        height: "100%",
    },
    valueText: {
        marginTop: 4,
        fontSize: 14,
        color: "#333",
    },
});
