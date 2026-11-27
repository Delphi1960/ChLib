import React, { memo, ReactNode } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
  GestureResponderEvent,
} from "react-native";
import Icon from "./Icon";
import { useTheme } from "../theme/chlibTheme";

/**
 * Пропсы компонента CheckBox.
 */
export interface CheckBoxProps {
  /**
   * Текущее состояние выбора (`true` — отмечен, `false` — снят).
   */
  checked: boolean;

  /**
   * Обработчик нажатия на чекбокс.
   */
  onPress?: (event: GestureResponderEvent) => void;

  /**
   * Подпись рядом с чекбоксом (строка или кастомный ReactNode).
   */
  label?: ReactNode;

  /**
   * Расположение подписи относительно иконки: слева или справа.
   * @default 'right'
   */
  labelPosition?: "left" | "right";

  /**
   * Тип отображения иконки по умолчанию:
   * - `'checkbox'` — квадратный чекбокс
   * - `'radio'` — круглая радиокнопка
   * @default 'checkbox'
   */
  type?: "radio" | "checkbox";

  /**
   * Имя иконки в выбранном состоянии.
   * По умолчанию `'checkbox-marked'` (или `'radiobox-marked'` при `type="radio"`).
   */
  checkedIconName?: string;

  /**
   * Имя иконки в невыбранном состоянии.
   * По умолчанию `'checkbox-blank-outline'` (или `'radiobox-blank'` при `type="radio"`).
   */
  uncheckedIconName?: string;

  /**
   * Семейство векторных иконок.
   * @default 'MaterialDesignIcons'
   */
  iconFamily?: string;

  /**
   * Размер иконки в пикселях.
   * @default 24
   */
  iconSize?: number;

  /**
   * Цвет иконки (перекрывает цвет из темы; если задан `uncheckedColor`,
   * применяется только для выбранного состояния).
   */
  iconColor?: string;

  /**
   * Цвет иконки в невыбранном состоянии (перекрывает `theme.colors.checkbox.uncheckedColor`).
   */
  uncheckedColor?: string;

  /**
   * Отключает чекбокс и блокирует нажатия.
   * @default false
   */
  disabled?: boolean;

  /**
   * Стили внешнего контейнера (алиас: `style`).
   */
  containerStyle?: StyleProp<ViewStyle>;

  /**
   * Стили внешнего контейнера (стандартный проп React Native).
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Стили обёртки вокруг иконки.
   */
  boxStyle?: StyleProp<ViewStyle>;

  /**
   * Стили текста подписи (если `label` передан строкой).
   */
  labelStyle?: StyleProp<TextStyle>;

  /**
   * Стили контейнера в отключённом состоянии.
   */
  styleDisabled?: StyleProp<ViewStyle>;

  /**
   * Стили текста подписи в отключённом состоянии.
   */
  disabledLabelStyle?: StyleProp<TextStyle>;

  /**
   * Описание для скринридеров (TalkBack / VoiceOver).
   */
  accessibilityLabel?: string;

  /**
   * Идентификатор для автоматизированного тестирования.
   */
  testID?: string;
}

/**
 * Компонент флажка (CheckBox) с поддержкой кастомных иконок, режима `radio`,
 * расположения подписи (`left` / `right`) и автоматической адаптацией к теме.
 */
function CheckBox({
  checked,
  onPress,
  label,
  labelPosition = "right",
  containerStyle,
  style,
  type = "checkbox",
  boxStyle,
  labelStyle,
  checkedIconName = type === "radio" ? "radiobox-marked" : "checkbox-marked",
  uncheckedIconName = type === "radio"
    ? "radiobox-blank"
    : "checkbox-blank-outline",
  iconFamily = "MaterialDesignIcons",
  iconSize = 24,
  iconColor,
  uncheckedColor,
  disabled = false,
  styleDisabled,
  disabledLabelStyle,
  accessibilityLabel,
  testID,
}: CheckBoxProps) {
  const { theme } = useTheme();

  const handlePress = (event: GestureResponderEvent) => {
    if (!disabled) {
      onPress?.(event);
    }
  };

  const currentIconName = checked ? checkedIconName : uncheckedIconName;
  const currentIconColor = disabled
    ? theme.colors.checkbox.disabledColor
    : checked
      ? iconColor || theme.colors.checkbox.checkedColor
      : uncheckedColor || iconColor || theme.colors.checkbox.uncheckedColor;

  // Рендер подписи (строка или кастомный ReactNode)
  const renderLabel = () => {
    if (!label) return null;

    if (typeof label === "string") {
      return (
        <Text
          style={[
            styles.label,
            labelPosition === "left" ? styles.labelLeft : styles.labelRight,
            {
              color: disabled
                ? theme.colors.checkbox.disabledColor
                : theme.colors.checkbox.labelColor,
            },
            labelStyle,
            disabled && disabledLabelStyle,
          ]}
        >
          {label}
        </Text>
      );
    }

    return (
      <View
        style={
          labelPosition === "left" ? styles.labelLeft : styles.labelRight
        }
      >
        {label}
      </View>
    );
  };

  return (
    <Pressable
      testID={testID}
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole={type === "radio" ? "radio" : "checkbox"}
      accessibilityLabel={
        accessibilityLabel ?? (typeof label === "string" ? label : undefined)
      }
      accessibilityState={{ checked, disabled }}
      style={({ pressed }) => [
        styles.container,
        containerStyle,
        style,
        disabled && (styleDisabled || styles.defaultDisabledStyle),
        !disabled && pressed && styles.pressed,
      ]}
    >
      {/* Подпись слева, если labelPosition="left" */}
      {labelPosition === "left" && renderLabel()}

      {/* Иконка чекбокса */}
      <View
        style={[
          styles.box,
          { borderColor: theme.colors.checkbox.borderColor },
          boxStyle,
        ]}
      >
        <Icon
          name={currentIconName}
          family={iconFamily}
          size={iconSize}
          color={currentIconColor}
        />
      </View>

      {/* Подпись справа (по умолчанию) */}
      {labelPosition === "right" && renderLabel()}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    paddingVertical: 6,
  },
  box: {
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    fontSize: 16,
  },
  labelRight: {
    marginLeft: 8,
  },
  labelLeft: {
    marginRight: 8,
  },
  pressed: {
    opacity: 0.7,
  },
  defaultDisabledStyle: {
    opacity: 0.6,
  },
});

export default memo(CheckBox);
