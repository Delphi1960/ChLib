import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo } from "react";
import { View, Text, StyleSheet, } from "react-native";
import { useTheme } from "../theme/chlibTheme";
/**
 * Компонент визуального разделителя (горизонтального или вертикального),
 * с поддержкой опциональной текстовой подписи `title` и автоматической поддержкой тем.
 */
function Divider({ title, titleStyle, color, textColor, width, height, thickness, position = "center", textPosition = "center", style, vertical = false, }) {
    const { theme } = useTheme();
    // Цвета с фоллбэком на текущую тему
    const dividerColor = color || theme.colors.divider || "#424242";
    const dividerTextColor = textColor || theme.colors.text || "#000";
    // Вычисляем толщину линии с учетом явного `thickness`, либо числового `height`/`width`
    const resolvedThickness = thickness ??
        (vertical
            ? typeof width === "number"
                ? width
                : StyleSheet.hairlineWidth
            : typeof height === "number"
                ? height
                : StyleSheet.hairlineWidth);
    // Итоговые размеры линии (без текста)
    const effectiveWidth = width ?? (vertical ? resolvedThickness : "100%");
    const effectiveHeight = height ?? (vertical ? "100%" : resolvedThickness);
    // Выравнивание контейнера по поперечной оси родителя
    const alignSelf = position === "left"
        ? "flex-start"
        : position === "right"
            ? "flex-end"
            : "center";
    // Выравнивание отрезков линии и текста внутри контейнера
    const justifyContent = textPosition === "left"
        ? "flex-start"
        : textPosition === "right"
            ? "flex-end"
            : "center";
    // Направление главной оси контейнера
    const flexDirection = vertical ? "column" : "row";
    // Отступы у текста только со стороны примыкающих линий (чтобы у края не было лишнего пустого поля)
    const textMarginStyle = vertical
        ? textPosition === "left"
            ? { marginBottom: 8 }
            : textPosition === "right"
                ? { marginTop: 8 }
                : { marginVertical: 8 }
        : textPosition === "left"
            ? { marginRight: 8 }
            : textPosition === "right"
                ? { marginLeft: 8 }
                : { marginHorizontal: 8 };
    // Стиль отрезка линии рядом с текстом:
    // поперечный размер фиксирован (resolvedThickness), продольный тянется через flex: 1
    const lineStyle = vertical
        ? { width: resolvedThickness, backgroundColor: dividerColor, flex: 1 }
        : { height: resolvedThickness, backgroundColor: dividerColor, flex: 1 };
    // Размеры внешнего контейнера:
    // в вертикальном режиме с текстом не ограничиваем ширину до 1px, чтобы текст не обрезался
    const containerWidth = vertical && title ? width : effectiveWidth;
    const containerHeight = vertical
        ? effectiveHeight
        : undefined;
    return (_jsx(View, { style: [
            styles.container,
            {
                alignSelf,
                flexDirection,
                width: containerWidth,
                height: containerHeight,
            },
            style,
        ], children: title ? (_jsxs(View, { style: [
                styles.content,
                { flexDirection, justifyContent },
                vertical ? styles.contentVertical : styles.contentHorizontal,
            ], children: [textPosition !== "left" && _jsx(View, { style: lineStyle }), _jsx(Text, { style: [
                        styles.text,
                        textMarginStyle,
                        { color: dividerTextColor },
                        titleStyle,
                    ], children: title }), textPosition !== "right" && _jsx(View, { style: lineStyle })] })) : (
        /* Простая линия без текста */
        _jsx(View, { style: {
                backgroundColor: dividerColor,
                width: effectiveWidth,
                height: effectiveHeight,
            } })) }));
}
const styles = StyleSheet.create({
    // Внешние отступы задаются пользователем через проп `style`
    container: {},
    // Центрирует текст и отрезки линии по поперечной оси
    content: {
        alignItems: "center",
        flex: 1,
    },
    contentHorizontal: {
        width: "100%",
    },
    contentVertical: {
        height: "100%",
    },
    // Базовый стиль текста разделителя
    text: {
        fontSize: 14,
        fontWeight: "500",
    },
});
export default memo(Divider);
