import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Children, isValidElement } from 'react';
import { StyleSheet, View } from 'react-native';
// Используем именованные импорты, чтобы избежать проблем с default-экспортами
import { Svg, Text as SvgText } from 'react-native-svg';
export const TextStroke = ({ children, color, stroke }) => {
    const child = Children.only(children);
    if (!isValidElement(child))
        return _jsx(_Fragment, { children: children });
    const element = child;
    const style = StyleSheet.flatten(element.props.style) || {};
    // Обрабатываем children, если это массив (например, когда передается "- " и время)
    const textContent = Array.isArray(element.props.children)
        ? element.props.children.join('')
        : element.props.children;
    const fontSize = style.fontSize || 14;
    const fontFamily = style.fontFamily;
    const fontWeight = style.fontWeight;
    const textColor = style.color || 'black';
    return (_jsxs(View, { style: styles.container, children: [_jsx(View, { style: styles.invisibleLayout, pointerEvents: "none", children: children }), _jsx(View, { style: StyleSheet.absoluteFill, pointerEvents: "none", children: _jsxs(Svg, { height: "100%", width: "100%", children: [_jsx(SvgText, { stroke: color, strokeWidth: stroke * 2, strokeLinejoin: "round", fill: "none", fontSize: fontSize, fontFamily: fontFamily, fontWeight: fontWeight, x: "50%", y: "50%", textAnchor: "middle", alignmentBaseline: "central", children: textContent }), _jsx(SvgText, { fill: textColor, fontSize: fontSize, fontFamily: fontFamily, fontWeight: fontWeight, x: "50%", y: "50%", textAnchor: "middle", alignmentBaseline: "central", children: textContent })] }) })] }));
};
// Добавлен дефолтный экспорт, если в PlayerScreen используется `import TextStroke from ...`
export default TextStroke;
const styles = StyleSheet.create({
    container: {
        alignSelf: 'flex-start',
        justifyContent: 'center',
        alignItems: 'center',
    },
    invisibleLayout: {
        opacity: 0,
    },
});
