import React, { createContext, useContext, useMemo, ReactNode } from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';

/**
 * Допустимый тип значения радиокнопки.
 */
export type RadioButtonValue = string | number;

/**
 * Значение контекста, передаваемое от RadioButtonGroup к дочерним RadioButton.
 */
export interface RadioButtonContextType {
  /** Текущее выбранное значение в группе */
  value?: RadioButtonValue;
  /** Коллбек смены выбранного значения */
  onValueChange: (value: RadioButtonValue) => void;
  /** Отключает все радиокнопки в группе */
  disabled?: boolean;
  /** Общий активный цвет для всех кнопок группы */
  color?: string;
  /** Общий неактивный цвет для всех кнопок группы */
  uncheckedColor?: string;
  /** Общий размер кружка для всех кнопок группы */
  size?: number;
  /** Общее расположение подписи для всех кнопок группы */
  labelPosition?: 'left' | 'right';
}

/**
 * Контекст группы радиокнопок.
 * Если RadioButton используется вне группы, контекст равен null.
 */
export const RadioButtonContext = createContext<RadioButtonContextType | null>(null);

/**
 * Хук для получения контекста родительской RadioButtonGroup.
 */
export const useRadioButtonGroup = () => useContext(RadioButtonContext);

/**
 * Пропсы компонента RadioButtonGroup.
 */
export interface RadioButtonGroupProps {
  /**
   * Текущее выбранное значение группы.
   */
  value?: RadioButtonValue;

  /**
   * Коллбек, вызываемый при выборе нового значения.
   */
  onValueChange: (value: RadioButtonValue) => void;

  /**
   * Дочерние элементы (компоненты RadioButton или любая разметка с ними).
   */
  children: ReactNode;

  /**
   * Направление расположения кнопок в группе.
   * @default 'vertical'
   */
  direction?: 'vertical' | 'horizontal';

  /**
   * Отступ между элементами группы.
   * @default 8
   */
  gap?: number;

  /**
   * Отключает все радиокнопки внутри группы.
   * @default false
   */
  disabled?: boolean;

  /**
   * Общий цвет активной радиокнопки для всей группы (перекрывается пропом конкретной кнопки).
   */
  color?: string;

  /**
   * Общий цвет неактивной радиокнопки для всей группы (перекрывается пропом конкретной кнопки).
   */
  uncheckedColor?: string;

  /**
   * Общий размер радиокнопок в группе (в пикселях).
   */
  size?: number;

  /**
   * Общее расположение подписи относительно кружка.
   */
  labelPosition?: 'left' | 'right';

  /**
   * Стили контейнера группы.
   */
  style?: StyleProp<ViewStyle>;
}

/**
 * Контейнер-группа для управления набором радиокнопок.
 * Обеспечивает выбор только одного значения и раздает общие настройки через контекст.
 */
export default function RadioButtonGroup({
  value,
  onValueChange,
  children,
  direction = 'vertical',
  gap = 8,
  disabled = false,
  color,
  uncheckedColor,
  size,
  labelPosition,
  style,
}: RadioButtonGroupProps) {
  // Мемоизируем объект контекста, чтобы избежать лишних ререндеров дочерних кнопок
  const contextValue = useMemo<RadioButtonContextType>(
    () => ({
      value,
      onValueChange,
      disabled,
      color,
      uncheckedColor,
      size,
      labelPosition,
    }),
    [value, onValueChange, disabled, color, uncheckedColor, size, labelPosition]
  );

  return (
    <RadioButtonContext.Provider value={contextValue}>
      <View
        accessibilityRole="radiogroup"
        style={[
          styles.container,
          direction === 'horizontal' ? styles.horizontal : styles.vertical,
          { gap },
          style,
        ]}
      >
        {children}
      </View>
    </RadioButtonContext.Provider>
  );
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
