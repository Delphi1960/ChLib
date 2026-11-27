import React, { ComponentType, memo } from "react";
import { StyleProp, TextStyle } from "react-native";
import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons";
import { useTheme } from "../theme/chlibTheme";

/**
 * Имя семейства векторных иконок.
 * Поддерживает встроенные алиасы (`'materialdesignicons'`, `'material'`, `'material-community'`)
 * и любые пользовательские семейства, зарегистрированные через `registerIconFamily`.
 */
export type IconFamilyType =
  | "foundation"
  | "ionicon"
  | "material"
  | "material-community"
  | "materialdesignicons"
  | (string & {});

/**
 * Пропсы компонента Icon.
 */
export interface IconProps {
  /**
   * Имя иконки в выбранном семействе (например, `'home'`, `'account'`, `'heart'`).
   */
  name: string;

  /**
   * Семейство иконок (например, `'material-community'`, `'ionicon'`, `'FontAwesome'`).
   * Если не указано, используется `MaterialDesignIcons`.
   */
  family?: IconFamilyType;

  /**
   * Размер иконки в пикселях.
   * @default 20
   */
  size?: number;

  /**
   * Цвет иконки.
   * По умолчанию берется `theme.colors.icon` из текущей темы.
   */
  color?: string;

  /**
   * Дополнительные стили иконки.
   */
  style?: StyleProp<TextStyle>;

  /**
   * Пользовательский компонент иконки для прямого рендера (переопределяет `family`).
   * Удобно для SVG-иконок и кастомных векторных компонентов.
   */
  IconComponent?: ComponentType<any>;

  /**
   * Описание иконки для скринридеров (TalkBack / VoiceOver).
   */
  accessibilityLabel?: string;

  /**
   * Идентификатор для автоматизированного тестирования.
   */
  testID?: string;
}

// Глобальный реестр семейств иконок (MaterialDesignIcons подключен из коробки как фоллбэк)
const iconRegistry: Record<string, ComponentType<any>> = {
  materialdesignicons: MaterialDesignIcons,
  material: MaterialDesignIcons,
  "material-community": MaterialDesignIcons,
};

// Множество семейств, для которых уже выводилось предупреждение (чтобы не спамить в консоль)
const warnedFamilies = new Set<string>();

/**
 * Глобально регистрирует стороннее семейство иконок в реестре библиотеки `cherrylib-react-native`.
 * Обычно вызывается один раз при старте приложения (в `App.tsx` или `index.js`).
 *
 * @example
 * import { Ionicons } from '@react-native-vector-icons/ionicons';
 * import { registerIconFamily } from 'cherrylib-react-native';
 * registerIconFamily('ionicon', Ionicons);
 *
 * @param family Имя семейства (регистронезависимо, например `'FontAwesome'`)
 * @param Component Компонент иконок
 */
export const registerIconFamily = (
  family: string,
  Component: ComponentType<any>
) => {
  const key = family.toLowerCase();
  iconRegistry[key] = Component;
  warnedFamilies.delete(key);
};

/**
 * Проверяет, зарегистрировано ли указанное семейство иконок.
 */
export const hasIconFamily = (family: string): boolean => {
  return Boolean(iconRegistry[family.toLowerCase()]);
};

const getIconComponent = (family?: string): ComponentType<any> => {
  if (!family) return MaterialDesignIcons;

  const familyLower = family.toLowerCase();
  if (iconRegistry[familyLower]) {
    return iconRegistry[familyLower];
  }

  if (typeof __DEV__ !== "undefined" && __DEV__ && !warnedFamilies.has(familyLower)) {
    warnedFamilies.add(familyLower);
    console.warn(
      `⚠️ Icon family "${family}" не зарегистрирован. Используется MaterialDesignIcons в качестве фоллбэка.\nЗарегистрируйте библиотеку глобально через registerIconFamily("${family}", Component).`
    );
  }
  return MaterialDesignIcons;
};

/**
 * Универсальный компонент векторной иконки с поддержкой глобального реестра семейств
 * (`registerIconFamily`), кастомных компонентов (`IconComponent`) и автоматической адаптацией к теме.
 */
function Icon({
  name,
  family,
  size = 20,
  color,
  style,
  IconComponent,
  accessibilityLabel,
  testID,
}: IconProps) {
  const { theme } = useTheme();
  const resolvedColor = color ?? theme.colors.icon;

  // Выбираем: либо явно переданный компонент, либо через глобальный реестр семейств
  const ResolvedIconComponent = IconComponent || getIconComponent(family);

  return (
    <ResolvedIconComponent
      name={name}
      size={size}
      color={resolvedColor}
      style={style}
      accessibilityLabel={accessibilityLabel}
      testID={testID}
    />
  );
}

export default memo(Icon);
