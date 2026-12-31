import React, {
  memo,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Animated,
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
} from "react-native";
import { useTheme } from "../../theme/chlibTheme";
import LinearGradient, { LinearGradientPoint } from "../LinearGradient";
import { MenuContext } from "./MenuItem";

/**
 * Координаты точки на экране для позиционирования меню напрямую от места касания.
 */
export interface MenuAnchorPoint {
  x: number;
  y: number;
}

/**
 * Пропсы компонента выпадающего меню Menu.
 */
export interface MenuProps {
  /**
   * Управляет видимостью выпадающего меню.
   */
  visible: boolean;

  /**
   * Коллбек закрытия меню (вызывается при тапе вне меню, системной кнопке «Назад»
   * или при выборе пункта `Menu.Item` с `closeOnPress={true}`).
   */
  onDismiss: () => void;

  /**
   * Якорь, относительно которого открывается меню:
   * - `ReactNode` (например, `<Button />` или `<Icon />`) — меню автоматически измеряет его позицию на экране.
   * - `{ x, y }` — конкретные координаты точки нажатия (`pageX`, `pageY`).
   * - `false` / `null` / не передан — меню открывается по центру экрана (удобно для больших меню с группами).
   */
  anchor?: ReactNode | MenuAnchorPoint | false | null;

  /**
   * Опциональный заголовок вверху карточки меню (например, название объекта).
   */
  title?: string;

  /**
   * Стили заголовка меню.
   */
  titleStyle?: StyleProp<TextStyle>;

  /**
   * Содержимое меню (обычно элементы `<Menu.Item />` или группы `<Menu.Group />`).
   */
  children: ReactNode;

  /**
   * Открывать меню прямо в точке касания пальцем внутри `anchor`,
   * без ручного вычисления `{ x, y }` в коде приложения.
   * @default false
   */
  openAtTouchPoint?: boolean;

  /**
   * Направление выпадения меню:
   * - `'auto'` — автоматически вниз, а если снизу не хватает места — вверх (по умолчанию).
   * - `'bottom'` — всегда вниз от якоря.
   * - `'top'` — всегда вверх от якоря.
   * - `'center'` — по центру экрана (игнорируя позицию якоря).
   * @default 'auto'
   */
  position?: "auto" | "top" | "bottom" | "center";

  /**
   * Отступ между якорем и выпадающим меню в пикселях.
   * @default 4
   */
  anchorOffset?: number;

  /**
   * Минимальная ширина меню в пикселях.
   * @default 180
   */
  minWidth?: number;

  /**
   * Максимальная высота меню в пикселях (при превышении включается вертикальный скролл).
   * По умолчанию `320` для выпадающего меню и `80%` высоты экрана для центрированного.
   */
  maxHeight?: number;

  /**
   * Цвет полупрозрачного фона позади меню.
   * По умолчанию `'transparent'` для выпадающего меню и `'rgba(0, 0, 0, 0.5)'` для центрированного.
   */
  backdropColor?: string;

  /**
   * Стили контейнера-обёртки вокруг `anchor` (если `anchor` — ReactNode).
   */
  anchorContainerStyle?: StyleProp<ViewStyle>;

  /**
   * Стили карточки выпадающего меню.
   */
  contentStyle?: StyleProp<ViewStyle>;

  /**
   * Градиентный фон карточки меню (массив из 2+ цветов).
   */
  backgroundGradient?: string[];

  /** Начальная точка градиента (`{ x, y }`). @default { x: 0, y: 0 } */
  gradientStart?: LinearGradientPoint;

  /** Конечная точка градиента (`{ x, y }`). @default { x: 0, y: 1 } */
  gradientEnd?: LinearGradientPoint;

  /**
   * Идентификатор для автоматизированного тестирования.
   */
  testID?: string;
}

interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

const SCREEN_MARGIN = 8;

function isAnchorPoint(
  anchor: ReactNode | MenuAnchorPoint | false | null | undefined
): anchor is MenuAnchorPoint {
  return (
    typeof anchor === "object" &&
    anchor !== null &&
    !React.isValidElement(anchor) &&
    "x" in anchor &&
    "y" in anchor &&
    typeof (anchor as MenuAnchorPoint).x === "number" &&
    typeof (anchor as MenuAnchorPoint).y === "number"
  );
}

/**
 * Компонент выпадающего меню (`Menu`).
 * - При передаче `anchor` (элемент или `{ x, y }`) автоматически измеряет позицию и открывается вниз или вверх.
 * - При `anchor={false}` (или без `anchor`, или при `position="center"`) открывается по центру экрана.
 */
function Menu({
  visible,
  onDismiss,
  anchor,
  openAtTouchPoint = false,
  title,
  titleStyle,
  children,
  position = "auto",
  anchorOffset = 4,
  minWidth = 180,
  maxHeight,
  backdropColor,
  anchorContainerStyle,
  contentStyle,
  backgroundGradient,
  gradientStart,
  gradientEnd,
  testID,
}: MenuProps) {
  const { theme } = useTheme();
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();

  const anchorRef = useRef<React.ComponentRef<typeof View>>(null);
  const lastTouchRef = useRef<MenuAnchorPoint | null>(null);
  const [anchorRect, setAnchorRect] = useState<Rect | null>(null);
  const [menuSize, setMenuSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  // Анимация плавного появления (opacity + scale)
  const animValue = useRef(new Animated.Value(0)).current;

  const hasAnchor = anchor !== undefined && anchor !== null && anchor !== false;
  const pointAnchor = isAnchorPoint(anchor) ? anchor : null;
  const isCentered = !hasAnchor || position === "center";

  const resolvedBackdropColor =
    backdropColor ?? (isCentered ? "rgba(0, 0, 0, 0.5)" : "transparent");
  const resolvedMaxHeight =
    maxHeight ?? (isCentered ? Math.round(screenHeight * 0.8) : 320);

  // Измеряем позицию якоря каждый раз, когда меню открывается
  useEffect(() => {
    if (!visible) {
      animValue.setValue(0);
      setMenuSize({ width: 0, height: 0 });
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

    anchorRef.current?.measureInWindow((x, y, width, height) => {
      setAnchorRect({
        x: Number.isFinite(x) ? x : SCREEN_MARGIN,
        y: Number.isFinite(y) ? y : SCREEN_MARGIN,
        width: Number.isFinite(width) ? width : 0,
        height: Number.isFinite(height) ? height : 0,
      });
    });
  }, [visible, isCentered, openAtTouchPoint, pointAnchor?.x, pointAnchor?.y, animValue]);

  // Запускаем анимацию, как только известны координаты (для centered — сразу при visible)
  const isReady = isCentered
    ? visible
    : Boolean(visible && anchorRect && menuSize.width > 0 && menuSize.height > 0);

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

  const handleMenuLayout = useCallback((e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setMenuSize((prev) =>
      prev.width === width && prev.height === height
        ? prev
        : { width, height }
    );
  }, []);

  // Вычисляем финальные координаты выпадающего меню (вниз или вверх, влево или вправо)
  const { top, left, opensUpward, effectiveMaxHeight } = useMemo(() => {
    const allowedMaxHeight = Math.min(
      resolvedMaxHeight,
      screenHeight - SCREEN_MARGIN * 2
    );

    if (isCentered || !anchorRect) {
      return {
        top: SCREEN_MARGIN,
        left: SCREEN_MARGIN,
        opensUpward: false,
        effectiveMaxHeight: allowedMaxHeight,
      };
    }

    const menuW = menuSize.width || minWidth;
    const menuH = Math.min(menuSize.height || 0, allowedMaxHeight);

    const spaceBelow =
      screenHeight - (anchorRect.y + anchorRect.height) - SCREEN_MARGIN;
    const spaceAbove = anchorRect.y - SCREEN_MARGIN;

    // Решаем, открывать вверх или вниз
    let openUp = false;
    if (position === "top") {
      openUp = true;
    } else if (position === "bottom") {
      openUp = false;
    } else {
      openUp = spaceBelow < menuH + anchorOffset && spaceAbove > spaceBelow;
    }

    let computedTop = openUp
      ? anchorRect.y - menuH - anchorOffset
      : anchorRect.y + anchorRect.height + anchorOffset;

    computedTop = Math.max(
      SCREEN_MARGIN,
      Math.min(
        computedTop,
        Math.max(SCREEN_MARGIN, screenHeight - menuH - SCREEN_MARGIN)
      )
    );

    let computedLeft = anchorRect.x;
    if (computedLeft + menuW > screenWidth - SCREEN_MARGIN) {
      computedLeft = anchorRect.x + anchorRect.width - menuW;
    }
    computedLeft = Math.max(
      SCREEN_MARGIN,
      Math.min(
        computedLeft,
        Math.max(SCREEN_MARGIN, screenWidth - menuW - SCREEN_MARGIN)
      )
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
    menuSize.width,
    menuSize.height,
    minWidth,
    resolvedMaxHeight,
    screenWidth,
    screenHeight,
    position,
    anchorOffset,
  ]);

  const contextValue = useMemo(() => ({ onDismiss }), [onDismiss]);

  const translateY = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [isCentered ? 0 : opensUpward ? 8 : -8, 0],
  });

  const scale = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.95, 1],
  });

  return (
    <>
      {/* Обёртка вокруг anchor (если передан React-компонент) */}
      {hasAnchor && !pointAnchor ? (
        <View
          ref={anchorRef}
          collapsable={false}
          onTouchStart={(e) => {
            lastTouchRef.current = {
              x: e.nativeEvent.pageX,
              y: e.nativeEvent.pageY,
            };
          }}
          style={[
            styles.anchorContainer,
            openAtTouchPoint && styles.anchorFullWidth,
            anchorContainerStyle,
          ]}
        >
          {anchor as ReactNode}
        </View>
      ) : null}

      <Modal
        transparent
        visible={visible}
        animationType="none"
        onRequestClose={onDismiss}
      >
        <View
          style={[
            styles.overlay,
            isCentered && styles.centeredOverlay,
            { backgroundColor: resolvedBackdropColor },
          ]}
        >
          {/* Фон для закрытия меню при нажатии снаружи */}
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={onDismiss}
            accessibilityLabel="Закрыть меню"
          />

          {isCentered || anchorRect ? (
            <Animated.View
              testID={testID}
              onLayout={isCentered ? undefined : handleMenuLayout}
              style={[
                styles.menuCard,
                isCentered
                  ? styles.centeredCard
                  : {
                    position: "absolute",
                    top,
                    left,
                    minWidth,
                    maxWidth: screenWidth - SCREEN_MARGIN * 2,
                  },
                {
                  maxHeight: effectiveMaxHeight,
                  backgroundColor: theme.colors.list.background,
                  borderColor: theme.colors.list.border,
                  opacity: isReady ? animValue : 0,
                  transform: [{ translateY }, { scale }],
                },
                contentStyle,
              ]}
            >
              <MenuContext.Provider value={contextValue}>
                {backgroundGradient && backgroundGradient.length >= 2 ? (
                  <LinearGradient
                    pointerEvents="none"
                    colors={backgroundGradient}
                    start={gradientStart}
                    end={gradientEnd}
                    style={StyleSheet.absoluteFill}
                  />
                ) : null}
                {title ? (
                  <Text
                    numberOfLines={1}
                    style={[
                      styles.menuTitle,
                      { color: theme.colors.list.title },
                      titleStyle,
                    ]}
                  >
                    {title}
                  </Text>
                ) : null}
                <ScrollView
                  bounces={false}
                  showsVerticalScrollIndicator={false}
                  keyboardShouldPersistTaps="handled"
                >
                  {children}
                </ScrollView>
              </MenuContext.Provider>
            </Animated.View>
          ) : null}
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  anchorContainer: {
    alignSelf: "flex-start",
  },
  anchorFullWidth: {
    alignSelf: "stretch",
    width: "100%",
  },
  overlay: {
    flex: 1,
  },
  centeredOverlay: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  menuCard: {
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    paddingVertical: 8,
    overflow: "hidden",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
  },
  centeredCard: {
    width: "90%",
    maxWidth: 380,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 10,
  },
});

export default memo(Menu);
