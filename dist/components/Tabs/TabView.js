import { jsx as _jsx } from "react/jsx-runtime";
import React, { memo, useCallback, useEffect, useMemo, useRef, useState, } from "react";
import { View, StyleSheet, ScrollView, } from "react-native";
import TabViewItem from "./TabViewItem";
import { ScrollLockContext } from "../ScrollLockContext";
/**
 * Контейнер свайпаемых страниц вкладок (`Tabs.TabView`).
 * Использует горизонтальный `ScrollView` с `pagingEnabled`, поэтому безопасно работает
 * даже при вложении одного `TabView` внутрь другого (без конфликта `VirtualizedList`).
 */
function TabViewBase({ value, onChange, children, swipeEnabled = true, style, lazy = false, lazyPreloadDistance = 1, unmountInactive = false, renderLazyPlaceholder, }) {
    const scrollViewRef = useRef(null);
    const [containerWidth, setContainerWidth] = useState(0);
    const isFirstLayoutRef = useRef(true);
    const loadedIndicesRef = useRef(new Set());
    // Счётчик блокировок свайпа от вложенных жестовых компонентов (ImageZoomViewer и т.п.)
    const [lockCount, setLockCount] = useState(0);
    const lock = useCallback(() => setLockCount((c) => c + 1), []);
    const unlock = useCallback(() => setLockCount((c) => Math.max(0, c - 1)), []);
    const scrollLockValue = useMemo(() => ({ locked: lockCount > 0, lock, unlock }), [lockCount, lock, unlock]);
    const content = React.Children.toArray(children);
    const preloadDistance = Math.max(0, lazyPreloadDistance);
    if (lazy && !unmountInactive) {
        const start = Math.max(0, value - preloadDistance);
        const end = Math.min(content.length - 1, value + preloadDistance);
        for (let i = start; i <= end; i++) {
            loadedIndicesRef.current.add(i);
        }
    }
    // Прокручиваем к нужной странице при изменении `value` или ширины контейнера
    useEffect(() => {
        if (scrollViewRef.current &&
            containerWidth > 0 &&
            value >= 0 &&
            value < content.length) {
            const animated = !isFirstLayoutRef.current;
            isFirstLayoutRef.current = false;
            scrollViewRef.current.scrollTo({
                x: value * containerWidth,
                y: 0,
                animated,
            });
        }
    }, [value, containerWidth, content.length]);
    // Вычисляем индекс страницы после завершения свайпа
    const onMomentumScrollEnd = (e) => {
        if (!onChange || containerWidth === 0)
            return;
        const contentOffsetX = e.nativeEvent.contentOffset.x;
        const newIndex = Math.round(contentOffsetX / containerWidth);
        if (newIndex >= 0 && newIndex < content.length && newIndex !== value) {
            onChange(newIndex);
        }
    };
    const onLayout = (e) => {
        const nextWidth = e.nativeEvent.layout.width;
        if (nextWidth > 0 && nextWidth !== containerWidth) {
            setContainerWidth(nextWidth);
        }
    };
    return (_jsx(ScrollLockContext.Provider, { value: scrollLockValue, children: _jsx(View, { style: [styles.container, style], onLayout: onLayout, children: containerWidth > 0 ? (_jsx(ScrollView, { ref: scrollViewRef, horizontal: true, pagingEnabled: true, scrollEnabled: swipeEnabled && lockCount === 0, nestedScrollEnabled: true, showsHorizontalScrollIndicator: false, bounces: false, style: styles.list, contentContainerStyle: styles.listContent, onMomentumScrollEnd: onMomentumScrollEnd, children: content.map((item, index) => {
                    const shouldRender = !lazy ||
                        Math.abs(index - value) <= preloadDistance ||
                        (!unmountInactive && loadedIndicesRef.current.has(index));
                    return (_jsx(View, { style: [styles.page, { width: containerWidth }], children: shouldRender
                            ? item
                            : renderLazyPlaceholder
                                ? renderLazyPlaceholder(index)
                                : null }, index));
                }) })) : null }) }));
}
const TabView = Object.assign(memo(TabViewBase), {
    Item: TabViewItem,
});
const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: "100%",
    },
    list: {
        flex: 1,
    },
    listContent: {
        flexGrow: 1,
    },
    page: {
        flex: 1,
    },
});
export default TabView;
