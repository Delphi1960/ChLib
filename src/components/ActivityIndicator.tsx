import React, { memo, useEffect, useMemo, useRef } from 'react';
import {
  StyleProp,
  ViewStyle,
  Animated,
  Easing,
  StyleSheet,
  View,
} from 'react-native';
import { useTheme } from '../theme/chlibTheme';

export type ActivityIndicatorSize = 'small' | 'large' | number;

export interface ActivityIndicatorProps {
  /**
   * Размер индикатора: 'small' (36px), 'large' (60px) или число в пикселях.
   * @default 'small'
   */
  size?: ActivityIndicatorSize;

  /**
   * Основной цвет дуги.
   * По умолчанию берется primary цвет из темы.
   */
  color?: string;

  /**
   * Цвет дуги (алиас для color).
   */
  activeColor?: string;

  /**
   * Цвет фонового трека.
   * @default 'transparent'
   */
  trackColor?: string;

  /**
   * Цвет фонового трека (алиас для trackColor).
   */
  inactiveColor?: string;

  /**
   * Толщина кольца.
   * Если не указана, вычисляется автоматически пропорционально размеру.
   */
  strokeWidth?: number;

  /**
   * Толщина кольца (алиас для strokeWidth).
   */
  fillHeight?: number;

  /**
   * Запущена ли анимация.
   * @default true
   */
  animating?: boolean;

  /**
   * Скрывать ли индикатор при остановке (animating === false).
   * @default true
   */
  hidesWhenStopped?: boolean;

  /**
   * Длительность одного цикла роста и сжатия (в миллисекундах).
   * @default 1400
   */
  duration?: number;

  /**
   * Максимальная длина дуги при заполнении (доля от 0 до 1).
   * @default 0.96 (почти полный круг)
   */
  maxArc?: number;

  /**
   * Минимальная начальная длина дуги (доля от 0 до 1).
   * @default 0.04
   */
  minArc?: number;

  /**
   * Описание для скринридеров (TalkBack / VoiceOver).
   * @default 'Загрузка'
   */
  accessibilityLabel?: string;

  /**
   * Идентификатор для тестирования.
   */
  testID?: string;

  /**
   * Стили внешнего статического контейнера.
   */
  style?: StyleProp<ViewStyle>;
}

// Количество шагов интерполяции на половину цикла для плавного smoothStep на нативном драйвере
const HALF_CYCLE_SAMPLES = 24;

// Плавная функция сглаживания (нулевая скорость на концах)
function smoothStep(t: number): number {
  return (1 - Math.cos(t * Math.PI)) / 2;
}

/**
 * Круговой индикатор загрузки в стиле Material Design.
 * Реализован на чистых Animated.View (две полумаски) с useNativeDriver: true —
 * без react-native-svg и без вызовов setState во время анимации.
 */
function ActivityIndicator({
  size = 'small',
  color,
  activeColor,
  trackColor,
  inactiveColor,
  strokeWidth,
  fillHeight,
  animating = true,
  hidesWhenStopped = true,
  duration = 1400,
  minArc = 0.04,
  maxArc = 0.96,
  accessibilityLabel = 'Загрузка',
  testID,
  style,
}: ActivityIndicatorProps) {
  const { theme } = useTheme();

  // Валидация параметров дуги и длительности
  const safeMinArc = Math.min(Math.max(minArc, 0.01), 0.94);
  const safeMaxArc = Math.min(Math.max(maxArc, safeMinArc + 0.05), 0.99);
  const arcDelta = safeMaxArc - safeMinArc;
  const expandDegrees = arcDelta * 360;
  const safeDuration = Math.max(200, duration);

  // Размеры кольца
  const pixelSize = Math.max(
    8,
    typeof size === 'number' ? size : size === 'large' ? 60 : 36
  );
  const radius = pixelSize / 2;
  const ringStroke =
    fillHeight ?? strokeWidth ?? Math.max(3, Math.round(pixelSize / 10));

  const finalActiveColor = activeColor || color || theme.colors.primary;
  const finalInactiveColor = inactiveColor || trackColor || 'transparent';

  // Нативные анимированные значения (0 вызовов setState во время работы)
  const cycleAnim = useRef(new Animated.Value(0)).current;
  const baseAngleAnim = useRef(new Animated.Value(0)).current;
  const driftAnim = useRef(new Animated.Value(0)).current;
  const baseAngleRef = useRef(0);

  // Предвычисленные таблицы интерполяции для плавного роста/сжатия на UI-потоке
  const {
    inputRange,
    rightOutputRange,
    leftOutputRange,
    leftOpacityOutputRange,
    stepAngleOutputRange,
  } = useMemo(() => {
      const totalSamples = HALF_CYCLE_SAMPLES * 2;
      const inputs: number[] = [];
      const rightOutputs: string[] = [];
      const leftOutputs: string[] = [];
      const leftOpacities: number[] = [];
      const stepAngles: string[] = [];

      for (let i = 0; i <= totalSamples; i++) {
        const progress = i / totalSamples;
        inputs.push(progress);

        let arc: number;
        let stepDeg: number;

        if (progress <= 0.5) {
          // Фаза 1: Расширение (хвост стоит, голова бежит вперёд)
          const eased = smoothStep(progress / 0.5);
          arc = safeMinArc + eased * arcDelta;
          stepDeg = 0;
        } else {
          // Фаза 2: Очистка (голова фиксирована, хвост догоняет её вперёд)
          const eased = smoothStep((progress - 0.5) / 0.5);
          arc = safeMaxArc - eased * arcDelta;
          stepDeg = eased * expandDegrees;
        }

        const arcDeg = arc * 360;
        rightOutputs.push(`${Math.min(arcDeg, 180)}deg`);
        leftOutputs.push(`${Math.max(0, arcDeg - 180)}deg`);
        // Показываем левую полумаску только когда дуга > 180°, чтобы перекрытие в 1px не торчало при <= 180°
        leftOpacities.push(arcDeg > 180 ? 1 : 0);
        stepAngles.push(`${stepDeg}deg`);
      }

      return {
        inputRange: inputs,
        rightOutputRange: rightOutputs,
        leftOutputRange: leftOutputs,
        leftOpacityOutputRange: leftOpacities,
        stepAngleOutputRange: stepAngles,
      };
    }, [safeMinArc, safeMaxArc, arcDelta, expandDegrees]);

  useEffect(() => {
    let isCancelled = false;

    if (!animating) {
      cycleAnim.stopAnimation();
      driftAnim.stopAnimation();
      return;
    }

    // Бесконечный цикл роста/сжатия с продвижением базового угла
    const runCycle = () => {
      if (isCancelled) return;

      cycleAnim.setValue(0);
      Animated.timing(cycleAnim, {
        toValue: 1,
        duration: safeDuration,
        easing: Easing.linear,
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (!finished || isCancelled) return;

        baseAngleRef.current = (baseAngleRef.current + expandDegrees) % 360;
        baseAngleAnim.setValue(baseAngleRef.current);
        runCycle();
      });
    };

    // Непрерывное фоновое вращение по кругу
    const driftLoop = Animated.loop(
      Animated.timing(driftAnim, {
        toValue: 1,
        duration: safeDuration * 2.5,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );

    runCycle();
    driftLoop.start();

    return () => {
      isCancelled = true;
      cycleAnim.stopAnimation();
      driftLoop.stop();
    };
  }, [animating, safeDuration, expandDegrees, cycleAnim, baseAngleAnim, driftAnim]);

  if (!animating && hidesWhenStopped) {
    return null;
  }

  // Нативные интерполяции всех углов
  const driftSpin = driftAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const baseSpin = baseAngleAnim.interpolate({
    inputRange: [0, 360],
    outputRange: ['0deg', '360deg'],
  });

  const stepSpin = cycleAnim.interpolate({
    inputRange,
    outputRange: stepAngleOutputRange,
  });

  const rightRotation = cycleAnim.interpolate({
    inputRange,
    outputRange: rightOutputRange,
  });

  const leftRotation = cycleAnim.interpolate({
    inputRange,
    outputRange: leftOutputRange,
  });

  const leftOpacity = cycleAnim.interpolate({
    inputRange,
    outputRange: leftOpacityOutputRange,
  });

  return (
    /* Внешний статический контейнер — принимает пользовательский style без вращения фона/теней */
    <View
      testID={testID}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ busy: animating }}
      style={[styles.container, style]}
    >
      {/* Фоновое вращение (drift) */}
      <Animated.View
        style={[
          styles.circleBox,
          {
            width: pixelSize,
            height: pixelSize,
            transform: [{ rotate: driftSpin }],
          },
        ]}
      >
        {/* Базовый угол, накапливаемый между циклами */}
        <Animated.View
          style={[
            styles.circleBox,
            {
              width: pixelSize,
              height: pixelSize,
              transform: [{ rotate: baseSpin }],
            },
          ]}
        >
          {/* Смещение хвоста в фазе очистки */}
          <Animated.View
            style={[
              styles.circleBox,
              {
                width: pixelSize,
                height: pixelSize,
                transform: [{ rotate: stepSpin }],
              },
            ]}
          >
            {/* Фоновый трек */}
            <View
              style={[
                styles.circleBase,
                {
                  width: pixelSize,
                  height: pixelSize,
                  borderRadius: radius,
                  borderWidth: ringStroke,
                  borderColor: finalInactiveColor,
                },
              ]}
            />

            {/* Правая половина дуги (0° - 180°) */}
            <View
              style={[
                styles.halfMask,
                { left: radius, width: radius, height: pixelSize },
              ]}
            >
              <Animated.View
                style={[
                  styles.circleRotator,
                  {
                    left: -radius,
                    width: pixelSize,
                    height: pixelSize,
                    transform: [{ rotate: rightRotation }],
                  },
                ]}
              >
                <View
                  style={[
                    styles.halfMask,
                    { left: 0, width: radius, height: pixelSize },
                  ]}
                >
                  <View
                    style={[
                      styles.circleRing,
                      {
                        left: 0,
                        width: pixelSize,
                        height: pixelSize,
                        borderRadius: radius,
                        borderWidth: ringStroke,
                        borderColor: finalActiveColor,
                      },
                    ]}
                  />
                </View>
              </Animated.View>
            </View>

            {/* Левая половина дуги (180° - 360°): +1px перекрытие по центру убирает субпиксельный шов */}
            <Animated.View
              style={[
                styles.halfMask,
                {
                  left: 0,
                  width: radius + 1,
                  height: pixelSize,
                  opacity: leftOpacity,
                },
              ]}
            >
              <Animated.View
                style={[
                  styles.circleRotator,
                  {
                    left: 0,
                    width: pixelSize,
                    height: pixelSize,
                    transform: [{ rotate: leftRotation }],
                  },
                ]}
              >
                <View
                  style={[
                    styles.halfMask,
                    { left: radius, width: radius, height: pixelSize },
                  ]}
                >
                  <View
                    style={[
                      styles.circleRing,
                      {
                        left: -radius,
                        width: pixelSize,
                        height: pixelSize,
                        borderRadius: radius,
                        borderWidth: ringStroke,
                        borderColor: finalActiveColor,
                      },
                    ]}
                  />
                </View>
              </Animated.View>
            </Animated.View>
          </Animated.View>
        </Animated.View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleBox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleBase: {
    position: 'absolute',
  },
  halfMask: {
    position: 'absolute',
    overflow: 'hidden',
  },
  circleRotator: {
    position: 'absolute',
  },
  circleRing: {
    position: 'absolute',
  },
});

export default memo(ActivityIndicator);
