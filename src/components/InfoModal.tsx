import React, {
  memo,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  Animated,
  DimensionValue,
  Easing,
  LayoutChangeEvent,
  Modal,
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  useWindowDimensions,
  View,
  ViewStyle,
} from 'react-native';
import Icon from './Icon';
import LinearGradient, { LinearGradientPoint } from './LinearGradient';
import { useTheme } from '../theme/chlibTheme';

/**
 * Координаты точки на экране для позиционирования `InfoModal` от места касания.
 */
export interface InfoModalAnchorPoint {
  x: number;
  y: number;
}

/**
 * Пропсы компонента `InfoModal` — информационного модального окна,
 * открывающегося от якоря, от точки нажатия или по центру экрана.
 */
export interface InfoModalProps {
  /** Управляет видимостью окна. */
  visible: boolean;

  /** Колбэк закрытия окна (при тапе вне окна, нажатии на крестик или кнопке «Назад»). */
  onDismiss: () => void;

  /**
   * Якорь, относительно которого открывается окно:
   * - `ReactNode` (например, кнопка или карточка) — позиция измеряется автоматически.
   * - `{ x, y }` — конкретные координаты точки нажатия (`pageX`, `pageY`).
   * - `false` / `null` / не передан — окно открывается по центру экрана.
   */
  anchor?: ReactNode | InfoModalAnchorPoint | false | null;

  /**
   * Открывать окно прямо в точке касания пальцем внутри `anchor`,
   * без ручного вычисления `{ x, y }`.
   * @default false
   */
  openAtTouchPoint?: boolean;

  /**
   * Направление открытия относительно якоря:
   * - `'auto'` — вниз, а при нехватке места — вверх (по умолчанию).
   * - `'bottom'` — всегда вниз от якоря.
   * - `'top'` — всегда вверх от якоря.
   * - `'center'` — по центру экрана.
   * @default 'auto'
   */
  position?: 'auto' | 'top' | 'bottom' | 'center';

  /** Отступ между якорем и окном в пикселях. @default 6 */
  anchorOffset?: number;

  /** Заголовок в шапке окна. */
  title?: string;

  /** Подзаголовок под заголовком (например, имя файла или дата). */
  subtitle?: string;

  /** Показывать кнопку закрытия «×» в правом верхнем углу. @default true */
  showCloseButton?: boolean;

  /** Цвет иконки крестика «×». */
  closeIconColor?: string;

  /** Показывать разделитель под шапкой (когда задан `title` или `subtitle`). @default true */
  headerDivider?: boolean;

  /** Цвет разделителя под шапкой. */
  headerDividerColor?: string;

  /** Толщина разделителя под шапкой в пикселях. @default 1 */
  headerDividerThickness?: number;

  /** Закрывать окно при нажатии на область вне окна. @default true */
  closeOnBackdropPress?: boolean;

  /** Цвет затемнения фона позади окна. По умолчанию `'rgba(0, 0, 0, 0.25)'` (для `center` — `'rgba(0, 0, 0, 0.45)'`). */
  backdropColor?: string;

  /** Ширина окна (число или проценты, например `'88%'`). */
  width?: DimensionValue;

  /** Минимальная ширина окна в пикселях. @default 240 */
  minWidth?: number;

  /** Максимальная ширина окна в пикселях. По умолчанию `screenWidth - 24`. */
  maxWidth?: number;

  /** Максимальная высота окна в пикселях (при превышении включается скролл). По умолчанию `80%` высоты экрана. */
  maxHeight?: number;

  /** Оборачивать содержимое в `ScrollView`. @default true */
  scrollable?: boolean;

  /** Содержимое информационного окна. */
  children?: ReactNode;

  /** Стили заголовка. */
  titleStyle?: StyleProp<TextStyle>;

  /** Стили подзаголовка. */
  subtitleStyle?: StyleProp<TextStyle>;

  /** Стили контейнера-обёртки вокруг `anchor`. */
  anchorContainerStyle?: StyleProp<ViewStyle>;

  /** Стили карточки окна. */
  contentStyle?: StyleProp<ViewStyle>;

  /** Градиентный фон карточки окна (массив из 2+ цветов). */
  backgroundGradient?: string[];

  /** Начальная точка градиента (`{ x, y }`). @default { x: 0, y: 0 } */
  gradientStart?: LinearGradientPoint;

  /** Конечная точка градиента (`{ x, y }`). @default { x: 0, y: 1 } */
  gradientEnd?: LinearGradientPoint;

  /** Стили области содержимого внутри окна. */
  bodyStyle?: StyleProp<ViewStyle>;

  /** Идентификатор для автоматизированного тестирования. */
  testID?: string;
}

interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

const SCREEN_MARGIN = 12;

function isAnchorPoint(
  anchor: ReactNode | InfoModalAnchorPoint | false | null | undefined,
): anchor is InfoModalAnchorPoint {
  return (
    typeof anchor === 'object' &&
    anchor !== null &&
    !React.isValidElement(anchor) &&
    'x' in anchor &&
    'y' in anchor &&
    typeof (anchor as InfoModalAnchorPoint).x === 'number' &&
    typeof (anchor as InfoModalAnchorPoint).y === 'number'
  );
}

/**
 * Информационное модальное окно (`InfoModal`).
 * Открывается как `Menu` — от якоря, от точки касания (`{ x, y }` или `openAtTouchPoint`)
 * либо по центру экрана. Закрывается по тапу вне окна, кнопке «Назад» или крестику «×».
 */
function InfoModal({
  visible,
  onDismiss,
  anchor,
  openAtTouchPoint = false,
  position = 'auto',
  anchorOffset = 6,
  title,
  subtitle,
  showCloseButton = true,
  closeIconColor,
  headerDivider = true,
  headerDividerColor,
  headerDividerThickness = 1,
  closeOnBackdropPress = true,
  backdropColor,
  width,
  minWidth = 240,
  maxWidth,
  maxHeight,
  scrollable = true,
  children,
  titleStyle,
  subtitleStyle,
  anchorContainerStyle,
  contentStyle,
  backgroundGradient,
  gradientStart,
  gradientEnd,
  bodyStyle,
  testID,
}: InfoModalProps) {
  const { theme } = useTheme();
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();

  const anchorRef = useRef<React.ComponentRef<typeof View>>(null);
  const lastTouchRef = useRef<InfoModalAnchorPoint | null>(null);
  const [anchorRect, setAnchorRect] = useState<Rect | null>(null);
  const [cardSize, setCardSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  const animValue = useRef(new Animated.Value(0)).current;

  const hasAnchor = anchor !== undefined && anchor !== null && anchor !== false;
  const pointAnchor = isAnchorPoint(anchor) ? anchor : null;
  const isCentered = !hasAnchor || position === 'center';

  const resolvedBackdropColor =
    backdropColor ?? (isCentered ? 'rgba(0, 0, 0, 0.45)' : 'rgba(0, 0, 0, 0.25)');
  const resolvedMaxWidth = maxWidth ?? screenWidth - SCREEN_MARGIN * 2;
  const resolvedMaxHeight = maxHeight ?? Math.round(screenHeight * 0.8);

  // Измеряем позицию якоря при открытии
  useEffect(() => {
    if (!visible) {
      animValue.setValue(0);
      setCardSize({ width: 0, height: 0 });
      return;
    }

    if (isCentered) {
      return;
    }

    if (pointAnchor) {
      setAnchorRect({
        x: pointAnchor.x,
        y: pointAnchor.y,
        width: 0,
        height: 0,
      });
      return;
    }

    if (openAtTouchPoint && lastTouchRef.current) {
      setAnchorRect({
        x: lastTouchRef.current.x,
        y: lastTouchRef.current.y,
        width: 0,
        height: 0,
      });
      return;
    }

    anchorRef.current?.measureInWindow((x, y, w, h) => {
      setAnchorRect({
        x: Number.isFinite(x) ? x : SCREEN_MARGIN,
        y: Number.isFinite(y) ? y : SCREEN_MARGIN,
        width: Number.isFinite(w) ? w : 0,
        height: Number.isFinite(h) ? h : 0,
      });
    });
  }, [
    visible,
    isCentered,
    openAtTouchPoint,
    pointAnchor?.x,
    pointAnchor?.y,
    animValue,
  ]);

  const isReady = isCentered
    ? visible
    : Boolean(visible && anchorRect && cardSize.width > 0 && cardSize.height > 0);

  useEffect(() => {
    if (!isReady) return;
    animValue.setValue(0);
    Animated.timing(animValue, {
      toValue: 1,
      duration: 160,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  }, [isReady, animValue]);

  const handleCardLayout = useCallback((e: LayoutChangeEvent) => {
    const { width: w, height: h } = e.nativeEvent.layout;
    setCardSize((prev) =>
      prev.width === w && prev.height === h ? prev : { width: w, height: h },
    );
  }, []);

  const { top, left, opensUpward, effectiveMaxHeight } = useMemo(() => {
    const allowedMaxHeight = Math.min(
      resolvedMaxHeight,
      screenHeight - SCREEN_MARGIN * 2,
    );

    if (isCentered || !anchorRect) {
      return {
        top: SCREEN_MARGIN,
        left: SCREEN_MARGIN,
        opensUpward: false,
        effectiveMaxHeight: allowedMaxHeight,
      };
    }

    const cardW = cardSize.width || minWidth;
    const cardH = Math.min(cardSize.height || 0, allowedMaxHeight);

    const spaceBelow =
      screenHeight - (anchorRect.y + anchorRect.height) - SCREEN_MARGIN;
    const spaceAbove = anchorRect.y - SCREEN_MARGIN;

    let openUp = false;
    if (position === 'top') {
      openUp = true;
    } else if (position === 'bottom') {
      openUp = false;
    } else {
      openUp = spaceBelow < cardH + anchorOffset && spaceAbove > spaceBelow;
    }

    let computedTop = openUp
      ? anchorRect.y - cardH - anchorOffset
      : anchorRect.y + anchorRect.height + anchorOffset;

    computedTop = Math.max(
      SCREEN_MARGIN,
      Math.min(
        computedTop,
        Math.max(SCREEN_MARGIN, screenHeight - cardH - SCREEN_MARGIN),
      ),
    );

    let computedLeft = anchorRect.x;
    if (computedLeft + cardW > screenWidth - SCREEN_MARGIN) {
      computedLeft = anchorRect.x + anchorRect.width - cardW;
    }
    computedLeft = Math.max(
      SCREEN_MARGIN,
      Math.min(
        computedLeft,
        Math.max(SCREEN_MARGIN, screenWidth - cardW - SCREEN_MARGIN),
      ),
    );

    return {
      top: computedTop,
      left: computedLeft,
      opensUpward: openUp,
      effectiveMaxHeight: allowedMaxHeight,
    };
  }, [
    isCentered,
    anchorRect,
    cardSize.width,
    cardSize.height,
    minWidth,
    resolvedMaxHeight,
    screenWidth,
    screenHeight,
    position,
    anchorOffset,
  ]);

  const scale = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.94, 1],
  });

  const translateY = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [isCentered ? 10 : opensUpward ? 8 : -8, 0],
  });

  const hasHeader = Boolean(title || subtitle);

  const cardInner = (
    <>
      {backgroundGradient && backgroundGradient.length >= 2 ? (
        <LinearGradient
          pointerEvents="none"
          colors={backgroundGradient}
          start={gradientStart}
          end={gradientEnd}
          style={StyleSheet.absoluteFill}
        />
      ) : null}

      {/* Шапка + кнопка закрытия */}
      {(hasHeader || showCloseButton) && (
        <View
          style={[
            styles.headerRow,
            !hasHeader && styles.headerRowCloseOnly,
            hasHeader &&
              headerDivider && {
                borderBottomWidth: headerDividerThickness,
                borderBottomColor: headerDividerColor ?? theme.colors.divider,
              },
          ]}
        >
          {hasHeader ? (
            <View style={styles.headerText}>
              {title ? (
                <Text
                  style={[
                    styles.title,
                    { color: theme.colors.text },
                    titleStyle,
                  ]}
                >
                  {title}
                </Text>
              ) : null}
              {subtitle ? (
                <Text
                  style={[
                    styles.subtitle,
                    { color: theme.colors.secondaryText },
                    subtitleStyle,
                  ]}
                >
                  {subtitle}
                </Text>
              ) : null}
            </View>
          ) : null}

          {showCloseButton && (
            <Pressable
              onPress={onDismiss}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Закрыть"
              style={({ pressed }) => [
                styles.closeButton,
                pressed && styles.closePressed,
              ]}
            >
              <Icon
                name="close"
                size={22}
                color={closeIconColor ?? theme.colors.secondaryText}
              />
            </Pressable>
          )}
        </View>
      )}

      {/* Содержимое */}
      {scrollable ? (
        <ScrollView
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.body, bodyStyle]}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.body, bodyStyle]}>{children}</View>
      )}
    </>
  );

  const staticCardStyle: StyleProp<ViewStyle> = [
    styles.card,
    {
      backgroundColor: theme.colors.modal.background,
      borderColor: theme.colors.modal.border,
      minWidth,
      maxWidth: resolvedMaxWidth,
      maxHeight: effectiveMaxHeight,
      ...(width !== undefined ? { width } : null),
    },
    contentStyle,
  ];

  return (
    <>
      {hasAnchor && !pointAnchor ? (
        <View
          ref={anchorRef}
          collapsable={false}
          style={anchorContainerStyle}
          onTouchStart={
            openAtTouchPoint
              ? (e) => {
                  const { pageX, pageY } = e.nativeEvent;
                  if (Number.isFinite(pageX) && Number.isFinite(pageY)) {
                    lastTouchRef.current = { x: pageX, y: pageY };
                  }
                }
              : undefined
          }
        >
          {anchor as ReactNode}
        </View>
      ) : null}

      <Modal
        visible={visible}
        transparent
        animationType="none"
        statusBarTranslucent
        onRequestClose={onDismiss}
      >
        <View
          style={[
            styles.overlay,
            isCentered && styles.overlayCentered,
            { backgroundColor: resolvedBackdropColor },
          ]}
        >
          {/* Нажатие вне окна закрывает его */}
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={closeOnBackdropPress ? onDismiss : undefined}
            accessibilityRole="button"
            accessibilityLabel="Закрыть окно"
          />

          {isCentered ? (
            <Animated.View
              testID={testID}
              style={[
                staticCardStyle,
                width === undefined && { width: '88%' },
                {
                  opacity: isReady ? animValue : 0,
                  transform: [{ scale }, { translateY }],
                },
              ]}
            >
              {cardInner}
            </Animated.View>
          ) : (
            <Animated.View
              testID={testID}
              onLayout={handleCardLayout}
              style={[
                staticCardStyle,
                styles.anchoredCard,
                {
                  top,
                  left,
                  opacity: isReady ? animValue : 0,
                  transform: [{ scale }, { translateY }],
                },
              ]}
            >
              {cardInner}
            </Animated.View>
          )}
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
  },
  overlayCentered: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: SCREEN_MARGIN,
  },
  card: {
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
    elevation: 10,
    boxShadow: '0px 6px 20px rgba(0, 0, 0, 0.22)',
  },
  anchoredCard: {
    position: 'absolute',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 10,
    gap: 8,
  },
  headerRowCloseOnly: {
    justifyContent: 'flex-end',
    paddingBottom: 0,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 22,
  },
  subtitle: {
    fontSize: 13,
    marginTop: 2,
    lineHeight: 18,
  },
  closeButton: {
    padding: 2,
    borderRadius: 14,
  },
  closePressed: {
    opacity: 0.55,
  },
  body: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});

export default memo(InfoModal);
