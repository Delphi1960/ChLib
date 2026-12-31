import React, { memo } from 'react';
import {
  GestureResponderEvent,
  Image,
  ImageSourcePropType,
  ImageStyle,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../theme/chlibTheme';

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

function ImageButton({
  image,
  inactiveImage,
  active = true,
  onPress,
  onLongPress,
  disabled = false,
  size,
  imageStyle,
  style,
  buttonStyle,
  showBorder = false,
  borderColor,
  borderWidth = 1,
  borderRadius,
  backgroundColor = 'transparent',
  padding = 2,
  label,
  inactiveLabel,
  labelStyle,
  inactiveLabelStyle,
  accessibilityLabel,
  testID,
}: ImageButtonProps) {
  const { theme } = useTheme();
  const resolvedBorderColor = borderColor ?? theme.colors.button.borderColor;
  const currentImage = active ? image : (inactiveImage ?? image);
  const currentLabel = active
    ? label
    : inactiveLabel !== undefined
      ? inactiveLabel
      : label;
  const currentLabelStyle = active
    ? labelStyle
    : (inactiveLabelStyle ?? labelStyle);
  const hasLabelSlots = label !== undefined || inactiveLabel !== undefined;

  const button = (
    <Pressable
      testID={testID}
      accessible={true}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? currentLabel}
      accessibilityState={{ disabled, selected: active }}
      disabled={disabled}
      hitSlop={10}
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor,
          padding,
          borderRadius,
          borderWidth: showBorder ? borderWidth : 0,
          borderColor: resolvedBorderColor,
          transform: [{ scale: pressed && !disabled ? 0.9 : 1 }],
          opacity: disabled ? 0.4 : pressed ? 0.6 : 1,
        },
        !hasLabelSlots && style,
        buttonStyle,
      ]}
    >
      <Image
        style={[
          size !== undefined ? { width: size, height: size } : null,
          imageStyle,
        ]}
        source={currentImage}
      />
    </Pressable>
  );

  if (!hasLabelSlots) {
    return button;
  }

  return (
    <View style={[styles.wrapper, style]}>
      {button}
      {currentLabel ? (
        <Text
          style={[
            styles.label,
            {
              color: active
                ? theme.colors.text
                : theme.colors.secondaryText,
            },
            currentLabelStyle,
          ]}
        >
          {currentLabel}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  container: {
    alignSelf: 'flex-start',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 5,
  },
  label: {
    fontSize: 12,
    color: 'grey',
    textAlign: 'center',
  },
});

export default memo(ImageButton);
