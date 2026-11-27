import React from 'react';
import { ImageProps, ImageStyle, StyleProp, ViewStyle } from 'react-native';
/**
 * Пропсы компонента ImageBackground.
 * Наследует все стандартные пропсы `Image` (кроме `style`), добавляя `children`, `style`, `imageStyle` и `overlayColor`.
 */
export type ImageBackgroundProps = Omit<ImageProps, 'children' | 'style'> & {
    /**
     * Контент, отображаемый поверх фонового изображения.
     */
    children?: React.ReactNode;
    /**
     * Стили внешнего контейнера `View`.
     */
    style?: StyleProp<ViewStyle>;
    /**
     * Дополнительные стили для самого фонового изображения `Image` (например, `opacity`, `borderRadius`).
     */
    imageStyle?: StyleProp<ImageStyle>;
    /**
     * Полупрозрачный цвет наложения (вуали) поверх картинки, но под `children`
     * (например, `'rgba(0, 0, 0, 0.35)'` для лучшей читаемости текста).
     */
    overlayColor?: string;
};
/**
 * Контейнер с фоновым изображением, поддержкой `imageStyle` и опционального затемнения/вуали `overlayColor`.
 */
declare function ImageBackground({ children, style, imageStyle, overlayColor, resizeMode, ...imageProps }: ImageBackgroundProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof ImageBackground>;
export default _default;
