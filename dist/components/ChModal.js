import React from "react";
import { Modal, View, Text, Pressable, StyleSheet, Dimensions, } from "react-native";
import Button from "./Button";
import { useTheme } from "../theme/chlibTheme";
const { width } = Dimensions.get("window");
export default function ChModal({ visible, modalStyle, title, message, titleStyle, messageStyle, confirmText = "Да", cancelText = "Отменить", noText = "Нет", ignoreText = "Игнорировать", textStyle, buttonStyleConfirm, buttonStyleNo, buttonStyleCancel, buttonStyleIgnore, iconColor, iconCoonfirm, iconNo, iconCancel, iconIgnore, onConfirm, onNo, onCancel, onIgnore, children, }) {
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
            top: 10,
            left: 10,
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
            fontSize: 38,
            fontWeight: "bold",
            color: "red",
            lineHeight: 20,
        },
        buttonsContainer: {
            flexDirection: "row",
            justifyContent: "space-around",
            marginTop: 16,
        },
        buttonText: {
            color: theme.colors.modal.button.text,
            fontSize: 16,
            fontWeight: "bold",
        },
        pressed: {
            opacity: 0.7,
        },
        title: {
            fontSize: 20,
            textAlign: "center",
            color: theme.colors.modal.button.text,
        },
        message: {
            fontSize: 16,
            textAlign: "center",
            marginBottom: 20,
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
    return (React.createElement(Modal, { transparent: true, visible: visible, animationType: "slide", onRequestClose: onCancel },
        React.createElement(View, { style: styles.overlay },
            React.createElement(View, { style: [styles.defaultModalStyle, modalStyle].filter(Boolean) },
                onIgnore && (React.createElement(Pressable, { onPress: onIgnore, style: ({ pressed }) => [styles.ignoreButton, pressed && styles.pressed] },
                    React.createElement(Text, { style: styles.ignoreText }, "\u00D7"))),
                (title || message) && (React.createElement(View, null,
                    title && React.createElement(Text, { style: [styles.title, titleStyle] }, title),
                    message && React.createElement(Text, { style: [styles.message, messageStyle] }, message))),
                children,
                (onConfirm || onCancel) && (React.createElement(View, { style: styles.buttonsContainer },
                    onConfirm && (React.createElement(Button, { title: confirmText, buttonStyle: [styles.buttonStyleConfirm, buttonStyleConfirm !== null && buttonStyleConfirm !== void 0 ? buttonStyleConfirm : {}], textStyle: [styles.buttonText, textStyle !== null && textStyle !== void 0 ? textStyle : {}], onPress: handleConfirm, iconName: iconCoonfirm || "check-all", iconColor: iconColor, iconFamily: "MaterialDesignIcons", iconSize: 20 })),
                    onCancel && (React.createElement(Button, { title: cancelText, buttonStyle: [styles.buttonStyleCancel, buttonStyleCancel !== null && buttonStyleCancel !== void 0 ? buttonStyleCancel : {}], textStyle: [styles.buttonText, textStyle !== null && textStyle !== void 0 ? textStyle : {}], onPress: handleCancel, iconFamily: "MaterialDesignIcons", iconName: iconCancel || "cancel", iconColor: iconColor, iconSize: 20 })),
                    onNo && (React.createElement(Button, { title: noText, buttonStyle: [styles.buttonStyleNo, buttonStyleNo !== null && buttonStyleNo !== void 0 ? buttonStyleNo : {}], textStyle: [styles.buttonText, textStyle !== null && textStyle !== void 0 ? textStyle : {}], onPress: handleNo, iconFamily: "MaterialDesignIcons", iconName: iconNo || "close-thick", iconColor: iconColor, iconSize: 20 })),
                    onIgnore && (React.createElement(Button, { title: noText, buttonStyle: [styles.buttonStyleIgnore, buttonStyleIgnore !== null && buttonStyleIgnore !== void 0 ? buttonStyleIgnore : {}], textStyle: [styles.buttonText, textStyle !== null && textStyle !== void 0 ? textStyle : {}], onPress: handleNo, iconFamily: "MaterialDesignIcons", iconName: iconNo || "close-thick", iconColor: iconColor, iconSize: 20 }))))))));
}
