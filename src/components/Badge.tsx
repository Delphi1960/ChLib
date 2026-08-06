import React from 'react';
import { StyleSheet, Text, View, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { useTheme } from '../theme/chlibTheme';

export interface BadgeProps {
  /**
   * Whether the badge is visible
   */
  visible?: boolean;
  /**
   * Content of the `Badge`.
   */
  children?: React.ReactNode;
  /**
   * Size of the `Badge`.
   */
  size?: number;
  /**
   * Style for the container view
   */
  style?: StyleProp<ViewStyle>;
  /**
   * Style for the text
   */
  textStyle?: StyleProp<TextStyle>;
  /**
   * Background color of the badge
   */
  backgroundColor?: string;
  /**
   * Text color of the badge
   */
  textColor?: string;
}

const defaultSize = 20;

const Badge = ({
  children,
  size = defaultSize,
  visible = true,
  style,
  textStyle,
  backgroundColor,
  textColor,
}: BadgeProps) => {
  const { theme } = useTheme();

  const isDot = children === undefined || children === null;

  const badgeSize = isDot ? size / 2 : size;
  const paddingHorizontal = isDot ? 0 : 4;
  const opacity = visible ? 1 : 0;

  if (!visible) {
    return null;
  }

  const defaultBackgroundColor = theme.colors.button.error;
  const defaultTextColor = theme.colors.button.containedTextColor;

  return (
    <View
      style={[
        styles.container,
        {
          opacity,
          backgroundColor: backgroundColor || defaultBackgroundColor,
          height: badgeSize,
          minWidth: badgeSize,
          borderRadius: badgeSize / 2,
          paddingHorizontal,
        },
        style,
      ]}
    >
      {!isDot && (
        typeof children === 'string' || typeof children === 'number' ? (
          <Text
            numberOfLines={1}
            style={[
              styles.text,
              {
                color: textColor || defaultTextColor,
                fontSize: badgeSize * 0.5,
                lineHeight: badgeSize,
              },
              textStyle,
            ]}
          >
            {children}
          </Text>
        ) : (
          children
        )
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  text: {
    textAlign: 'center',
    textAlignVertical: 'center',
  },
});

export default Badge;
