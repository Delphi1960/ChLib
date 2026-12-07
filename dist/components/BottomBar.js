import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo, useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View, } from 'react-native';
import Icon from './Icon';
import Badge from './Badge';
import { useTheme } from '../theme/chlibTheme';
const BottomBarTabButton = memo(function BottomBarTabButton({ item, index, isActive, indicatorStyle, showLabels, activeColor, inactiveColor, indicatorColor, iconSize, animated, itemStyle, labelStyle, activeLabelStyle, onChange, onLongPress, }) {
    const anim = useRef(new Animated.Value(isActive ? 1 : 0)).current;
    useEffect(() => {
        if (!animated) {
            anim.setValue(isActive ? 1 : 0);
            return;
        }
        Animated.spring(anim, {
            toValue: isActive ? 1 : 0,
            useNativeDriver: true,
            speed: 22,
            bounciness: 6,
        }).start();
    }, [isActive, animated, anim]);
    const color = isActive ? activeColor : inactiveColor;
    const resolvedIconName = isActive && item.activeIconName ? item.activeIconName : item.iconName;
    const shouldShowLabel = Boolean(item.label) &&
        (showLabels === true || (showLabels === 'active-only' && isActive));
    const hasBadge = item.badge === true ||
        (typeof item.badge === 'number' && item.badge > 0) ||
        (typeof item.badge === 'string' && item.badge.length > 0);
    const badgeIsDot = item.badge === true;
    const renderIcon = () => {
        if (typeof item.icon === 'function') {
            return item.icon(isActive, color, iconSize);
        }
        if (item.icon !== undefined) {
            return item.icon;
        }
        if (resolvedIconName) {
            return (_jsx(Icon, { name: resolvedIconName, family: item.iconFamily, size: iconSize, color: color }));
        }
        return null;
    };
    const pillScaleX = anim.interpolate({
        inputRange: [0, 1],
        outputRange: [0.55, 1],
    });
    const lineScaleX = anim.interpolate({
        inputRange: [0, 1],
        outputRange: [0.2, 1],
    });
    return (_jsxs(Pressable, { testID: item.testID, disabled: item.disabled, onPress: () => onChange(item.key, index), onLongPress: onLongPress ? () => onLongPress(item.key, index) : undefined, accessibilityRole: "tab", accessibilityLabel: item.accessibilityLabel ?? item.label ?? item.key, accessibilityState: { selected: isActive, disabled: Boolean(item.disabled) }, style: ({ pressed }) => [
            styles.tabButton,
            item.disabled && styles.tabDisabled,
            pressed && !item.disabled && styles.tabPressed,
            itemStyle,
        ], children: [indicatorStyle === 'line' && (_jsx(Animated.View, { pointerEvents: "none", style: [
                    styles.topLine,
                    {
                        backgroundColor: activeColor,
                        opacity: anim,
                        transform: [{ scaleX: lineScaleX }],
                    },
                ] })), _jsxs(View, { style: styles.iconWrapper, children: [indicatorStyle === 'pill' && (_jsx(Animated.View, { pointerEvents: "none", style: [
                            styles.pillIndicator,
                            {
                                backgroundColor: indicatorColor,
                                opacity: anim,
                                transform: [{ scaleX: pillScaleX }],
                            },
                        ] })), renderIcon(), hasBadge && (_jsx(View, { pointerEvents: "none", style: [
                            styles.badgeAnchor,
                            badgeIsDot ? styles.badgeAnchorDot : styles.badgeAnchorCounter,
                        ], children: _jsx(Badge, { size: badgeIsDot ? 16 : 18, maxCount: item.badgeMaxCount ?? 99, backgroundColor: item.badgeBackgroundColor, children: badgeIsDot ? undefined : item.badge }) }))] }), shouldShowLabel && (_jsx(Text, { numberOfLines: 1, style: [
                    styles.label,
                    { color },
                    isActive && styles.activeLabel,
                    labelStyle,
                    isActive && activeLabelStyle,
                ], children: item.label }))] }));
});
/**
 * Нижняя панель навигации (`BottomBar`) на чистых примитивах React Native.
 * Поддерживает иконки, подписи, `Badge`, режимы `'default'` и `'floating'`,
 * анимированный индикатор (`'pill'`, `'line'`, `'none'`) и автоматическую тему.
 */
function BottomBar({ items, activeKey, onChange, onLongPress, variant = 'default', indicatorStyle = 'pill', showLabels = true, activeColor, inactiveColor, indicatorColor, backgroundColor, borderColor, iconSize = 24, height = 64, bottomInset = 0, animated = true, style, itemStyle, labelStyle, activeLabelStyle, testID, }) {
    const { theme } = useTheme();
    const isDark = theme.mode === 'dark';
    const resolvedBg = backgroundColor ?? theme.colors.bottomBar.background;
    const resolvedBorder = borderColor ?? theme.colors.bottomBar.border;
    const resolvedActive = activeColor ?? theme.colors.bottomBar.activeColor;
    const resolvedInactive = inactiveColor ?? theme.colors.bottomBar.inactiveColor;
    const resolvedIndicator = indicatorColor ?? theme.colors.bottomBar.indicatorBackground;
    const isFloating = variant === 'floating';
    const containerStyle = isFloating
        ? {
            backgroundColor: resolvedBg,
            borderColor: resolvedBorder,
            borderWidth: 1,
            borderRadius: 24,
            marginHorizontal: 16,
            marginBottom: 12 + bottomInset,
            height,
            elevation: 6,
            boxShadow: isDark
                ? '0px 6px 16px rgba(0, 0, 0, 0.45)'
                : '0px 4px 14px rgba(15, 23, 42, 0.12)',
        }
        : {
            backgroundColor: resolvedBg,
            borderTopColor: resolvedBorder,
            borderTopWidth: StyleSheet.hairlineWidth,
            paddingBottom: bottomInset,
            minHeight: height + bottomInset,
        };
    return (_jsx(View, { testID: testID, accessibilityRole: "tablist", style: [styles.bar, containerStyle, style], children: items.map((item, index) => (_jsx(BottomBarTabButton, { item: item, index: index, isActive: item.key === activeKey, indicatorStyle: indicatorStyle, showLabels: showLabels, activeColor: resolvedActive, inactiveColor: resolvedInactive, indicatorColor: resolvedIndicator, iconSize: iconSize, animated: animated, itemStyle: itemStyle, labelStyle: labelStyle, activeLabelStyle: activeLabelStyle, onChange: onChange, onLongPress: onLongPress }, item.key))) }));
}
const styles = StyleSheet.create({
    bar: {
        flexDirection: 'row',
        alignItems: 'stretch',
        justifyContent: 'space-around',
    },
    tabButton: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 6,
        paddingHorizontal: 4,
        position: 'relative',
    },
    tabDisabled: {
        opacity: 0.4,
    },
    tabPressed: {
        opacity: 0.72,
    },
    topLine: {
        position: 'absolute',
        top: 0,
        width: 36,
        height: 3,
        borderBottomLeftRadius: 3,
        borderBottomRightRadius: 3,
    },
    iconWrapper: {
        width: 56,
        height: 30,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    pillIndicator: {
        ...StyleSheet.absoluteFill,
        borderRadius: 15,
    },
    badgeAnchor: {
        position: 'absolute',
    },
    badgeAnchorDot: {
        top: 1,
        right: 11,
    },
    badgeAnchorCounter: {
        top: -4,
        right: 4,
    },
    label: {
        fontSize: 11,
        fontWeight: '500',
        marginTop: 2,
        textAlign: 'center',
    },
    activeLabel: {
        fontWeight: '700',
    },
});
export default memo(BottomBar);
