import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
/**
 * Контекст группы радиокнопок.
 * Если RadioButton используется вне группы, контекст равен null.
 */
export const RadioButtonContext = createContext(null);
/**
 * Хук для получения контекста родительской RadioButtonGroup.
 */
export const useRadioButtonGroup = () => useContext(RadioButtonContext);
/**
 * Контейнер-группа для управления набором радиокнопок.
 * Обеспечивает выбор только одного значения и раздает общие настройки через контекст.
 */
export default function RadioButtonGroup({ value, onValueChange, children, direction = 'vertical', gap = 8, disabled = false, color, uncheckedColor, size, labelPosition, style, }) {
    // Мемоизируем объект контекста, чтобы избежать лишних ререндеров дочерних кнопок
    const contextValue = useMemo(() => ({
        value,
        onValueChange,
        disabled,
        color,
        uncheckedColor,
        size,
        labelPosition,
    }), [value, onValueChange, disabled, color, uncheckedColor, size, labelPosition]);
    return (_jsx(RadioButtonContext.Provider, { value: contextValue, children: _jsx(View, { accessibilityRole: "radiogroup", style: [
                styles.container,
                direction === 'horizontal' ? styles.horizontal : styles.vertical,
                { gap },
                style,
            ], children: children }) }));
}
const styles = StyleSheet.create({
    container: {
        alignItems: 'flex-start',
    },
    vertical: {
        flexDirection: 'column',
    },
    horizontal: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
    },
});
