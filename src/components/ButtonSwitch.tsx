import React, { memo, useState, useCallback } from "react";
import {
  Pressable,
  Text,
  View,
  ViewStyle,
  TextStyle,
  StyleProp,
  GestureResponderEvent,
  StyleSheet,
} from "react-native";
import Icon, { IconFamilyType } from "./Icon";
import { useTheme } from "../theme/chlibTheme";

/**
 * Пропсы компонента переключателя ButtonSwitch.
 */
export interface ButtonSwitchProps {
  /**
   * Обработчик нажатия. Получает новое состояние переключения (`nextPressed`).
   */
  onPress?: (nextPressed: boolean) => void;

  /**
   * Обработчик долгого нажатия.
   */
  onLongPress?: (event: GestureResponderEvent) => void;

  /**
   * Семейство иконки в выключенном состоянии.
   * Если не указано, используется `iconOnFamily`.
   */
  iconOffFamily?: IconFamilyType;

  /**
   * Имя иконки в выключенном состоянии.
   * Если не указано, используется `nameIconOn`.
   */
  nameIconOff?: string;

  /**
   * Цвет иконки в выключенном состоянии.
   * По умолчанию берется `theme.colors.buttonSwitch.colorIconOff`.
   */
  colorIconOff?: string;

  /**
   * Подпись под иконкой в выключенном состоянии.
   */
  textIconOff?: string;

  /**
   * Стили подписи в выключенном состоянии.
   */
  textOffStyle?: StyleProp<TextStyle>;

  /**
   * Семейство иконки во включённом состоянии.
   */
  iconOnFamily?: IconFamilyType;

  /**
   * Имя иконки во включённом состоянии.
   */
  nameIconOn: string;

  /**
   * Цвет иконки во включённом состоянии.
   * По умолчанию берется `theme.colors.buttonSwitch.colorIconOn`.
   */
  colorIconOn?: string;

  /**
   * Подпись под иконкой во включённом состоянии.
   */
  textIconOn?: string;

  /**
   * Стили подписи во включённом состоянии.
   */
  textOnStyle?: StyleProp<TextStyle>;

  /**
   * Размер иконки в пикселях.
   * @default 40
   */
  sizeIcon?: number;

  /**
   * Контролируемое состояние переключения (передаётся снаружи).
   * Если не указано, компонент управляет состоянием самостоятельно.
   */
  pressed?: boolean;

  /**
   * Начальное состояние для неконтролируемого режима (когда `pressed` не передан).
   * @default false
   */
  defaultPressed?: boolean;

  /**
   * Отключает переключатель и блокирует нажатия.
   * @default false
   */
  disabled?: boolean;

  /**
   * Стили контейнера кнопки (алиас: `style`).
   */
  buttonStyle?: StyleProp<ViewStyle>;

  /**
   * Стили контейнера кнопки (стандартный проп React Native).
   */
  style?: StyleProp<ViewStyle>;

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
 * Кнопка-переключатель на базе иконки с опциональной подписью.
 * Поддерживает контролируемый (`pressed`) и неконтролируемый (`defaultPressed`) режимы,
 * разные иконки/цвета/тексты для состояний вкл/выкл и автоматическую адаптацию к теме.
 */
function ButtonSwitch({
  onPress,
  onLongPress,
  iconOffFamily,
  nameIconOff,
  colorIconOff,
  textIconOff = "",
  textOffStyle,
  iconOnFamily,
  nameIconOn,
  colorIconOn,
  textIconOn = "",
  textOnStyle,
  sizeIcon = 40,
  pressed: pressedProp,
  defaultPressed = false,
  disabled = false,
  buttonStyle,
  style,
  accessibilityLabel,
  testID,
}: ButtonSwitchProps) {
  const { theme } = useTheme();
  const resolvedColorOff =
    colorIconOff ?? theme.colors.buttonSwitch.colorIconOff;
  const resolvedColorOn = colorIconOn ?? theme.colors.buttonSwitch.colorIconOn;

  // Локальное состояние используется только в неконтролируемом режиме (когда pressed не передан)
  const [internalPressed, setInternalPressed] =
    useState<boolean>(defaultPressed);

  // Итоговое состояние переключения
  const isPressed = pressedProp ?? internalPressed;

  const handlePress = useCallback(() => {
    if (disabled) return;

    const nextPressed = !isPressed;
    if (pressedProp === undefined) {
      setInternalPressed(nextPressed);
    }
    onPress?.(nextPressed);
  }, [disabled, isPressed, onPress, pressedProp]);

  const currentLabel = isPressed ? textIconOn : textIconOff || textIconOn;

  return (
    <Pressable
      testID={testID}
      onPress={handlePress}
      onLongPress={disabled ? undefined : onLongPress}
      disabled={disabled}
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel ?? (currentLabel || nameIconOn)}
      accessibilityState={{ checked: isPressed, disabled }}
      style={({ pressed }) => [
        styles.button,
        buttonStyle,
        style,
        disabled && styles.disabled,
        !disabled && pressed && styles.pressed,
      ]}
    >
      <View style={styles.content}>
        <Icon
          family={isPressed ? iconOnFamily : iconOffFamily || iconOnFamily}
          name={isPressed ? nameIconOn : nameIconOff || nameIconOn}
          size={sizeIcon}
          color={
            disabled
              ? theme.colors.button.iconDisabledColor
              : isPressed
                ? resolvedColorOn
                : resolvedColorOff
          }
        />
        {(textIconOff || textIconOn) ? (
          <Text
            style={[
              styles.text,
              {
                color: disabled
                  ? theme.colors.button.disabledTextColor
                  : theme.colors.text,
              },
              isPressed ? textOnStyle : textOffStyle,
            ]}
          >
            {currentLabel}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    padding: 4,
    borderRadius: 8,
  },
  pressed: {
    opacity: 0.7,
  },
  disabled: {
    opacity: 0.5,
  },
  content: {
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 12,
    marginTop: -3,
  },
});

export default memo(ButtonSwitch);
