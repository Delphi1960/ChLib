import React from 'react';
import { ImageResizeMode, ImageSourcePropType, ImageStyle, StyleProp, ViewStyle } from 'react-native';
/**
 * Пропсы обложки карточки `Card.Cover`.
 */
export interface CardCoverProps {
    /** Источник изображения (`{ uri: '...' }` или `require(...)`). */
    source: ImageSourcePropType;
    /** Высота обложки в пикселях. @default 180 */
    height?: number;
    /** Режим масштабирования изображения. @default 'cover' */
    resizeMode?: ImageResizeMode;
    /** Дополнительный элемент поверх изображения (например, бейдж или подпись). */
    overlay?: React.ReactNode;
    /** Дополнительные стили контейнера обложки. */
    style?: StyleProp<ViewStyle>;
    /** Дополнительные стили изображения. */
    imageStyle?: StyleProp<ImageStyle>;
}
/**
 * Изображение-обложка карточки (`Card.Cover`) с опциональным `overlay`.
 */
declare function CardCover({ source, height, resizeMode, overlay, style, imageStyle, }: CardCoverProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof CardCover>;
export default _default;
