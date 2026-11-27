import { jsx as _jsx } from "react/jsx-runtime";
import { memo } from "react";
import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons";
import { useTheme } from "../theme/chlibTheme";
// Глобальный реестр семейств иконок (MaterialDesignIcons подключен из коробки как фоллбэк)
const iconRegistry = {
    materialdesignicons: MaterialDesignIcons,
    material: MaterialDesignIcons,
    "material-community": MaterialDesignIcons,
};
// Множество семейств, для которых уже выводилось предупреждение (чтобы не спамить в консоль)
const warnedFamilies = new Set();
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
export const registerIconFamily = (family, Component) => {
    const key = family.toLowerCase();
    iconRegistry[key] = Component;
    warnedFamilies.delete(key);
};
/**
 * Проверяет, зарегистрировано ли указанное семейство иконок.
 */
export const hasIconFamily = (family) => {
    return Boolean(iconRegistry[family.toLowerCase()]);
};
const getIconComponent = (family) => {
    if (!family)
        return MaterialDesignIcons;
    const familyLower = family.toLowerCase();
    if (iconRegistry[familyLower]) {
        return iconRegistry[familyLower];
    }
    if (typeof __DEV__ !== "undefined" && __DEV__ && !warnedFamilies.has(familyLower)) {
        warnedFamilies.add(familyLower);
        console.warn(`⚠️ Icon family "${family}" не зарегистрирован. Используется MaterialDesignIcons в качестве фоллбэка.\nЗарегистрируйте библиотеку глобально через registerIconFamily("${family}", Component).`);
    }
    return MaterialDesignIcons;
};
/**
 * Универсальный компонент векторной иконки с поддержкой глобального реестра семейств
 * (`registerIconFamily`), кастомных компонентов (`IconComponent`) и автоматической адаптацией к теме.
 */
function Icon({ name, family, size = 20, color, style, IconComponent, accessibilityLabel, testID, }) {
    const { theme } = useTheme();
    const resolvedColor = color ?? theme.colors.icon;
    // Выбираем: либо явно переданный компонент, либо через глобальный реестр семейств
    const ResolvedIconComponent = IconComponent || getIconComponent(family);
    return (_jsx(ResolvedIconComponent, { name: name, size: size, color: resolvedColor, style: style, accessibilityLabel: accessibilityLabel, testID: testID }));
}
export default memo(Icon);
