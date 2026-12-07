import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, BackHandler, Keyboard, StyleSheet, View, } from 'react-native';
import BottomBar from './BottomBar';
import { useTheme } from '../theme/chlibTheme';
/**
 * Полноценная нижняя навигация (`BottomNavigation`) без сторонних зависимостей:
 * объединяет контейнер экранов (с сохранением состояния и ленивым монтированием)
 * и настраиваемую нижнюю панель `BottomBar`.
 */
function BottomNavigation({ routes, activeKey: controlledActiveKey, defaultActiveKey, onChange, lazy = true, unmountOnBlur = false, animation = 'fade', backBehavior = 'initialRoute', hideOnKeyboard = false, barProps, renderBar, style, sceneContainerStyle, testID, }) {
    const { theme } = useTheme();
    const initialKey = defaultActiveKey ?? routes[0]?.key ?? '';
    const isControlled = controlledActiveKey !== undefined;
    const [internalKey, setInternalKey] = useState(initialKey);
    const currentKey = isControlled ? controlledActiveKey : internalKey;
    // Набор уже посещённых вкладок (для lazy + сохранения состояния)
    const [visitedKeys, setVisitedKeys] = useState(() => currentKey ? [currentKey] : []);
    // История переходов для backBehavior="history"
    const historyRef = useRef(currentKey ? [currentKey] : []);
    // Скрытие панели при открытой клавиатуре
    const [keyboardVisible, setKeyboardVisible] = useState(false);
    // Плавное появление активного экрана
    const fadeAnim = useRef(new Animated.Value(1)).current;
    useEffect(() => {
        if (!currentKey)
            return;
        setVisitedKeys((prev) => prev.includes(currentKey) ? prev : [...prev, currentKey]);
    }, [currentKey]);
    useEffect(() => {
        if (animation !== 'fade') {
            fadeAnim.setValue(1);
            return;
        }
        fadeAnim.setValue(0.85);
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 160,
            useNativeDriver: true,
        }).start();
    }, [currentKey, animation, fadeAnim]);
    useEffect(() => {
        if (!hideOnKeyboard) {
            setKeyboardVisible(false);
            return;
        }
        const showSub = Keyboard.addListener('keyboardDidShow', () => setKeyboardVisible(true));
        const hideSub = Keyboard.addListener('keyboardDidHide', () => setKeyboardVisible(false));
        return () => {
            showSub.remove();
            hideSub.remove();
        };
    }, [hideOnKeyboard]);
    const selectKey = useCallback((key, pushHistory = true) => {
        const idx = routes.findIndex((r) => r.key === key);
        if (idx === -1 || key === currentKey)
            return;
        if (pushHistory) {
            const nextHistory = historyRef.current.filter((k) => k !== key);
            nextHistory.push(key);
            historyRef.current = nextHistory;
        }
        if (!isControlled) {
            setInternalKey(key);
        }
        onChange?.(key, idx);
    }, [routes, currentKey, isControlled, onChange]);
    const jumpTo = useCallback((key) => {
        selectKey(key, true);
    }, [selectKey]);
    // Обработка аппаратной кнопки «Назад» на Android
    useEffect(() => {
        if (backBehavior === 'none')
            return;
        const sub = BackHandler.addEventListener('hardwareBackPress', () => {
            if (backBehavior === 'initialRoute') {
                if (initialKey && currentKey !== initialKey) {
                    selectKey(initialKey, false);
                    return true;
                }
                return false;
            }
            if (backBehavior === 'history') {
                if (historyRef.current.length > 1) {
                    historyRef.current = historyRef.current.slice(0, -1);
                    const prevKey = historyRef.current[historyRef.current.length - 1];
                    if (prevKey) {
                        selectKey(prevKey, false);
                        return true;
                    }
                }
                return false;
            }
            return false;
        });
        return () => sub.remove();
    }, [backBehavior, initialKey, currentKey, selectKey]);
    const barItems = useMemo(() => routes.map(({ renderScene: _renderScene, component: _component, ...itemProps }) => itemProps), [routes]);
    const handleBarChange = useCallback((key) => {
        selectKey(key, true);
    }, [selectKey]);
    const mergedBarProps = {
        ...barProps,
        items: barItems,
        activeKey: currentKey,
        onChange: handleBarChange,
    };
    return (_jsxs(View, { testID: testID, style: [
            styles.container,
            { backgroundColor: theme.colors.background },
            style,
        ], children: [_jsx(View, { style: [styles.sceneContainer, sceneContainerStyle], children: routes.map((route) => {
                    const isActive = route.key === currentKey;
                    const isVisited = visitedKeys.includes(route.key);
                    if (unmountOnBlur && !isActive) {
                        return null;
                    }
                    if (lazy && !isVisited && !isActive) {
                        return null;
                    }
                    const SceneComponent = route.component;
                    const content = route.renderScene
                        ? route.renderScene({ route, isActive, jumpTo })
                        : SceneComponent
                            ? React.createElement(SceneComponent, { route, isActive, jumpTo })
                            : null;
                    return (_jsx(Animated.View, { accessibilityElementsHidden: !isActive, importantForAccessibility: isActive ? 'auto' : 'no-hide-descendants', style: [
                            styles.scene,
                            isActive ? styles.sceneActive : styles.sceneHidden,
                            isActive && animation === 'fade' ? { opacity: fadeAnim } : null,
                        ], children: content }, route.key));
                }) }), !keyboardVisible &&
                (renderBar ? renderBar(mergedBarProps) : _jsx(BottomBar, { ...mergedBarProps }))] }));
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    sceneContainer: {
        flex: 1,
        position: 'relative',
    },
    scene: {
        flex: 1,
    },
    sceneActive: {
        display: 'flex',
    },
    sceneHidden: {
        display: 'none',
    },
});
export default memo(BottomNavigation);
