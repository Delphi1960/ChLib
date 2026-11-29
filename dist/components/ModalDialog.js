import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo } from "react";
import { Modal, View, Text, Pressable, StyleSheet, } from "react-native";
import Button from "./Button";
import { useTheme } from "../theme/chlibTheme";
/**
 * Универсальное модальное окно с поддержкой заголовка, сообщения, произвольного контента (`children`),
 * гибкой панели из 1–3 кнопок (`onConfirm`, `onCancel`, `onNo`), кнопки закрытия `×` (`onIgnore`),
 * затемнённого фона и автоматической адаптацией к светлой/тёмной теме.
 */
function ModalDialog({ visible, animationType = "slide", backdropColor = "rgba(0, 0, 0, 0.5)", closeOnBackdropPress = false, modalStyle, title, message, titleStyle, messageStyle, confirmText = "Да", cancelText = "Отменить", noText = "Нет", textButtonStyle, buttonStyleConfirm, buttonStyleNo, buttonStyleCancel, buttonStyleIgnore, iconColor, iconConfirm, iconCoonfirm, iconNo, iconCancel, onConfirm, onNo, onCancel, onIgnore, children, testID, }) {
    const { theme } = useTheme();
    const buttonCount = [onConfirm, onCancel, onNo].filter(Boolean).length;
    const isStackedList = buttonCount >= 3;
    const isParallelList = buttonCount === 2;
    const resolvedIconConfirm = iconConfirm ?? iconCoonfirm ?? "check-all";
    const resolvedIconColor = iconColor || theme.colors.button.textColor;
    const dismissHandler = onCancel || onIgnore;
    return (_jsx(Modal, { transparent: true, visible: visible, animationType: animationType, onRequestClose: dismissHandler, children: _jsxs(View, { style: [styles.overlay, { backgroundColor: backdropColor }], children: [closeOnBackdropPress && dismissHandler ? (_jsx(Pressable, { style: StyleSheet.absoluteFill, onPress: dismissHandler, accessibilityLabel: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043C\u043E\u0434\u0430\u043B\u044C\u043D\u043E\u0435 \u043E\u043A\u043D\u043E" })) : null, _jsxs(View, { testID: testID, style: [
                        styles.defaultModalStyle,
                        {
                            backgroundColor: theme.colors.modal.background,
                            borderColor: theme.colors.modal.border,
                        },
                        modalStyle,
                    ], children: [onIgnore ? (_jsx(Pressable, { onPress: onIgnore, accessibilityRole: "button", accessibilityLabel: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C", style: ({ pressed }) => [
                                styles.ignoreButton,
                                { backgroundColor: theme.colors.modal.button.ignore },
                                buttonStyleIgnore,
                                pressed && styles.pressed,
                            ], children: _jsx(Text, { style: styles.ignoreText, children: "\u00D7" }) })) : null, (title || message) ? (_jsxs(View, { children: [title ? (_jsx(Text, { style: [
                                        styles.title,
                                        {
                                            color: theme.colors.modal.button.text,
                                            marginTop: onIgnore ? 10 : 0,
                                        },
                                        titleStyle,
                                    ], children: title })) : null, message ? (_jsx(Text, { style: [
                                        styles.message,
                                        { color: theme.colors.modal.button.text },
                                        messageStyle,
                                    ], children: message })) : null] })) : null, children, buttonCount > 0 ? (_jsxs(View, { style: [
                                styles.buttonsContainer,
                                isStackedList && styles.stackedButtons,
                            ], children: [onConfirm ? (_jsx(Button, { title: confirmText, buttonStyle: [
                                        styles.actionButton,
                                        {
                                            backgroundColor: theme.colors.modal.button.yes,
                                            borderColor: theme.colors.modal.button.yes,
                                        },
                                        isParallelList && styles.parallelButton,
                                        buttonStyleConfirm,
                                    ], textStyle: [
                                        styles.buttonText,
                                        { color: theme.colors.button.textColor },
                                        textButtonStyle,
                                    ], onPress: onConfirm, iconName: resolvedIconConfirm, iconColor: resolvedIconColor, iconFamily: "MaterialDesignIcons", iconSize: 20 })) : null, onCancel ? (_jsx(Button, { title: cancelText, buttonStyle: [
                                        styles.actionButton,
                                        {
                                            backgroundColor: theme.colors.modal.button.no,
                                            borderColor: theme.colors.modal.button.no,
                                        },
                                        isParallelList && styles.parallelButton,
                                        buttonStyleCancel,
                                    ], textStyle: [
                                        styles.buttonText,
                                        { color: theme.colors.button.textColor },
                                        textButtonStyle,
                                    ], onPress: onCancel, iconFamily: "MaterialDesignIcons", iconName: iconCancel || "cancel", iconColor: resolvedIconColor, iconSize: 20 })) : null, onNo ? (_jsx(Button, { title: noText, buttonStyle: [
                                        styles.actionButton,
                                        {
                                            backgroundColor: theme.colors.modal.button.no,
                                            borderColor: theme.colors.modal.button.no,
                                        },
                                        isParallelList && styles.parallelButton,
                                        buttonStyleNo,
                                    ], textStyle: [
                                        styles.buttonText,
                                        { color: theme.colors.button.textColor },
                                        textButtonStyle,
                                    ], onPress: onNo, iconFamily: "MaterialDesignIcons", iconName: iconNo || "close-thick", iconColor: resolvedIconColor, iconSize: 20 })) : null] })) : null] })] }) }));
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
