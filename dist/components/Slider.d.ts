import React from "react";
import { StyleProp, ViewStyle, TextStyle, ImageSourcePropType, ImageStyle } from "react-native";
/**
 * Значение размера или отступа в пикселях либо в процентах от базового размера (например, `45` или `'13%'`).
 */
export type SliderSizeValue = number | `${number}%`;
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
    /**
     * Отступ слева для трека в пикселях или процентах от ширины слайдера
     * (например, `45` или `'13%'` — удобно для `trackImage` с рамкой на любых экранах).
     * @default 0
     */
    trackPaddingLeft?: SliderSizeValue;
    /**
     * Отступ справа для трека в пикселях или процентах от ширины слайдера
     * (например, `45` или `'13%'` — удобно для `trackImage` с рамкой на любых экранах).
     * @default 0
     */
    trackPaddingRight?: SliderSizeValue;
    /**
     * Цвет активной части трека (СЛЕВА от ползунка).
     * Отрисовывается на Слое 2 (под картинкой, но поверх фона).
     */
    activeColor?: string;
    /**
     * Опциональная градиентная заливка активной части трека (массив из 2+ цветов, например `['#38BDF8', '#E07A5F']`).
     * Градиент закреплён по ширине трека и плавно раскрывается по мере движения ползунка.
     */
    fillGradient?: string[];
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
    /**
     * Цвет центральной точки внутри ползунка (если не используется `thumbImage`).
     */
    thumbDotColor?: string;
    /** Размер ползунка (диаметр кружка или размер картинки) в пикселях. @default 25 */
    thumbSize?: number;
    /**
     * Общая высота трека (контейнера/фона/рамки) в пикселях.
     * @default 10
     */
    trackHeight?: number;
    /**
     * Высота активной линии заливки (слева) в пикселях или процентах от `trackHeight` (например, `8` или `'50%'`).
     * - Если не задано: равна `trackHeight`.
     * - Если меньше `trackHeight`: полоса будет тоньше и автоматически отцентрована по вертикали.
     * Полезно для эффекта "жидкости внутри трубки" или тонкого прогресса внутри толстой рамки.
     */
    fillHeight?: SliderSizeValue;
    /**
     * Радиус скругления углов трека и заливки в пикселях.
     * По умолчанию `0` при наличии `trackImage`, иначе `trackHeight / 2`.
     */
    borderRadius?: number;
    /**
     * Изображение всего трека (рамка, текстура, градиент).
     * Лежит на Слое 3 (поверх цветов, но под вуалью).
     * Должно быть PNG с прозрачностью, если вы хотите видеть `activeColor` под ним.
     */
    trackImage?: ImageSourcePropType;
    /** Стили изображения трека. */
    trackImageStyle?: StyleProp<ImageStyle>;
    /**
     * Изображение текстуры активной заливки (внутри активной части трека).
     * Растягивается на всю рабочую ширину трека и плавно открывается при движении ползунка.
     */
    fillImage?: ImageSourcePropType;
    /** Стили изображения текстуры заливки. */
    fillImageStyle?: StyleProp<ImageStyle>;
    /**
     * Изображение для ползунка (вместо стандартного кружка).
     */
    thumbImage?: ImageSourcePropType;
    /** Стили изображения ползунка. */
    thumbImageStyle?: StyleProp<ImageStyle>;
    /** Показывать ли текущее значение текстом под слайдером. @default false */
    showCurrentValue?: boolean;
    /**
     * Показывать всплывающий пузырь (tooltip) с текущим значением прямо над ползунком:
     * - `'never'` / `false` — не показывать (по умолчанию)
     * - `'dragging'` — показывать только во время перетаскивания
     * - `'always'` / `true` — показывать всегда
     * @default 'never'
     */
    showValueTooltip?: "never" | "dragging" | "always" | boolean;
    /** Цвет фона всплывающего пузыря значения (`showValueTooltip`). */
    tooltipBackgroundColor?: string;
    /** Цвет текста всплывающего пузыря значения (`showValueTooltip`). */
    tooltipTextColor?: string;
    /** Дополнительные стили всплывающего пузыря значения. */
    tooltipStyle?: StyleProp<ViewStyle>;
    /** Показывать ли шкалу с делениями под слайдером. @default false */
    showScale?: boolean;
    /** Количество основных (крупных) делений с подписями на шкале. @default 5 */
    tickCount?: number;
    /** Количество мелких промежуточных делений между соседними крупными делениями (`0` — скрыть). @default 4 */
    minorTicks?: number;
    /** Подсвечивать пройденные деления шкалы цветом `activeColor`. @default false */
    highlightPassedTicks?: boolean;
    /** Цвет основных (крупных) рисок шкалы. */
    scaleTickColor?: string;
    /** Цвет мелких промежуточных рисок шкалы. */
    scaleMinorTickColor?: string;
    /** Стили подписей чисел на шкале. */
    scaleTextStyle?: StyleProp<TextStyle>;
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
 * всплывающего пузыря значения (`showValueTooltip`), градиентной заливки (`fillGradient`),
 * кастомных изображений трека/ползунка (`trackImage`, `thumbImage`), вуали (`overlayColor`),
 * блокировки (`disabled`) и автоматической адаптацией к теме.
 */
declare function Slider({ min, max, step, value, disabled, formatValue, formatScale, onChange, onChangeEnd, onStart, onFinish, activeColor, fillGradient, inactiveColor, overlayColor, thumbColor, thumbDotColor, thumbSize, trackHeight, fillHeight, borderRadius, trackImage, trackImageStyle, fillImage, fillImageStyle, thumbImage, thumbImageStyle, showCurrentValue, showValueTooltip, tooltipBackgroundColor, tooltipTextColor, tooltipStyle, showScale, tickCount, minorTicks, highlightPassedTicks, scaleTickColor, scaleMinorTickColor, scaleTextStyle, valueTextStyle, style, fillStyle, trackStyle, thumbStyle, trackPaddingLeft, trackPaddingRight, accessibilityLabel, testID, }: SliderProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof Slider>;
export default _default;
