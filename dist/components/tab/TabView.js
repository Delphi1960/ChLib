"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = TabView;
const tslib_1 = require("tslib");
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = tslib_1.__importStar(require("react"));
const react_native_1 = require("react-native");
const TabViewItem_1 = tslib_1.__importDefault(require("./TabViewItem"));
function TabView({ value, onChange, children }) {
    const flatListRef = (0, react_1.useRef)(null);
    const [containerWidth, setContainerWidth] = (0, react_1.useState)(0);
    // Преобразуем children в массив
    const content = react_1.default.Children.toArray(children);
    // 1. Если нажали на кнопку сверху - крутим список
    (0, react_1.useEffect)(() => {
        if (flatListRef.current && containerWidth > 0) {
            if (value >= 0 && value < content.length) {
                flatListRef.current.scrollToIndex({
                    index: value,
                    animated: true,
                });
            }
        }
    }, [value, containerWidth, content.length]);
    // 2. ВОТ ЗДЕСЬ МАГИЯ: Когда свайп закончился, мы вычисляем индекс и отправляем его наверх
    const onMomentumScrollEnd = (e) => {
        if (!onChange || containerWidth === 0)
            return;
        const contentOffsetX = e.nativeEvent.contentOffset.x;
        // Вычисляем, какая это страница (0, 1, 2...)
        const newIndex = Math.round(contentOffsetX / containerWidth);
        // Если индекс отличается от текущего - обновляем состояние
        if (newIndex !== value) {
            onChange(newIndex);
        }
    };
    const onLayout = (e) => {
        setContainerWidth(e.nativeEvent.layout.width);
    };
    return ((0, jsx_runtime_1.jsx)(react_native_1.View, { style: styles.container, onLayout: onLayout, children: containerWidth > 0 && ((0, jsx_runtime_1.jsx)(react_native_1.FlatList, { ref: flatListRef, data: content, horizontal: true, pagingEnabled // "Прилипание" к страницам
            : true, showsHorizontalScrollIndicator: false, bounces: false, keyExtractor: (_, index) => index.toString(), 
            // Привязываем событие окончания скролла
            onMomentumScrollEnd: onMomentumScrollEnd, renderItem: ({ item }) => (0, jsx_runtime_1.jsx)(react_native_1.View, { style: { width: containerWidth, flex: 1 }, children: item }), 
            // Защита от багов скролла при рендере
            onScrollToIndexFailed: (info) => {
                const wait = new Promise((resolve) => setTimeout(resolve, 500));
                wait.then(() => {
                    flatListRef.current?.scrollToIndex({ index: info.index, animated: true });
                });
            } })) }));
}
// Прикрепляем сабкомпонент
TabView.Item = TabViewItem_1.default;
const styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
        width: "100%",
    },
});
