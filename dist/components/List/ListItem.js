import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { View, Text, StyleSheet, Pressable, } from 'react-native';
import Icon from '../Icon';
/**
 * Компонент строки списка (ListItem).
 * Поддерживает кастомные элементы слева и справа, описания и нажатия.
 */
export default function ListItem({ title, titleStyle, description, descriptionStyle, leftIcon, leftIconSize = 24, leftIconColor, leftIconStyle, left, rightIcon, rightIconSize = 24, rightIconColor, rightIconStyle, right, onPress, style, contentStyle, paddingVertical = 5, }) {
    // Рендер левой части: кастомный слот `left` или векторная иконка `leftIcon`
    const renderLeft = () => {
        if (left)
            return _jsx(View, { style: styles.leftContainer, children: left });
        if (leftIcon) {
            return (_jsx(View, { style: styles.leftContainer, children: _jsx(Icon, { name: leftIcon, size: leftIconSize, color: leftIconColor, style: leftIconStyle }) }));
        }
        return null;
    };
    // Рендер правой части: кастомный слот `right` или векторная иконка `rightIcon`
    const renderRight = () => {
        if (right)
            return _jsx(View, { style: styles.rightContainer, children: right });
        if (rightIcon) {
            return (_jsx(View, { style: styles.rightContainer, children: _jsx(Icon, { name: rightIcon, size: rightIconSize, color: rightIconColor, style: rightIconStyle }) }));
        }
        return null;
    };
    // Рендер заголовка
    const renderTitle = () => {
        if (typeof title === 'string') {
            return _jsx(Text, { style: [styles.title, titleStyle], children: title });
        }
        return title;
    };
    // Рендер описания
    const renderDescription = () => {
        if (!description)
            return null;
        if (typeof description === 'string') {
            return (_jsx(Text, { style: [styles.description, descriptionStyle], children: description }));
        }
        return description;
    };
    const content = (_jsxs(View, { style: [styles.container, style, { paddingVertical }], children: [renderLeft(), _jsxs(View, { style: [styles.content, contentStyle], children: [renderTitle(), renderDescription()] }), renderRight()] }));
    if (onPress) {
        return (_jsx(Pressable, { onPress: onPress, style: ({ pressed }) => [
                styles.pressable,
                pressed && styles.pressed,
            ], children: content }));
    }
    return content;
}
const styles = StyleSheet.create({
    pressable: {
        width: '100%',
    },
    pressed: {
        opacity: 0.7,
    },
    container: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        // paddingVertical: 10,
        paddingHorizontal: 12,
    },
    leftContainer: {
        marginRight: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
    },
    rightContainer: {
        marginLeft: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 16,
        color: '#212121',
    },
    description: {
        fontSize: 13,
        color: '#757575',
        marginTop: 2,
    },
});
