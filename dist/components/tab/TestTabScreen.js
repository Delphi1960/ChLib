"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = TestTabScreen;
const tslib_1 = require("tslib");
const jsx_runtime_1 = require("react/jsx-runtime");
// TestTabScreen.tsx
const react_1 = require("react");
const react_native_1 = require("react-native");
const Tab_1 = tslib_1.__importDefault(require("./Tab"));
const material_design_icons_1 = tslib_1.__importDefault(require("@react-native-vector-icons/material-design-icons"));
const TabView_1 = tslib_1.__importDefault(require("./TabView"));
function TestTabScreen() {
    const [activeTab, setActiveTab] = (0, react_1.useState)(0);
    const [activeScrollableTab, setActiveScrollableTab] = (0, react_1.useState)(0);
    const arIconName = ['album', 'book', 'book-refresh', 'book-dead'];
    return ((0, jsx_runtime_1.jsxs)(react_native_1.View, { style: styles.container, children: [(0, jsx_runtime_1.jsx)(react_native_1.Text, { style: styles.header, children: "\u0421\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0432\u043A\u043B\u0430\u0434\u043A\u0438" }), (0, jsx_runtime_1.jsxs)(Tab_1.default, { value: activeTab, onChange: setActiveTab, scrollable: false, children: [(0, jsx_runtime_1.jsx)(Tab_1.default.Item, { title: "\u041F\u0435\u0440\u0432\u0430\u044F", activeItemStyle: { backgroundColor: 'yellow' }, itemTextStyle: { fontSize: 18, color: 'navy' }, children: (0, jsx_runtime_1.jsx)(material_design_icons_1.default, { name: arIconName[0], size: 30, color: "red" }) }), (0, jsx_runtime_1.jsx)(Tab_1.default.Item, { title: "\u0412\u0442\u043E\u0440\u0430\u044F" }), (0, jsx_runtime_1.jsx)(Tab_1.default.Item, { title: "\u0422\u0440\u0435\u0442\u044C\u044F" })] }), (0, jsx_runtime_1.jsxs)(TabView_1.default, { value: activeTab, children: [(0, jsx_runtime_1.jsx)(TabView_1.default.Item, { children: (0, jsx_runtime_1.jsx)(react_native_1.View, { style: styles.tabContent, children: (0, jsx_runtime_1.jsx)(react_native_1.Text, { style: styles.textStyle, children: "\u042D\u0442\u043E \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u043F\u0435\u0440\u0432\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0438!" }) }) }), (0, jsx_runtime_1.jsx)(TabView_1.default.Item, { children: (0, jsx_runtime_1.jsx)(react_native_1.View, { style: styles.tabContent, children: (0, jsx_runtime_1.jsx)(react_native_1.Text, { children: "\u042D\u0442\u043E \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u0432\u0442\u043E\u0440\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0438!" }) }) }), (0, jsx_runtime_1.jsx)(TabView_1.default.Item, { children: (0, jsx_runtime_1.jsx)(react_native_1.View, { style: styles.tabContent, children: (0, jsx_runtime_1.jsx)(react_native_1.Text, { children: "\u042D\u0442\u043E \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u0442\u0440\u0435\u0442\u044C\u0435\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0438!" }) }) })] })] }));
}
const styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 10,
        backgroundColor: '#fff',
        alignItems: 'center',
        width: '100%',
    },
    header: {
        fontSize: 20,
        fontWeight: 'bold',
        marginVertical: 20,
    },
    headerScrollable: {
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: 20, // Уменьшаем отступ сверху
        marginBottom: 5, // Задаём небольшой отступ снизу
    },
    tabContent: {
        flex: 1,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
        backgroundColor: 'yellow',
    },
    textStyle: { fontSize: 30, fontWeight: 'bold', color: 'black' },
});
