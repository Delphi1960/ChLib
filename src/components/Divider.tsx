import React, { memo } from "react";
import {
  View,
  Text,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
  DimensionValue,
} from "react-native";
import { useTheme } from "../theme/chlibTheme";

/**
 * Пропсы компонента разделителя Divider.
 */
export interface DividerProps {
  /**
   * Опциональный текст внутри разделителя (например, "ИЛИ", "Сегодня").
   */
  title?: string;

  /**
   * Дополнительные стили текста разделителя.
   */
  titleStyle?: StyleProp<TextStyle>;

  /**
   * Цвет линии разделителя.
   * По умолчанию берется `theme.colors.divider` из текущей темы.
   */
  color?: string;

  /**
   * Цвет текста разделителя.
   * По умолчанию берется `theme.colors.text` из текущей темы.
   */
  textColor?: string;

  /**
   * Ширина разделителя.
   * - В горизонтальном режиме по умолчанию `"100%"`.
   * - В вертикальном режиме (без текста) по умолчанию равна `thickness`.
   */
  width?: DimensionValue;

  /**
   * Высота разделителя.
   * - В горизонтальном режиме (без текста) по умолчанию равна `thickness`.
   * - В вертикальном режиме по умолчанию `"100%"`.
   */
  height?: DimensionValue;

  /**
   * Толщина линии в пикселях (работает как для горизонтального, так и для вертикального режима).
   * @default StyleSheet.hairlineWidth
   */
  thickness?: number;

  /**
   * Выравнивание самого контейнера разделителя (`alignSelf`):
   * - Для горизонтального: `'left'` | `'center'` | `'right'`
   * - Для вертикального (внутри row): `'left'` (верх) | `'center'` | `'right'` (низ)
   * @default 'center'
   */
  position?: "left" | "center" | "right";

  /**
   * Расположение текста `title` вдоль линии:
   * - `'left'` — в начале линии (слева / сверху)
   * - `'center'` — по центру между двумя отрезками
   * - `'right'` — в конце линии (справа / снизу)
   * @default 'center'
   */
  textPosition?: "left" | "center" | "right";

  /**
   * Дополнительные стили внешнего контейнера разделителя (удобно задавать margin).
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Ориентация разделителя:
   * - `false` — горизонтальная линия
   * - `true` — вертикальная линия
   * @default false
   */
  vertical?: boolean;
}

/**
 * Компонент визуального разделителя (горизонтального или вертикального),
 * с поддержкой опциональной текстовой подписи `title` и автоматической поддержкой тем.
 */
function Divider({
  title,
  titleStyle,
  color,
  textColor,
  width,
  height,
  thickness,
  position = "center",
  textPosition = "center",
  style,
  vertical = false,
}: DividerProps) {
  const { theme } = useTheme();

  // Цвета с фоллбэком на текущую тему
  const dividerColor = color || theme.colors.divider || "#424242";
  const dividerTextColor = textColor || theme.colors.text || "#000";

  // Вычисляем толщину линии с учетом явного `thickness`, либо числового `height`/`width`
  const resolvedThickness =
    thickness ??
    (vertical
      ? typeof width === "number"
        ? width
        : StyleSheet.hairlineWidth
      : typeof height === "number"
        ? height
        : StyleSheet.hairlineWidth);

  // Итоговые размеры линии (без текста)
  const effectiveWidth: DimensionValue =
    width ?? (vertical ? resolvedThickness : "100%");
  const effectiveHeight: DimensionValue =
    height ?? (vertical ? "100%" : resolvedThickness);

  // Выравнивание контейнера по поперечной оси родителя
  const alignSelf: "flex-start" | "flex-end" | "center" =
    position === "left"
      ? "flex-start"
      : position === "right"
        ? "flex-end"
        : "center";

  // Выравнивание отрезков линии и текста внутри контейнера
  const justifyContent: "flex-start" | "center" | "flex-end" =
    textPosition === "left"
      ? "flex-start"
      : textPosition === "right"
        ? "flex-end"
        : "center";

  // Направление главной оси контейнера
  const flexDirection = vertical ? "column" : "row";

  // Отступы у текста только со стороны примыкающих линий (чтобы у края не было лишнего пустого поля)
  const textMarginStyle: TextStyle = vertical
    ? textPosition === "left"
      ? { marginBottom: 8 }
      : textPosition === "right"
        ? { marginTop: 8 }
        : { marginVertical: 8 }
    : textPosition === "left"
      ? { marginRight: 8 }
      : textPosition === "right"
        ? { marginLeft: 8 }
        : { marginHorizontal: 8 };

  // Стиль отрезка линии рядом с текстом:
  // поперечный размер фиксирован (resolvedThickness), продольный тянется через flex: 1
  const lineStyle: ViewStyle = vertical
    ? { width: resolvedThickness, backgroundColor: dividerColor, flex: 1 }
    : { height: resolvedThickness, backgroundColor: dividerColor, flex: 1 };

  // Размеры внешнего контейнера:
  // в вертикальном режиме с текстом не ограничиваем ширину до 1px, чтобы текст не обрезался
  const containerWidth: DimensionValue | undefined =
    vertical && title ? width : effectiveWidth;
  const containerHeight: DimensionValue | undefined = vertical
    ? effectiveHeight
    : undefined;

  return (
    <View
      style={[
        styles.container,
        {
          alignSelf,
          flexDirection,
          width: containerWidth,
          height: containerHeight,
        },
        style,
      ]}
    >
      {title ? (
        <View
          style={[
            styles.content,
            { flexDirection, justifyContent },
            vertical ? styles.contentVertical : styles.contentHorizontal,
          ]}
        >
          {/* Первая линия (левая или верхняя) */}
          {textPosition !== "left" && <View style={lineStyle} />}

          {/* Текстовая подпись */}
          <Text
            style={[
              styles.text,
              textMarginStyle,
              { color: dividerTextColor },
              titleStyle,
            ]}
          >
            {title}
          </Text>

          {/* Вторая линия (правая или нижняя) */}
          {textPosition !== "right" && <View style={lineStyle} />}
        </View>
      ) : (
        /* Простая линия без текста */
        <View
          style={{
            backgroundColor: dividerColor,
            width: effectiveWidth,
            height: effectiveHeight,
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  // Внешние отступы задаются пользователем через проп `style`
  container: {},
  // Центрирует текст и отрезки линии по поперечной оси
  content: {
    alignItems: "center",
    flex: 1,
  },
  contentHorizontal: {
    width: "100%",
  },
  contentVertical: {
    height: "100%",
  },
  // Базовый стиль текста разделителя
  text: {
    fontSize: 14,
    fontWeight: "500",
  },
});

export default memo(Divider);
