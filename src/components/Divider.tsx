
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
   * - В горизонтальном режиме по умолчанию растягивается по родителю (`alignSelf: "stretch"`).
   * - В вертикальном режиме (без текста) по умолчанию равна `thickness`.
   */
  width?: DimensionValue;

  /**
   * Высота разделителя.
   * - В горизонтальном режиме (без текста) по умолчанию равна `thickness`.
   * - В вертикальном режиме по умолчанию растягивается по родителю (`alignSelf: "stretch"`).
   */
  height?: DimensionValue;

  /**
   * Толщина линии в пикселях (работает как для горизонтального, так и для вертикального режима).
   * @default StyleSheet.hairlineWidth
   */
  thickness?: number;

  /**
   * Выравнивание самого контейнера разделителя (`alignSelf`), когда задан явный размер:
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

  // Толщина линии с учетом явного `thickness`, либо числового `height`/`width`
  const resolvedThickness =
    thickness ??
    (vertical
      ? typeof width === "number"
        ? width
        : StyleSheet.hairlineWidth
      : typeof height === "number"
        ? height
        : StyleSheet.hairlineWidth);

  // Размер по поперечной оси для простой линии (без текста)
  const crossAxisThickness: DimensionValue = vertical
    ? (width ?? resolvedThickness)
    : (height ?? resolvedThickness);

  // Если размер вдоль основной оси не задан явно — растягиваемся через stretch,
  // чтобы не распирать родительские контейнеры с автошириной/автовысотой
  const isStretch = vertical ? height === undefined : width === undefined;
  const alignSelf: "stretch" | "flex-start" | "flex-end" | "center" = isStretch
    ? "stretch"
    : position === "left"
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

  // Отступы у текста только со стороны примыкающих линий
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

  // Стиль отрезка линии рядом с текстом
  const lineStyle: ViewStyle = vertical
    ? { width: resolvedThickness, backgroundColor: dividerColor, flex: 1 }
    : { height: resolvedThickness, backgroundColor: dividerColor, flex: 1 };

  // Размеры внешнего контейнера:
  // в вертикальном режиме с текстом не ограничиваем ширину до thickness, чтобы текст не обрезался
  const containerWidth: DimensionValue | undefined = vertical
    ? title
      ? width
      : (width ?? resolvedThickness)
    : width;
  const containerHeight: DimensionValue | undefined = vertical
    ? height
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
        <View style={[styles.content, { flexDirection, justifyContent }]}>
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
            flex: 1,
            ...(vertical
              ? { width: crossAxisThickness }
              : { height: crossAxisThickness }),
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  content: {
    alignItems: "center",
    flex: 1,
  },
  text: {
    fontSize: 14,
    fontWeight: "500",
  },
});

export default memo(Divider);