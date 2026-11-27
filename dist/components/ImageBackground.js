import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo } from 'react';
import { Image, StyleSheet, View, } from 'react-native';
/**
 * Контейнер с фоновым изображением, поддержкой `imageStyle` и опционального затемнения/вуали `overlayColor`.
 */
function ImageBackground({ children, style, imageStyle, overlayColor, resizeMode = 'cover', ...imageProps }) {
    return (_jsxs(View, { style: style, children: [_jsx(Image, { ...imageProps, resizeMode: resizeMode, style: [StyleSheet.absoluteFill, styles.image, imageStyle] }), overlayColor ? (_jsx(View, { pointerEvents: "none", style: [StyleSheet.absoluteFill, { backgroundColor: overlayColor }] })) : null, children] }));
}
const styles = StyleSheet.create({
    image: {
        width: '100%',
        height: '100%',
    },
});
export default memo(ImageBackground);
