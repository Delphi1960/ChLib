import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { View, Text, StyleSheet } from 'react-native';
import Icon from '../Icon';
export default function ListItem({ title, leftIcon, leftIconSize, leftIconColor, leftIconStyle, titleStyle }) {
    return (_jsxs(View, { style: styles.container, children: [leftIcon && _jsx(View, { style: styles.iconContainer, children: _jsx(Icon, { name: leftIcon, size: leftIconSize, color: leftIconColor, style: leftIconStyle }) }), _jsx(Text, { style: titleStyle, children: title })] }));
}
const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "flex-start",
        alignItems: "center",
    },
    iconContainer: {
        marginRight: 5,
    }
});
