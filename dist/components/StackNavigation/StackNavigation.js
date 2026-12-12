import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo, useCallback, useContext, useEffect, useMemo, useRef, useState, } from 'react';
import { Animated, BackHandler, Dimensions, Pressable, StyleSheet, Text, View, } from 'react-native';
import Icon from '../Icon';
import { useTheme } from '../../theme/chlibTheme';
import { BottomNavigationContext, BottomNavigationSceneContext, } from '../BottomNavigationContext';
import { StackFocusContext, StackNavigationContext, StackRouteContext, } from './StackContext';
const StackHeader = memo(function StackHeader({ title, options, canGoBack, onGoBack, }) {
    const { theme } = useTheme();
    const bg = options.headerBackgroundColor ?? theme.colors.surface;
    const tint = options.headerTintColor ?? theme.colors.text;
    const topInset = options.topInset ?? 0;
    const renderLeft = () => {
        if (typeof options.headerLeft === 'function') {
            return options.headerLeft({ canGoBack, goBack: onGoBack, tintColor: tint });
        }
        if (options.headerLeft !== undefined) {
            return options.headerLeft;
        }
        if (!canGoBack) {
            return null;
        }
        return (_jsx(Pressable, { onPress: onGoBack, hitSlop: 10, accessibilityRole: "button", accessibilityLabel: "\u041D\u0430\u0437\u0430\u0434", style: ({ pressed }) => [styles.backButton, pressed && styles.pressed], children: _jsx(Icon, { name: "arrow-left", size: 24, color: tint }) }));
    };
    const renderTitle = () => {
        if (options.headerTitle !== undefined) {
            if (typeof options.headerTitle === 'string') {
                return (_jsx(Text, { numberOfLines: 1, style: [styles.headerTitle, { color: tint }, options.headerTitleStyle], children: options.headerTitle }));
            }
            return options.headerTitle;
        }
        return (_jsx(Text, { numberOfLines: 1, style: [styles.headerTitle, { color: tint }, options.headerTitleStyle], children: options.title ?? title }));
    };
    const renderRight = () => {
        if (typeof options.headerRight === 'function') {
            return options.headerRight({ tintColor: tint });
        }
        return options.headerRight ?? null;
    };
    const leftNode = renderLeft();
    const rightNode = renderRight();
    return (_jsxs(View, { style: [
            styles.header,
            {
                backgroundColor: bg,
                borderBottomColor: theme.colors.divider,
                paddingTop: topInset,
                minHeight: 52 + topInset,
            },
            options.headerStyle,
        ], children: [_jsx(View, { style: styles.headerLeft, children: leftNode }), _jsx(View, { style: styles.headerCenter, children: renderTitle() }), _jsx(View, { style: styles.headerRight, children: rightNode })] }));
});
const StackScreenCard = memo(function StackScreenCard({ entry, Component, options, navigation, isTop, isFocused, isInitial, isClosing, canGoBack, containerWidth, containerHeight, onGoBack, onCloseComplete, }) {
    const { theme } = useTheme();
    const animation = options.animation ?? 'slide';
    const shouldAnimateIn = !isInitial && animation !== 'none';
    const progress = useRef(new Animated.Value(shouldAnimateIn ? 0 : 1)).current;
    useEffect(() => {
        if (!shouldAnimateIn)
            return;
        Animated.timing(progress, {
            toValue: 1,
            duration: 240,
            useNativeDriver: true,
        }).start();
    }, [shouldAnimateIn, progress]);
    useEffect(() => {
        if (!isClosing)
            return;
        if (animation === 'none') {
            onCloseComplete(entry.key);
            return;
        }
        Animated.timing(progress, {
            toValue: 0,
            duration: 210,
            useNativeDriver: true,
        }).start(({ finished }) => {
            if (finished) {
                onCloseComplete(entry.key);
            }
        });
    }, [isClosing, animation, progress, entry.key, onCloseComplete]);
    const animatedStyle = useMemo(() => {
        if (animation === 'none') {
            return null;
        }
        if (animation === 'fade') {
            return { opacity: progress };
        }
        if (animation === 'modal') {
            const translateY = progress.interpolate({
                inputRange: [0, 1],
                outputRange: [containerHeight, 0],
            });
            return { transform: [{ translateY }] };
        }
        // default: 'slide'
        const translateX = progress.interpolate({
            inputRange: [0, 1],
            outputRange: [containerWidth, 0],
        });
        return { transform: [{ translateX }] };
    }, [animation, progress, containerWidth, containerHeight]);
    const headerShown = options.headerShown !== false;
    return (_jsx(Animated.View, { pointerEvents: isTop && !isClosing ? 'auto' : 'none', accessibilityElementsHidden: !isTop || isClosing, importantForAccessibility: isTop && !isClosing ? 'auto' : 'no-hide-descendants', style: [
            StyleSheet.absoluteFill,
            styles.card,
            { backgroundColor: theme.colors.background },
            animatedStyle,
        ], children: _jsx(StackRouteContext.Provider, { value: entry, children: _jsxs(StackFocusContext.Provider, { value: isFocused, children: [headerShown && (_jsx(StackHeader, { title: entry.name, options: options, canGoBack: canGoBack, onGoBack: onGoBack })), _jsx(View, { style: styles.screenBody, children: _jsx(Component, { route: entry, navigation: navigation }) })] }) }) }));
});
function resolveScreenConfig(config) {
    if (typeof config === 'object' && config !== null && 'component' in config) {
        return config;
    }
    return {
        component: config,
    };
}
/**
 * Типизированный стековый навигатор (`StackNavigation`) на чистых примитивах React Native
 * без сторонних зависимостей.
 *
 * Поддерживает `RootStackParamList`, хуки `useNavigation()` / `useRoute()`,
 * сохранение состояния предыдущих экранов, анимации (`'slide'`, `'modal'`, `'fade'`, `'none'`),
 * встроенную шапку с темой, вложенные стеки и системную кнопку «Назад» на Android.
 */
function StackNavigation({ screens, initialRouteName, initialParams, screenOptions, handleHardwareBack = true, popToTopOnTabPress = false, onRouteChange, style, testID, }) {
    const parentStack = useContext(StackNavigationContext);
    const bottomNav = useContext(BottomNavigationContext);
    const tabScene = useContext(BottomNavigationSceneContext);
    const isTabActive = tabScene ? tabScene.isActive : true;
    const { theme } = useTheme();
    const screenKeys = useMemo(() => Object.keys(screens), [screens]);
    const resolvedInitialName = (initialRouteName ?? screenKeys[0]);
    const idCounterRef = useRef(1);
    const makeEntry = useCallback((name, params) => {
        const id = idCounterRef.current++;
        return {
            key: `${name}-${id}`,
            name,
            params: params,
        };
    }, []);
    const [stack, setStack] = useState(() => resolvedInitialName
        ? [makeEntry(String(resolvedInitialName), initialParams)]
        : []);
    const [closingKey, setClosingKey] = useState(null);
    const [dynamicOptions, setDynamicOptions] = useState({});
    const [layoutSize, setLayoutSize] = useState(() => {
        const win = Dimensions.get('window');
        return { width: win.width, height: win.height };
    });
    const stackRef = useRef(stack);
    stackRef.current = stack;
    const closingKeyRef = useRef(closingKey);
    closingKeyRef.current = closingKey;
    const screensRef = useRef(screens);
    screensRef.current = screens;
    const parentStackRef = useRef(parentStack);
    parentStackRef.current = parentStack;
    const bottomNavRef = useRef(bottomNav);
    bottomNavRef.current = bottomNav;
    const onRouteChangeRef = useRef(onRouteChange);
    onRouteChangeRef.current = onRouteChange;
    const initialKeyRef = useRef(stack[0]?.key);
    useEffect(() => {
        const top = stack[stack.length - 1];
        if (top && onRouteChangeRef.current) {
            onRouteChangeRef.current(top);
        }
    }, [stack]);
    const hasScreen = useCallback((name) => {
        return Object.prototype.hasOwnProperty.call(screensRef.current, name);
    }, []);
    const handleCloseComplete = useCallback((key) => {
        setStack((prev) => {
            if (prev.length <= 1)
                return prev;
            const idx = prev.findIndex((item) => item.key === key);
            if (idx === -1)
                return prev;
            return prev.slice(0, idx);
        });
        setDynamicOptions((prev) => {
            if (!(key in prev))
                return prev;
            const next = { ...prev };
            delete next[key];
            return next;
        });
        setClosingKey((current) => (current === key ? null : current));
    }, []);
    const navigation = useMemo(() => {
        const navigate = (...args) => {
            const [screen, params] = args;
            const name = String(screen);
            if (!hasScreen(name)) {
                if (parentStackRef.current) {
                    parentStackRef.current.navigation.navigate(...args);
                    return;
                }
                if (bottomNavRef.current?.hasTab(name)) {
                    bottomNavRef.current.jumpTo(name);
                    return;
                }
                if (__DEV__) {
                    console.warn(`[ChLib StackNavigation] Screen "${name}" is not registered.`);
                }
                return;
            }
            setClosingKey(null);
            setStack((prev) => {
                const existingIdx = prev.findIndex((item) => item.name === name);
                if (existingIdx !== -1) {
                    const next = prev.slice(0, existingIdx + 1);
                    next[existingIdx] = {
                        ...next[existingIdx],
                        params: params !== undefined ? params : next[existingIdx].params,
                    };
                    return next;
                }
                return [...prev, makeEntry(name, params)];
            });
        };
        const push = (...args) => {
            const [screen, params] = args;
            const name = String(screen);
            if (!hasScreen(name)) {
                if (parentStackRef.current) {
                    parentStackRef.current.navigation.push(...args);
                    return;
                }
                if (__DEV__) {
                    console.warn(`[ChLib StackNavigation] Screen "${name}" is not registered.`);
                }
                return;
            }
            setClosingKey(null);
            setStack((prev) => [...prev, makeEntry(name, params)]);
        };
        const replace = (...args) => {
            const [screen, params] = args;
            const name = String(screen);
            if (!hasScreen(name))
                return;
            setClosingKey(null);
            setStack((prev) => {
                const entry = makeEntry(name, params);
                if (prev.length === 0)
                    return [entry];
                return [...prev.slice(0, -1), entry];
            });
        };
        const goBack = () => {
            const current = stackRef.current;
            if (current.length > 1) {
                if (closingKeyRef.current)
                    return;
                const top = current[current.length - 1];
                setClosingKey(top.key);
                return;
            }
            if (parentStackRef.current?.navigation.canGoBack()) {
                parentStackRef.current.navigation.goBack();
            }
        };
        const pop = (count = 1) => {
            if (count <= 0)
                return;
            const current = stackRef.current;
            if (current.length <= 1)
                return;
            if (count === 1) {
                goBack();
                return;
            }
            setClosingKey(null);
            setStack((prev) => prev.slice(0, Math.max(1, prev.length - count)));
        };
        const popToTop = () => {
            setClosingKey(null);
            setStack((prev) => (prev.length > 1 ? [prev[0]] : prev));
        };
        const reset = (...args) => {
            const [screen, params] = args;
            const name = String(screen);
            if (!hasScreen(name))
                return;
            const entry = makeEntry(name, params);
            initialKeyRef.current = entry.key;
            setClosingKey(null);
            setDynamicOptions({});
            setStack([entry]);
        };
        const setParams = (params) => {
            setStack((prev) => {
                if (prev.length === 0)
                    return prev;
                const next = [...prev];
                const lastIdx = next.length - 1;
                const currentParams = next[lastIdx].params ?? {};
                next[lastIdx] = {
                    ...next[lastIdx],
                    params: { ...currentParams, ...params },
                };
                return next;
            });
        };
        const setOptions = (options) => {
            const top = stackRef.current[stackRef.current.length - 1];
            if (!top)
                return;
            setDynamicOptions((prev) => ({
                ...prev,
                [top.key]: { ...prev[top.key], ...options },
            }));
        };
        const canGoBack = () => {
            return (stackRef.current.length > 1 ||
                Boolean(parentStackRef.current?.navigation.canGoBack()));
        };
        const getCurrentRoute = () => {
            const current = stackRef.current;
            return current[current.length - 1];
        };
        return {
            navigate,
            push,
            replace,
            goBack,
            pop,
            popToTop,
            reset,
            setParams,
            setOptions,
            canGoBack,
            getCurrentRoute,
        };
    }, [hasScreen, makeEntry]);
    // Сброс стека к корневому экрану при нажатии на родительскую вкладку
    const tabPressCount = tabScene?.tabPressCount ?? 0;
    const prevTabPressCountRef = useRef(tabPressCount);
    useEffect(() => {
        if (popToTopOnTabPress && tabPressCount > prevTabPressCountRef.current) {
            navigation.popToTop();
        }
        prevTabPressCountRef.current = tabPressCount;
    }, [popToTopOnTabPress, tabPressCount, navigation]);
    // Аппаратная кнопка «Назад» на Android (только для активной вкладки)
    useEffect(() => {
        if (!handleHardwareBack || !isTabActive)
            return;
        const sub = BackHandler.addEventListener('hardwareBackPress', () => {
            if (stackRef.current.length > 1) {
                navigation.goBack();
                return true;
            }
            return false;
        });
        return () => sub.remove();
    }, [handleHardwareBack, isTabActive, navigation]);
    const contextValue = useMemo(() => ({ navigation, hasScreen }), [navigation, hasScreen]);
    const handleLayout = useCallback((e) => {
        const { width, height } = e.nativeEvent.layout;
        if (width > 0 && height > 0) {
            setLayoutSize((prev) => prev.width === width && prev.height === height ? prev : { width, height });
        }
    }, []);
    return (_jsx(StackNavigationContext.Provider, { value: contextValue, children: _jsx(View, { testID: testID, onLayout: handleLayout, style: [
                styles.container,
                { backgroundColor: theme.colors.background },
                style,
            ], children: stack.map((entry, idx) => {
                const rawConfig = screens[entry.name];
                if (!rawConfig)
                    return null;
                const { component, options: rawOptions } = resolveScreenConfig(rawConfig);
                const evaluatedOptions = typeof rawOptions === 'function'
                    ? rawOptions({
                        route: entry,
                        navigation: navigation,
                    })
                    : rawOptions;
                const mergedOptions = {
                    ...screenOptions,
                    ...evaluatedOptions,
                    ...dynamicOptions[entry.key],
                };
                const isTop = idx === stack.length - 1;
                const isFocused = isTop && entry.key !== closingKey && isTabActive;
                const canGoBackForEntry = idx > 0 || Boolean(parentStack?.navigation.canGoBack());
                return (_jsx(StackScreenCard, { entry: entry, Component: component, options: mergedOptions, navigation: navigation, isTop: isTop, isFocused: isFocused, isInitial: entry.key === initialKeyRef.current, isClosing: entry.key === closingKey, canGoBack: canGoBackForEntry, containerWidth: layoutSize.width, containerHeight: layoutSize.height, onGoBack: navigation.goBack, onCloseComplete: handleCloseComplete }, entry.key));
            }) }) }));
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        position: 'relative',
        overflow: 'hidden',
    },
    card: {
        flex: 1,
    },
    screenBody: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        borderBottomWidth: StyleSheet.hairlineWidth,
    },
    headerLeft: {
        minWidth: 40,
        alignItems: 'flex-start',
        justifyContent: 'center',
    },
    headerCenter: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 8,
    },
    headerRight: {
        minWidth: 40,
        alignItems: 'flex-end',
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 17,
        fontWeight: '700',
    },
    backButton: {
        padding: 6,
        borderRadius: 20,
    },
    pressed: {
        opacity: 0.65,
    },
});
export default StackNavigation;
