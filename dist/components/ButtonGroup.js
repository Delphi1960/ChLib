import { jsx as _jsx } from "react/jsx-runtime";
import { View, StyleSheet } from 'react-native';
import Button from './Button';
export default function ButtonGroup({ buttons = [], orientation = 'row', selectedIndex, selectedIndexes, multiSelect = false, disabledIndexes, selectedButtonProps, onPress, onSelectIndexes, containerStyle, defaultButtonProps, ...restCommonProps }) {
    const commonProps = {
        ...restCommonProps,
        ...defaultButtonProps,
    };
    return (_jsx(View, { style: [styles.container, orientation === 'col' ? styles.column : styles.row, containerStyle], children: buttons.map((btn, index) => {
            const { onPress: btnOnPress, ...restBtnProps } = btn;
            const isSelected = multiSelect
                ? (selectedIndexes?.includes(index) ?? false)
                : (selectedIndexes !== undefined ? selectedIndexes.includes(index) : selectedIndex === index);
            const isDisabled = Boolean(disabledIndexes?.includes(index) ||
                restBtnProps.disabled ||
                commonProps.disabled);
            const isSelectedActive = isSelected && !isDisabled;
            const mergedButtonStyle = [
                styles.defaultButton,
                commonProps.buttonStyle,
                isSelectedActive ? selectedButtonProps?.buttonStyle : null,
                restBtnProps.buttonStyle,
            ].flat().filter(Boolean);
            const mergedTextStyle = [
                commonProps.textStyle,
                isSelectedActive ? selectedButtonProps?.textStyle : null,
                restBtnProps.textStyle,
            ].flat().filter(Boolean);
            return (_jsx(Button, { ...commonProps, ...(isSelectedActive ? selectedButtonProps : null), ...restBtnProps, disabled: isDisabled, buttonStyle: mergedButtonStyle.length > 0 ? mergedButtonStyle : undefined, textStyle: mergedTextStyle.length > 0 ? mergedTextStyle : undefined, 
                // Автоматически передаем isActive, если кнопка выбрана и не отключена
                isActive: isSelectedActive || Boolean(restBtnProps.isActive && !isDisabled), onPress: () => {
                    if (isDisabled)
                        return;
                    btnOnPress?.(index, btn);
                    onPress?.(index, btn);
                    if (multiSelect && onSelectIndexes) {
                        const current = selectedIndexes ?? [];
                        const nextIndexes = current.includes(index)
                            ? current.filter(i => i !== index)
                            : [...current, index];
                        onSelectIndexes(nextIndexes);
                    }
                } }, index));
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
