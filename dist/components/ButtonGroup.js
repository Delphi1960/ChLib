import { jsx as _jsx } from "react/jsx-runtime";
import { memo } from 'react';
import { View, StyleSheet, } from 'react-native';
import Button from './Button';
/**
 * Группа кнопок с поддержкой одиночного (`selectedIndex`) и множественного (`multiSelect`) выбора,
 * горизонтальной/вертикальной ориентации и гибкого наследования стилей и пропсов Button.
 */
function ButtonGroup({ buttons = [], orientation = 'row', gap = 0, selectedIndex, selectedIndexes, multiSelect = false, disabledIndexes, selectedButtonProps, onPress, onSelectIndexes, containerStyle, style, defaultButtonProps, testID, ...restCommonProps }) {
    // Объединяем пропсы Button, переданные напрямую в ButtonGroup и через defaultButtonProps
    const commonProps = {
        ...restCommonProps,
        ...defaultButtonProps,
    };
    return (_jsx(View, { testID: testID, style: [
            styles.container,
            orientation === 'col' ? styles.column : styles.row,
            gap > 0 && { gap },
            containerStyle,
            style,
        ], children: buttons.map((btn, index) => {
            const { onPress: btnOnPress, ...restBtnProps } = btn;
            // Определяем, выбрана ли текущая кнопка
            const isSelected = multiSelect
                ? (selectedIndexes?.includes(index) ?? false)
                : selectedIndexes !== undefined
                    ? selectedIndexes.includes(index)
                    : selectedIndex === index;
            // Кнопка отключена, если её индекс в disabledIndexes или disabled задан на кнопке/группе
            const isDisabled = Boolean(disabledIndexes?.includes(index) ||
                restBtnProps.disabled ||
                commonProps.disabled);
            // Выбранное состояние визуально применяется только к активным кнопкам
            const isSelectedActive = isSelected && !isDisabled;
            // Каскадное слияние стилей: базовый -> общий -> выбранный -> индивидуальный
            const mergedButtonStyle = [
                styles.defaultButton,
                commonProps.buttonStyle,
                isSelectedActive && selectedButtonProps?.buttonStyle,
                restBtnProps.buttonStyle,
            ];
            const mergedTextStyle = [
                commonProps.textStyle,
                isSelectedActive && selectedButtonProps?.textStyle,
                restBtnProps.textStyle,
            ];
            return (_jsx(Button, { ...commonProps, ...(isSelectedActive ? selectedButtonProps : null), ...restBtnProps, disabled: isDisabled, buttonStyle: mergedButtonStyle, textStyle: mergedTextStyle, 
                // Автоматически передаём isActive, если кнопка выбрана и не отключена
                isActive: isSelectedActive || Boolean(restBtnProps.isActive && !isDisabled), onPress: () => {
                    if (isDisabled)
                        return;
                    btnOnPress?.(index, btn);
                    onPress?.(index, btn);
                    // Автоматическое обновление массива выбранных индексов при multiSelect
                    if (multiSelect && onSelectIndexes) {
                        const current = selectedIndexes ?? [];
                        const nextIndexes = current.includes(index)
                            ? current.filter((i) => i !== index)
                            : [...current, index];
                        onSelectIndexes(nextIndexes);
                    }
                } }, btn.testID ?? index));
        }) }));
}
const styles = StyleSheet.create({
    container: {
        flexWrap: 'wrap',
    },
    defaultButton: {
        borderRadius: 0,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    column: {
        flexDirection: 'column',
    },
});
export default memo(ButtonGroup);
