"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ProgressBar;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_native_1 = require("react-native");
const chlibTheme_1 = require("../theme/chlibTheme");
function ProgressBar({ value, height = 8, fillHeight, activeColor, inactiveColor, overlayColor, borderRadius = height / 2, showValue = false, formatValue, style, valueTextStyle, trackStyle, progressStyle, trackImage, fillImage, imageStyle, }) {
    const { theme } = (0, chlibTheme_1.useTheme)();
    const [barWidth, setBarWidth] = (0, react_1.useState)(0);
    // Определение цветов с фоллбэком на тему
    const finalActiveColor = activeColor || theme.colors.progress.activeColor;
    const finalInactiveColor = inactiveColor || theme.colors.progress.inactiveColor;
    // Примечание: finalOverlayColor убрали, используем overlayColor напрямую в рендере
    // Нормализация значения 0..1
    const progress = (0, react_1.useMemo)(() => {
        return Math.min(Math.max(value, 0), 1);
    }, [value]);
    // Форматирование текста
    const valueDisplay = (0, react_1.useMemo)(() => {
        if (formatValue) {
            return formatValue(progress);
        }
        return `${Math.round(progress * 100)}%`;
    }, [progress, formatValue]);
    const handleLayout = (e) => {
        setBarWidth(e.nativeEvent.layout.width);
    };
    return ((0, jsx_runtime_1.jsxs)(react_native_1.View, { style: [styles.container, style], children: [(0, jsx_runtime_1.jsxs)(react_native_1.View, { onLayout: handleLayout, style: [
                    styles.track,
                    {
                        backgroundColor: finalInactiveColor, // Базовый фон
                        height,
                        borderRadius,
                    },
                    trackStyle,
                ], children: [(0, jsx_runtime_1.jsx)(react_native_1.View, { style: [
                            styles.progressContainer,
                            {
                                width: `${progress * 100}%`,
                                height: fillHeight ?? "100%", // Если fillHeight не задан, занимаем всю высоту
                                backgroundColor: finalActiveColor,
                                borderRadius,
                            },
                            progressStyle,
                        ], children: fillImage && barWidth > 0 && ((0, jsx_runtime_1.jsx)(react_native_1.Image, { source: fillImage, style: [
                                styles.imageFull,
                                { width: barWidth, height: "100%" }, // Растягиваем текстуру на полную ширину трека
                                imageStyle,
                            ], resizeMode: "stretch" })) }), overlayColor && (0, jsx_runtime_1.jsx)(react_native_1.View, { style: [react_native_1.StyleSheet.absoluteFill, { backgroundColor: overlayColor, borderRadius }] }), trackImage && ((0, jsx_runtime_1.jsx)(react_native_1.Image, { source: trackImage, style: [react_native_1.StyleSheet.absoluteFill, styles.imageFull, imageStyle], resizeMode: "stretch" }))] }), showValue && (0, jsx_runtime_1.jsx)(react_native_1.Text, { style: [styles.valueText, valueTextStyle], children: valueDisplay })] }));
}
const styles = react_native_1.StyleSheet.create({
    container: {
        width: "100%",
        alignItems: "center",
        paddingVertical: 5,
    },
    track: {
        width: "100%",
        overflow: "hidden", // Обрезаем контент по границам скругления
        justifyContent: "center", // Центрируем полосу заливки по вертикали (если fillHeight < height)
    },
    progressContainer: {
        overflow: "hidden", // Маска для текстуры внутри заливки
    },
    imageFull: {
        position: "absolute",
        left: 0,
        top: 0,
        width: "100%",
        height: "100%",
    },
    valueText: {
        marginTop: 4,
        fontSize: 14,
        fontWeight: "600",
        color: "#333",
    },
});
