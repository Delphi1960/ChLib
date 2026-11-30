import React, { ReactNode } from 'react';
import { TextStyle, StyleProp, ViewStyle } from 'react-native';
/**
 * Пропсы компонента TextStroke.
 */
export interface TextStrokeProps {
    /**
     * Содержимое: компонент `<Text>...</Text>` или обычная строка/число.
     */
    children: ReactNode;
    /**
     * Цвет обводки текста.
     * По умолчанию берется `theme.colors.textStroke.strokeColor`.
     */
    color?: string;
    /**
     * Толщина обводки в пикселях. При `<= 0` обводка не рисуется.
     * @default 1
     */
    stroke?: number;
    /**
     * Количество копий по окружности (качество обводки).
     * Если не указано, подбирается автоматически в зависимости от толщины `stroke`.
     */
    steps?: number;
    /**
     * Включает тень под текстом и обводкой.
     * Автоматически считается `true`, если передан `shadowColor`.
     * @default false
     */
    shadow?: boolean;
    /**
     * Цвет тени (например, `'rgba(0, 0, 0, 0.5)'`).
     * @default 'rgba(0, 0, 0, 0.5)'
     */
    shadowColor?: string;
    /**
     * Смещение тени по осям X и Y.
     * @default { width: 2, height: 2 }
     */
    shadowOffset?: {
        width: number;
        height: number;
    };
    /**
     * Радиус размытия тени.
     * @default 3
     */
    shadowRadius?: number;
    /**
     * Стили внешнего контейнера View.
     */
    style?: StyleProp<ViewStyle>;
    /**
     * Стили текста (используются, если в `children` передана обычная строка или число).
     */
    textStyle?: StyleProp<TextStyle>;
}
/**
 * Компонент для отрисовки текста с контурной обводкой и опциональной тенью.
 * Слои снизу вверх: тень -> обводка -> оригинальный текст.
 */
declare function TextStroke({ children, color, stroke, steps, shadow, shadowColor, shadowOffset, shadowRadius, style, textStyle, }: TextStrokeProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof TextStroke>;
export default _default;
