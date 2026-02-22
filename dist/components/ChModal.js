"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ChModal;
const tslib_1 = require("tslib");
const jsx_runtime_1 = require("react/jsx-runtime");
const react_native_1 = require("react-native");
const Button_1 = tslib_1.__importDefault(require("./Button"));
const chlibTheme_1 = require("../theme/chlibTheme");
const { width } = react_native_1.Dimensions.get("window");
function ChModal({ visible, modalStyle, title, message, titleStyle, messageStyle, confirmText = "Да", cancelText = "Отменить", noText = "Нет", ignoreText = "Игнорировать", textButtonStyle, buttonStyleConfirm, buttonStyleNo, buttonStyleCancel, buttonStyleIgnore, iconColor, iconCoonfirm, iconNo, iconCancel, iconIgnore, onConfirm, onNo, onCancel, onIgnore, children, }) {
    const { theme } = (0, chlibTheme_1.useTheme)();
    const styles = react_native_1.StyleSheet.create({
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
    return ((0, jsx_runtime_1.jsx)(react_native_1.Modal, { transparent: true, visible: visible, animationType: "slide", onRequestClose: onCancel, children: (0, jsx_runtime_1.jsx)(react_native_1.View, { style: styles.overlay, children: (0, jsx_runtime_1.jsxs)(react_native_1.View, { style: [styles.defaultModalStyle, modalStyle].filter(Boolean), children: [onIgnore && ((0, jsx_runtime_1.jsx)(react_native_1.Pressable, { onPress: onIgnore, style: ({ pressed }) => [styles.ignoreButton, pressed && styles.pressed], children: (0, jsx_runtime_1.jsx)(react_native_1.Text, { style: styles.ignoreText, children: "\u00D7" }) })), (title || message) && ((0, jsx_runtime_1.jsxs)(react_native_1.View, { children: [title && (0, jsx_runtime_1.jsx)(react_native_1.Text, { style: [styles.title, titleStyle], children: title }), message && (0, jsx_runtime_1.jsx)(react_native_1.Text, { style: [styles.message, messageStyle], children: message })] })), children, buttonCount > 0 && ((0, jsx_runtime_1.jsxs)(react_native_1.View, { style: [styles.buttonsContainer, isStackedList && { flexDirection: "column", alignItems: "stretch" }], children: [onConfirm && ((0, jsx_runtime_1.jsx)(Button_1.default, { title: confirmText, buttonStyle: [styles.buttonStyleConfirm, isStackedList ? {} : { flex: 1 }, buttonStyleConfirm ?? {}], textStyle: [styles.buttonText, textButtonStyle ?? {}], onPress: handleConfirm, iconName: iconCoonfirm || "check-all", iconColor: iconColor, iconFamily: "MaterialDesignIcons", iconSize: 20 })), onCancel && ((0, jsx_runtime_1.jsx)(Button_1.default, { title: cancelText, buttonStyle: [styles.buttonStyleCancel, isStackedList ? {} : { flex: 1 }, buttonStyleCancel ?? {}], textStyle: [styles.buttonText, textButtonStyle ?? {}], onPress: handleCancel, iconFamily: "MaterialDesignIcons", iconName: iconCancel || "cancel", iconColor: iconColor, iconSize: 20 })), onNo && ((0, jsx_runtime_1.jsx)(Button_1.default, { title: noText, buttonStyle: [styles.buttonStyleNo, isStackedList ? {} : { flex: 1 }, buttonStyleNo ?? {}], textStyle: [styles.buttonText, textButtonStyle ?? {}], onPress: handleNo, iconFamily: "MaterialDesignIcons", iconName: iconNo || "close-thick", iconColor: iconColor, iconSize: 20 }))] }))] }) }) }));
}
