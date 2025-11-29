import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../theme/chlibTheme";
export default function Divider({ title, titleStyle, color, textColor, width = "100%", height = StyleSheet.hairlineWidth, position = "center", textPosition = "center", style, }) {
    const { theme } = useTheme();
    const dividerColor = color || theme.colors.divider || "#ccc";
    const dividerTextColor = textColor || theme.colors.text || "#000";
    // alignSelf должен быть строго типизирован
    const alignSelf = position === "left" ? "flex-start" : position === "right" ? "flex-end" : "center";
    // justifyContent для текста
    const justifyContent = textPosition === "left" ? "flex-start" : textPosition === "right" ? "flex-end" : "center";
    return (_jsx(View, { style: [styles.container, { alignSelf, width }, style], children: title ? (_jsxs(View, { style: [styles.content, { justifyContent }], children: [textPosition !== "left" && _jsx(View, { style: [styles.line, { backgroundColor: dividerColor, height }] }), _jsx(Text, { style: [styles.text, { color: dividerTextColor }, titleStyle], children: title }), textPosition !== "right" && _jsx(View, { style: [styles.line, { backgroundColor: dividerColor, height }] })] })) : (_jsx(View, { style: [styles.line, { backgroundColor: dividerColor, height, flex: 1 }] })) }));
}
const styles = StyleSheet.create({
    container: {
        marginVertical: 8,
    },
    content: {
        flexDirection: "row",
        alignItems: "center",
        width: "100%",
    },
    line: {
        flex: 1,
    },
    text: {
        marginHorizontal: 8,
        fontSize: 14,
        fontWeight: "500",
    },
});
