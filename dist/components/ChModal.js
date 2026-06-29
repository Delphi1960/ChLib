import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Modal, View, Text, Pressable, StyleSheet, Dimensions, } from "react-native";
import Button from "./Button";
import { useTheme } from "../theme/chlibTheme";
const { width } = Dimensions.get("window");
export default function ChModal({ visible, modalStyle, title, message, titleStyle, messageStyle, confirmText = "Да", cancelText = "Отменить", noText = "Нет", ignoreText = "Игнорировать", textButtonStyle, buttonStyleConfirm, buttonStyleNo, buttonStyleCancel, buttonStyleIgnore, iconColor, iconCoonfirm, iconNo, iconCancel, iconIgnore, onConfirm, onNo, onCancel, onIgnore, children, }) {
    const { theme } = useTheme();
    const styles = StyleSheet.create({
        overlay: {
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
        },
        defaultModalStyle: {
            width: width * 0.8,
            backgroundColor: theme.colors.modal.background,
            borderRadius: 16,
            borderColor: theme.colors.modal.border,
            borderWidth: 2,
            padding: 20,
            elevation: 5,
            position: "relative",
        },
        ignoreButton: {
            position: "absolute",
            top: -10,
            left: -10,
            width: 40,
            height: 40,
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 20,
            backgroundColor: theme.colors.modal.button.ignore,
            zIndex: 999,
            elevation: 10,
        },
        ignoreText: {
            fontSize: 32,
            fontWeight: "bold",
            color: "red",
            lineHeight: 32,
        },
        buttonsContainer: {
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 10,
            marginTop: 20,
        },
        buttonText: {
            color: theme.colors.button.textColor,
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
            color: theme.colors.modal.button.text,
            marginTop: onIgnore ? 10 : 0,
        },
        message: {
            fontSize: 16,
            textAlign: "center",
            marginBottom: 10,
            paddingTop: 10,
            color: theme.colors.modal.button.text,
        },
        buttonStyleConfirm: {
            minWidth: 70,
            backgroundColor: theme.colors.modal.button.yes,
        },
        buttonStyleNo: {
            minWidth: 70,
            backgroundColor: theme.colors.modal.button.no,
        },
        buttonStyleCancel: {
            minWidth: 70,
            backgroundColor: theme.colors.modal.button.no,
        },
        buttonStyleIgnore: {
            minWidth: 70,
            backgroundColor: theme.colors.modal.button.no,
        },
    });
    // Обертка для onConfirm
    const handleConfirm = (event) => {
        if (onConfirm)
            onConfirm();
    };
    // Обертка для onNo
    const handleNo = (event) => {
        if (onNo)
            onNo();
    };
    // Обертка для onCancel
    const handleCancel = (event) => {
        if (onCancel)
            onCancel();
    };
    // Обертка для onIgnore
    const handleIgnore = (event) => {
        if (onIgnore)
            onIgnore();
    };
    const buttonCount = [onConfirm, onCancel, onNo].filter(Boolean).length;
    const isStackedList = buttonCount >= 3;
    const isParallelList = buttonCount === 2; // Настоящее условие для flex: 1
    return (_jsx(Modal, { transparent: true, visible: visible, animationType: "slide", onRequestClose: onCancel, children: _jsx(View, { style: styles.overlay, children: _jsxs(View, { style: [styles.defaultModalStyle, modalStyle].filter(Boolean), children: [onIgnore && (_jsx(Pressable, { onPress: onIgnore, style: ({ pressed }) => [
                            styles.ignoreButton,
                            buttonStyleIgnore,
                            pressed && styles.pressed,
                        ], children: _jsx(Text, { style: styles.ignoreText, children: "\u00D7" }) })), (title || message) && (_jsxs(View, { children: [title && _jsx(Text, { style: [styles.title, titleStyle], children: title }), message && (_jsx(Text, { style: [styles.message, messageStyle], children: message }))] })), children, buttonCount > 0 && (_jsxs(View, { style: [
                            styles.buttonsContainer,
                            isStackedList && {
                                flexDirection: "column",
                                alignItems: "stretch",
                            },
                        ], children: [onConfirm && (_jsx(Button, { title: confirmText, buttonStyle: [
                                    styles.buttonStyleConfirm,
                                    buttonStyleConfirm,
                                    isParallelList ? { flex: 1 } : {}, // Изменено здесь
                                ], textStyle: [styles.buttonText, textButtonStyle], onPress: handleConfirm, iconName: iconCoonfirm || "check-all", iconColor: iconColor || theme.colors.button.textColor, iconFamily: "MaterialDesignIcons", iconSize: 20 })), onCancel && (_jsx(Button, { title: cancelText, buttonStyle: [
                                    styles.buttonStyleCancel,
                                    isParallelList ? { flex: 1 } : {}, // Изменено здесь
                                    buttonStyleCancel ?? {},
                                ], textStyle: [styles.buttonText, textButtonStyle ?? {}], onPress: handleCancel, iconFamily: "MaterialDesignIcons", iconName: iconCancel || "cancel", iconColor: iconColor || theme.colors.button.textColor, iconSize: 20 })), onNo && (_jsx(Button, { title: noText, buttonStyle: [
                                    styles.buttonStyleNo,
                                    isParallelList ? { flex: 1 } : {}, // Изменено здесь
                                    buttonStyleNo ?? {},
                                ], textStyle: [styles.buttonText, textButtonStyle ?? {}], onPress: handleNo, iconFamily: "MaterialDesignIcons", iconName: iconNo || "close-thick", iconColor: iconColor || theme.colors.button.textColor, iconSize: 20 }))] }))] }) }) }));
}
