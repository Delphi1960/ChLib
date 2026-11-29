import React, { ReactNode } from 'react';
import { TextStyle, ViewStyle, StyleProp } from 'react-native';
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
declare function ListAccordion({ title, titleStyle, description, descriptionStyle, icon, iconSize, iconColor, iconStyle, iconPosition, left, right, showChevron, showShewron, chevronIcon, chevronIconExpanded, chevronColor, chevronSize, showDivider, dividerColor, dividerHeight, expanded: expandedProp, defaultExpanded, group, disabled, onPress, testID, style, headerStyle, titleContainerStyle, childrenContainerStyle, children, }: ListAccordionProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof ListAccordion>;
export default _default;
