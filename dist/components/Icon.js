import { jsx as _jsx } from "react/jsx-runtime";
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
// Глобальный реестр семейств иконок
const iconRegistry = {
    materialdesignicons: MaterialDesignIcons,
    material: MaterialDesignIcons,
    // Оба имени указывают на один компонент
    'material-community': MaterialDesignIcons,
    materialcommunityicons: MaterialDesignIcons,
};
/**
 * Регистрирует семейство иконок.
 *
 * Пример:
 * registerIconFamily('Ionicons', Ionicons);
 */
export const registerIconFamily = (family, Component) => {
    iconRegistry[family.toLowerCase()] = Component;
};
/**
 * Возвращает компонент иконок по имени семейства.
 */
const getIconComponent = (family) => {
    if (!family) {
        return MaterialDesignIcons;
    }
    const familyLower = family.toLowerCase();
    const IconComponent = iconRegistry[familyLower];
    if (IconComponent) {
        return IconComponent;
    }
    console.warn(`⚠️ Icon family "${family}" не зарегистрирован. ` +
        'Используется MaterialDesignIcons в качестве фоллбэка.');
    return MaterialDesignIcons;
};
export default function Icon({ name, family, size = 20, color = 'black', style, IconComponent, }) {
    const ResolvedIconComponent = IconComponent ?? getIconComponent(family);
    return (_jsx(ResolvedIconComponent, { name: name, size: size, color: color, style: style }));
}
