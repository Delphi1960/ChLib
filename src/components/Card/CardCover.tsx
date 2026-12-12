import React, { memo } from 'react';
import {
  Image,
  ImageResizeMode,
  ImageSourcePropType,
  ImageStyle,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';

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
function CardCover({
  source,
  height = 180,
  resizeMode = 'cover',
  overlay,
  style,
  imageStyle,
}: CardCoverProps) {
  return (
    <View style={[styles.container, { height }, style]}>
      <Image
        source={source}
        resizeMode={resizeMode}
        style={[styles.image, imageStyle]}
      />
      {overlay !== undefined && (
        <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
          {overlay}
        </View>
      )}
    </View>
  );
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
