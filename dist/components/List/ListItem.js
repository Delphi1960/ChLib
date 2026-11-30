import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo } from 'react';
import { View, Text, StyleSheet, Pressable, } from 'react-native';
import Icon from '../Icon';
import Divider from '../Divider';
import { useTheme } from '../../theme/chlibTheme';
/**
 * Компонент строки списка (`List.Item`).
 * Поддерживает иконки и кастомные слоты слева/справа, описание, нажатия,
 * состояние `disabled`, встроенный `Divider` и автоматическую адаптацию к теме.
 */
function ListItem({ title, titleStyle, titleNumberOfLines, description, descriptionStyle, descriptionNumberOfLines, leftIcon, leftIconSize = 24, leftIconColor, leftIconStyle, left, rightIcon, rightIconSize = 24, rightIconColor, rightIconStyle, right, onPress, onLongPress, disabled = false, showDivider = false, dividerColor, dividerHeight = 1, paddingVertical = 8, style, contentStyle, accessibilityLabel, testID, }) {
    const { theme } = useTheme();
    const isInteractive = Boolean(onPress || onLongPress);
    // Рендер левой части: кастомный слот `left` или векторная иконка `leftIcon`
    const renderLeft = () => {
        if (left)
            return _jsx(View, { style: styles.leftContainer, children: left });
        if (leftIcon) {
            return (_jsx(View, { style: styles.leftContainer, children: _jsx(Icon, { name: leftIcon, size: leftIconSize, color: leftIconColor ?? theme.colors.list.icon, style: leftIconStyle }) }));
        }
        return null;
    };
    // Рендер правой части: кастомный слот `right` или векторная иконка `rightIcon`
    const renderRight = () => {
        if (right)
            return _jsx(View, { style: styles.rightContainer, children: right });
        if (rightIcon) {
            return (_jsx(View, { style: styles.rightContainer, children: _jsx(Icon, { name: rightIcon, size: rightIconSize, color: rightIconColor ?? theme.colors.list.icon, style: rightIconStyle }) }));
        }
        return null;
    };
    // Рендер заголовка
    const renderTitle = () => {
        if (typeof title === 'string') {
            return (_jsx(Text, { numberOfLines: titleNumberOfLines, style: [styles.title, { color: theme.colors.list.title }, titleStyle], children: title }));
        }
        return title;
    };
    // Рендер описания
    const renderDescription = () => {
        if (!description)
            return null;
        if (typeof description === 'string') {
            return (_jsx(Text, { numberOfLines: descriptionNumberOfLines, style: [
                    styles.description,
                    { color: theme.colors.list.description },
                    descriptionStyle,
                ], children: description }));
        }
        return description;
    };
    // paddingVertical идёт ДО style, чтобы пользователь мог переопределить его через style
    const rowContent = (_jsxs(View, { style: [
            styles.container,
            { paddingVertical },
            disabled && styles.disabled,
            style,
        ], children: [renderLeft(), _jsxs(View, { style: [styles.content, contentStyle], children: [renderTitle(), renderDescription()] }), renderRight()] }));
    return (_jsxs(View, { testID: testID, style: styles.wrapper, children: [isInteractive ? (_jsx(Pressable, { onPress: onPress, onLongPress: onLongPress, disabled: disabled, accessibilityRole: "button", accessibilityLabel: accessibilityLabel ?? (typeof title === 'string' ? title : undefined), accessibilityState: { disabled }, style: ({ pressed }) => [
                    styles.pressable,
                    !disabled && pressed && styles.pressed,
                ], children: rowContent })) : (rowContent), showDivider ? (_jsx(Divider, { color: dividerColor, height: dividerHeight })) : null] }));
}
const styles = StyleSheet.create({
    wrapper: {
        width: '100%',
    },
    pressable: {
        width: '100%',
    },
    pressed: {
        opacity: 0.7,
    },
    disabled: {
        opacity: 0.5,
    },
    container: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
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
    },
    description: {
        fontSize: 13,
        marginTop: 2,
    },
});
export default memo(ListItem);
