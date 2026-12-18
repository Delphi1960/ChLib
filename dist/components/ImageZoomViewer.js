import { jsx as _jsx } from "react/jsx-runtime";
import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { Animated, PanResponder, Pressable, ScrollView, StyleSheet, View, } from 'react-native';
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
export default function ImageZoomViewer({ images, initialIndex = 0, onChange, maxScale = 5, doubleTapScale = 2.5, backgroundColor = 'transparent', style, }) {
    const scrollRef = useRef(null);
    const [size, setSize] = useState({ width: 0, height: 0 });
    const [activeIndex, setActiveIndex] = useState(initialIndex);
    const [isZoomed, setIsZoomed] = useState(false);
    const isFirstLayoutRef = useRef(true);
    const onLayout = (e) => {
        const { width, height } = e.nativeEvent.layout;
        if (width > 0 && height > 0 && (width !== size.width || height !== size.height)) {
            setSize({ width, height });
        }
    };
    useEffect(() => {
        if (isFirstLayoutRef.current &&
            size.width > 0 &&
            initialIndex > 0 &&
            scrollRef.current) {
            isFirstLayoutRef.current = false;
            scrollRef.current.scrollTo({
                x: initialIndex * size.width,
                y: 0,
                animated: false,
            });
        }
    }, [size.width, initialIndex]);
    const onMomentumScrollEnd = (e) => {
        if (size.width === 0)
            return;
        const nextIndex = Math.round(e.nativeEvent.contentOffset.x / size.width);
        if (nextIndex >= 0 &&
            nextIndex < images.length &&
            nextIndex !== activeIndex) {
            setActiveIndex(nextIndex);
            setIsZoomed(false);
            onChange?.(nextIndex);
        }
    };
    return (_jsx(View, { style: [styles.container, { backgroundColor }, style], onLayout: onLayout, children: size.width > 0 && size.height > 0 && (_jsx(ScrollView, { ref: scrollRef, horizontal: true, pagingEnabled: true, scrollEnabled: !isZoomed, showsHorizontalScrollIndicator: false, bounces: false, onMomentumScrollEnd: onMomentumScrollEnd, children: images.map((src, index) => (_jsx(ZoomableImage, { source: src, width: size.width, height: size.height, maxScale: maxScale, doubleTapScale: doubleTapScale, isActive: index === activeIndex, onZoomChange: setIsZoomed }, index))) })) }));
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
});
