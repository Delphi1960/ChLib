import { jsx as _jsx } from "react/jsx-runtime";
import { View, StyleSheet } from 'react-native';
/**
 * Базовый компонент-контейнер списка.
 * Объединяет элементы списка в единый визуальный блок.
 */
export default function List({ children, style, ...props }) {
    return (_jsx(View, { style: [styles.container, style], ...props, children: children }));
}
const styles = StyleSheet.create({
    container: {
        width: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        overflow: 'hidden',
    },
});
