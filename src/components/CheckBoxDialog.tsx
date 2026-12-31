import React, { useEffect, useMemo, useState } from 'react';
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
import CheckBox from './CheckBox';
import type { LinearGradientPoint } from './LinearGradient';
import { useTheme } from '../theme/chlibTheme';

/**
 * Вариант выбора в `CheckBoxDialog`.
 */
export interface CheckBoxDialogOption<T extends string | number = string> {
  /** Основной текст пункта. */
  label: string;

  /** Уникальное значение пункта (строка или число). */
  value: T;

  /** Дополнительное пояснение под основным текстом. */
  description?: string;

  /** Отключает изменение этого пункта. @default false */
  disabled?: boolean;
}

/**
 * Пропсы компонента `CheckBoxDialog` — готового модального диалога множественного выбора.
 */
export interface CheckBoxDialogProps<T extends string | number = string> {
  /** Управляет видимостью диалога. */
  visible: boolean;

  /** Заголовок диалога. */
  title?: string;

  /** Дополнительное пояснение под заголовком. */
  message?: string;

  /** Список вариантов выбора. */
  options: CheckBoxDialogOption<T>[];

  /** Текущий массив выбранных значений. */
  values: T[];

  /** Колбэк подтверждения выбора (возвращает итоговый массив выбранных значений). */
  onConfirm?: (values: T[]) => void;

  /** Колбэк отмены / закрытия диалога (сбрасывает неподтверждённые изменения). */
  onCancel?: () => void;

  /** Показывать строку «Выбрать все» вверху списка. @default false */
  showSelectAll?: boolean;

  /** Текст строки «Выбрать все». @default 'Выбрать все' */
  selectAllText?: string;

  /** Минимальное количество выбранных пунктов (подсказка и защита подтверждения). */
  minSelected?: number;

  /** Максимальное количество выбранных пунктов (блокирует выбор лишних). */
  maxSelected?: number;

  /** Текст кнопки подтверждения. @default 'Готово' */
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

  /** Цвет отмеченного чекбокса (перекрывает тему). */
  checkBoxColor?: string;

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
 * Готовый модальный диалог множественного выбора (`CheckBoxDialog`) на базе `ModalDialog` и `CheckBox`.
 * Сам хранит временный список выбранных элементов до подтверждения, поддерживает «Выбрать все»
 * и ограничения `minSelected` / `maxSelected`.
 */
function CheckBoxDialog<T extends string | number = string>({
  visible,
  title,
  message,
  options,
  values,
  onConfirm,
  onCancel,
  showSelectAll = false,
  selectAllText = 'Выбрать все',
  minSelected,
  maxSelected,
  confirmText = 'Готово',
  cancelText = 'Отмена',
  animationType = 'fade',
  backdropColor,
  closeOnBackdropPress = true,
  maxListHeight = 320,
  showDividers = true,
  checkBoxColor,
  modalStyle,
  backgroundGradient,
  gradientStart,
  gradientEnd,
  titleStyle,
  messageStyle,
  testID,
}: CheckBoxDialogProps<T>) {
  const { theme } = useTheme();
  const [draft, setDraft] = useState<T[]>(values);

  useEffect(() => {
    if (visible) {
      setDraft(values);
    }
  }, [visible, values]);

  const enabledOptions = useMemo(
    () => options.filter((o) => !o.disabled),
    [options],
  );

  const allEnabledSelected = useMemo(
    () =>
      enabledOptions.length > 0 &&
      enabledOptions.every((o) => draft.includes(o.value)),
    [enabledOptions, draft],
  );

  const isLimitReached =
    maxSelected !== undefined && draft.length >= maxSelected;
  const isBelowMin =
    minSelected !== undefined && draft.length < minSelected;

  const toggleOption = (option: CheckBoxDialogOption<T>) => {
    if (option.disabled) return;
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
      setDraft((prev) =>
        prev.filter((v) => options.find((o) => o.value === v)?.disabled),
      );
      return;
    }

    const disabledSelected = draft.filter(
      (v) => options.find((o) => o.value === v)?.disabled,
    );
    const enabledValues = enabledOptions.map((o) => o.value);
    const merged = Array.from(new Set([...disabledSelected, ...enabledValues]));
    setDraft(maxSelected !== undefined ? merged.slice(0, maxSelected) : merged);
  };

  const handleConfirm = () => {
    if (isBelowMin) return;
    onConfirm?.(draft);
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
      onConfirm={onConfirm && !isBelowMin ? handleConfirm : undefined}
      onCancel={onCancel}
      modalStyle={modalStyle}
      backgroundGradient={backgroundGradient}
      gradientStart={gradientStart}
      gradientEnd={gradientEnd}
      titleStyle={titleStyle}
      messageStyle={messageStyle}
      testID={testID}
    >
      <View style={styles.wrapper}>
        {showSelectAll && enabledOptions.length > 0 && (
          <Pressable
            onPress={handleToggleAll}
            style={({ pressed }) => [
              styles.selectAllRow,
              {
                borderBottomColor: theme.colors.divider,
              },
              pressed && styles.rowPressed,
            ]}
          >
            <CheckBox
              checked={allEnabledSelected}
              iconColor={checkBoxColor}
              onPress={handleToggleAll}
            />
            <Text
              style={[
                styles.selectAllLabel,
                { color: theme.colors.primary },
              ]}
            >
              {selectAllText} ({draft.length}/{options.length})
            </Text>
          </Pressable>
        )}

        <ScrollView
          style={[styles.list, { maxHeight: maxListHeight }]}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {options.map((option, idx) => {
            const isChecked = draft.includes(option.value);
            const isDisabled =
              Boolean(option.disabled) || (!isChecked && isLimitReached);
            const isLast = idx === options.length - 1;

            return (
              <Pressable
                key={String(option.value)}
                disabled={isDisabled}
                onPress={() => toggleOption(option)}
                accessibilityRole="checkbox"
                accessibilityState={{
                  checked: isChecked,
                  disabled: isDisabled,
                }}
                style={({ pressed }) => [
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
                ]}
              >
                <CheckBox
                  checked={isChecked}
                  disabled={isDisabled}
                  iconColor={checkBoxColor}
                  onPress={() => toggleOption(option)}
                />
                <View style={styles.textBlock}>
                  <Text
                    style={[
                      styles.label,
                      { color: theme.colors.text },
                      isChecked && styles.labelSelected,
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

        {(minSelected !== undefined || maxSelected !== undefined) && (
          <Text
            style={[
              styles.limitHint,
              {
                color: isBelowMin
                  ? theme.colors.button.error
                  : theme.colors.secondaryText,
              },
            ]}
          >
            {minSelected !== undefined && maxSelected !== undefined
              ? `Выберите от ${minSelected} до ${maxSelected} (выбрано: ${draft.length})`
              : minSelected !== undefined
                ? `Минимум ${minSelected} (выбрано: ${draft.length})`
                : `Максимум ${maxSelected} (выбрано: ${draft.length})`}
          </Text>
        )}
      </View>
    </ModalDialog>
  );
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
