import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, } from 'react-native';
import Icon from '../Icon';
export default function ListAccordion({ title, titleStyle, icon, iconSize = 24, iconColor = '#333', iconStyle, iconPosition = 'left', showChevron, showShewron, chevronIcon = 'chevron-down', chevronIconExpanded = 'chevron-up', chevronColor, chevronSize = 24, expanded: expandedProp, onPress, style, headerStyle, childrenContainerStyle, children, }) {
    const [internalExpanded, setInternalExpanded] = useState(false);
    const isExpanded = expandedProp !== undefined ? expandedProp : internalExpanded;
    const handlePress = () => {
        onPress?.();
        if (expandedProp === undefined) {
            setInternalExpanded(!internalExpanded);
        }
    };
    // По умолчанию шеврон отображается, если явно не отключен
    const isChevronVisible = showChevron ?? showShewron ?? true;
    const currentChevronName = isExpanded ? chevronIconExpanded : chevronIcon;
    return (_jsxs(View, { style: [styles.container, style], children: [_jsx(Pressable, { onPress: handlePress, style: [styles.button, headerStyle], children: _jsxs(View, { style: styles.headerRow, children: [_jsxs(View, { style: styles.leftContent, children: [icon && iconPosition === 'left' && (_jsx(View, { style: styles.iconWrapper, children: _jsx(Icon, { name: icon, size: iconSize, color: iconColor, style: iconStyle }) })), _jsx(Text, { style: [styles.title, titleStyle], children: title })] }), _jsxs(View, { style: styles.rightContent, children: [icon && iconPosition === 'right' && (_jsx(View, { style: styles.iconWrapper, children: _jsx(Icon, { name: icon, size: iconSize, color: iconColor, style: iconStyle }) })), isChevronVisible && (_jsx(View, { style: styles.chevronWrapper, children: _jsx(Icon, { name: currentChevronName, size: chevronSize, color: chevronColor ?? iconColor }) }))] })] }) }), isExpanded && (_jsx(View, { style: [styles.childrenContainer, childrenContainerStyle], children: children }))] }));
}
const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    button: {
        width: '100%',
    },
    headerRow: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
        paddingHorizontal: 12,
    },
    leftContent: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        marginRight: 10,
    },
    rightContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
    },
    iconWrapper: {
        marginRight: 10,
    },
    chevronWrapper: {
        marginLeft: 6,
    },
    title: {
        fontSize: 16,
        color: '#212121',
    },
    childrenContainer: {
        width: '100%',
        paddingLeft: 16,
    },
});
