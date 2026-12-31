import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { memo, useCallback, useEffect, useMemo, useRef, useState, } from 'react';
import { Animated, Easing, Modal, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View, } from 'react-native';
import Icon from './Icon';
import LinearGradient from './LinearGradient';
import { useTheme } from '../theme/chlibTheme';
const SCREEN_MARGIN = 12;
function isAnchorPoint(anchor) {
    return (typeof anchor === 'object' &&
        anchor !== null &&
        !React.isValidElement(anchor) &&
        'x' in anchor &&
        'y' in anchor &&
        typeof anchor.x === 'number' &&
        typeof anchor.y === 'number');
}
/**
 * Информационное модальное окно (`InfoModal`).
 * Открывается как `Menu` — от якоря, от точки касания (`{ x, y }` или `openAtTouchPoint`)
 * либо по центру экрана. Закрывается по тапу вне окна, кнопке «Назад» или крестику «×».
 */
function InfoModal({ visible, onDismiss, anchor, openAtTouchPoint = false, position = 'auto', anchorOffset = 6, title, subtitle, showCloseButton = true, closeIconColor, headerDivider = true, headerDividerColor, headerDividerThickness = 1, closeOnBackdropPress = true, backdropColor, width, minWidth = 240, maxWidth, maxHeight, scrollable = true, children, titleStyle, subtitleStyle, anchorContainerStyle, contentStyle, backgroundGradient, gradientStart, gradientEnd, bodyStyle, testID, }) {
    const { theme } = useTheme();
    const { width: screenWidth, height: screenHeight } = useWindowDimensions();
    const anchorRef = useRef(null);
    const lastTouchRef = useRef(null);
    const [anchorRect, setAnchorRect] = useState(null);
    const [cardSize, setCardSize] = useState({
        width: 0,
        height: 0,
    });
    const animValue = useRef(new Animated.Value(0)).current;
    const hasAnchor = anchor !== undefined && anchor !== null && anchor !== false;
    const pointAnchor = isAnchorPoint(anchor) ? anchor : null;
    const isCentered = !hasAnchor || position === 'center';
    const resolvedBackdropColor = backdropColor ?? (isCentered ? 'rgba(0, 0, 0, 0.45)' : 'rgba(0, 0, 0, 0.25)');
    const resolvedMaxWidth = maxWidth ?? screenWidth - SCREEN_MARGIN * 2;
    const resolvedMaxHeight = maxHeight ?? Math.round(screenHeight * 0.8);
    // Измеряем позицию якоря при открытии
    useEffect(() => {
        if (!visible) {
            animValue.setValue(0);
            setCardSize({ width: 0, height: 0 });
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
        anchorRef.current?.measureInWindow((x, y, w, h) => {
            setAnchorRect({
                x: Number.isFinite(x) ? x : SCREEN_MARGIN,
                y: Number.isFinite(y) ? y : SCREEN_MARGIN,
                width: Number.isFinite(w) ? w : 0,
                height: Number.isFinite(h) ? h : 0,
            });
        });
    }, [
        visible,
        isCentered,
        openAtTouchPoint,
        pointAnchor?.x,
        pointAnchor?.y,
        animValue,
    ]);
    const isReady = isCentered
        ? visible
        : Boolean(visible && anchorRect && cardSize.width > 0 && cardSize.height > 0);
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
    const handleCardLayout = useCallback((e) => {
        const { width: w, height: h } = e.nativeEvent.layout;
        setCardSize((prev) => prev.width === w && prev.height === h ? prev : { width: w, height: h });
    }, []);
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
        const cardW = cardSize.width || minWidth;
        const cardH = Math.min(cardSize.height || 0, allowedMaxHeight);
        const spaceBelow = screenHeight - (anchorRect.y + anchorRect.height) - SCREEN_MARGIN;
        const spaceAbove = anchorRect.y - SCREEN_MARGIN;
        let openUp = false;
        if (position === 'top') {
            openUp = true;
        }
        else if (position === 'bottom') {
            openUp = false;
        }
        else {
            openUp = spaceBelow < cardH + anchorOffset && spaceAbove > spaceBelow;
        }
        let computedTop = openUp
            ? anchorRect.y - cardH - anchorOffset
            : anchorRect.y + anchorRect.height + anchorOffset;
        computedTop = Math.max(SCREEN_MARGIN, Math.min(computedTop, Math.max(SCREEN_MARGIN, screenHeight - cardH - SCREEN_MARGIN)));
        let computedLeft = anchorRect.x;
        if (computedLeft + cardW > screenWidth - SCREEN_MARGIN) {
            computedLeft = anchorRect.x + anchorRect.width - cardW;
        }
        computedLeft = Math.max(SCREEN_MARGIN, Math.min(computedLeft, Math.max(SCREEN_MARGIN, screenWidth - cardW - SCREEN_MARGIN)));
        return {
            top: computedTop,
            left: computedLeft,
            opensUpward: openUp,
            effectiveMaxHeight: allowedMaxHeight,
        };
    }, [
        isCentered,
        anchorRect,
        cardSize.width,
        cardSize.height,
        minWidth,
        resolvedMaxHeight,
        screenWidth,
        screenHeight,
        position,
        anchorOffset,
    ]);
    const scale = animValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0.94, 1],
    });
    const translateY = animValue.interpolate({
        inputRange: [0, 1],
        outputRange: [isCentered ? 10 : opensUpward ? 8 : -8, 0],
    });
    const hasHeader = Boolean(title || subtitle);
    const cardInner = (_jsxs(_Fragment, { children: [backgroundGradient && backgroundGradient.length >= 2 ? (_jsx(LinearGradient, { pointerEvents: "none", colors: backgroundGradient, start: gradientStart, end: gradientEnd, style: StyleSheet.absoluteFill })) : null, (hasHeader || showCloseButton) && (_jsxs(View, { style: [
                    styles.headerRow,
                    !hasHeader && styles.headerRowCloseOnly,
                    hasHeader &&
                        headerDivider && {
                        borderBottomWidth: headerDividerThickness,
                        borderBottomColor: headerDividerColor ?? theme.colors.divider,
                    },
                ], children: [hasHeader ? (_jsxs(View, { style: styles.headerText, children: [title ? (_jsx(Text, { style: [
                                    styles.title,
                                    { color: theme.colors.text },
                                    titleStyle,
                                ], children: title })) : null, subtitle ? (_jsx(Text, { style: [
                                    styles.subtitle,
                                    { color: theme.colors.secondaryText },
                                    subtitleStyle,
                                ], children: subtitle })) : null] })) : null, showCloseButton && (_jsx(Pressable, { onPress: onDismiss, hitSlop: 10, accessibilityRole: "button", accessibilityLabel: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C", style: ({ pressed }) => [
                            styles.closeButton,
                            pressed && styles.closePressed,
                        ], children: _jsx(Icon, { name: "close", size: 22, color: closeIconColor ?? theme.colors.secondaryText }) }))] })), scrollable ? (_jsx(ScrollView, { bounces: false, showsVerticalScrollIndicator: false, contentContainerStyle: [styles.body, bodyStyle], children: children })) : (_jsx(View, { style: [styles.body, bodyStyle], children: children }))] }));
    const staticCardStyle = [
        styles.card,
        {
            backgroundColor: theme.colors.modal.background,
            borderColor: theme.colors.modal.border,
            minWidth,
            maxWidth: resolvedMaxWidth,
            maxHeight: effectiveMaxHeight,
            ...(width !== undefined ? { width } : null),
        },
        contentStyle,
    ];
    return (_jsxs(_Fragment, { children: [hasAnchor && !pointAnchor ? (_jsx(View, { ref: anchorRef, collapsable: false, style: anchorContainerStyle, onTouchStart: openAtTouchPoint
                    ? (e) => {
                        const { pageX, pageY } = e.nativeEvent;
                        if (Number.isFinite(pageX) && Number.isFinite(pageY)) {
                            lastTouchRef.current = { x: pageX, y: pageY };
                        }
                    }
                    : undefined, children: anchor })) : null, _jsx(Modal, { visible: visible, transparent: true, animationType: "none", statusBarTranslucent: true, onRequestClose: onDismiss, children: _jsxs(View, { style: [
                        styles.overlay,
                        isCentered && styles.overlayCentered,
                        { backgroundColor: resolvedBackdropColor },
                    ], children: [_jsx(Pressable, { style: StyleSheet.absoluteFill, onPress: closeOnBackdropPress ? onDismiss : undefined, accessibilityRole: "button", accessibilityLabel: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043E\u043A\u043D\u043E" }), isCentered ? (_jsx(Animated.View, { testID: testID, style: [
                                staticCardStyle,
                                width === undefined && { width: '88%' },
                                {
                                    opacity: isReady ? animValue : 0,
                                    transform: [{ scale }, { translateY }],
                                },
                            ], children: cardInner })) : (_jsx(Animated.View, { testID: testID, onLayout: handleCardLayout, style: [
                                staticCardStyle,
                                styles.anchoredCard,
                                {
                                    top,
                                    left,
                                    opacity: isReady ? animValue : 0,
                                    transform: [{ scale }, { translateY }],
                                },
                            ], children: cardInner }))] }) })] }));
}
const styles = StyleSheet.create({
    overlay: {
        flex: 1,
    },
    overlayCentered: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: SCREEN_MARGIN,
    },
    card: {
        borderRadius: 14,
        borderWidth: StyleSheet.hairlineWidth,
        overflow: 'hidden',
        elevation: 10,
        boxShadow: '0px 6px 20px rgba(0, 0, 0, 0.22)',
    },
    anchoredCard: {
        position: 'absolute',
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 10,
        gap: 8,
    },
    headerRowCloseOnly: {
        justifyContent: 'flex-end',
        paddingBottom: 0,
    },
    headerText: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontWeight: '700',
        lineHeight: 22,
    },
    subtitle: {
        fontSize: 13,
        marginTop: 2,
        lineHeight: 18,
    },
    closeButton: {
        padding: 2,
        borderRadius: 14,
    },
    closePressed: {
        opacity: 0.55,
    },
    body: {
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
});
export default memo(InfoModal);
