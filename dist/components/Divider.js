"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Divider;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_native_1 = require("react-native");
const chlibTheme_1 = require("../theme/chlibTheme");
function Divider({ title, titleStyle, color, textColor, width, height, thickness, position = "center", textPosition = "center", style, vertical = false, }) {
    const { theme } = (0, chlibTheme_1.useTheme)();
    const dividerColor = color || theme.colors.divider || "#424242";
    const dividerTextColor = textColor || theme.colors.text || "#000";
    // Определяем дефолтные размеры в зависимости от ориентации
    const defaultThickness = thickness ?? react_native_1.StyleSheet.hairlineWidth;
    const effectiveWidth = width ?? (vertical ? defaultThickness : "100%");
    const effectiveHeight = height ?? (vertical ? "100%" : defaultThickness);
    // Выравнивание контейнера (alignSelf)
    // Для горизонтального: left=start, right=end
    // Для вертикального (внутри row): left(top)=start, right(bottom)=end
    const alignSelf = position === "left"
        ? "flex-start"
        : position === "right"
            ? "flex-end"
            : "center";
    // Выравнивание содержимого (линий и текста) внутри контейнера
    const justifyContent = textPosition === "left"
        ? "flex-start"
        : textPosition === "right"
            ? "flex-end"
            : "center";
    // Направление главной оси
    const flexDirection = vertical ? "column" : "row";
    // Отступы для текста (если вертикально — отступы сверху/снизу, иначе слева/справа)
    const textMarginStyle = vertical
        ? { marginVertical: 8 }
        : { marginHorizontal: 8 };
    // Стиль самой линии (размер поперек оси)
    // Если vertical: ширина фиксирована (effectiveWidth), высота гибкая (flex: 1)
    // Если horizontal: высота фиксирована (effectiveHeight), ширина гибкая (flex: 1)
    const lineStyle = vertical
        ? { width: effectiveWidth, backgroundColor: dividerColor, flex: 1 }
        : { height: effectiveHeight, backgroundColor: dividerColor, flex: 1 };
    return ((0, jsx_runtime_1.jsx)(react_native_1.View, { style: [
            styles.container,
            {
                alignSelf,
                flexDirection,
                width: vertical ? effectiveWidth : effectiveWidth, // Размеры контейнера
                height: vertical ? effectiveHeight : undefined, // Высота контейнера важна для вертикального режима
            },
            style,
        ], children: title ? ((0, jsx_runtime_1.jsxs)(react_native_1.View, { style: [styles.content, { flexDirection, justifyContent, flex: 1 }], children: [textPosition !== "left" && (0, jsx_runtime_1.jsx)(react_native_1.View, { style: lineStyle }), (0, jsx_runtime_1.jsx)(react_native_1.Text, { style: [
                        styles.text,
                        textMarginStyle,
                        { color: dividerTextColor },
                        titleStyle,
                    ], children: title }), textPosition !== "right" && (0, jsx_runtime_1.jsx)(react_native_1.View, { style: lineStyle })] })) : (
        // Просто линия без текста
        (0, jsx_runtime_1.jsx)(react_native_1.View, { style: {
                backgroundColor: dividerColor,
                width: effectiveWidth,
                height: effectiveHeight,
            } })) }));
}
const styles = react_native_1.StyleSheet.create({
    container: {
    // marginVertical удалил отсюда, так как для вертикального дивайдера может понадобиться marginHorizontal
    // Лучше управлять внешними отступами через props style
    },
    content: {
        alignItems: "center", // Центрирует текст поперек линии
        width: "100%",
        height: "100%",
    },
    text: {
        fontSize: 14,
        fontWeight: "500",
    },
});
