import React, { useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import ModalDialog from './ModalDialog';
import RadioButton from './RadioButton';
import type { LinearGradientPoint } from './LinearGradient';
import { useTheme } from '../theme/chlibTheme';

/**
 * Вариант выбора в `RadioDialog`.
 */
export interface RadioDialogOption<T extends string | number = string> {
  /** Основной текст пункта. */
  label: string;

  /** Уникальное значение пункта (строка или число). */
  value: T;

  /** Дополнительное пояснение под основным текстом. */
  description?: string;

  /** Отключает выбор этого пункта. @default false */
  disabled?: boolean;
}

/**
 * Пропсы компонента `RadioDialog` — готового модального диалога одиночного выбора.
 */
export interface RadioDialogProps<T extends string | number = string> {
  /** Управляет видимостью диалога. */
  visible: boolean;

  /** Заголовок диалога. */
  title?: string;

  /** Дополнительное пояснение под заголовком. */
  message?: string;

  /** Список вариантов выбора. */
  options: RadioDialogOption<T>[];

  /** Текущее выбранное значение. */
  value?: T;

  /**
   * Колбэк подтверждения выбора (возвращает выбранное значение).
   * При `confirmOnSelect={true}` вызывается сразу при нажатии на пункт.
   */
  onConfirm?: (value: T) => void;

  /** Колбэк отмены / закрытия диалога (сбрасывает неподтверждённый выбор). */
  onCancel?: () => void;

  /**
   * Мгновенное подтверждение при нажатии на вариант (без кнопки «Выбрать»).
   * @default false
   */
  confirmOnSelect?: boolean;

  /** Текст кнопки подтверждения. @default 'Выбрать' */
  confirmText?: string;

  /** Текст кнопки отмены. @default 'Отмена' */
  cancelText?: string;

  /** Анимация появления модального окна. @default 'fade' */
  animationType?: 'none' | 'slide' | 'fade';

  /** Цвет затемнения фона. */
  backdropColor?: string;

  /** Закрывать диалог при нажатии на фон снаружи. @default true */
  closeOnBackdropPress?: boolean;

  /** Максимальная высота прокручиваемого списка вариантов. @default 320 */
  maxListHeight?: number;

  /** Показывать тонкие разделители между пунктами. @default true */
  showDividers?: boolean;

  /** Цвет активной радиокнопки (перекрывает тему). */
  radioColor?: string;

  /** Стили карточки модального окна. */
  modalStyle?: StyleProp<ViewStyle>;

  /** Градиентный фон карточки диалога (массив из 2+ цветов). */
  backgroundGradient?: string[];

  /** Начальная точка градиента (`{ x, y }`). @default { x: 0, y: 0 } */
  gradientStart?: LinearGradientPoint;

  /** Конечная точка градиента (`{ x, y }`). @default { x: 0, y: 1 } */
  gradientEnd?: LinearGradientPoint;

  /** Стили заголовка. */
  titleStyle?: StyleProp<TextStyle>;

  /** Стили пояснения. */
  messageStyle?: StyleProp<TextStyle>;

  /** Идентификатор для автоматизированного тестирования. */
  testID?: string;
}

/**
 * Готовый модальный диалог одиночного выбора (`RadioDialog`) на базе `ModalDialog` и `RadioButton`.
 * Сам управляет временным выбором до подтверждения и поддерживает мгновенный выбор (`confirmOnSelect`).
 */
function RadioDialog<T extends string | number = string>({
  visible,
  title,
  message,
  options,
  value,
  onConfirm,
  onCancel,
  confirmOnSelect = false,
  confirmText = 'Выбрать',
  cancelText = 'Отмена',
  animationType = 'fade',
  backdropColor,
  closeOnBackdropPress = true,
  maxListHeight = 320,
  showDividers = true,
  radioColor,
  modalStyle,
  backgroundGradient,
  gradientStart,
  gradientEnd,
  titleStyle,
  messageStyle,
  testID,
}: RadioDialogProps<T>) {
  const { theme } = useTheme();
  const [draft, setDraft] = useState<T | undefined>(value);

  useEffect(() => {
    if (visible) {
      setDraft(value);
    }
  }, [visible, value]);

  const handleSelect = (option: RadioDialogOption<T>) => {
    if (option.disabled) return;
    setDraft(option.value);
    if (confirmOnSelect) {
      onConfirm?.(option.value);
    }
  };

  const handleConfirm = () => {
    if (draft !== undefined) {
      onConfirm?.(draft);
    } else {
      onCancel?.();
    }
  };

  return (
    <ModalDialog
      visible={visible}
      title={title}
      message={message}
      animationType={animationType}
      backdropColor={backdropColor}
      closeOnBackdropPress={closeOnBackdropPress}
      confirmText={confirmText}
      cancelText={cancelText}
      onConfirm={!confirmOnSelect && onConfirm ? handleConfirm : undefined}
      onCancel={onCancel}
      modalStyle={modalStyle}
      backgroundGradient={backgroundGradient}
      gradientStart={gradientStart}
      gradientEnd={gradientEnd}
      titleStyle={titleStyle}
      messageStyle={messageStyle}
      testID={testID}
    >
      <ScrollView
        style={[styles.list, { maxHeight: maxListHeight }]}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {options.map((option, idx) => {
          const isSelected = draft === option.value;
          const isLast = idx === options.length - 1;

          return (
            <Pressable
              key={String(option.value)}
              disabled={option.disabled}
              onPress={() => handleSelect(option)}
              accessibilityRole="radio"
              accessibilityState={{
                checked: isSelected,
                disabled: Boolean(option.disabled),
              }}
              style={({ pressed }) => [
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
              ]}
            >
              <RadioButton
                value={option.value}
                checked={isSelected}
                disabled={option.disabled}
                color={radioColor}
                onPress={() => handleSelect(option)}
              />
              <View style={styles.textBlock}>
                <Text
                  style={[
                    styles.label,
                    { color: theme.colors.text },
                    isSelected && styles.labelSelected,
                  ]}
                >
                  {option.label}
                </Text>
                {option.description ? (
                  <Text
                    style={[
                      styles.description,
                      { color: theme.colors.secondaryText },
                    ]}
                  >
                    {option.description}
                  </Text>
                ) : null}
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </ModalDialog>
  );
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
