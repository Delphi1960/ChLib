import { StyleProp, TextStyle } from "react-native";
interface IconProps {
    name: string;
    family?: string;
    size?: number;
    color?: string;
    style?: StyleProp<TextStyle>;
}
export default function Icon({ name, family, size, color, style }: IconProps): import("react/jsx-runtime").JSX.Element;
export {};
