import React, { memo } from 'react';
import {
  Image,
  ImageProps,
  ImageStyle,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';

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
function ImageBackground({
  children,
  style,
  imageStyle,
  overlayColor,
  resizeMode = 'cover',
  ...imageProps
}: ImageBackgroundProps): React.JSX.Element {
  return (
    <View style={style}>
      <Image
        {...imageProps}
        resizeMode={resizeMode}
        style={[StyleSheet.absoluteFill, styles.image, imageStyle]}
      />
      {overlayColor ? (
        <View
          pointerEvents="none"
          style={[StyleSheet.absoluteFill, { backgroundColor: overlayColor }]}
        />
      ) : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '100%',
  },
});

export default memo(ImageBackground);
