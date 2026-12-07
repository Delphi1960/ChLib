import React, { memo, useEffect, useRef } from 'react';
import {
  Animated,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import Icon from './Icon';
import Badge from './Badge';
import { useTheme } from '../theme/chlibTheme';

/**
 * Описание одной вкладки в `BottomBar`.
 */
export interface BottomBarItem {
  /** Уникальный ключ вкладки. */
  key: string;

  /** Подпись под иконкой. */
  label?: string;

  /** Имя векторной иконки (используется по умолчанию / в неактивном состоянии). */
  iconName?: string;

  /** Имя векторной иконки в активном состоянии (если не задано — используется `iconName`). */
  activeIconName?: string;

  /** Семейство векторных иконок (например, `'MaterialCommunityIcons'`, `'FontAwesome'`). */
  iconFamily?: string;

  /** Кастомный рендер иконки (элемент или функция `(active, color, size) => ReactNode`). */
  icon?:
    | React.ReactNode
    | ((active: boolean, color: string, size: number) => React.ReactNode);

  /**
   * Бейдж на иконке:
   * - `true` — компактная точка
   * - число > 0 или непустая строка — текстовый бейдж
   * - `false`, `0`, `''`, `undefined` — бейдж скрыт
   */
  badge?: number | string | boolean;

  /** Максимальное число для числового бейджа (например, `99` -> `99+`). @default 99 */
  badgeMaxCount?: number;

  /** Цвет фона бейджа. */
  badgeBackgroundColor?: string;

  /** Отключает нажатие на вкладку. @default false */
  disabled?: boolean;

  /** Описание для скринридеров (TalkBack / VoiceOver). */
  accessibilityLabel?: string;

  /** Идентификатор для автоматизированного тестирования. */
  testID?: string;
}

/**
 * Вариант оформления нижней панели.
 * - `'default'` — классическая панель во всю ширину внизу экрана
 * - `'floating'` — парящая скруглённая панель с отступами и тенью
 */
export type BottomBarVariant = 'default' | 'floating';

/**
 * Стиль индикатора активной вкладки.
 * - `'pill'` — мягкая «пилюля» вокруг иконки (Material 3)
 * - `'line'` — тонкая полоска сверху вкладки
 * - `'none'` — без индикатора (только цвет иконки и текста)
 */
export type BottomBarIndicatorStyle = 'pill' | 'line' | 'none';

/**
 * Пропсы компонента `BottomBar`.
 */
export interface BottomBarProps {
  /** Список вкладок нижней панели. */
  items: BottomBarItem[];

  /** Ключ текущей активной вкладки. */
  activeKey: string;

  /** Колбэк при выборе вкладки. */
  onChange: (key: string, index: number) => void;

  /** Колбэк при долгом нажатии на вкладку. */
  onLongPress?: (key: string, index: number) => void;

  /** Вариант оформления панели (`'default'` | `'floating'`). @default 'default' */
  variant?: BottomBarVariant;

  /** Стиль индикатора активной вкладки (`'pill'` | `'line'` | `'none'`). @default 'pill' */
  indicatorStyle?: BottomBarIndicatorStyle;

  /**
   * Отображение подписей вкладок:
   * - `true` — показывать всегда
   * - `false` — скрыть все подписи
   * - `'active-only'` — показывать только у активной вкладки
   * @default true
   */
  showLabels?: boolean | 'active-only';

  /** Цвет активной иконки и подписи. */
  activeColor?: string;

  /** Цвет неактивной иконки и подписи. */
  inactiveColor?: string;

  /** Цвет фона/полоски индикатора активной вкладки. */
  indicatorColor?: string;

  /** Цвет фона панели. */
  backgroundColor?: string;

  /** Цвет границы панели. */
  borderColor?: string;

  /** Размер иконки в пикселях. @default 24 */
  iconSize?: number;

  /** Базовая высота панели (без учёта `bottomInset`). @default 64 */
  height?: number;

  /**
   * Нижний системный отступ (например, `insets.bottom` из `react-native-safe-area-context`).
   * @default 0
   */
  bottomInset?: number;

  /** Включает плавную анимацию индикатора. @default true */
  animated?: boolean;

  /** Дополнительные стили внешнего контейнера панели. */
  style?: StyleProp<ViewStyle>;

  /** Дополнительные стили каждой вкладки. */
  itemStyle?: StyleProp<ViewStyle>;

  /** Дополнительные стили текста подписи. */
  labelStyle?: StyleProp<TextStyle>;

  /** Дополнительные стили текста подписи активной вкладки. */
  activeLabelStyle?: StyleProp<TextStyle>;

  /** Идентификатор для автоматизированного тестирования. */
  testID?: string;
}

interface BottomBarTabButtonProps {
  item: BottomBarItem;
  index: number;
  isActive: boolean;
  indicatorStyle: BottomBarIndicatorStyle;
  showLabels: boolean | 'active-only';
  activeColor: string;
  inactiveColor: string;
  indicatorColor: string;
  iconSize: number;
  animated: boolean;
  itemStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  activeLabelStyle?: StyleProp<TextStyle>;
  onChange: (key: string, index: number) => void;
  onLongPress?: (key: string, index: number) => void;
}

const BottomBarTabButton = memo(function BottomBarTabButton({
  item,
  index,
  isActive,
  indicatorStyle,
  showLabels,
  activeColor,
  inactiveColor,
  indicatorColor,
  iconSize,
  animated,
  itemStyle,
  labelStyle,
  activeLabelStyle,
  onChange,
  onLongPress,
}: BottomBarTabButtonProps) {
  const anim = useRef(new Animated.Value(isActive ? 1 : 0)).current;

  useEffect(() => {
    if (!animated) {
      anim.setValue(isActive ? 1 : 0);
      return;
    }
    Animated.spring(anim, {
      toValue: isActive ? 1 : 0,
      useNativeDriver: true,
      speed: 22,
      bounciness: 6,
    }).start();
  }, [isActive, animated, anim]);

  const color = isActive ? activeColor : inactiveColor;
  const resolvedIconName =
    isActive && item.activeIconName ? item.activeIconName : item.iconName;

  const shouldShowLabel =
    Boolean(item.label) &&
    (showLabels === true || (showLabels === 'active-only' && isActive));

  const hasBadge =
    item.badge === true ||
    (typeof item.badge === 'number' && item.badge > 0) ||
    (typeof item.badge === 'string' && item.badge.length > 0);

  const badgeIsDot = item.badge === true;

  const renderIcon = () => {
    if (typeof item.icon === 'function') {
      return item.icon(isActive, color, iconSize);
    }
    if (item.icon !== undefined) {
      return item.icon;
    }
    if (resolvedIconName) {
      return (
        <Icon
          name={resolvedIconName}
          family={item.iconFamily}
          size={iconSize}
          color={color}
        />
      );
    }
    return null;
  };

  const pillScaleX = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.55, 1],
  });

  const lineScaleX = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.2, 1],
  });

  return (
    <Pressable
      testID={item.testID}
      disabled={item.disabled}
      onPress={() => onChange(item.key, index)}
      onLongPress={onLongPress ? () => onLongPress(item.key, index) : undefined}
      accessibilityRole="tab"
      accessibilityLabel={item.accessibilityLabel ?? item.label ?? item.key}
      accessibilityState={{ selected: isActive, disabled: Boolean(item.disabled) }}
      style={({ pressed }) => [
        styles.tabButton,
        item.disabled && styles.tabDisabled,
        pressed && !item.disabled && styles.tabPressed,
        itemStyle,
      ]}
    >
      {/* Индикатор-полоска сверху */}
      {indicatorStyle === 'line' && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.topLine,
            {
              backgroundColor: activeColor,
              opacity: anim,
              transform: [{ scaleX: lineScaleX }],
            },
          ]}
        />
      )}

      {/* Контейнер иконки + пилюля + бейдж */}
      <View style={styles.iconWrapper}>
        {indicatorStyle === 'pill' && (
          <Animated.View
            pointerEvents="none"
            style={[
              styles.pillIndicator,
              {
                backgroundColor: indicatorColor,
                opacity: anim,
                transform: [{ scaleX: pillScaleX }],
              },
            ]}
          />
        )}

        {renderIcon()}

        {hasBadge && (
          <View
            pointerEvents="none"
            style={[
              styles.badgeAnchor,
              badgeIsDot ? styles.badgeAnchorDot : styles.badgeAnchorCounter,
            ]}
          >
            <Badge
              size={badgeIsDot ? 16 : 18}
              maxCount={item.badgeMaxCount ?? 99}
              backgroundColor={item.badgeBackgroundColor}
            >
              {badgeIsDot ? undefined : item.badge}
            </Badge>
          </View>
        )}
      </View>

      {/* Подпись */}
      {shouldShowLabel && (
        <Text
          numberOfLines={1}
          style={[
            styles.label,
            { color },
            isActive && styles.activeLabel,
            labelStyle,
            isActive && activeLabelStyle,
          ]}
        >
          {item.label}
        </Text>
      )}
    </Pressable>
  );
});

/**
 * Нижняя панель навигации (`BottomBar`) на чистых примитивах React Native.
 * Поддерживает иконки, подписи, `Badge`, режимы `'default'` и `'floating'`,
 * анимированный индикатор (`'pill'`, `'line'`, `'none'`) и автоматическую тему.
 */
function BottomBar({
  items,
  activeKey,
  onChange,
  onLongPress,
  variant = 'default',
  indicatorStyle = 'pill',
  showLabels = true,
  activeColor,
  inactiveColor,
  indicatorColor,
  backgroundColor,
  borderColor,
  iconSize = 24,
  height = 64,
  bottomInset = 0,
  animated = true,
  style,
  itemStyle,
  labelStyle,
  activeLabelStyle,
  testID,
}: BottomBarProps) {
  const { theme } = useTheme();
  const isDark = theme.mode === 'dark';

  const resolvedBg = backgroundColor ?? theme.colors.bottomBar.background;
  const resolvedBorder = borderColor ?? theme.colors.bottomBar.border;
  const resolvedActive = activeColor ?? theme.colors.bottomBar.activeColor;
  const resolvedInactive = inactiveColor ?? theme.colors.bottomBar.inactiveColor;
  const resolvedIndicator =
    indicatorColor ?? theme.colors.bottomBar.indicatorBackground;

  const isFloating = variant === 'floating';

  const containerStyle: ViewStyle = isFloating
    ? {
        backgroundColor: resolvedBg,
        borderColor: resolvedBorder,
        borderWidth: 1,
        borderRadius: 24,
        marginHorizontal: 16,
        marginBottom: 12 + bottomInset,
        height,
        elevation: 6,
        boxShadow: isDark
          ? '0px 6px 16px rgba(0, 0, 0, 0.45)'
          : '0px 4px 14px rgba(15, 23, 42, 0.12)',
      }
    : {
        backgroundColor: resolvedBg,
        borderTopColor: resolvedBorder,
        borderTopWidth: StyleSheet.hairlineWidth,
        paddingBottom: bottomInset,
        minHeight: height + bottomInset,
      };

  return (
    <View
      testID={testID}
      accessibilityRole="tablist"
      style={[styles.bar, containerStyle, style]}
    >
      {items.map((item, index) => (
        <BottomBarTabButton
          key={item.key}
          item={item}
          index={index}
          isActive={item.key === activeKey}
          indicatorStyle={indicatorStyle}
          showLabels={showLabels}
          activeColor={resolvedActive}
          inactiveColor={resolvedInactive}
          indicatorColor={resolvedIndicator}
          iconSize={iconSize}
          animated={animated}
          itemStyle={itemStyle}
          labelStyle={labelStyle}
          activeLabelStyle={activeLabelStyle}
          onChange={onChange}
          onLongPress={onLongPress}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'stretch',
    justifyContent: 'space-around',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    paddingHorizontal: 4,
    position: 'relative',
  },
  tabDisabled: {
    opacity: 0.4,
  },
  tabPressed: {
    opacity: 0.72,
  },
  topLine: {
    position: 'absolute',
    top: 0,
    width: 36,
    height: 3,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
  },
  iconWrapper: {
    width: 56,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  pillIndicator: {
    ...StyleSheet.absoluteFill,
    borderRadius: 15,
  },
  badgeAnchor: {
    position: 'absolute',
  },
  badgeAnchorDot: {
    top: 1,
    right: 11,
  },
  badgeAnchorCounter: {
    top: -4,
    right: 4,
  },
  label: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 2,
    textAlign: 'center',
  },
  activeLabel: {
    fontWeight: '700',
  },
});

export default memo(BottomBar);
