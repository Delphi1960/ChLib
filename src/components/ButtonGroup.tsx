import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle, TextStyle } from 'react-native';
import Button, { ButtonProps } from './Button';

// Экспортируем типы для удобного использования наружу
export type { ButtonProps };

// Свойства отдельной кнопки в группе:
// Наследуем все свойства Button, но заменяем onPress на функцию с индексом и объектом кнопки
export type ButtonGroupItem = Omit<ButtonProps, 'onPress'> & {
    onPress?: (index: number, button?: ButtonGroupItem) => void;
};

// Пропсы Button, которые можно задать прямо на ButtonGroup (все, кроме onPress и title)
export type CommonButtonProps = Partial<Omit<ButtonProps, 'onPress' | 'title'>>;

export type ButtonGroupProps = {
    buttons: ButtonGroupItem[];
    orientation?: 'row' | 'col';
    selectedIndex?: number;                         // Индекс выбранной кнопки (single select)
    selectedIndexes?: number[];                     // Индексы выбранных кнопок (multi select)
    multiSelect?: boolean;                          // Флаг мульти-селекта
    disabledIndexes?: number[];                     // Индексы неактивных кнопок
    selectedButtonProps?: CommonButtonProps;         // Свойства для выбранных кнопок
    onPress?: (index: number, button?: ButtonGroupItem) => void; // Вызывается при нажатии на любую кнопку
    onSelectIndexes?: (indexes: number[]) => void;   // Автоматический переключатель для multiSelect
    containerStyle?: StyleProp<ViewStyle>;
    defaultButtonProps?: CommonButtonProps;
} & CommonButtonProps;

export default function ButtonGroup({
    buttons = [],
    orientation = 'row',
    selectedIndex,
    selectedIndexes,
    multiSelect = false,
    disabledIndexes,
    selectedButtonProps,
    onPress,
    onSelectIndexes,
    containerStyle,
    defaultButtonProps,
    ...restCommonProps
}: ButtonGroupProps) {
    const commonProps: CommonButtonProps = {
        ...restCommonProps,
        ...defaultButtonProps,
    };

    return (
        <View style={[styles.container, orientation === 'col' ? styles.column : styles.row, containerStyle]}>
            {buttons.map((btn, index) => {
                const { onPress: btnOnPress, ...restBtnProps } = btn;
                const isSelected = multiSelect
                    ? (selectedIndexes?.includes(index) ?? false)
                    : (selectedIndexes !== undefined ? selectedIndexes.includes(index) : selectedIndex === index);

                const isDisabled = Boolean(
                    disabledIndexes?.includes(index) ||
                    restBtnProps.disabled ||
                    commonProps.disabled
                );

                const isSelectedActive = isSelected && !isDisabled;

                const mergedButtonStyle = [
                    styles.defaultButton,
                    commonProps.buttonStyle,
                    isSelectedActive ? selectedButtonProps?.buttonStyle : null,
                    restBtnProps.buttonStyle,
                ].flat().filter(Boolean) as ViewStyle[];

                const mergedTextStyle = [
                    commonProps.textStyle,
                    isSelectedActive ? selectedButtonProps?.textStyle : null,
                    restBtnProps.textStyle,
                ].flat().filter(Boolean) as TextStyle[];

                return (
                    <Button
                        key={index}
                        // 1. Базовые свойства группы (например, mode="outlined")
                        {...commonProps}
                        // 2. Если кнопка выбрана — накатываем selectedButtonProps (например, mode="standart")
                        {...(isSelectedActive ? selectedButtonProps : null)}
                        // 3. Индивидуальные свойства этой конкретной кнопки из массива buttons
                        {...restBtnProps}
                        disabled={isDisabled}
                        buttonStyle={mergedButtonStyle.length > 0 ? mergedButtonStyle : undefined}
                        textStyle={mergedTextStyle.length > 0 ? mergedTextStyle : undefined}
                        // Автоматически передаем isActive, если кнопка выбрана и не отключена
                        isActive={isSelectedActive || Boolean(restBtnProps.isActive && !isDisabled)}
                        onPress={() => {
                            if (isDisabled) return;
                            btnOnPress?.(index, btn);
                            onPress?.(index, btn);

                            if (multiSelect && onSelectIndexes) {
                                const current = selectedIndexes ?? [];
                                const nextIndexes = current.includes(index)
                                    ? current.filter(i => i !== index)
                                    : [...current, index];
                                onSelectIndexes(nextIndexes);
                            }
                        }}
                    />
                );
            })}
        </View>
    );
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
