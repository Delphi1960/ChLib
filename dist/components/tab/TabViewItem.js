"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = TabViewItem;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_native_1 = require("react-native");
function TabViewItem({ tabViewContainer, children, }) {
    return ((0, jsx_runtime_1.jsx)(react_native_1.View, { style: [styles.tabViewContainer, tabViewContainer], children: children }));
}
const styles = react_native_1.StyleSheet.create({
    tabViewContainer: {
        flex: 1,
        width: '100%',
        backgroundColor: 'transparent',
    },
});
