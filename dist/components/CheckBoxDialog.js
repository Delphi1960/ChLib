import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, } from 'react-native';
import ModalDialog from './ModalDialog';
import CheckBox from './CheckBox';
import { useTheme } from '../theme/chlibTheme';
/**
 * Готовый модальный диалог множественного выбора (`CheckBoxDialog`) на базе `ModalDialog` и `CheckBox`.
 * Сам хранит временный список выбранных элементов до подтверждения, поддерживает «Выбрать все»
 * и ограничения `minSelected` / `maxSelected`.
 */
function CheckBoxDialog({ visible, title, message, options, values, onConfirm, onCancel, showSelectAll = false, selectAllText = 'Выбрать все', minSelected, maxSelected, confirmText = 'Готово', cancelText = 'Отмена', animationType = 'fade', backdropColor, closeOnBackdropPress = true, maxListHeight = 320, showDividers = true, checkBoxColor, modalStyle, backgroundGradient, gradientStart, gradientEnd, titleStyle, messageStyle, testID, }) {
    const { theme } = useTheme();
    const [draft, setDraft] = useState(values);
    useEffect(() => {
        if (visible) {
            setDraft(values);
        }
    }, [visible, values]);
    const enabledOptions = useMemo(() => options.filter((o) => !o.disabled), [options]);
    const allEnabledSelected = useMemo(() => enabledOptions.length > 0 &&
        enabledOptions.every((o) => draft.includes(o.value)), [enabledOptions, draft]);
    const isLimitReached = maxSelected !== undefined && draft.length >= maxSelected;
    const isBelowMin = minSelected !== undefined && draft.length < minSelected;
    const toggleOption = (option) => {
        if (option.disabled)
            return;
        setDraft((prev) => {
            if (prev.includes(option.value)) {
                return prev.filter((v) => v !== option.value);
            }
            if (maxSelected !== undefined && prev.length >= maxSelected) {
                return prev;
            }
            return [...prev, option.value];
        });
    };
    const handleToggleAll = () => {
        if (allEnabledSelected) {
            // Оставляем только заблокированные уже выбранные элементы
            setDraft((prev) => prev.filter((v) => options.find((o) => o.value === v)?.disabled));
            return;
        }
        const disabledSelected = draft.filter((v) => options.find((o) => o.value === v)?.disabled);
        const enabledValues = enabledOptions.map((o) => o.value);
        const merged = Array.from(new Set([...disabledSelected, ...enabledValues]));
        setDraft(maxSelected !== undefined ? merged.slice(0, maxSelected) : merged);
    };
    const handleConfirm = () => {
        if (isBelowMin)
            return;
        onConfirm?.(draft);
    };
    return (_jsx(ModalDialog, { visible: visible, title: title, message: message, animationType: animationType, backdropColor: backdropColor, closeOnBackdropPress: closeOnBackdropPress, confirmText: confirmText, cancelText: cancelText, onConfirm: onConfirm && !isBelowMin ? handleConfirm : undefined, onCancel: onCancel, modalStyle: modalStyle, backgroundGradient: backgroundGradient, gradientStart: gradientStart, gradientEnd: gradientEnd, titleStyle: titleStyle, messageStyle: messageStyle, testID: testID, children: _jsxs(View, { style: styles.wrapper, children: [showSelectAll && enabledOptions.length > 0 && (_jsxs(Pressable, { onPress: handleToggleAll, style: ({ pressed }) => [
                        styles.selectAllRow,
                        {
                            borderBottomColor: theme.colors.divider,
                        },
                        pressed && styles.rowPressed,
                    ], children: [_jsx(CheckBox, { checked: allEnabledSelected, iconColor: checkBoxColor, onPress: handleToggleAll }), _jsxs(Text, { style: [
                                styles.selectAllLabel,
                                { color: theme.colors.primary },
                            ], children: [selectAllText, " (", draft.length, "/", options.length, ")"] })] })), _jsx(ScrollView, { style: [styles.list, { maxHeight: maxListHeight }], showsVerticalScrollIndicator: false, bounces: false, children: options.map((option, idx) => {
                        const isChecked = draft.includes(option.value);
                        const isDisabled = Boolean(option.disabled) || (!isChecked && isLimitReached);
                        const isLast = idx === options.length - 1;
                        return (_jsxs(Pressable, { disabled: isDisabled, onPress: () => toggleOption(option), accessibilityRole: "checkbox", accessibilityState: {
                                checked: isChecked,
                                disabled: isDisabled,
                            }, style: ({ pressed }) => [
                                styles.row,
                                isChecked && {
                                    backgroundColor: theme.colors.bottomBar.indicatorBackground,
                                },
                                showDividers &&
                                    !isLast && {
                                    borderBottomWidth: StyleSheet.hairlineWidth,
                                    borderBottomColor: theme.colors.divider,
                                },
                                isDisabled && styles.rowDisabled,
                                pressed && !isDisabled && styles.rowPressed,
                            ], children: [_jsx(CheckBox, { checked: isChecked, disabled: isDisabled, iconColor: checkBoxColor, onPress: () => toggleOption(option) }), _jsxs(View, { style: styles.textBlock, children: [_jsx(Text, { style: [
                                                styles.label,
                                                { color: theme.colors.text },
                                                isChecked && styles.labelSelected,
                                            ], children: option.label }), option.description ? (_jsx(Text, { style: [
                                                styles.description,
                                                { color: theme.colors.secondaryText },
                                            ], children: option.description })) : null] })] }, String(option.value)));
                    }) }), (minSelected !== undefined || maxSelected !== undefined) && (_jsx(Text, { style: [
                        styles.limitHint,
                        {
                            color: isBelowMin
                                ? theme.colors.button.error
                                : theme.colors.secondaryText,
                        },
                    ], children: minSelected !== undefined && maxSelected !== undefined
                        ? `Выберите от ${minSelected} до ${maxSelected} (выбрано: ${draft.length})`
                        : minSelected !== undefined
                            ? `Минимум ${minSelected} (выбрано: ${draft.length})`
                            : `Максимум ${maxSelected} (выбрано: ${draft.length})` }))] }) }));
}
const styles = StyleSheet.create({
    wrapper: {
        width: '100%',
        marginBottom: 8,
    },
    selectAllRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 10,
        borderBottomWidth: 1,
        marginBottom: 2,
    },
    selectAllLabel: {
        fontSize: 14,
        fontWeight: '700',
        marginLeft: 10,
    },
    list: {
        width: '100%',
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
    limitHint: {
        fontSize: 12,
        textAlign: 'center',
        marginTop: 6,
    },
});
export default CheckBoxDialog;
