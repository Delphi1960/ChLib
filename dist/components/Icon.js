import { jsx as _jsx } from "react/jsx-runtime";
// Импорты из новых пакетов (package-per-icon-set)
import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons";
// Фабрика для разных семейств
const getIconComponent = (family) => {
    switch (family.toLowerCase()) {
        case "material":
        case "materialdesignicons":
            return MaterialDesignIcons;
        // case "ionicons":
        //   return Ionicons;
        // case "fontawesome":
        //   return FontAwesome;
        default:
            console.warn(`⚠️ Icon family "${family}" не найден. Использую MaterialDesignIcons`);
            return MaterialDesignIcons;
    }
};
export default function Icon({ name, family = "MaterialDesignIcons", size = 20, color = "black", style }) {
    const IconComponent = getIconComponent(family);
    return _jsx(IconComponent, { name: name, size: size, color: color, style: style });
}
