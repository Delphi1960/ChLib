import React, { ReactNode, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Animated,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useTheme } from '../../theme/chlibTheme';
import {
  RadioButtonValue,
  useRadioButtonGroup,
} from './RadioButtonGroup';

/**
 * Пропсы компонента RadioButton.
 */
export interface RadioButtonProps {
  /**
   * Уникальное значение этой радиокнопки (строка или число).
   */
  value: RadioButtonValue;

  /**
   * Подпись рядом с радиокнопкой (строка или кастомный ReactNode).
   */
  label?: ReactNode;

  /**
   * Состояние выбора для автономного режима (вне RadioButton.Group).
   * Если кнопка находится внутри RadioButton.Group, состояние определяется автоматически.
   */
  checked?: boolean;

  /**
   * Коллбек при нажатии.
   * Внутри RadioButton.Group вызывается дополнительно к onValueChange группы.
   */
  onPress?: (value: RadioButtonValue) => void;

  /**
   * Отключает радиокнопку.
   * @default false
   */
  disabled?: boolean;

  /**
   * Цвет кольца и внутренней точки в выбранном состоянии.
   * По умолчанию берется из темы (theme.colors.checkbox.checkedColor).
   */
  color?: string;

  /**
   * Цвет внешнего кольца в невыбранном состоянии.
   * По умолчанию берется из темы (theme.colors.checkbox.uncheckedColor).
   */
  uncheckedColor?: string;

  /**
   * Диаметр внешнего круга радиокнопки в пикселях.
   * @default 22
   */
  size?: number;

  /**
   * Толщина границы внешнего кольца в пикселях.
   * @default 2
   */
  borderWidth?: number;

  /**
   * Расположение подписи относительно кружка: слева или справа.
   * @default 'right'
   */
  labelPosition?: 'left' | 'right';

  /**
   * Включает плавную анимацию появления внутренней точки.
   * @default true
   */
  animated?: boolean;

  /**
   * Стили контейнера радиокнопки (Pressable).
   */
  containerStyle?: StyleProp<ViewStyle>;

  /**
   * Стили текста подписи (если label передан строкой).
   */
  labelStyle?: StyleProp<TextStyle>;

  /**
   * Стили текста подписи в отключенном состоянии.
   */
  disabledLabelStyle?: StyleProp<TextStyle>;
}

/**
 * Компонент радиокнопки, отрисованный через View (внешнее кольцо + анимированная внутренняя точка).
 * Может использоваться как внутри RadioButton.Group, так и автономно.
 */
export default function RadioButton({
  value,
  label,
  checked = false,
  onPress,
  disabled,
  color,
  uncheckedColor,
  size,
  borderWidth = 2,
  labelPosition,
  animated = true,
  containerStyle,
  labelStyle,
  disabledLabelStyle,
}: RadioButtonProps) {
  const { theme } = useTheme();
  const group = useRadioButtonGroup();

  // Определяем итоговые параметры с учетом приоритета: проп кнопки -> проп группы -> значение по умолчанию
  const isChecked = group ? group.value === value : checked;
  const isDisabled = disabled ?? group?.disabled ?? false;
  const resolvedSize = size ?? group?.size ?? 22;
  const resolvedLabelPosition = labelPosition ?? group?.labelPosition ?? 'right';

  const activeColor =
    color ?? group?.color ?? theme.colors.radioButton.checkedColor;
  const inactiveColor =
    uncheckedColor ?? group?.uncheckedColor ?? theme.colors.radioButton.uncheckedColor;
  const disabledColor = theme.colors.radioButton.disabledColor;

  // Текущий цвет кольца и точки
  const ringColor = isDisabled
    ? disabledColor
    : isChecked
      ? activeColor
      : inactiveColor;

  // Анимация масштаба внутренней точки (0 -> 1)
  const scaleAnim = useRef(new Animated.Value(isChecked ? 1 : 0)).current;

  useEffect(() => {
    if (!animated) {
      scaleAnim.setValue(isChecked ? 1 : 0);
      return;
    }

    Animated.spring(scaleAnim, {
      toValue: isChecked ? 1 : 0,
      useNativeDriver: true,
      speed: 24,
      bounciness: 6,
    }).start();
  }, [isChecked, animated, scaleAnim]);

  // Обработчик нажатия
  const handlePress = () => {
    if (isDisabled) return;
    group?.onValueChange(value);
    onPress?.(value);
  };

  // Размер внутренней точки (~50% от внешнего диаметра)
  const dotSize = Math.round(resolvedSize * 0.5);

  // Рендер подписи (строка или кастомный компонент)
  const renderLabel = () => {
    if (!label) return null;

    if (typeof label === 'string') {
      return (
        <Text
          style={[
            styles.label,
            resolvedLabelPosition === 'left' ? styles.labelLeft : styles.labelRight,
            {
              color: isDisabled
                ? disabledColor
                : theme.colors.radioButton.labelColor,
            },
            labelStyle,
            isDisabled && disabledLabelStyle,
          ]}
        >
          {label}
        </Text>
      );
    }

    return (
      <View
        style={
          resolvedLabelPosition === 'left' ? styles.labelLeft : styles.labelRight
        }
      >
        {label}
      </View>
    );
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={isDisabled}
      accessibilityRole="radio"
      accessibilityState={{ checked: isChecked, disabled: isDisabled }}
      style={({ pressed }) => [
        styles.container,
        containerStyle,
        isDisabled && styles.disabled,
        !isDisabled && pressed && styles.pressed,
      ]}
    >
      {/* Подпись слева, если labelPosition="left" */}
      {resolvedLabelPosition === 'left' && renderLabel()}

      {/* Внешнее кольцо радиокнопки */}
      <View
        style={[
          styles.outerCircle,
          {
            width: resolvedSize,
            height: resolvedSize,
            borderRadius: resolvedSize / 2,
            borderWidth,
            borderColor: ringColor,
          },
        ]}
      >
        {/* Внутренняя анимированная точка */}
        <Animated.View
          style={{
            width: dotSize,
            height: dotSize,
            borderRadius: dotSize / 2,
            backgroundColor: isDisabled ? disabledColor : activeColor,
            opacity: scaleAnim,
            transform: [{ scale: scaleAnim }],
          }}
        />
      </View>

      {/* Подпись справа (по умолчанию) */}
      {resolvedLabelPosition === 'right' && renderLabel()}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  outerCircle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
  },
  labelRight: {
    marginLeft: 10,
  },
  labelLeft: {
    marginRight: 10,
  },
  pressed: {
    opacity: 0.7,
  },
  disabled: {
    opacity: 0.5,
  },
});
