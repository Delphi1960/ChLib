import React from "react";
import { StyleProp, ViewStyle, TextStyle, ImageSourcePropType, ImageStyle } from "react-native";
/**
 * Пропсы компонента Slider.
 */
export interface SliderProps {
    /**
     * Минимальное значение диапазона.
     * @default 0
     */
    min?: number;
    /**
     * Максимальное значение диапазона.
     * @default 100
     */
    max?: number;
    /**
     * Шаг изменения значения.
     * Если `<= 0`, значение меняется плавно без квантования.
     * @default 1
     */
    step?: number;
    /**
     * Текущее значение слайдера (управляемое извне).
     * @default 0
     */
    value?: number;
    /**
     * Блокирует взаимодействие пользователя со слайдером.
     * Если `true`:
     * 1. Слайдер НЕ реагирует на нажатия и свайпы.
     * 2. Слайдер ПРОДОЛЖАЕТ обновляться при изменении пропа `value` (например, от плеера).
     * 3. Компонент становится полупрозрачным (`opacity: 0.5`).
     * @default false
     */
    disabled?: boolean;
    /**
     * Функция для форматирования значения в текстовом блоке под слайдером.
     * Пример: `(val) => val.toFixed(1) + ' сек'`
     */
    formatValue?: (progress: number) => string;
    /**
     * Функция для форматирования значений на шкале (тики).
     */
    formatScale?: (progress: number) => string;
    /**
     * Вызывается при каждом изменении значения (во время перетаскивания или клика).
     * Используйте для обновления UI в реальном времени.
     */
    onChange?: (val: number) => void;
    /**
     * Вызывается только когда пользователь отпустил ползунок или закончил клик.
     * Используйте для "тяжелых" действий (например, `seekTo` в плеере).
     */
    onChangeEnd?: (val: number) => void;
    /** Вызывается при начале перетаскивания или клика. */
    onStart?: (val: number) => void;
    /** Вызывается при завершении перетаскивания (аналог `onChangeEnd`). */
    onFinish?: (val: number) => void;
    /** Отступ слева для трека в пикселях (полезно, если `trackImage` имеет рамку). @default 0 */
    trackPaddingLeft?: number;
    /** Отступ справа для трека в пикселях (полезно, если `trackImage` имеет рамку). @default 0 */
    trackPaddingRight?: number;
    /**
     * Цвет активной части трека (СЛЕВА от ползунка).
     * Отрисовывается на Слое 2 (под картинкой, но поверх фона).
     */
    activeColor?: string;
    /**
     * Цвет неактивной части трека (ФОН всего компонента).
     * Отрисовывается на Слое 1 (самый нижний).
     */
    inactiveColor?: string;
    /**
     * Цвет "вуали" (затемнения) СПРАВА от ползунка.
     * Отрисовывается на Слое 4 (поверх картинки).
     * Используйте полупрозрачный цвет (например, `"rgba(0,0,0,0.5)"`),
     * чтобы затемнить "непройденную" часть картинки.
     * @default 'transparent'
     */
    overlayColor?: string;
    /**
     * Цвет самого ползунка (кружка).
     * Если задан `thumbImage`, по умолчанию становится `'transparent'`.
     */
    thumbColor?: string;
    /** Размер ползунка (диаметр кружка или размер картинки) в пикселях. @default 25 */
    thumbSize?: number;
    /**
     * Общая высота трека (контейнера/фона/рамки) в пикселях.
     * @default 10
     */
    trackHeight?: number;
    /**
     * Высота активной линии заливки (слева).
     * - Если не задано: равна `trackHeight`.
     * - Если меньше `trackHeight`: полоса будет тоньше и автоматически отцентрована по вертикали.
     * Полезно для эффекта "жидкости внутри трубки" или тонкого прогресса внутри толстой рамки.
     */
    fillHeight?: number;
    /**
     * Изображение всего трека (рамка, текстура, градиент).
     * Лежит на Слое 3 (поверх цветов, но под вуалью).
     * Должно быть PNG с прозрачностью, если вы хотите видеть `activeColor` под ним.
     */
    trackImage?: ImageSourcePropType;
    /** Стили изображения трека. */
    trackImageStyle?: StyleProp<ImageStyle>;
    /**
     * Изображение для ползунка (вместо стандартного кружка).
     */
    thumbImage?: ImageSourcePropType;
    /** Стили изображения ползунка. */
    thumbImageStyle?: StyleProp<ImageStyle>;
    /** Показывать ли текущее значение текстом под слайдером. @default false */
    showCurrentValue?: boolean;
    /** Показывать ли шкалу с делениями над слайдером. @default false */
    showScale?: boolean;
    /** Количество делений на шкале. @default 5 */
    tickCount?: number;
    /** Стиль для активной части трека (заливки). */
    fillStyle?: StyleProp<ViewStyle>;
    /** Стиль для фона трека (неактивной части). */
    trackStyle?: StyleProp<ViewStyle>;
    /** Стиль для ползунка. */
    thumbStyle?: StyleProp<ViewStyle>;
    /** Стили внешнего контейнера слайдера. */
    style?: StyleProp<ViewStyle>;
    /** Стили текста текущего значения под слайдером. */
    valueTextStyle?: StyleProp<TextStyle>;
    /** Описание для скринридеров (TalkBack / VoiceOver). */
    accessibilityLabel?: string;
    /** Идентификатор для автоматизированного тестирования. */
    testID?: string;
}
/**
 * Многослойный настраиваемый слайдер с поддержкой шага (`step`), шкалы (`showScale`),
 * кастомных изображений трека/ползунка (`trackImage`, `thumbImage`), вуали (`overlayColor`),
 * блокировки (`disabled`) и автоматической адаптацией к теме.
 */
declare function Slider({ min, max, step, value, disabled, formatValue, formatScale, onChange, onChangeEnd, onStart, onFinish, activeColor, inactiveColor, overlayColor, thumbColor, thumbSize, trackHeight, fillHeight, trackImage, trackImageStyle, thumbImage, thumbImageStyle, showCurrentValue, showScale, tickCount, valueTextStyle, style, fillStyle, trackStyle, thumbStyle, trackPaddingLeft, trackPaddingRight, accessibilityLabel, testID, }: SliderProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof Slider>;
export default _default;
