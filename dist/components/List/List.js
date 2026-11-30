import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createContext, memo, useContext, useMemo } from 'react';
import { View, Text, StyleSheet, } from 'react-native';
import { useTheme } from '../../theme/chlibTheme';
const ListAccordionGroupContext = createContext(null);
/**
 * Хук для получения канала группы аккордеонов ближайшего `<List>`.
 */
export const useListAccordionGroup = () => useContext(ListAccordionGroupContext);
/**
 * Базовый компонент-контейнер списка.
 * Объединяет элементы (`List.Item`, `List.Accordion`) в единый визуальный блок
 * с автоматической поддержкой светлой/тёмной темы и изоляцией групп `List.Accordion`.
 */
function List({ title, titleStyle, bordered = false, children, style, ...props }) {
    const { theme } = useTheme();
    // Лёгкий pub/sub канал без state — открытие аккордеона не вызывает лишних ререндеров <List>
    const groupChannel = useMemo(() => {
        const listeners = new Set();
        return {
            subscribe: (listener) => {
                listeners.add(listener);
                return () => {
                    listeners.delete(listener);
                };
            },
            notifyOpen: (openedId) => {
                listeners.forEach((listener) => listener(openedId));
            },
        };
    }, []);
    return (_jsx(ListAccordionGroupContext.Provider, { value: groupChannel, children: _jsxs(View, { style: [
                styles.container,
                { backgroundColor: theme.colors.list.background },
                bordered && {
                    borderWidth: StyleSheet.hairlineWidth,
                    borderColor: theme.colors.list.border,
                },
                style,
            ], ...props, children: [title ? (_jsx(Text, { style: [
                        styles.title,
                        { color: theme.colors.list.sectionTitle },
                        titleStyle,
                    ], children: title })) : null, children] }) }));
}
const styles = StyleSheet.create({
    container: {
        width: '100%',
        borderRadius: 12,
        overflow: 'hidden',
    },
    title: {
        fontSize: 13,
        fontWeight: '600',
        paddingHorizontal: 12,
        paddingTop: 10,
        paddingBottom: 4,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
});
export default memo(List);
