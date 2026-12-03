import React from 'react';
import { StyleSheet, type StyleProp, type TextStyle } from 'react-native';

export interface MaterialDesignIconsProps {
  name: string;
  size?: number;
  color?: string;
  style?: StyleProp<TextStyle>;
  accessibilityLabel?: string;
  testID?: string;
}

/**
 * Web-реализация @react-native-vector-icons/material-design-icons на локальном @mdi/font.
 */
export function MaterialDesignIcons({
  name,
  size = 20,
  color = 'currentColor',
  style,
  accessibilityLabel,
  testID,
}: MaterialDesignIconsProps) {
  const flat = StyleSheet.flatten(style) as Record<string, unknown> | undefined;

  return (
    <i
      className={`mdi mdi-${name}`}
      aria-label={accessibilityLabel ?? name}
      data-testid={testID}
      style={{
        fontSize: size,
        lineHeight: `${size}px`,
        color,
        display: 'inline-block',
        fontStyle: 'normal',
        textAlign: 'center',
        verticalAlign: 'middle',
        ...(flat
          ? {
              marginLeft: flat.marginLeft as number | string | undefined,
              marginRight: flat.marginRight as number | string | undefined,
              marginTop: flat.marginTop as number | string | undefined,
              marginBottom: flat.marginBottom as number | string | undefined,
              opacity: flat.opacity as number | undefined,
            }
          : {}),
      }}
    />
  );
}

export default MaterialDesignIcons;
