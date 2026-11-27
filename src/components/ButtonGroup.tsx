import React, { memo } from 'react';
import {
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import Button, { ButtonProps } from './Button';

// Реэкспортируем ButtonProps для удобства использования снаружи
export type { ButtonProps };

/**
 * Свойства отдельной кнопки внутри ButtonGroup.
 * Наследует все свойства Button, но `onPress` получает `(index, button)`.
 */
export type ButtonGroupItem = Omit<ButtonProps, 'onPress'> & {
  /** Индивидуальный обработчик нажатия конкретной кнопки */
  onPress?: (index: number, button?: ButtonGroupItem) => void;
};

/**
 * Общие пропсы Button, которые можно задать на уровне всей группы ButtonGroup.
 */
export type CommonButtonProps = Partial<
  Omit<ButtonProps, 'onPress' | 'title' | 'style'>
>;

/**
 * Пропсы компонента ButtonGroup.
 */
export type ButtonGroupProps = {
  /**
   * Массив описаний кнопок, отображаемых в группе.
   */
  buttons: ButtonGroupItem[];

  /**
   * Ориентация расположения кнопок:
   * - `'row'` — горизонтально (в строку)
   * - `'col'` — вертикально (в столбец)
   * @default 'row'
   */
  orientation?: 'row' | 'col';

  /**
   * Расстояние между кнопками в пикселях.
   * @default 0
   */
  gap?: number;

  /**
   * Индекс выбранной кнопки (для режима одиночного выбора).
   */
  selectedIndex?: number;

  /**
   * Массив индексов выбранных кнопок (для режима множественного выбора `multiSelect`).
   */
  selectedIndexes?: number[];

  /**
   * Включает режим множественного выбора (можно выбрать несколько кнопок одновременно).
   * @default false
   */
  multiSelect?: boolean;

  /**
   * Массив индексов отключённых (неактивных) кнопок.
   */
  disabledIndexes?: number[];

  /**
   * Дополнительные пропсы Button, применяемые только к выбранным кнопкам
   * (например, `{ mode: 'standart' }`).
   */
  selectedButtonProps?: CommonButtonProps;

  /**
   * Общий обработчик нажатия на любую активную кнопку группы.
   */
  onPress?: (index: number, button?: ButtonGroupItem) => void;

  /**
   * Коллбек автоматического переключения индексов в режиме `multiSelect`.
   * Возвращает новый массив выбранных индексов.
   */
  onSelectIndexes?: (indexes: number[]) => void;

  /**
   * Стили внешнего контейнера группы (алиас: `style`).
   */
  containerStyle?: StyleProp<ViewStyle>;

  /**
   * Стили внешнего контейнера группы (стандартный проп React Native).
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Общие свойства по умолчанию для всех кнопок группы.
   * Можно также передавать пропсы Button напрямую в ButtonGroup.
   */
  defaultButtonProps?: CommonButtonProps;

  /**
   * Идентификатор для автоматизированного тестирования.
   */
  testID?: string;
} & CommonButtonProps;

/**
 * Группа кнопок с поддержкой одиночного (`selectedIndex`) и множественного (`multiSelect`) выбора,
 * горизонтальной/вертикальной ориентации и гибкого наследования стилей и пропсов Button.
 */
function ButtonGroup({
  buttons = [],
  orientation = 'row',
  gap = 0,
  selectedIndex,
  selectedIndexes,
  multiSelect = false,
  disabledIndexes,
  selectedButtonProps,
  onPress,
  onSelectIndexes,
  containerStyle,
  style,
  defaultButtonProps,
  testID,
  ...restCommonProps
}: ButtonGroupProps) {
  // Объединяем пропсы Button, переданные напрямую в ButtonGroup и через defaultButtonProps
  const commonProps: CommonButtonProps = {
    ...restCommonProps,
    ...defaultButtonProps,
  };

  return (
    <View
      testID={testID}
      style={[
        styles.container,
        orientation === 'col' ? styles.column : styles.row,
        gap > 0 && { gap },
        containerStyle,
        style,
      ]}
    >
      {buttons.map((btn, index) => {
        const { onPress: btnOnPress, ...restBtnProps } = btn;

        // Определяем, выбрана ли текущая кнопка
        const isSelected = multiSelect
          ? (selectedIndexes?.includes(index) ?? false)
          : selectedIndexes !== undefined
            ? selectedIndexes.includes(index)
            : selectedIndex === index;

        // Кнопка отключена, если её индекс в disabledIndexes или disabled задан на кнопке/группе
        const isDisabled = Boolean(
          disabledIndexes?.includes(index) ||
            restBtnProps.disabled ||
            commonProps.disabled
        );

        // Выбранное состояние визуально применяется только к активным кнопкам
        const isSelectedActive = isSelected && !isDisabled;

        // Каскадное слияние стилей: базовый -> общий -> выбранный -> индивидуальный
        const mergedButtonStyle: StyleProp<ViewStyle> = [
          styles.defaultButton,
          commonProps.buttonStyle,
          isSelectedActive && selectedButtonProps?.buttonStyle,
          restBtnProps.buttonStyle,
        ];

        const mergedTextStyle: StyleProp<TextStyle> = [
          commonProps.textStyle,
          isSelectedActive && selectedButtonProps?.textStyle,
          restBtnProps.textStyle,
        ];

        return (
          <Button
            key={btn.testID ?? index}
            // 1. Базовые свойства группы (например, mode="outlined")
            {...commonProps}
            // 2. Если кнопка выбрана — накатываем selectedButtonProps (например, mode="standart")
            {...(isSelectedActive ? selectedButtonProps : null)}
            // 3. Индивидуальные свойства конкретной кнопки из массива buttons
            {...restBtnProps}
            disabled={isDisabled}
            buttonStyle={mergedButtonStyle}
            textStyle={mergedTextStyle}
            // Автоматически передаём isActive, если кнопка выбрана и не отключена
            isActive={
              isSelectedActive || Boolean(restBtnProps.isActive && !isDisabled)
            }
            onPress={() => {
              if (isDisabled) return;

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

export default memo(ButtonGroup);
