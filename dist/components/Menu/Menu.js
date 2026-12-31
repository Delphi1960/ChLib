import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { memo, useCallback, useEffect, useMemo, useRef, useState, } from "react";
import { Animated, Easing, Modal, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View, } from "react-native";
import { useTheme } from "../../theme/chlibTheme";
import LinearGradient from "../LinearGradient";
import { MenuContext } from "./MenuItem";
const SCREEN_MARGIN = 8;
function isAnchorPoint(anchor) {
    return (typeof anchor === "object" &&
        anchor !== null &&
        !React.isValidElement(anchor) &&
        "x" in anchor &&
        "y" in anchor &&
        typeof anchor.x === "number" &&
        typeof anchor.y === "number");
}
/**
 * Компонент выпадающего меню (`Menu`).
 * - При передаче `anchor` (элемент или `{ x, y }`) автоматически измеряет позицию и открывается вниз или вверх.
 * - При `anchor={false}` (или без `anchor`, или при `position="center"`) открывается по центру экрана.
 */
function Menu({ visible, onDismiss, anchor, openAtTouchPoint = false, title, titleStyle, children, position = "auto", anchorOffset = 4, minWidth = 180, maxHeight, backdropColor, anchorContainerStyle, contentStyle, backgroundGradient, gradientStart, gradientEnd, testID, }) {
    const { theme } = useTheme();
    const { width: screenWidth, height: screenHeight } = useWindowDimensions();
    const anchorRef = useRef(null);
    const lastTouchRef = useRef(null);
    const [anchorRect, setAnchorRect] = useState(null);
    const [menuSize, setMenuSize] = useState({
        width: 0,
        height: 0,
    });
    // Анимация плавного появления (opacity + scale)
    const animValue = useRef(new Animated.Value(0)).current;
    const hasAnchor = anchor !== undefined && anchor !== null && anchor !== false;
    const pointAnchor = isAnchorPoint(anchor) ? anchor : null;
    const isCentered = !hasAnchor || position === "center";
    const resolvedBackdropColor = backdropColor ?? (isCentered ? "rgba(0, 0, 0, 0.5)" : "transparent");
    const resolvedMaxHeight = maxHeight ?? (isCentered ? Math.round(screenHeight * 0.8) : 320);
    // Измеряем позицию якоря каждый раз, когда меню открывается
    useEffect(() => {
        if (!visible) {
            animValue.setValue(0);
            setMenuSize({ width: 0, height: 0 });
            return;
        }
        if (isCentered) {
            return;
        }
        if (pointAnchor) {
            setAnchorRect({
                x: pointAnchor.x,
                y: pointAnchor.y,
                width: 0,
                height: 0,
            });
            return;
        }
        if (openAtTouchPoint && lastTouchRef.current) {
            setAnchorRect({
                x: lastTouchRef.current.x,
                y: lastTouchRef.current.y,
                width: 0,
                height: 0,
            });
            return;
        }
        anchorRef.current?.measureInWindow((x, y, width, height) => {
            setAnchorRect({
                x: Number.isFinite(x) ? x : SCREEN_MARGIN,
                y: Number.isFinite(y) ? y : SCREEN_MARGIN,
                width: Number.isFinite(width) ? width : 0,
                height: Number.isFinite(height) ? height : 0,
            });
        });
    }, [visible, isCentered, openAtTouchPoint, pointAnchor?.x, pointAnchor?.y, animValue]);
    // Запускаем анимацию, как только известны координаты (для centered — сразу при visible)
    const isReady = isCentered
        ? visible
        : Boolean(visible && anchorRect && menuSize.width > 0 && menuSize.height > 0);
    useEffect(() => {
        if (!isReady)
            return;
        animValue.setValue(0);
        Animated.timing(animValue, {
            toValue: 1,
            duration: 160,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
        }).start();
    }, [isReady, animValue]);
    const handleMenuLayout = useCallback((e) => {
        const { width, height } = e.nativeEvent.layout;
        setMenuSize((prev) => prev.width === width && prev.height === height
            ? prev
            : { width, height });
    }, []);
    // Вычисляем финальные координаты выпадающего меню (вниз или вверх, влево или вправо)
    const { top, left, opensUpward, effectiveMaxHeight } = useMemo(() => {
        const allowedMaxHeight = Math.min(resolvedMaxHeight, screenHeight - SCREEN_MARGIN * 2);
        if (isCentered || !anchorRect) {
            return {
                top: SCREEN_MARGIN,
                left: SCREEN_MARGIN,
                opensUpward: false,
                effectiveMaxHeight: allowedMaxHeight,
            };
        }
        const menuW = menuSize.width || minWidth;
        const menuH = Math.min(menuSize.height || 0, allowedMaxHeight);
        const spaceBelow = screenHeight - (anchorRect.y + anchorRect.height) - SCREEN_MARGIN;
        const spaceAbove = anchorRect.y - SCREEN_MARGIN;
        // Решаем, открывать вверх или вниз
        let openUp = false;
        if (position === "top") {
            openUp = true;
        }
        else if (position === "bottom") {
            openUp = false;
        }
        else {
            openUp = spaceBelow < menuH + anchorOffset && spaceAbove > spaceBelow;
        }
        let computedTop = openUp
            ? anchorRect.y - menuH - anchorOffset
            : anchorRect.y + anchorRect.height + anchorOffset;
        computedTop = Math.max(SCREEN_MARGIN, Math.min(computedTop, Math.max(SCREEN_MARGIN, screenHeight - menuH - SCREEN_MARGIN)));
        let computedLeft = anchorRect.x;
        if (computedLeft + menuW > screenWidth - SCREEN_MARGIN) {
            computedLeft = anchorRect.x + anchorRect.width - menuW;
        }
        computedLeft = Math.max(SCREEN_MARGIN, Math.min(computedLeft, Math.max(SCREEN_MARGIN, screenWidth - menuW - SCREEN_MARGIN)));
        return {
            top: computedTop,
            left: computedLeft,
            opensUpward: openUp,
            effectiveMaxHeight: allowedMaxHeight,
        };
    }, [
        isCentered,
        anchorRect,
        menuSize.width,
        menuSize.height,
        minWidth,
        resolvedMaxHeight,
        screenWidth,
        screenHeight,
        position,
        anchorOffset,
    ]);
    const contextValue = useMemo(() => ({ onDismiss }), [onDismiss]);
    const translateY = animValue.interpolate({
        inputRange: [0, 1],
        outputRange: [isCentered ? 0 : opensUpward ? 8 : -8, 0],
    });
    const scale = animValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0.95, 1],
    });
    return (_jsxs(_Fragment, { children: [hasAnchor && !pointAnchor ? (_jsx(View, { ref: anchorRef, collapsable: false, onTouchStart: (e) => {
                    lastTouchRef.current = {
                        x: e.nativeEvent.pageX,
                        y: e.nativeEvent.pageY,
                    };
                }, style: [
                    styles.anchorContainer,
                    openAtTouchPoint && styles.anchorFullWidth,
                    anchorContainerStyle,
                ], children: anchor })) : null, _jsx(Modal, { transparent: true, visible: visible, animationType: "none", onRequestClose: onDismiss, children: _jsxs(View, { style: [
                        styles.overlay,
                        isCentered && styles.centeredOverlay,
                        { backgroundColor: resolvedBackdropColor },
                    ], children: [_jsx(Pressable, { style: StyleSheet.absoluteFill, onPress: onDismiss, accessibilityLabel: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E" }), isCentered || anchorRect ? (_jsx(Animated.View, { testID: testID, onLayout: isCentered ? undefined : handleMenuLayout, style: [
                                styles.menuCard,
                                isCentered
                                    ? styles.centeredCard
                                    : {
                                        position: "absolute",
                                        top,
                                        left,
                                        minWidth,
                                        maxWidth: screenWidth - SCREEN_MARGIN * 2,
                                    },
                                {
                                    maxHeight: effectiveMaxHeight,
                                    backgroundColor: theme.colors.list.background,
                                    borderColor: theme.colors.list.border,
                                    opacity: isReady ? animValue : 0,
                                    transform: [{ translateY }, { scale }],
                                },
                                contentStyle,
                            ], children: _jsxs(MenuContext.Provider, { value: contextValue, children: [backgroundGradient && backgroundGradient.length >= 2 ? (_jsx(LinearGradient, { pointerEvents: "none", colors: backgroundGradient, start: gradientStart, end: gradientEnd, style: StyleSheet.absoluteFill })) : null, title ? (_jsx(Text, { numberOfLines: 1, style: [
                                            styles.menuTitle,
                                            { color: theme.colors.list.title },
                                            titleStyle,
                                        ], children: title })) : null, _jsx(ScrollView, { bounces: false, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled", children: children })] }) })) : null] }) })] }));
}
const styles = StyleSheet.create({
    anchorContainer: {
        alignSelf: "flex-start",
    },
    anchorFullWidth: {
        alignSelf: "stretch",
        width: "100%",
    },
    overlay: {
        flex: 1,
    },
    centeredOverlay: {
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 20,
    },
    menuCard: {
        borderRadius: 14,
        borderWidth: StyleSheet.hairlineWidth,
        paddingVertical: 8,
        overflow: "hidden",
        elevation: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.18,
        shadowRadius: 8,
    },
    centeredCard: {
        width: "90%",
        maxWidth: 380,
    },
    menuTitle: {
        fontSize: 18,
        fontWeight: "700",
        textAlign: "center",
        paddingHorizontal: 16,
        paddingTop: 6,
        paddingBottom: 10,
    },
});
export default memo(Menu);
