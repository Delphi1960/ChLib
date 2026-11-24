import { jsx as _jsx } from "react/jsx-runtime";
import { View } from 'react-native';
export default function List({ children, ...props }) {
    return _jsx(View, { ...props, children: children });
}
