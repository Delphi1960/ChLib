import React, { memo, ReactNode, useEffect, useId, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextStyle,
  ViewStyle,
  StyleProp,
} from 'react-native';
import Icon from '../Icon';
import Divider from '../Divider';
import { useTheme } from '../../theme/chlibTheme';
import { AccordionGroupChannel, useListAccordionGroup } from './List';

// Глобальный реестр именованных групп аккордеонов (для `group="name"` или `group={true}` вне <List>)
const namedGroupChannels = new Map<
  string,
  { channel: AccordionGroupChannel; count: number }
>();

function getNamedGroupChannel(groupKey: string): AccordionGroupChannel {
  let entry = namedGroupChannels.get(groupKey);
  if (!entry) {
    const listeners = new Set<(openedId: string) => void>();
    entry = {
      count: 0,
      channel: {
        subscribe: (listener) => {
          listeners.add(listener);
          return () => {
            listeners.delete(listener);
            if (listeners.size === 0) {
              namedGroupChannels.delete(groupKey);
            }
          };
        },
        notifyOpen: (openedId) => {
          listeners.forEach((listener) => listener(openedId));
        },
      },
    };
    namedGroupChannels.set(groupKey, entry);
  }
  return entry.channel;
}

/**
 * Тип функции рендера для кастомных слотов (left, right, title, description).
 * Принимает текущее состояние раскрытия аккордеона `isExpanded`.
 */
export type ListAccordionRenderProp = (props: {
  isExpanded: boolean;
}) => ReactNode;

/**
 * Пропсы компонента ListAccordion.
 */
export interface ListAccordionProps {
  /**
   * Заголовок аккордеона.
   * Может быть строкой, готовым React-элементом или функцией рендера:
   * ({ isExpanded }) => ReactNode
   */
  title: ReactNode | ListAccordionRenderProp;

  /**
   * Стили текста заголовка (применяются, если title передан строкой).
   */
  titleStyle?: StyleProp<TextStyle>;

  /**
   * Описание / подзаголовок под заголовком.
   * Может быть строкой, React-элементом или функцией рендера:
   * ({ isExpanded }) => ReactNode
   */
  description?: ReactNode | ListAccordionRenderProp;

  /**
   * Стили текста описания (применяются, если description передан строкой).
   */
  descriptionStyle?: StyleProp<TextStyle>;

  /**
   * Имя векторной иконки (например, 'folder', 'account', 'file').
   * Используется, если не задан кастомный слот `left` или `right`.
   */
  icon?: string;

  /**
   * Размер векторной иконки в пикселях.
   * @default 24
   */
  iconSize?: number;

  /**
   * Цвет векторной иконки.
   * @default '#333'
   */
  iconColor?: string;

  /**
   * Дополнительные стили векторной иконки.
   */
  iconStyle?: StyleProp<TextStyle>;

  /**
   * Расположение векторной иконки:
   * - 'left': слева от заголовка
   * - 'right': справа перед шевроном
   * @default 'left'
   */
  iconPosition?: 'left' | 'right';

  /**
   * Кастомный слот слева от заголовка (например: аватар, локальная картинка Image, бейдж).
   * Принимает ReactNode или функцию рендера ({ isExpanded }).
   * Имеет приоритет над пропом `icon` (если задан, то `icon` слева не рендерится).
   */
  left?: ReactNode | ListAccordionRenderProp;

  /**
   * Кастомный слот справа (например: бейдж со значением, индикатор, переключатель Switch).
   * Принимает ReactNode или функцию рендера ({ isExpanded }).
   * Отображается перед шевроном (или вместо него при `showChevron={false}`).
   */
  right?: ReactNode | ListAccordionRenderProp;

  /**
   * Показывать ли стрелку раскрытия (шеврон) в правом краю.
   * @default true
   */
  showChevron?: boolean;

  /**
   * Алиас для `showChevron` (сохранен для обратной совместимости).
   */
  showShewron?: boolean;

  /**
   * Имя иконки шеврона в закрытом состоянии.
   * @default 'chevron-down'
   */
  chevronIcon?: string;

  /**
   * Имя иконки шеврона в раскрытом состоянии.
   * @default 'chevron-up'
   */
  chevronIconExpanded?: string;

  /**
   * Цвет иконки шеврона.
   * По умолчанию равен `iconColor` или '#333'.
   */
  chevronColor?: string;

  /**
   * Размер иконки шеврона в пикселях.
   * @default 24
   */
  chevronSize?: number;

  /**
   * Показывать ли горизонтальный разделитель (Divider) под аккордеоном.
   * @default false
   */
  showDivider?: boolean;

  /**
   * Цвет линии разделителя.
   */
  dividerColor?: string;

  /**
   * Толщина (высота) линии разделителя в пикселях.
   * @default 1
   */
  dividerHeight?: number;

  /**
   * Внешнее (контролируемое) состояние раскрытия списка.
   * Если не передано, аккордеон управляет состоянием сам (неконтролируемый режим).
   */
  expanded?: boolean;

  /**
   * Начальное состояние раскрытия для неконтролируемого режима (когда `expanded` не передан).
   * @default false
   */
  defaultExpanded?: boolean;

  /**
   * Группировка аккордеонов (режим «только один открыт одновременно»):
   * - `true` — объединяет аккордеоны внутри ближайшего `<List>` (или в общую группу, если без `<List>`).
   *   При раскрытии одного аккордеона другой открытый в той же группе автоматически закрывается.
   * - `string` — имя независимой группы (например, `'faq'`).
   * - `false` / `undefined` — аккордеон работает независимо.
   * @default false
   */
  group?: boolean | string;

  /**
   * Отключает нажатие на шапку аккордеона и визуально приглушает её.
   * @default false
   */
  disabled?: boolean;

  /**
   * Коллбек при нажатии на заголовок (шапку) аккордеона.
   */
  onPress?: () => void;

  /**
   * Идентификатор для автоматизированного тестирования.
   */
  testID?: string;

  /**
   * Стили внешнего контейнера всего компонента.
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Стили кнопки-шапки (Pressable).
   */
  headerStyle?: StyleProp<ViewStyle>;

  /**
   * Стили внутреннего контейнера заголовка и подзаголовка.
   */
  titleContainerStyle?: StyleProp<ViewStyle>;

  /**
   * Стили контейнера дочерних элементов (раскрытого содержимого).
   */
  childrenContainerStyle?: StyleProp<ViewStyle>;

  /**
   * Дочерние элементы списка (например, List.Item или любые другие компоненты).
   */
  children?: ReactNode;
}

/**
 * Компонент раскрывающегося списка (аккордеона).
 * Поддерживает кастомные заголовки, описания, слоты слева/справа,
 * гибкую настройку шеврона и встроенный разделитель.
 */
function ListAccordion({
  title,
  titleStyle,
  description,
  descriptionStyle,
  icon,
  iconSize = 24,
  iconColor,
  iconStyle,
  iconPosition = 'left',
  left,
  right,
  showChevron,
  showShewron,
  chevronIcon = 'chevron-down',
  chevronIconExpanded = 'chevron-up',
  chevronColor,
  chevronSize = 24,
  showDivider = false,
  dividerColor,
  dividerHeight,
  expanded: expandedProp,
  defaultExpanded = false,
  group = false,
  disabled = false,
  onPress,
  testID,
  style,
  headerStyle,
  titleContainerStyle,
  childrenContainerStyle,
  children,
}: ListAccordionProps) {
  const { theme } = useTheme();
  const listGroupChannel = useListAccordionGroup();
  const accordionId = useId();
  const resolvedIconColor = iconColor ?? theme.colors.list.icon;

  // Внутреннее состояние раскрытия (для неконтролируемого режима)
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);

  // Определяем канал синхронизации группы (если включён `group`)
  const activeGroupChannel: AccordionGroupChannel | null = !group
    ? null
    : typeof group === 'string'
      ? getNamedGroupChannel(group)
      : listGroupChannel ?? getNamedGroupChannel('__default__');

  // Подписываемся на открытие других аккордеонов в той же группе
  useEffect(() => {
    if (!activeGroupChannel || expandedProp !== undefined) return;

    return activeGroupChannel.subscribe((openedId) => {
      if (openedId !== accordionId) {
        setInternalExpanded(false);
      }
    });
  }, [activeGroupChannel, accordionId, expandedProp]);

  // Определяем итоговое состояние: если передан expanded снаружи — используем его, иначе внутреннее
  const isExpanded = expandedProp !== undefined ? expandedProp : internalExpanded;

  /**
   * Обработчик нажатия на шапку аккордеона:
   * Вызывает внешний коллбек onPress (если передан), переключает внутреннее состояние
   * и при включённом `group` закрывает остальные открытые аккордеоны этой группы.
   */
  const handlePress = () => {
    if (disabled) return;
    onPress?.();
    if (expandedProp === undefined) {
      const nextExpanded = !internalExpanded;
      setInternalExpanded(nextExpanded);
      if (nextExpanded && activeGroupChannel) {
        activeGroupChannel.notifyOpen(accordionId);
      }
    }
  };

  // Флаг видимости шеврона: включен по умолчанию, если явно не выключен через showChevron/showShewron
  const isChevronVisible = showChevron ?? showShewron ?? true;

  // Имя иконки шеврона в зависимости от того, раскрыт ли аккордеон
  const currentChevronName = isExpanded ? chevronIconExpanded : chevronIcon;

  /**
   * Рендер левой части шапки:
   * 1. Если передан кастомный слот `left` — рендерим его (поддерживает функцию рендера).
   * 2. Иначе, если задан `icon` и `iconPosition === 'left'`, выводим стандартную иконку.
   */
  const renderLeft = () => {
    if (left) {
      return typeof left === 'function' ? left({ isExpanded }) : left;
    }

    if (icon && iconPosition === 'left') {
      return (
        <View style={styles.iconWrapper}>
          <Icon
            name={icon}
            size={iconSize}
            color={resolvedIconColor}
            style={iconStyle}
          />
        </View>
      );
    }

    return null;
  };

  /**
   * Рендер заголовка:
   * 1. Функция рендера ({ isExpanded }) => ReactNode
   * 2. Строка => компонент <Text> со стилями
   * 3. Готовый ReactNode
   */
  const renderTitle = () => {
    if (typeof title === 'function') {
      return title({ isExpanded });
    }
    if (typeof title === 'string') {
      return (
        <Text style={[styles.title, { color: theme.colors.list.title }, titleStyle]}>
          {title}
        </Text>
      );
    }
    return title;
  };

  /**
   * Рендер подзаголовка/описания (если передан):
   * 1. Функция рендера ({ isExpanded }) => ReactNode
   * 2. Строка => компонент <Text> со стилями
   * 3. Готовый ReactNode
   */
  const renderDescription = () => {
    if (!description) return null;
    if (typeof description === 'function') {
      return description({ isExpanded });
    }
    if (typeof description === 'string') {
      return (
        <Text
          style={[
            styles.description,
            { color: theme.colors.list.description },
            descriptionStyle,
          ]}
        >
          {description}
        </Text>
      );
    }
    return description;
  };

  /**
   * Рендер правой части шапки (перед шевроном):
   * 1. Если передан кастомный слот `right` — рендерим его (поддерживает функцию рендера).
   * 2. Иначе, если задан `icon` и `iconPosition === 'right'`, выводим стандартную иконку.
   */
  const renderRightContent = () => {
    if (right) {
      return typeof right === 'function' ? right({ isExpanded }) : right;
    }

    if (icon && iconPosition === 'right') {
      return (
        <View style={styles.iconWrapper}>
          <Icon
            name={icon}
            size={iconSize}
            color={resolvedIconColor}
            style={iconStyle}
          />
        </View>
      );
    }

    return null;
  };

  return (
    <View testID={testID} style={[styles.container, style]}>
      {/* Кликабельная область шапки аккордеона */}
      <Pressable
        onPress={handlePress}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityState={{ expanded: isExpanded, disabled }}
        style={({ pressed }) => [
          styles.button,
          headerStyle,
          disabled && styles.disabled,
          !disabled && pressed && styles.pressed,
        ]}
      >
        <View style={styles.headerRow}>
          {/* Левая сторона: иконка/кастомный left + контейнер текстов (title и description) */}
          <View style={styles.leftContent}>
            {renderLeft()}
            <View style={[styles.titleContainer, titleContainerStyle]}>
              {renderTitle()}
              {renderDescription()}
            </View>
          </View>

          {/* Правая сторона: кастомный right/иконка + шеврон в крайнем правом положении */}
          <View style={styles.rightContent}>
            {renderRightContent()}
            {isChevronVisible && (
              <View style={styles.chevronWrapper}>
                <Icon
                  name={currentChevronName}
                  size={chevronSize}
                  color={chevronColor ?? iconColor ?? theme.colors.list.chevron}
                />
              </View>
            )}
          </View>
        </View>
      </Pressable>

      {/* Раскрывающийся блок с дочерними элементами */}
      {isExpanded && (
        <View style={[styles.childrenContainer, childrenContainerStyle]}>
          {children}
        </View>
      )}

      {/* Опциональный нижний разделитель */}
      {showDivider && (
        <Divider
          color={dividerColor}
          height={dividerHeight ?? 1}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  // Главный контейнер аккордеона
  container: {
    width: '100%',
  },
  // Область нажатия шапки
  button: {
    width: '100%',
  },
  pressed: {
    opacity: 0.7,
  },
  disabled: {
    opacity: 0.5,
  },
  // Строка шапки с распределением левой и правой части по краям
  headerRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  // Левая область (иконка + текст), занимает всё доступное свободное место
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  // Контейнер для центрирования заголовка и подзаголовка
  titleContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  // Правая область (кастомный правый слот + шеврон), прижата к правому краю
  rightContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  // Отступ для левой иконки
  iconWrapper: {
    marginRight: 10,
  },
  // Отступ для шеврона
  chevronWrapper: {
    marginLeft: 6,
  },
  // Стандартный стиль текста заголовка
  title: {
    fontSize: 16,
  },
  // Стандартный стиль текста описания/подзаголовка
  description: {
    fontSize: 13,
    marginTop: 2,
  },
  // Контейнер дочерних элементов списка со стандартным отступом слева
  childrenContainer: {
    width: '100%',
    paddingLeft: 16,
  },
});

export default memo(ListAccordion);
