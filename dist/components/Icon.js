// import React from "react";
// import { StyleProp, TextStyle } from "react-native";
// import MaterialDesignIcons from "react-native-vector-icons/MaterialDesignIcons";
// // Пропсы компонента
// interface IconProps {
//   name: string;
//   family?: string;
//   size?: number;
//   color?: string;
//   style?: StyleProp<TextStyle>;
// }
// // Можно потом расширить список семейств иконок
// const getIconComponent = (family: string): React.ComponentType<any> => {
//   switch (family) {
//     case "MaterialDesignIcons":
//     case "material":
//       return MaterialDesignIcons;
//     default:
//       // console.warn(`Icon family "${family}" не найден. Используется MaterialDesignIcons.`);
//       return MaterialDesignIcons;
//   }
// };
// export default function Icon({
//   name,
//   family = "MaterialDesignIcons",
//   size = 20,
//   color = "black",
//   style,
// }: IconProps) {
//   const IconComponent = getIconComponent(family);
//   return <IconComponent name={name} size={size} color={color} style={style} />;
// }
import React from "react";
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
    return React.createElement(IconComponent, { name: name, size: size, color: color, style: style });
}
