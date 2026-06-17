import { jsx as _jsx } from "react/jsx-runtime";
// В качестве дефолтного фоллбэка, если библиотека установлена. 
import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons";
// Глобальный реестр пользовательских семейств иконок
const iconRegistry = {
    materialdesignicons: MaterialDesignIcons,
    material: MaterialDesignIcons,
    'material-community': MaterialDesignIcons, // Сделаем алиас из коробки
};
/**
 * По умолчанию компонент <Icon /> в вашей библиотеке умеет рисовать только иконки MaterialDesignIcons
 * (они вшиты как базовый набор или так называемый "фоллбэк").
 * Для того, чтобы использовать в приложении, например, FontAwesome или Ionicons,
 * не нужно в каждом файле импортировать эти пакеты напрямую. Вместо этого
 * в chlib-react-native реализован глобальный реестр иконок (iconRegistry).
 * Функция registerIconFamily  как раз и добавляет новые библиотеки в этот реестр:
 *
 * Пример использования в реальном проекте:
 * Обычно это делается один раз при старте приложения (например,
 * в самом начале
 * App.tsx или index.js
 *
 * import FontAwesome from 'react-native-vector-icons/FontAwesome';
 * import Ionicons from 'react-native-vector-icons/Ionicons';
 * import { registerIconFamily } from 'chlib-react-native';
 * // Регистрируем нужные наборы иконок:
 * registerIconFamily('FontAwesome', FontAwesome);
 * registerIconFamily('Ionicons', Ionicons);
 *
 * Глобальная конфигурация сторонней библиотеки иконок.
 * @param family Имя семейства (например, "FontAwesome")
 * @param Component Значение импорта (например, FontAwesome)
 */
export const registerIconFamily = (family, Component) => {
    iconRegistry[family.toLowerCase()] = Component;
};
const getIconComponent = (family) => {
    if (!family)
        return MaterialDesignIcons;
    const familyLower = family.toLowerCase();
    if (iconRegistry[familyLower]) {
        return iconRegistry[familyLower];
    }
    console.warn(`⚠️ Icon family "${family}" не зарегистрирован. Используется MaterialDesignIcons в качестве фоллбэка.\nЗарегистрируйте библиотеку глобально через registerIconFamily("${family}", Component).`);
    return MaterialDesignIcons;
};
export default function Icon({ name, family, size = 20, color = "black", style, IconComponent }) {
    // Выбираем: либо явно переданный компонент, либо через глобальный реестр семейств
    const ResolvedIconComponent = IconComponent || getIconComponent(family);
    return _jsx(ResolvedIconComponent, { name: name, size: size, color: color, style: style });
}
