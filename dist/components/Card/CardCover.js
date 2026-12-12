import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo } from 'react';
import { Image, StyleSheet, View, } from 'react-native';
/**
 * Изображение-обложка карточки (`Card.Cover`) с опциональным `overlay`.
 */
function CardCover({ source, height = 180, resizeMode = 'cover', overlay, style, imageStyle, }) {
    return (_jsxs(View, { style: [styles.container, { height }, style], children: [_jsx(Image, { source: source, resizeMode: resizeMode, style: [styles.image, imageStyle] }), overlay !== undefined && (_jsx(View, { style: StyleSheet.absoluteFill, pointerEvents: "box-none", children: overlay }))] }));
}
const styles = StyleSheet.create({
    container: {
        width: '100%',
        position: 'relative',
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
    },
});
export default memo(CardCover);
