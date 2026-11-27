import React, { ReactNode } from "react";
import { StyleProp, ViewStyle, TextStyle, GestureResponderEvent } from "react-native";
/**
 * Пропсы компонента CheckBox.
 */
export interface CheckBoxProps {
    /**
     * Текущее состояние выбора (`true` — отмечен, `false` — снят).
     */
    checked: boolean;
    /**
     * Обработчик нажатия на чекбокс.
     */
    onPress?: (event: GestureResponderEvent) => void;
    /**
     * Подпись рядом с чекбоксом (строка или кастомный ReactNode).
     */
    label?: ReactNode;
    /**
     * Расположение подписи относительно иконки: слева или справа.
     * @default 'right'
     */
    labelPosition?: "left" | "right";
    /**
     * Тип отображения иконки по умолчанию:
     * - `'checkbox'` — квадратный чекбокс
     * - `'radio'` — круглая радиокнопка
     * @default 'checkbox'
     */
    type?: "radio" | "checkbox";
    /**
     * Имя иконки в выбранном состоянии.
     * По умолчанию `'checkbox-marked'` (или `'radiobox-marked'` при `type="radio"`).
     */
    checkedIconName?: string;
    /**
     * Имя иконки в невыбранном состоянии.
     * По умолчанию `'checkbox-blank-outline'` (или `'radiobox-blank'` при `type="radio"`).
     */
    uncheckedIconName?: string;
    /**
     * Семейство векторных иконок.
     * @default 'MaterialDesignIcons'
     */
    iconFamily?: string;
    /**
     * Размер иконки в пикселях.
     * @default 24
     */
    iconSize?: number;
    /**
     * Цвет иконки (перекрывает цвет из темы; если задан `uncheckedColor`,
     * применяется только для выбранного состояния).
     */
    iconColor?: string;
    /**
     * Цвет иконки в невыбранном состоянии (перекрывает `theme.colors.checkbox.uncheckedColor`).
     */
    uncheckedColor?: string;
    /**
     * Отключает чекбокс и блокирует нажатия.
     * @default false
     */
    disabled?: boolean;
    /**
     * Стили внешнего контейнера (алиас: `style`).
     */
    containerStyle?: StyleProp<ViewStyle>;
    /**
     * Стили внешнего контейнера (стандартный проп React Native).
     */
    style?: StyleProp<ViewStyle>;
    /**
     * Стили обёртки вокруг иконки.
     */
    boxStyle?: StyleProp<ViewStyle>;
    /**
     * Стили текста подписи (если `label` передан строкой).
     */
    labelStyle?: StyleProp<TextStyle>;
    /**
     * Стили контейнера в отключённом состоянии.
     */
    styleDisabled?: StyleProp<ViewStyle>;
    /**
     * Стили текста подписи в отключённом состоянии.
     */
    disabledLabelStyle?: StyleProp<TextStyle>;
    /**
     * Описание для скринридеров (TalkBack / VoiceOver).
     */
    accessibilityLabel?: string;
    /**
     * Идентификатор для автоматизированного тестирования.
     */
    testID?: string;
}
/**
 * Компонент флажка (CheckBox) с поддержкой кастомных иконок, режима `radio`,
 * расположения подписи (`left` / `right`) и автоматической адаптацией к теме.
 */
declare function CheckBox({ checked, onPress, label, labelPosition, containerStyle, style, type, boxStyle, labelStyle, checkedIconName, uncheckedIconName, iconFamily, iconSize, iconColor, uncheckedColor, disabled, styleDisabled, disabledLabelStyle, accessibilityLabel, testID, }: CheckBoxProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof CheckBox>;
export default _default;
