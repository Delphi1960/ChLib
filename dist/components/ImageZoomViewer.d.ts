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
    /**
     * Текущий индекс (контролируемый режим). При изменении снаружи просмотрщик
     * плавно перелистывается на нужное изображение (удобно для своих кнопок или миниатюр).
     */
    index?: number;
    /** Колбэк при перелистывании на другое изображение. */
    onChange?: (index: number) => void;
    /** Максимальный коэффициент увеличения. @default 5 */
    maxScale?: number;
    /** Коэффициент увеличения по двойному тапу. @default 2.5 */
    doubleTapScale?: number;
    /** Показывать стрелки «назад / вперёд» по краям. @default false */
    showArrows?: boolean;
    /** Показывать точки-индикаторы внизу (нажатие переключает изображение). @default false */
    showDots?: boolean;
    /** Цвет иконок стрелок. @default '#FFFFFF' */
    arrowColor?: string;
    /** Фон круглых кнопок-стрелок. @default 'rgba(0, 0, 0, 0.45)' */
    arrowBackgroundColor?: string;
    /** Цвет активной точки. @default '#FFFFFF' */
    activeDotColor?: string;
    /** Цвет неактивных точек. @default 'rgba(255, 255, 255, 0.45)' */
    dotColor?: string;
    /**
     * Блокировать свайп и прокрутку родительского `Tabs.TabView`, пока палец на просмотрщике,
     * чтобы свайп листал изображения, а не вкладки, и pinch не перехватывался вертикальным скроллом.
     * @default true
     */
    lockParentScroll?: boolean;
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
export default function ImageZoomViewer({ images, initialIndex, index: controlledIndex, onChange, maxScale, doubleTapScale, showArrows, showDots, arrowColor, arrowBackgroundColor, activeDotColor, dotColor, lockParentScroll, backgroundColor, style, }: ImageZoomViewerProps): React.JSX.Element;
