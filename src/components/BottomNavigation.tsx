import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  BackHandler,
  Keyboard,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import BottomBar, { BottomBarItem, BottomBarProps } from './BottomBar';
import {
  BottomNavigationContext,
  BottomNavigationContextValue,
  BottomNavigationSceneContext,
} from './BottomNavigationContext';
import { useTheme } from '../theme/chlibTheme';

/**
 * Пропсы, передаваемые в экран внутри `BottomNavigation`.
 */
export interface BottomNavigationSceneProps {
  /** Текущий маршрут (вкладка). */
  route: BottomNavigationRoute;

  /** Активна ли эта вкладка в данный момент. */
  isActive: boolean;

  /** Программный переход на другую вкладку по её `key`. */
  jumpTo: (key: string) => void;
}

/**
 * Описание маршрута (экрана + вкладки) для `BottomNavigation`.
 */
export interface BottomNavigationRoute extends BottomBarItem {
  /** Функция рендера содержимого экрана. */
  renderScene?: (props: BottomNavigationSceneProps) => React.ReactNode;

  /** Компонент экрана (альтернатива `renderScene`). */
  component?: React.ComponentType<BottomNavigationSceneProps>;

  /** Скрыть вкладку из нижней панели (экран остаётся доступен программно через `jumpTo` / `navigate`). @default false */
  hidden?: boolean;

  /** Кастомное действие при нажатии на элемент в нижней панели (вместо переключения вкладки). */
  onPress?: () => void;
}

/**
 * Поведение системной кнопки «Назад» (Android) в `BottomNavigation`.
 * - `'initialRoute'` — возвращает на первую (начальную) вкладку
 * - `'history'` — возвращает по истории посещённых вкладок
 * - `'none'` — не перехватывает нажатие «Назад»
 */
export type BottomNavigationBackBehavior = 'none' | 'initialRoute' | 'history';

/**
 * Пропсы компонента `BottomNavigation`.
 */
export interface BottomNavigationProps {
  /** Список маршрутов (вкладок и их экранов). */
  routes: BottomNavigationRoute[];

  /** Ключ активной вкладки (контролируемый режим). */
  activeKey?: string;

  /** Ключ начальной вкладки (неконтролируемый режим). По умолчанию — первый маршрут. */
  defaultActiveKey?: string;

  /** Колбэк при смене активной вкладки. */
  onChange?: (key: string, index: number) => void;

  /**
   * Ленивое монтирование экранов: экран монтируется только при первом переходе на него.
   * @default true
   */
  lazy?: boolean;

  /**
   * Размонтировать неактивные экраны при переходе на другую вкладку.
   * При `false` (по умолчанию) состояние экранов и позиция скролла сохраняются.
   * @default false
   */
  unmountOnBlur?: boolean;

  /** Анимация переключения экранов (`'fade'` | `'none'`). @default 'fade' */
  animation?: 'none' | 'fade';

  /** Поведение системной кнопки «Назад» на Android. @default 'initialRoute' */
  backBehavior?: BottomNavigationBackBehavior;

  /** Автоматически скрывать нижнюю панель при открытии клавиатуры. @default false */
  hideOnKeyboard?: boolean;

  /** Дополнительные пропсы для встроенного `BottomBar`. */
  barProps?: Omit<BottomBarProps, 'items' | 'activeKey' | 'onChange'>;

  /** Кастомный рендер нижней панели вместо стандартного `BottomBar`. */
  renderBar?: (props: BottomBarProps) => React.ReactNode;

  /** Стили корневого контейнера `BottomNavigation`. */
  style?: StyleProp<ViewStyle>;

  /** Стили контейнера экранов. */
  sceneContainerStyle?: StyleProp<ViewStyle>;

  /** Идентификатор для автоматизированного тестирования. */
  testID?: string;
}

/**
 * Полноценная нижняя навигация (`BottomNavigation`) без сторонних зависимостей:
 * объединяет контейнер экранов (с сохранением состояния и ленивым монтированием)
 * и настраиваемую нижнюю панель `BottomBar`.
 */
function BottomNavigation({
  routes,
  activeKey: controlledActiveKey,
  defaultActiveKey,
  onChange,
  lazy = true,
  unmountOnBlur = false,
  animation = 'fade',
  backBehavior = 'initialRoute',
  hideOnKeyboard = false,
  barProps,
  renderBar,
  style,
  sceneContainerStyle,
  testID,
}: BottomNavigationProps) {
  const { theme } = useTheme();
  const initialKey = defaultActiveKey ?? routes[0]?.key ?? '';
  const isControlled = controlledActiveKey !== undefined;

  const [internalKey, setInternalKey] = useState<string>(initialKey);
  const currentKey = isControlled ? controlledActiveKey : internalKey;

  // Набор уже посещённых вкладок (для lazy + сохранения состояния)
  const [visitedKeys, setVisitedKeys] = useState<string[]>(() =>
    currentKey ? [currentKey] : [],
  );

  // История переходов для backBehavior="history"
  const historyRef = useRef<string[]>(currentKey ? [currentKey] : []);

  // Счётчик нажатий на каждую вкладку (для popToTopOnTabPress в StackNavigation)
  const [tabPressCounts, setTabPressCounts] = useState<Record<string, number>>(
    {},
  );

  // Скрытие панели при открытой клавиатуре
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  // Плавное появление активного экрана
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!currentKey) return;
    setVisitedKeys((prev) =>
      prev.includes(currentKey) ? prev : [...prev, currentKey],
    );
  }, [currentKey]);

  useEffect(() => {
    if (animation !== 'fade') {
      fadeAnim.setValue(1);
      return;
    }
    fadeAnim.setValue(0.85);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 160,
      useNativeDriver: true,
    }).start();
  }, [currentKey, animation, fadeAnim]);

  useEffect(() => {
    if (!hideOnKeyboard) {
      setKeyboardVisible(false);
      return;
    }
    const showSub = Keyboard.addListener('keyboardDidShow', () =>
      setKeyboardVisible(true),
    );
    const hideSub = Keyboard.addListener('keyboardDidHide', () =>
      setKeyboardVisible(false),
    );
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, [hideOnKeyboard]);

  const selectKey = useCallback(
    (key: string, pushHistory = true) => {
      const idx = routes.findIndex((r) => r.key === key);
      if (idx === -1 || key === currentKey) return;

      if (pushHistory) {
        const nextHistory = historyRef.current.filter((k) => k !== key);
        nextHistory.push(key);
        historyRef.current = nextHistory;
      }

      if (!isControlled) {
        setInternalKey(key);
      }
      onChange?.(key, idx);
    },
    [routes, currentKey, isControlled, onChange],
  );

  const jumpTo = useCallback(
    (key: string) => {
      selectKey(key, true);
    },
    [selectKey],
  );

  // Обработка аппаратной кнопки «Назад» на Android
  useEffect(() => {
    if (backBehavior === 'none') return;

    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (backBehavior === 'initialRoute') {
        if (initialKey && currentKey !== initialKey) {
          selectKey(initialKey, false);
          return true;
        }
        return false;
      }

      if (backBehavior === 'history') {
        if (historyRef.current.length > 1) {
          historyRef.current = historyRef.current.slice(0, -1);
          const prevKey = historyRef.current[historyRef.current.length - 1];
          if (prevKey) {
            selectKey(prevKey, false);
            return true;
          }
        }
        return false;
      }

      return false;
    });

    return () => sub.remove();
  }, [backBehavior, initialKey, currentKey, selectKey]);

  const hasTab = useCallback(
    (key: string) => routes.some((r) => r.key === key && !r.onPress),
    [routes],
  );

  const navContextValue = useMemo<BottomNavigationContextValue>(
    () => ({ activeKey: currentKey, jumpTo, hasTab }),
    [currentKey, jumpTo, hasTab],
  );

  const barItems = useMemo<BottomBarItem[]>(
    () =>
      routes
        .filter((route) => !route.hidden)
        .map(
          ({
            renderScene: _renderScene,
            component: _component,
            hidden: _hidden,
            onPress: _onPress,
            ...itemProps
          }) => itemProps,
        ),
    [routes],
  );

  const handleBarChange = useCallback(
    (key: string) => {
      const target = routes.find((r) => r.key === key);
      if (target?.onPress) {
        target.onPress();
        return;
      }
      setTabPressCounts((prev) => ({
        ...prev,
        [key]: (prev[key] ?? 0) + 1,
      }));
      selectKey(key, true);
    },
    [routes, selectKey],
  );

  const mergedBarProps: BottomBarProps = {
    ...barProps,
    items: barItems,
    activeKey: currentKey,
    onChange: handleBarChange,
  };

  return (
    <BottomNavigationContext.Provider value={navContextValue}>
      <View
        testID={testID}
        style={[
          styles.container,
          { backgroundColor: theme.colors.background },
          style,
        ]}
      >
        {/* Контейнер экранов */}
        <View style={[styles.sceneContainer, sceneContainerStyle]}>
          {routes.map((route) => {
            if (route.onPress && !route.renderScene && !route.component) {
              return null;
            }

            const isActive = route.key === currentKey;
            const isVisited = visitedKeys.includes(route.key);

            if (unmountOnBlur && !isActive) {
              return null;
            }
            if (lazy && !isVisited && !isActive) {
              return null;
            }

            const SceneComponent = route.component;
            const content = route.renderScene
              ? route.renderScene({ route, isActive, jumpTo })
              : SceneComponent
                ? React.createElement(SceneComponent, {
                    route,
                    isActive,
                    jumpTo,
                  })
                : null;

            return (
              <BottomNavigationSceneContext.Provider
                key={route.key}
                value={{
                  tabKey: route.key,
                  isActive,
                  tabPressCount: tabPressCounts[route.key] ?? 0,
                }}
              >
                <Animated.View
                  accessibilityElementsHidden={!isActive}
                  importantForAccessibility={
                    isActive ? 'auto' : 'no-hide-descendants'
                  }
                  style={[
                    styles.scene,
                    isActive ? styles.sceneActive : styles.sceneHidden,
                    isActive && animation === 'fade'
                      ? { opacity: fadeAnim }
                      : null,
                  ]}
                >
                  {content}
                </Animated.View>
              </BottomNavigationSceneContext.Provider>
            );
          })}
        </View>

        {/* Нижняя панель */}
        {!keyboardVisible &&
          (renderBar ? (
            renderBar(mergedBarProps)
          ) : (
            <BottomBar {...mergedBarProps} />
          ))}
      </View>
    </BottomNavigationContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  sceneContainer: {
    flex: 1,
    position: 'relative',
  },
  scene: {
    flex: 1,
  },
  sceneActive: {
    display: 'flex',
  },
  sceneHidden: {
    display: 'none',
  },
});

export default memo(BottomNavigation);
