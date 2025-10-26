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
import { StyleProp, TextStyle } from "react-native";

// Импорты из новых пакетов (package-per-icon-set)
import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons";
// Если позже нужны будут другие наборы — просто раскомментируешь:
// import { Ionicons } from "@react-native-vector-icons/ionicons";
// import { FontAwesome } from "@react-native-vector-icons/fontawesome";

interface IconProps {
  name: string;
  family?: string;
  size?: number;
  color?: string;
  style?: StyleProp<TextStyle>;
}

// Фабрика для разных семейств
const getIconComponent = (family: string): React.ComponentType<any> => {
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

export default function Icon({ name, family = "MaterialDesignIcons", size = 20, color = "black", style }: IconProps) {
  const IconComponent = getIconComponent(family);
  return <IconComponent name={name} size={size} color={color} style={style} />;
}
