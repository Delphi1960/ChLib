"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerIconFamily = void 0;
exports.default = Icon;
const jsx_runtime_1 = require("react/jsx-runtime");
// В качестве дефолтного фоллбэка, если библиотека установлена. 
const material_design_icons_1 = require("@react-native-vector-icons/material-design-icons");
// Глобальный реестр пользовательских семейств иконок
const iconRegistry = {
    materialdesignicons: material_design_icons_1.MaterialDesignIcons,
    material: material_design_icons_1.MaterialDesignIcons,
    'material-community': material_design_icons_1.MaterialDesignIcons, // Сделаем алиас из коробки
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
const registerIconFamily = (family, Component) => {
    iconRegistry[family.toLowerCase()] = Component;
};
exports.registerIconFamily = registerIconFamily;
const getIconComponent = (family) => {
    if (!family)
        return material_design_icons_1.MaterialDesignIcons;
    const familyLower = family.toLowerCase();
    if (iconRegistry[familyLower]) {
        return iconRegistry[familyLower];
    }
    console.warn(`⚠️ Icon family "${family}" не зарегистрирован. Используется MaterialDesignIcons в качестве фоллбэка.\nЗарегистрируйте библиотеку глобально через registerIconFamily("${family}", Component).`);
    return material_design_icons_1.MaterialDesignIcons;
};
function Icon({ name, family, size = 20, color = "black", style, IconComponent }) {
    // Выбираем: либо явно переданный компонент, либо через глобальный реестр семейств
    const ResolvedIconComponent = IconComponent || getIconComponent(family);
    return (0, jsx_runtime_1.jsx)(ResolvedIconComponent, { name: name, size: size, color: color, style: style });
}
