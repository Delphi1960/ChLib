import React, { memo, useMemo, type ReactNode } from 'react';
import { View, type ViewProps, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from 'cherrylib-react-native/dist/theme/chlibTheme';

export interface LinearGradientPoint {
  x: number;
  y: number;
}

export interface LinearGradientProps extends ViewProps {
  colors?: string[];
  variant?: 'primary' | 'secondary';
  start?: LinearGradientPoint;
  end?: LinearGradientPoint;
  locations?: number[];
  angle?: number;
  useAngle?: boolean;
  direction?: string;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
}

function pointsToCssAngle(start: LinearGradientPoint, end: LinearGradientPoint): string {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  if (dx === 0 && dy === 0) return '180deg';
  const rawDeg = (Math.atan2(dx, -dy) * 180) / Math.PI;
  const normalized = ((rawDeg % 360) + 360) % 360;
  return `${Math.round(normalized * 100) / 100}deg`;
}

/**
 * Web-адаптер для LinearGradient: формирует CSS-строку `linear-gradient(...)`
 * вместо объектного формата React Native 0.87+, который не поддерживается в react-native-web.
 */
function LinearGradient({
  colors,
  variant = 'primary',
  start = { x: 0.5, y: 0 },
  end = { x: 0.5, y: 1 },
  locations,
  angle,
  useAngle = true,
  direction,
  style,
  children,
  ...rest
}: LinearGradientProps) {
  const { theme } = useTheme();

  const backgroundImage = useMemo(() => {
    const source =
      colors && colors.length > 0
        ? colors
        : variant === 'secondary'
          ? theme.colors.gradient.colorSecondary
          : theme.colors.gradient.colorPrimary;

    const safeColors = source.length === 1 ? [source[0], source[0]] : source;

    let resolvedDirection: string;
    if (direction) {
      resolvedDirection = direction;
    } else if (useAngle && typeof angle === 'number' && Number.isFinite(angle)) {
      resolvedDirection = `${((angle % 360) + 360) % 360}deg`;
    } else {
      resolvedDirection = pointsToCssAngle(start, end);
    }

    const stops = safeColors.map((color, index) => {
      const loc = locations?.[index];
      if (typeof loc === 'number' && Number.isFinite(loc)) {
        const pct = Math.round(Math.min(Math.max(loc, 0), 1) * 10000) / 100;
        return `${color} ${pct}%`;
      }
      return color;
    });

    return `linear-gradient(${resolvedDirection}, ${stops.join(', ')})`;
  }, [colors, variant, theme.colors.gradient, direction, useAngle, angle, start.x, start.y, end.x, end.y, locations]);

  return (
    <View style={[{ backgroundImage } as unknown as ViewStyle, style]} {...rest}>
      {children}
    </View>
  );
}

export default memo(LinearGradient);
