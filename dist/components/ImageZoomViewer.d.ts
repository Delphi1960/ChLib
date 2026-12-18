import React from 'react';
import { ImageSourcePropType, StyleProp, ViewStyle } from 'react-native';
/**
 * Пропсы компонента ImageZoomViewer.
 */
export interface ImageZoomViewerProps {
    /** Массив изображений (`require(...)` или `{ uri: string }`). */
    images: ImageSourcePropType[];
    /** Начальный индекс изображения. @default 0 */
    initialIndex?: number;
    /** Колбэк при перелистывании на другое изображение. */
    onChange?: (index: number) => void;
    /** Максимальный коэффициент увеличения. @default 5 */
    maxScale?: number;
    /** Коэффициент увеличения по двойному тапу. @default 2.5 */
    doubleTapScale?: number;
    /** Цвет фона контейнера. @default 'transparent' */
    backgroundColor?: string;
    /** Стили внешнего контейнера. */
    style?: StyleProp<ViewStyle>;
}
/**
 * Просмотрщик изображений с перелистыванием (свайп), pinch-to-zoom,
 * перемещением увеличенного изображения и зумом по двойному тапу.
 * Не требует сторонних зависимостей — только `react-native`.
 */
export default function ImageZoomViewer({ images, initialIndex, onChange, maxScale, doubleTapScale, backgroundColor, style, }: ImageZoomViewerProps): React.JSX.Element;
