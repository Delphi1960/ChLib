import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo, useEffect, useId, useState } from 'react';
import { View, Text, StyleSheet, Pressable, } from 'react-native';
import Icon from '../Icon';
import Divider from '../Divider';
import { useTheme } from '../../theme/chlibTheme';
import { useListAccordionGroup } from './List';
// Глобальный реестр именованных групп аккордеонов (для `group="name"` или `group={true}` вне <List>)
const namedGroupChannels = new Map();
function getNamedGroupChannel(groupKey) {
    let entry = namedGroupChannels.get(groupKey);
    if (!entry) {
        const listeners = new Set();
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
 * Компонент раскрывающегося списка (аккордеона).
 * Поддерживает кастомные заголовки, описания, слоты слева/справа,
 * гибкую настройку шеврона и встроенный разделитель.
 */
function ListAccordion({ title, titleStyle, description, descriptionStyle, icon, iconSize = 24, iconColor, iconStyle, iconPosition = 'left', left, right, showChevron, showShewron, chevronIcon = 'chevron-down', chevronIconExpanded = 'chevron-up', chevronColor, chevronSize = 24, showDivider = false, dividerColor, dividerHeight, expanded: expandedProp, defaultExpanded = false, group = false, disabled = false, onPress, testID, style, headerStyle, titleContainerStyle, childrenContainerStyle, children, }) {
    const { theme } = useTheme();
    const listGroupChannel = useListAccordionGroup();
    const accordionId = useId();
    const resolvedIconColor = iconColor ?? theme.colors.list.icon;
    // Внутреннее состояние раскрытия (для неконтролируемого режима)
    const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
    // Определяем канал синхронизации группы (если включён `group`)
    const activeGroupChannel = !group
        ? null
        : typeof group === 'string'
            ? getNamedGroupChannel(group)
            : listGroupChannel ?? getNamedGroupChannel('__default__');
    // Подписываемся на открытие других аккордеонов в той же группе
    useEffect(() => {
        if (!activeGroupChannel || expandedProp !== undefined)
            return;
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
        if (disabled)
            return;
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
            return (_jsx(View, { style: styles.iconWrapper, children: _jsx(Icon, { name: icon, size: iconSize, color: resolvedIconColor, style: iconStyle }) }));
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
            return (_jsx(Text, { style: [styles.title, { color: theme.colors.list.title }, titleStyle], children: title }));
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
        if (!description)
            return null;
        if (typeof description === 'function') {
            return description({ isExpanded });
        }
        if (typeof description === 'string') {
            return (_jsx(Text, { style: [
                    styles.description,
                    { color: theme.colors.list.description },
                    descriptionStyle,
                ], children: description }));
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
            return (_jsx(View, { style: styles.iconWrapper, children: _jsx(Icon, { name: icon, size: iconSize, color: resolvedIconColor, style: iconStyle }) }));
        }
        return null;
    };
    return (_jsxs(View, { testID: testID, style: [styles.container, style], children: [_jsx(Pressable, { onPress: handlePress, disabled: disabled, accessibilityRole: "button", accessibilityState: { expanded: isExpanded, disabled }, style: ({ pressed }) => [
                    styles.button,
                    headerStyle,
                    disabled && styles.disabled,
                    !disabled && pressed && styles.pressed,
                ], children: _jsxs(View, { style: styles.headerRow, children: [_jsxs(View, { style: styles.leftContent, children: [renderLeft(), _jsxs(View, { style: [styles.titleContainer, titleContainerStyle], children: [renderTitle(), renderDescription()] })] }), _jsxs(View, { style: styles.rightContent, children: [renderRightContent(), isChevronVisible && (_jsx(View, { style: styles.chevronWrapper, children: _jsx(Icon, { name: currentChevronName, size: chevronSize, color: chevronColor ?? iconColor ?? theme.colors.list.chevron }) }))] })] }) }), isExpanded && (_jsx(View, { style: [styles.childrenContainer, childrenContainerStyle], children: children })), showDivider && (_jsx(Divider, { color: dividerColor, height: dividerHeight ?? 1 }))] }));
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
