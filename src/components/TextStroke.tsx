import React, {
  Children,
  cloneElement,
  isValidElement,
  ReactElement,
  useMemo,
} from 'react';
import {
  StyleSheet,
  View,
  TextStyle,
  StyleProp,
  ViewStyle,
} from 'react-native';

type Props = {
  children: React.ReactNode;
  color: string;
  stroke?: number;
  style?: StyleProp<ViewStyle>;
};

type TextElementProps = {
  style?: TextStyle | TextStyle[];
  children?: React.ReactNode;
};

export default function TextStroke({
  children,
  color,
  stroke = 1,
  style,
}: Props) {
  const child = Children.only(children);

  if (!isValidElement(child)) {
    return <>{children}</>;
  }

  const element = child as ReactElement<TextElementProps>;

  /*
   * Этот невидимый Text определяет реальные размеры компонента.
   * Он единственный участвует в layout.
   */
  const offsets = useMemo(() => {
    const result: { x: number; y: number }[] = [];

    // const radius = Math.max(1, Math.round(stroke));

    // for (let y = -radius; y <= radius; y++) {
    //   for (let x = -radius; x <= radius; x++) {
    //     if (x === 0 && y === 0) {
    //       continue;
    //     }

    //     // Берём только точки, находящиеся примерно на окружности.
    //     // Это уменьшает количество копий текста.
    //     if (x * x + y * y <= radius * radius + radius) {
    //       result.push({ x, y });
    //     }
    //   }
    // }
    const radius = Math.max(0.1, stroke);
    const count = 8;

    for (let i = 0; i < count; i++) {
      const angle = (2 * Math.PI * i) / count;

      result.push({
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
      });
    }

    return result;
  }, [stroke]);

  /*
   * Стиль исходного Text.
   */
  const originalStyle = StyleSheet.flatten(
    element.props.style,
  ) as TextStyle;

  /*
   * Базовый стиль для копий.
   *
   * ВАЖНО:
   * position:absolute означает, что копии НЕ увеличивают
   * размеры TextStroke и НЕ участвуют в layout.
   */
  const strokeStyle: TextStyle = {
    ...originalStyle,
    position: 'absolute',
    left: 0,
    top: 0,
    right: 0,
    color,
  };

  return (
    <View style={[styles.container, style]}>
      {/* Обеспечивает реальные размеры компонента */}
      <View style={styles.layout}>
        {children}
      </View>

      {/* Обводка */}
      <View
        pointerEvents="none"
        style={StyleSheet.absoluteFill}
      >
        {offsets.map(({ x, y }, index) =>
          cloneElement(element, {
            key: `stroke-${index}`,
            style: [
              strokeStyle,
              {
                transform: [
                  ...(Array.isArray(originalStyle.transform)
                    ? originalStyle.transform
                    : []),
                  {
                    translateX: x,
                  },
                  {
                    translateY: y,
                  },
                ],
              },
            ],
          }),
        )}

        {/* Оригинальный текст поверх обводки */}
        {cloneElement(element, {
          style: [
            originalStyle,
            {
              position: 'absolute',
              left: 0,
              top: 0,
              right: 0,
            },
          ],
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start',
  },

  layout: {
    opacity: 0,
  },
});
