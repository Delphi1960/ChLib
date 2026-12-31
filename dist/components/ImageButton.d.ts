import React from 'react';
import { GestureResponderEvent, ImageSourcePropType, ImageStyle, StyleProp, TextStyle, ViewStyle } from 'react-native';
export interface ImageButtonProps {
    /** Основное изображение (используется при active = true или если inactiveImage не задано). */
    image: ImageSourcePropType;
    /** Изображение в неактивном состоянии (active = false). */
    inactiveImage?: ImageSourcePropType;
    /** Активное состояние переключателя. @default true */
    active?: boolean;
    /** Обработчик нажатия. */
    onPress?: (event: GestureResponderEvent) => void;
    /** Обработчик долгого нажатия. */
    onLongPress?: (event: GestureResponderEvent) => void;
    /** Отключает кнопку. @default false */
    disabled?: boolean;
    /** Быстрый квадратный размер изображения в пикселях (перекрывается `imageStyle`). */
    size?: number;
    /** Стили изображения (размер, resizeMode и т.д.). */
    imageStyle?: StyleProp<ImageStyle>;
    /** Стили внешнего контейнера (когда есть подпись). */
    style?: StyleProp<ViewStyle>;
    /** Стили самой нажимаемой области (Pressable). */
    buttonStyle?: StyleProp<ViewStyle>;
    /** Показывать рамку вокруг кнопки. @default false */
    showBorder?: boolean;
    borderColor?: string;
    borderWidth?: number;
    borderRadius?: number;
    backgroundColor?: string;
    padding?: number;
    /** Подпись под кнопкой в активном состоянии. */
    label?: string;
    /** Подпись под кнопкой в неактивном состоянии. */
    inactiveLabel?: string;
    /** Стили подписи в активном состоянии. */
    labelStyle?: StyleProp<TextStyle>;
    /** Стили подписи в неактивном состоянии. */
    inactiveLabelStyle?: StyleProp<TextStyle>;
    /** Описание для скринридеров. */
    accessibilityLabel?: string;
    testID?: string;
}
declare function ImageButton({ image, inactiveImage, active, onPress, onLongPress, disabled, size, imageStyle, style, buttonStyle, showBorder, borderColor, borderWidth, borderRadius, backgroundColor, padding, label, inactiveLabel, labelStyle, inactiveLabelStyle, accessibilityLabel, testID, }: ImageButtonProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof ImageButton>;
export default _default;
