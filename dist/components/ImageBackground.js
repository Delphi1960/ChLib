import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Image, StyleSheet, View, } from 'react-native';
export default function ImageBackground({ children, style, resizeMode = 'cover', ...imageProps }) {
    return (_jsxs(View, { style: style, children: [_jsx(Image, { ...imageProps, resizeMode: resizeMode, style: [
                    StyleSheet.absoluteFill,
                    { width: '100%', height: '100%' },
                ] }), children] }));
}
