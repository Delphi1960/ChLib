import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { ButtonProps } from './Button';
export type { ButtonProps };
/**
 * Свойства отдельной кнопки внутри ButtonGroup.
 * Наследует все свойства Button, но `onPress` получает `(index, button)`.
 */
export type ButtonGroupItem = Omit<ButtonProps, 'onPress'> & {
    /** Индивидуальный обработчик нажатия конкретной кнопки */
    onPress?: (index: number, button?: ButtonGroupItem) => void;
};
/**
 * Общие пропсы Button, которые можно задать на уровне всей группы ButtonGroup.
 */
export type CommonButtonProps = Partial<Omit<ButtonProps, 'onPress' | 'title' | 'style'>>;
/**
 * Пропсы компонента ButtonGroup.
 */
export type ButtonGroupProps = {
    /**
     * Массив описаний кнопок, отображаемых в группе.
     */
    buttons: ButtonGroupItem[];
    /**
     * Ориентация расположения кнопок:
     * - `'row'` — горизонтально (в строку)
     * - `'col'` — вертикально (в столбец)
     * @default 'row'
     */
    orientation?: 'row' | 'col';
    /**
     * Расстояние между кнопками в пикселях.
     * @default 0
     */
    gap?: number;
    /**
     * Индекс выбранной кнопки (для режима одиночного выбора).
     */
    selectedIndex?: number;
    /**
     * Массив индексов выбранных кнопок (для режима множественного выбора `multiSelect`).
     */
    selectedIndexes?: number[];
    /**
     * Включает режим множественного выбора (можно выбрать несколько кнопок одновременно).
     * @default false
     */
    multiSelect?: boolean;
    /**
     * Массив индексов отключённых (неактивных) кнопок.
     */
    disabledIndexes?: number[];
    /**
     * Дополнительные пропсы Button, применяемые только к выбранным кнопкам
     * (например, `{ mode: 'standart' }`).
     */
    selectedButtonProps?: CommonButtonProps;
    /**
     * Общий обработчик нажатия на любую активную кнопку группы.
     */
    onPress?: (index: number, button?: ButtonGroupItem) => void;
    /**
     * Коллбек автоматического переключения индексов в режиме `multiSelect`.
     * Возвращает новый массив выбранных индексов.
     */
    onSelectIndexes?: (indexes: number[]) => void;
    /**
     * Стили внешнего контейнера группы (алиас: `style`).
     */
    containerStyle?: StyleProp<ViewStyle>;
    /**
     * Стили внешнего контейнера группы (стандартный проп React Native).
     */
    style?: StyleProp<ViewStyle>;
    /**
     * Общие свойства по умолчанию для всех кнопок группы.
     * Можно также передавать пропсы Button напрямую в ButtonGroup.
     */
    defaultButtonProps?: CommonButtonProps;
    /**
     * Идентификатор для автоматизированного тестирования.
     */
    testID?: string;
} & CommonButtonProps;
/**
 * Группа кнопок с поддержкой одиночного (`selectedIndex`) и множественного (`multiSelect`) выбора,
 * горизонтальной/вертикальной ориентации и гибкого наследования стилей и пропсов Button.
 */
declare function ButtonGroup({ buttons, orientation, gap, selectedIndex, selectedIndexes, multiSelect, disabledIndexes, selectedButtonProps, onPress, onSelectIndexes, containerStyle, style, defaultButtonProps, testID, ...restCommonProps }: ButtonGroupProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof ButtonGroup>;
export default _default;
