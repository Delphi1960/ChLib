import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { Animated, PanResponder, Pressable, ScrollView, StyleSheet, View, } from 'react-native';
import Icon from './Icon';
import { useParentScrollLock } from './ScrollLockContext';
function getTouchDistance(touches) {
    const dx = touches[0].pageX - touches[1].pageX;
    const dy = touches[0].pageY - touches[1].pageY;
    return Math.hypot(dx, dy);
}
const ZoomableImage = memo(function ZoomableImage({ source, width, height, maxScale, doubleTapScale, isActive, onZoomChange, }) {
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const translateXAnim = useRef(new Animated.Value(0)).current;
    const translateYAnim = useRef(new Animated.Value(0)).current;
    const scaleRef = useRef(1);
    const offsetRef = useRef({ x: 0, y: 0 });
    const isPinchingRef = useRef(false);
    const initialDistanceRef = useRef(0);
    const initialScaleRef = useRef(1);
    const lastTouchRef = useRef(null);
    const lastTapRef = useRef(0);
    const movedRef = useRef(false);
    const sizeRef = useRef({ width, height });
    sizeRef.current = { width, height };
    const onZoomChangeRef = useRef(onZoomChange);
    onZoomChangeRef.current = onZoomChange;
    const maxScaleRef = useRef(maxScale);
    maxScaleRef.current = maxScale;
    const clampOffset = useCallback((x, y, scale) => {
        const maxX = Math.max(0, (sizeRef.current.width * (scale - 1)) / 2);
        const maxY = Math.max(0, (sizeRef.current.height * (scale - 1)) / 2);
        return {
            x: Math.max(-maxX, Math.min(maxX, x)),
            y: Math.max(-maxY, Math.min(maxY, y)),
        };
    }, []);
    const animateTo = useCallback((targetScale, targetX, targetY) => {
        const clamped = clampOffset(targetX, targetY, targetScale);
        scaleRef.current = targetScale;
        offsetRef.current = clamped;
        onZoomChangeRef.current(targetScale > 1.01);
        Animated.parallel([
            Animated.spring(scaleAnim, {
                toValue: targetScale,
                useNativeDriver: true,
                bounciness: 0,
            }),
            Animated.spring(translateXAnim, {
                toValue: clamped.x,
                useNativeDriver: true,
                bounciness: 0,
            }),
            Animated.spring(translateYAnim, {
                toValue: clamped.y,
                useNativeDriver: true,
                bounciness: 0,
            }),
        ]).start();
    }, [clampOffset, scaleAnim, translateXAnim, translateYAnim]);
    // Сбрасываем зум, когда пользователь перелистывает на другую картинку
    useEffect(() => {
        if (!isActive && scaleRef.current !== 1) {
            scaleRef.current = 1;
            offsetRef.current = { x: 0, y: 0 };
            scaleAnim.setValue(1);
            translateXAnim.setValue(0);
            translateYAnim.setValue(0);
        }
    }, [isActive, scaleAnim, translateXAnim, translateYAnim]);
    const handleTap = useCallback(() => {
        const now = Date.now();
        if (now - lastTapRef.current < 300) {
            lastTapRef.current = 0;
            if (scaleRef.current > 1.05) {
                animateTo(1, 0, 0);
            }
            else {
                animateTo(Math.min(maxScale, doubleTapScale), 0, 0);
            }
        }
        else {
            lastTapRef.current = now;
        }
    }, [animateTo, doubleTapScale, maxScale]);
    const handleTapRef = useRef(handleTap);
    handleTapRef.current = handleTap;
    const panResponder = useRef(PanResponder.create({
        onStartShouldSetPanResponder: evt => evt.nativeEvent.touches.length >= 2 || scaleRef.current > 1.01,
        onMoveShouldSetPanResponder: (evt, gestureState) => evt.nativeEvent.touches.length >= 2 ||
            (scaleRef.current > 1.01 &&
                (Math.abs(gestureState.dx) > 2 || Math.abs(gestureState.dy) > 2)),
        onPanResponderTerminationRequest: () => scaleRef.current <= 1.01 && !isPinchingRef.current,
        onPanResponderGrant: evt => {
            const touches = evt.nativeEvent.touches;
            movedRef.current = false;
            if (touches.length >= 2) {
                isPinchingRef.current = true;
                initialDistanceRef.current = getTouchDistance(touches);
                initialScaleRef.current = scaleRef.current;
                lastTouchRef.current = null;
                onZoomChangeRef.current(true);
            }
            else if (touches.length === 1) {
                isPinchingRef.current = false;
                lastTouchRef.current = {
                    x: touches[0].pageX,
                    y: touches[0].pageY,
                };
            }
        },
        onPanResponderMove: evt => {
            const touches = evt.nativeEvent.touches;
            if (touches.length >= 2) {
                movedRef.current = true;
                const dist = getTouchDistance(touches);
                if (!isPinchingRef.current || initialDistanceRef.current === 0) {
                    isPinchingRef.current = true;
                    initialDistanceRef.current = dist;
                    initialScaleRef.current = scaleRef.current;
                    lastTouchRef.current = null;
                    onZoomChangeRef.current(true);
                    return;
                }
                const rawScale = initialScaleRef.current * (dist / initialDistanceRef.current);
                const nextScale = Math.max(0.85, Math.min(maxScaleRef.current, rawScale));
                scaleRef.current = nextScale;
                scaleAnim.setValue(nextScale);
                const clamped = clampOffset(offsetRef.current.x, offsetRef.current.y, Math.max(1, nextScale));
                offsetRef.current = clamped;
                translateXAnim.setValue(clamped.x);
                translateYAnim.setValue(clamped.y);
                return;
            }
            if (touches.length === 1 && scaleRef.current > 1.01) {
                // Если только что отпустили второй палец — просто запоминаем точку без рывка
                if (isPinchingRef.current || !lastTouchRef.current) {
                    isPinchingRef.current = false;
                    lastTouchRef.current = {
                        x: touches[0].pageX,
                        y: touches[0].pageY,
                    };
                    return;
                }
                const dx = touches[0].pageX - lastTouchRef.current.x;
                const dy = touches[0].pageY - lastTouchRef.current.y;
                if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
                    movedRef.current = true;
                }
                lastTouchRef.current = {
                    x: touches[0].pageX,
                    y: touches[0].pageY,
                };
                const clamped = clampOffset(offsetRef.current.x + dx, offsetRef.current.y + dy, scaleRef.current);
                offsetRef.current = clamped;
                translateXAnim.setValue(clamped.x);
                translateYAnim.setValue(clamped.y);
            }
        },
        onPanResponderRelease: () => {
            const wasPinching = isPinchingRef.current;
            isPinchingRef.current = false;
            initialDistanceRef.current = 0;
            lastTouchRef.current = null;
            if (scaleRef.current <= 1.05) {
                animateTo(1, 0, 0);
            }
            else {
                const clamped = clampOffset(offsetRef.current.x, offsetRef.current.y, scaleRef.current);
                offsetRef.current = clamped;
                onZoomChangeRef.current(true);
                if (!wasPinching && !movedRef.current) {
                    handleTapRef.current();
                }
            }
        },
        onPanResponderTerminate: () => {
            isPinchingRef.current = false;
            initialDistanceRef.current = 0;
            lastTouchRef.current = null;
            if (scaleRef.current <= 1.05) {
                animateTo(1, 0, 0);
            }
        },
    })).current;
    return (_jsx(View, { style: [styles.page, { width, height }], ...panResponder.panHandlers, children: _jsx(Pressable, { style: styles.pressable, onPress: handleTap, children: _jsx(Animated.Image, { source: source, resizeMode: "contain", style: [
                    styles.image,
                    {
                        width,
                        height,
                        transform: [
                            { translateX: translateXAnim },
                            { translateY: translateYAnim },
                            { scale: scaleAnim },
                        ],
                    },
                ] }) }) }));
});
/**
 * Просмотрщик изображений с перелистыванием (свайп), pinch-to-zoom,
 * перемещением увеличенного изображения и зумом по двойному тапу.
 * Не требует сторонних зависимостей — только `react-native`.
 */
export default function ImageZoomViewer({ images, initialIndex = 0, index: controlledIndex, onChange, maxScale = 5, doubleTapScale = 2.5, showArrows = false, showDots = false, arrowColor = '#FFFFFF', arrowBackgroundColor = 'rgba(0, 0, 0, 0.45)', activeDotColor = '#FFFFFF', dotColor = 'rgba(255, 255, 255, 0.45)', lockParentScroll = true, backgroundColor = 'transparent', style, }) {
    const scrollRef = useRef(null);
    const [size, setSize] = useState({ width: 0, height: 0 });
    const startIndex = controlledIndex ?? initialIndex;
    const [activeIndex, setActiveIndex] = useState(startIndex);
    const [isZoomed, setIsZoomed] = useState(false);
    const isFirstLayoutRef = useRef(true);
    const { lockParent, unlockParent } = useParentScrollLock(lockParentScroll);
    const activeIndexRef = useRef(activeIndex);
    activeIndexRef.current = activeIndex;
    const onLayout = (e) => {
        const { width, height } = e.nativeEvent.layout;
        if (width > 0 && height > 0 && (width !== size.width || height !== size.height)) {
            setSize({ width, height });
        }
    };
    // Первое позиционирование и коррекция при изменении ширины (поворот экрана)
    useEffect(() => {
        if (size.width > 0 && scrollRef.current) {
            scrollRef.current.scrollTo({
                x: activeIndexRef.current * size.width,
                y: 0,
                animated: false,
            });
            isFirstLayoutRef.current = false;
        }
    }, [size.width]);
    const goTo = useCallback((nextIndex, notify) => {
        if (nextIndex < 0 || nextIndex >= images.length)
            return;
        if (size.width > 0 && scrollRef.current) {
            scrollRef.current.scrollTo({
                x: nextIndex * size.width,
                y: 0,
                animated: true,
            });
        }
        if (nextIndex !== activeIndexRef.current) {
            setActiveIndex(nextIndex);
            setIsZoomed(false);
            if (notify) {
                onChange?.(nextIndex);
            }
        }
    }, [images.length, size.width, onChange]);
    // Контролируемый режим: реагируем на внешнее изменение `index`
    useEffect(() => {
        if (controlledIndex !== undefined &&
            controlledIndex !== activeIndexRef.current) {
            goTo(controlledIndex, false);
        }
    }, [controlledIndex, goTo]);
    const onMomentumScrollEnd = (e) => {
        if (size.width === 0)
            return;
        const nextIndex = Math.round(e.nativeEvent.contentOffset.x / size.width);
        if (nextIndex >= 0 &&
            nextIndex < images.length &&
            nextIndex !== activeIndexRef.current) {
            setActiveIndex(nextIndex);
            setIsZoomed(false);
            onChange?.(nextIndex);
        }
    };
    const canGoPrev = activeIndex > 0;
    const canGoNext = activeIndex < images.length - 1;
    return (_jsxs(View, { style: [styles.container, { backgroundColor }, style], onLayout: onLayout, onTouchStart: lockParent, onTouchEnd: unlockParent, onTouchCancel: unlockParent, children: [size.width > 0 && size.height > 0 && (_jsx(ScrollView, { ref: scrollRef, horizontal: true, pagingEnabled: true, nestedScrollEnabled: true, scrollEnabled: !isZoomed, showsHorizontalScrollIndicator: false, bounces: false, onMomentumScrollEnd: onMomentumScrollEnd, children: images.map((src, idx) => (_jsx(ZoomableImage, { source: src, width: size.width, height: size.height, maxScale: maxScale, doubleTapScale: doubleTapScale, isActive: idx === activeIndex, onZoomChange: setIsZoomed }, idx))) })), showArrows && !isZoomed && images.length > 1 && (_jsxs(_Fragment, { children: [canGoPrev && (_jsx(Pressable, { onPress: () => goTo(activeIndex - 1, true), hitSlop: 10, accessibilityRole: "button", accessibilityLabel: "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0435 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435", style: ({ pressed }) => [
                            styles.arrow,
                            styles.arrowLeft,
                            { backgroundColor: arrowBackgroundColor },
                            pressed && styles.pressed,
                        ], children: _jsx(Icon, { name: "chevron-left", size: 28, color: arrowColor }) })), canGoNext && (_jsx(Pressable, { onPress: () => goTo(activeIndex + 1, true), hitSlop: 10, accessibilityRole: "button", accessibilityLabel: "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0435 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435", style: ({ pressed }) => [
                            styles.arrow,
                            styles.arrowRight,
                            { backgroundColor: arrowBackgroundColor },
                            pressed && styles.pressed,
                        ], children: _jsx(Icon, { name: "chevron-right", size: 28, color: arrowColor }) }))] })), showDots && !isZoomed && images.length > 1 && (_jsx(View, { style: styles.dots, pointerEvents: "box-none", children: images.map((_, idx) => {
                    const isActive = idx === activeIndex;
                    return (_jsx(Pressable, { onPress: () => goTo(idx, true), hitSlop: 6, accessibilityRole: "button", accessibilityLabel: `Изображение ${idx + 1}`, style: [
                            styles.dot,
                            {
                                backgroundColor: isActive ? activeDotColor : dotColor,
                                width: isActive ? 18 : 8,
                            },
                        ] }, idx));
                }) }))] }));
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        overflow: 'hidden',
    },
    page: {
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    pressable: {
        flex: 1,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        backgroundColor: 'transparent',
    },
    arrow: {
        position: 'absolute',
        top: '50%',
        marginTop: -22,
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
    },
    arrowLeft: {
        left: 10,
    },
    arrowRight: {
        right: 10,
    },
    pressed: {
        opacity: 0.65,
    },
    dots: {
        position: 'absolute',
        bottom: 14,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 6,
    },
    dot: {
        height: 8,
        borderRadius: 4,
    },
});
