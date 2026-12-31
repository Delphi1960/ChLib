import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, } from 'react-native';
import ModalDialog from './ModalDialog';
import RadioButton from './RadioButton';
import { useTheme } from '../theme/chlibTheme';
/**
 * Готовый модальный диалог одиночного выбора (`RadioDialog`) на базе `ModalDialog` и `RadioButton`.
 * Сам управляет временным выбором до подтверждения и поддерживает мгновенный выбор (`confirmOnSelect`).
 */
function RadioDialog({ visible, title, message, options, value, onConfirm, onCancel, confirmOnSelect = false, confirmText = 'Выбрать', cancelText = 'Отмена', animationType = 'fade', backdropColor, closeOnBackdropPress = true, maxListHeight = 320, showDividers = true, radioColor, modalStyle, backgroundGradient, gradientStart, gradientEnd, titleStyle, messageStyle, testID, }) {
    const { theme } = useTheme();
    const [draft, setDraft] = useState(value);
    useEffect(() => {
        if (visible) {
            setDraft(value);
        }
    }, [visible, value]);
    const handleSelect = (option) => {
        if (option.disabled)
            return;
        setDraft(option.value);
        if (confirmOnSelect) {
            onConfirm?.(option.value);
        }
    };
    const handleConfirm = () => {
        if (draft !== undefined) {
            onConfirm?.(draft);
        }
        else {
            onCancel?.();
        }
    };
    return (_jsx(ModalDialog, { visible: visible, title: title, message: message, animationType: animationType, backdropColor: backdropColor, closeOnBackdropPress: closeOnBackdropPress, confirmText: confirmText, cancelText: cancelText, onConfirm: !confirmOnSelect && onConfirm ? handleConfirm : undefined, onCancel: onCancel, modalStyle: modalStyle, backgroundGradient: backgroundGradient, gradientStart: gradientStart, gradientEnd: gradientEnd, titleStyle: titleStyle, messageStyle: messageStyle, testID: testID, children: _jsx(ScrollView, { style: [styles.list, { maxHeight: maxListHeight }], showsVerticalScrollIndicator: false, bounces: false, children: options.map((option, idx) => {
                const isSelected = draft === option.value;
                const isLast = idx === options.length - 1;
                return (_jsxs(Pressable, { disabled: option.disabled, onPress: () => handleSelect(option), accessibilityRole: "radio", accessibilityState: {
                        checked: isSelected,
                        disabled: Boolean(option.disabled),
                    }, style: ({ pressed }) => [
                        styles.row,
                        isSelected && {
                            backgroundColor: theme.colors.bottomBar.indicatorBackground,
                        },
                        showDividers &&
                            !isLast && {
                            borderBottomWidth: StyleSheet.hairlineWidth,
                            borderBottomColor: theme.colors.divider,
                        },
                        option.disabled && styles.rowDisabled,
                        pressed && !option.disabled && styles.rowPressed,
                    ], children: [_jsx(RadioButton, { value: option.value, checked: isSelected, disabled: option.disabled, color: radioColor, onPress: () => handleSelect(option) }), _jsxs(View, { style: styles.textBlock, children: [_jsx(Text, { style: [
                                        styles.label,
                                        { color: theme.colors.text },
                                        isSelected && styles.labelSelected,
                                    ], children: option.label }), option.description ? (_jsx(Text, { style: [
                                        styles.description,
                                        { color: theme.colors.secondaryText },
                                    ], children: option.description })) : null] })] }, String(option.value)));
            }) }) }));
}
const styles = StyleSheet.create({
    list: {
        width: '100%',
        marginBottom: 8,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 10,
        borderRadius: 8,
    },
    rowDisabled: {
        opacity: 0.45,
    },
    rowPressed: {
        opacity: 0.72,
    },
    textBlock: {
        flex: 1,
        marginLeft: 10,
    },
    label: {
        fontSize: 15,
        fontWeight: '500',
    },
    labelSelected: {
        fontWeight: '700',
    },
    description: {
        fontSize: 12,
        marginTop: 2,
        lineHeight: 16,
    },
});
export default RadioDialog;
