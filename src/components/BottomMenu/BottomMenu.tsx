import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  DimensionValue,
  Modal,
  PanResponder,
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../../theme/chlibTheme';
import LinearGradient, { LinearGradientPoint } from '../LinearGradient';
import { BottomMenuContext } from './BottomMenuContext';
import BottomMenuItem, { BottomMenuItemProps } from './BottomMenuItem';

/**
 * Конфигурация пункта меню при передаче массивом через проп `items`.
 */
export interface BottomMenuItemConfig extends BottomMenuItemProps {
  /** Уникальный ключ пункта (опционально, по умолчанию используется индекс). */
  key?: string;
}

/**
 * Пропсы компонента `BottomMenu` (выдвижное нижнее меню / Action Sheet / Bottom Sheet).
 */
export interface BottomMenuProps {
  /** Видимость нижнего меню. */
  visible: boolean;

  /** Колбэк закрытия меню. */
  onClose: () => void;

  /** Заголовок в шапке меню. */
  title?: string;

  /** Подзаголовок в шапке меню. */
  subtitle?: string;

  /** Быстрый способ передать пункты меню массивом. */
  items?: BottomMenuItemConfig[];

  /** Произвольное содержимое меню (например, `<BottomMenu.Item />` или кастомная форма). */
  children?: React.ReactNode;

  /** Показывать полоску-ручку для перетаскивания сверху. @default true */
  showHandle?: boolean;

  /** Разрешить закрытие свайпом вниз за шапку/ручку. @default true */
  swipeToClose?: boolean;

  /** Закрывать меню при нажатии на затемнённый фон. @default true */
  closeOnBackdropPress?: boolean;

  /** Показывать кнопку отмены внизу меню. @default false */
  showCancelButton?: boolean;

  /** Текст кнопки отмены. @default 'Отмена' */
  cancelText?: string;

  /** Максимальная высота шторки. @default '80%' */
  maxHeight?: DimensionValue;

  /** Оборачивать содержимое в `ScrollView` (если контент длинный). @default true */
  scrollable?: boolean;

  /** Нижний системный отступ (например, `insets.bottom`). @default 0 */
  bottomInset?: number;

  /** Дополнительный элемент справа в шапке (например, кнопка сброса или закрытия). */
  headerRight?: React.ReactNode;

  /** Дополнительные стили контейнера шторки. */
  style?: StyleProp<ViewStyle>;

  /** Градиентный фон шторки нижнего меню (массив из 2+ цветов). */
  backgroundGradient?: string[];

  /** Начальная точка градиента (`{ x, y }`). @default { x: 0, y: 0 } */
  gradientStart?: LinearGradientPoint;

  /** Конечная точка градиента (`{ x, y }`). @default { x: 0, y: 1 } */
  gradientEnd?: LinearGradientPoint;

  /** Дополнительные стили области содержимого. */
  contentStyle?: StyleProp<ViewStyle>;

  /** Цвет затемнения фона. */
  backdropColor?: string;

  /** Идентификатор для автоматизированного тестирования. */
  testID?: string;
}

const SHEET_HIDDEN_OFFSET = Math.max(Dimensions.get('window').height * 0.65, 420);
const SWIPE_CLOSE_THRESHOLD = 80;

/**
 * Выдвижное нижнее меню (`BottomMenu` / Bottom Sheet / Action Sheet) на чистом React Native.
 * Поддерживает плавную анимацию выезда, закрытие свайпом вниз, массив `items`,
 * декларативные `<BottomMenu.Item />` и произвольный контент (`children`).
 */
function BottomMenu({
  visible,
  onClose,
  title,
  subtitle,
  items,
  children,
  showHandle = true,
  swipeToClose = true,
  closeOnBackdropPress = true,
  showCancelButton = false,
  cancelText = 'Отмена',
  maxHeight = '80%',
  scrollable = true,
  bottomInset = 0,
  headerRight,
  style,
  backgroundGradient,
  gradientStart,
  gradientEnd,
  contentStyle,
  backdropColor,
  testID,
}: BottomMenuProps) {
  const { theme } = useTheme();
  const [rendered, setRendered] = useState(visible);

  const translateY = useRef(new Animated.Value(SHEET_HIDDEN_OFFSET)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const animateClose = useCallback(
    (notifyParent: boolean) => {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: SHEET_HIDDEN_OFFSET,
          duration: 210,
          useNativeDriver: true,
        }),
        Animated.timing(backdropOpacity, {
          toValue: 0,
          duration: 180,
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (finished) {
          setRendered(false);
          if (notifyParent) {
            onCloseRef.current();
          }
        }
      });
    },
    [translateY, backdropOpacity],
  );

  useEffect(() => {
    if (visible) {
      setRendered(true);
      translateY.setValue(SHEET_HIDDEN_OFFSET);
      backdropOpacity.setValue(0);

      Animated.parallel([
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: true,
          damping: 24,
          stiffness: 260,
          mass: 0.9,
        }),
        Animated.timing(backdropOpacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else if (rendered) {
      animateClose(false);
    }
  }, [visible, rendered, translateY, backdropOpacity, animateClose]);

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => swipeToClose,
        onMoveShouldSetPanResponder: (_, gesture) =>
          swipeToClose && gesture.dy > 4 && Math.abs(gesture.dy) > Math.abs(gesture.dx),
        onPanResponderMove: (_, gesture) => {
          if (gesture.dy > 0) {
            translateY.setValue(gesture.dy);
          }
        },
        onPanResponderRelease: (_, gesture) => {
          if (gesture.dy > SWIPE_CLOSE_THRESHOLD || gesture.vy > 0.6) {
            animateClose(true);
          } else {
            Animated.spring(translateY, {
              toValue: 0,
              useNativeDriver: true,
              damping: 22,
              stiffness: 260,
            }).start();
          }
        },
        onPanResponderTerminate: () => {
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        },
      }),
    [swipeToClose, translateY, animateClose],
  );

  const contextValue = useMemo(() => ({ onClose }), [onClose]);

  if (!rendered) {
    return null;
  }

  const hasHeader = Boolean(title || subtitle || headerRight);
  const resolvedBackdrop = backdropColor ?? theme.colors.bottomMenu.backdrop;

  const bodyContent = (
    <>
      {items?.map(({ key: itemKey, divider: itemDivider, ...itemProps }, idx) => (
        <BottomMenuItem
          key={itemKey ?? `${itemProps.title}-${idx}`}
          {...itemProps}
          divider={itemDivider ?? idx < items.length - 1}
        />
      ))}
      {children}
    </>
  );

  return (
    <Modal
      visible={rendered}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <BottomMenuContext.Provider value={contextValue}>
        <View testID={testID} style={styles.root}>
          {/* Затемнённый фон */}
          <Animated.View
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: resolvedBackdrop, opacity: backdropOpacity },
            ]}
          >
            <Pressable
              style={StyleSheet.absoluteFill}
              onPress={closeOnBackdropPress ? onClose : undefined}
              accessibilityRole="button"
              accessibilityLabel="Закрыть меню"
            />
          </Animated.View>

          {/* Выдвижная шторка */}
          <Animated.View
            style={[
              styles.sheet,
              {
                maxHeight,
                backgroundColor: theme.colors.bottomMenu.background,
                borderColor: theme.colors.bottomMenu.border,
                paddingBottom: 12 + bottomInset,
                transform: [{ translateY }],
              },
              style,
            ]}
          >
            {/* Градиентный фон шторки */}
            {backgroundGradient && backgroundGradient.length >= 2 ? (
              <LinearGradient
                pointerEvents="none"
                colors={backgroundGradient}
                start={gradientStart}
                end={gradientEnd}
                style={StyleSheet.absoluteFill}
              />
            ) : null}

            {/* Зона свайпа (ручка + шапка) */}
            <View {...(swipeToClose ? panResponder.panHandlers : {})}>
              {showHandle && (
                <View style={styles.handleContainer}>
                  <View
                    style={[
                      styles.handle,
                      { backgroundColor: theme.colors.bottomMenu.handle },
                    ]}
                  />
                </View>
              )}

              {hasHeader && (
                <View
                  style={[
                    styles.header,
                    { borderBottomColor: theme.colors.bottomMenu.border },
                  ]}
                >
                  <View style={styles.headerText}>
                    {title ? (
                      <Text
                        numberOfLines={1}
                        style={[
                          styles.title,
                          { color: theme.colors.bottomMenu.title },
                        ]}
                      >
                        {title}
                      </Text>
                    ) : null}
                    {subtitle ? (
                      <Text
                        numberOfLines={2}
                        style={[
                          styles.subtitle,
                          { color: theme.colors.bottomMenu.subtitle },
                        ]}
                      >
                        {subtitle}
                      </Text>
                    ) : null}
                  </View>
                  {headerRight ? (
                    <View style={styles.headerRight}>{headerRight}</View>
                  ) : null}
                </View>
              )}
            </View>

            {/* Содержимое */}
            {scrollable ? (
              <ScrollView
                bounces={false}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={contentStyle}
              >
                {bodyContent}
              </ScrollView>
            ) : (
              <View style={contentStyle}>{bodyContent}</View>
            )}

            {/* Опциональная кнопка отмены */}
            {showCancelButton && (
              <View style={styles.cancelWrapper}>
                <Pressable
                  onPress={onClose}
                  accessibilityRole="button"
                  accessibilityLabel={cancelText}
                  style={({ pressed }) => [
                    styles.cancelButton,
                    { backgroundColor: theme.colors.bottomMenu.cancelBackground },
                    pressed && styles.cancelPressed,
                  ]}
                >
                  <Text
                    style={[
                      styles.cancelText,
                      { color: theme.colors.bottomMenu.title },
                    ]}
                  >
                    {cancelText}
                  </Text>
                </Pressable>
              </View>
            )}
          </Animated.View>
        </View>
      </BottomMenuContext.Provider>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderTopWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
    elevation: 16,
    boxShadow: '0px -6px 20px rgba(0, 0, 0, 0.2)',
  },
  handleContainer: {
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 6,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 6,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerText: {
    flex: 1,
  },
  headerRight: {
    marginLeft: 12,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  cancelWrapper: {
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  cancelButton: {
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelPressed: {
    opacity: 0.72,
  },
  cancelText: {
    fontSize: 15,
    fontWeight: '600',
  },
});

export default memo(BottomMenu);
