import React, { memo, ReactNode } from "react";
import {
  Modal,
  View,
  Text,
  Pressable,
  ViewStyle,
  TextStyle,
  StyleProp,
  StyleSheet,
} from "react-native";
import Button from "./Button";
import { useTheme } from "../theme/chlibTheme";

/**
 * Пропсы компонента модального окна ChModal.
 */
export interface ModalDialogProps {
  /**
   * Управляет видимостью модального окна.
   */
  visible: boolean;

  /**
   * Тип анимации появления модального окна.
   * @default 'slide'
   */
  animationType?: "none" | "slide" | "fade";

  /**
   * Цвет полупрозрачного затемнения позади модального окна.
   * Передайте `'transparent'`, чтобы убрать затемнение.
   * @default 'rgba(0, 0, 0, 0.5)'
   */
  backdropColor?: string;

  /**
   * Закрывать ли модальное окно при нажатии на затемнённый фон снаружи
   * (вызывает `onCancel` или `onIgnore`).
   * @default false
   */
  closeOnBackdropPress?: boolean;

  /**
   * Заголовок модального окна.
   */
  title?: string;

  /**
   * Текст сообщения внутри модального окна.
   */
  message?: string;

  /**
   * Стили контейнера (карточки) модального окна.
   */
  modalStyle?: StyleProp<ViewStyle>;

  /**
   * Стили заголовка.
   */
  titleStyle?: StyleProp<TextStyle>;

  /**
   * Стили текста сообщения.
   */
  messageStyle?: StyleProp<TextStyle>;

  /**
   * Текст кнопки подтверждения (`onConfirm`).
   * @default 'Да'
   */
  confirmText?: string;

  /**
   * Текст кнопки отмены (`onCancel`).
   * @default 'Отменить'
   */
  cancelText?: string;

  /**
   * Текст кнопки отказа (`onNo`).
   * @default 'Нет'
   */
  noText?: string;

  /**
   * Общие стили текста на кнопках действий.
   */
  textButtonStyle?: StyleProp<TextStyle>;

  /**
   * Стили кнопки подтверждения.
   */
  buttonStyleConfirm?: StyleProp<ViewStyle>;

  /**
   * Стили кнопки отказа (`onNo`).
   */
  buttonStyleNo?: StyleProp<ViewStyle>;

  /**
   * Стили кнопки отмены (`onCancel`).
   */
  buttonStyleCancel?: StyleProp<ViewStyle>;

  /**
   * Стили круглой кнопки закрытия в углу (`onIgnore`).
   */
  buttonStyleIgnore?: StyleProp<ViewStyle>;

  /**
   * Цвет иконок на кнопках действий (по умолчанию `theme.colors.button.textColor`).
   */
  iconColor?: string;

  /**
   * Имя иконки кнопки подтверждения.
   * @default 'check-all'
   */
  iconConfirm?: string;

  /**
   * Алиас для `iconConfirm` (сохранен для обратной совместимости).
   */
  iconCoonfirm?: string;

  /**
   * Имя иконки кнопки отказа (`onNo`).
   * @default 'close-thick'
   */
  iconNo?: string;

  /**
   * Имя иконки кнопки отмены (`onCancel`).
   * @default 'cancel'
   */
  iconCancel?: string;

  /**
   * Обработчик кнопки подтверждения (при передаче отображается кнопка `confirmText`).
   */
  onConfirm?: () => void;

  /**
   * Обработчик кнопки отказа (при передаче отображается кнопка `noText`).
   */
  onNo?: () => void;

  /**
   * Обработчик кнопки отмены (при передаче отображается кнопка `cancelText` и привязывается к системной кнопке «Назад»).
   */
  onCancel?: () => void;

  /**
   * Обработчик круглой кнопки закрытия `×` в левом верхнем углу окна.
   */
  onIgnore?: () => void;

  /**
   * Произвольное содержимое, отображаемое внутри модального окна под сообщением.
   */
  children?: ReactNode;

  /**
   * Идентификатор для автоматизированного тестирования.
   */
  testID?: string;
}

/**
 * Универсальное модальное окно с поддержкой заголовка, сообщения, произвольного контента (`children`),
 * гибкой панели из 1–3 кнопок (`onConfirm`, `onCancel`, `onNo`), кнопки закрытия `×` (`onIgnore`),
 * затемнённого фона и автоматической адаптацией к светлой/тёмной теме.
 */
function ModalDialog({
  visible,
  animationType = "slide",
  backdropColor = "rgba(0, 0, 0, 0.5)",
  closeOnBackdropPress = false,
  modalStyle,
  title,
  message,
  titleStyle,
  messageStyle,
  confirmText = "Да",
  cancelText = "Отменить",
  noText = "Нет",
  textButtonStyle,
  buttonStyleConfirm,
  buttonStyleNo,
  buttonStyleCancel,
  buttonStyleIgnore,
  iconColor,
  iconConfirm,
  iconCoonfirm,
  iconNo,
  iconCancel,
  onConfirm,
  onNo,
  onCancel,
  onIgnore,
  children,
  testID,
}: ModalDialogProps) {
  const { theme } = useTheme();

  const buttonCount = [onConfirm, onCancel, onNo].filter(Boolean).length;
  const isStackedList = buttonCount >= 3;
  const isParallelList = buttonCount === 2;

  const resolvedIconConfirm = iconConfirm ?? iconCoonfirm ?? "check-all";
  const resolvedIconColor = iconColor || theme.colors.button.textColor;
  const dismissHandler = onCancel || onIgnore;

  return (
    <Modal
      transparent
      visible={visible}
      animationType={animationType}
      onRequestClose={dismissHandler}
    >
      <View style={[styles.overlay, { backgroundColor: backdropColor }]}>
        {/* Невидимая область фона для закрытия по тапу снаружи */}
        {closeOnBackdropPress && dismissHandler ? (
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={dismissHandler}
            accessibilityLabel="Закрыть модальное окно"
          />
        ) : null}

        <View
          testID={testID}
          style={[
            styles.defaultModalStyle,
            {
              backgroundColor: theme.colors.modal.background,
              borderColor: theme.colors.modal.border,
            },
            modalStyle,
          ]}
        >
          {/* Круглая кнопка закрытия (×) в углу */}
          {onIgnore ? (
            <Pressable
              onPress={onIgnore}
              accessibilityRole="button"
              accessibilityLabel="Закрыть"
              style={({ pressed }) => [
                styles.ignoreButton,
                { backgroundColor: theme.colors.modal.button.ignore },
                buttonStyleIgnore,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.ignoreText}>×</Text>
            </Pressable>
          ) : null}

          {/* Заголовок и сообщение */}
          {(title || message) ? (
            <View>
              {title ? (
                <Text
                  style={[
                    styles.title,
                    {
                      color: theme.colors.modal.button.text,
                      marginTop: onIgnore ? 10 : 0,
                    },
                    titleStyle,
                  ]}
                >
                  {title}
                </Text>
              ) : null}
              {message ? (
                <Text
                  style={[
                    styles.message,
                    { color: theme.colors.modal.button.text },
                    messageStyle,
                  ]}
                >
                  {message}
                </Text>
              ) : null}
            </View>
          ) : null}

          {/* Пользовательский контент */}
          {children}

          {/* Панель кнопок (1 — по центру, 2 — в ряд с flex: 1, 3 — вертикально) */}
          {buttonCount > 0 ? (
            <View
              style={[
                styles.buttonsContainer,
                isStackedList && styles.stackedButtons,
              ]}
            >
              {onConfirm ? (
                <Button
                  title={confirmText}
                  buttonStyle={[
                    styles.actionButton,
                    {
                      backgroundColor: theme.colors.modal.button.yes,
                      borderColor: theme.colors.modal.button.yes,
                    },
                    isParallelList && styles.parallelButton,
                    buttonStyleConfirm,
                  ]}
                  textStyle={[
                    styles.buttonText,
                    { color: theme.colors.button.textColor },
                    textButtonStyle,
                  ]}
                  onPress={onConfirm}
                  iconName={resolvedIconConfirm}
                  iconColor={resolvedIconColor}
                  iconFamily="MaterialDesignIcons"
                  iconSize={20}
                />
              ) : null}

              {onCancel ? (
                <Button
                  title={cancelText}
                  buttonStyle={[
                    styles.actionButton,
                    {
                      backgroundColor: theme.colors.modal.button.no,
                      borderColor: theme.colors.modal.button.no,
                    },
                    isParallelList && styles.parallelButton,
                    buttonStyleCancel,
                  ]}
                  textStyle={[
                    styles.buttonText,
                    { color: theme.colors.button.textColor },
                    textButtonStyle,
                  ]}
                  onPress={onCancel}
                  iconFamily="MaterialDesignIcons"
                  iconName={iconCancel || "cancel"}
                  iconColor={resolvedIconColor}
                  iconSize={20}
                />
              ) : null}

              {onNo ? (
                <Button
                  title={noText}
                  buttonStyle={[
                    styles.actionButton,
                    {
                      backgroundColor: theme.colors.modal.button.no,
                      borderColor: theme.colors.modal.button.no,
                    },
                    isParallelList && styles.parallelButton,
                    buttonStyleNo,
                  ]}
                  textStyle={[
                    styles.buttonText,
                    { color: theme.colors.button.textColor },
                    textButtonStyle,
                  ]}
                  onPress={onNo}
                  iconFamily="MaterialDesignIcons"
                  iconName={iconNo || "close-thick"}
                  iconColor={resolvedIconColor}
                  iconSize={20}
                />
              ) : null}
            </View>
          ) : null}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  defaultModalStyle: {
    width: "90%",
    maxWidth: 420,
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    elevation: 6,
    position: "relative",
  },
  ignoreButton: {
    position: "absolute",
    top: -12,
    left: -12,
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 18,
    zIndex: 999,
    elevation: 10,
  },
  ignoreText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    lineHeight: 26,
    includeFontPadding: false,
  },
  buttonsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
    marginTop: 20,
  },
  stackedButtons: {
    flexDirection: "column",
    flexWrap: "nowrap",
    alignItems: "stretch",
    alignSelf: "center",
    width: "80%",
  },
  actionButton: {
    minWidth: 70,
  },
  parallelButton: {
    flex: 1,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  pressed: {
    opacity: 0.7,
  },
  title: {
    fontSize: 20,
    textAlign: "center",
    fontWeight: "bold",
  },
  message: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 10,
    paddingTop: 10,
  },
});

export default memo(ModalDialog);
