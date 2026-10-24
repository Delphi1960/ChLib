import React, { Children, isValidElement, ReactElement } from 'react';
import { StyleSheet, View, TextStyle } from 'react-native';
// Используем именованные импорты, чтобы избежать проблем с default-экспортами
import { Svg, Text as SvgText } from 'react-native-svg';

type Props = {
  children: React.ReactNode;
  color: string;
  stroke: number;
};

export const TextStroke: React.FC<Props> = ({ children, color, stroke }) => {
  const child = Children.only(children);

  if (!isValidElement(child)) return <>{children}</>;

  const element = child as ReactElement<{ style?: any; children?: any }>;
  const style = (StyleSheet.flatten(element.props.style) as TextStyle) || {};

  // Обрабатываем children, если это массив (например, когда передается "- " и время)
  const textContent = Array.isArray(element.props.children)
    ? element.props.children.join('')
    : element.props.children;

  const fontSize = style.fontSize || 14;
  const fontFamily = style.fontFamily;
  const fontWeight = style.fontWeight as any;
  const textColor = style.color || 'black';

  return (
    <View style={styles.container}>
      {/* Невидимый слой для сохранения оригинальных размеров */}
      <View style={styles.invisibleLayout} pointerEvents="none">
        {children}
      </View>

      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <Svg height="100%" width="100%">
          {/* Слой 1: Толстая обводка на заднем плане */}
          <SvgText
            stroke={color}
            strokeWidth={stroke * 2}
            strokeLinejoin="round"
            fill="none"
            fontSize={fontSize}
            fontFamily={fontFamily}
            fontWeight={fontWeight}
            x="50%"
            y="50%"
            textAnchor="middle"
            alignmentBaseline="central"
          >
            {textContent}
          </SvgText>

          {/* Слой 2: Оригинальный текст без обводки поверх */}
          <SvgText
            fill={textColor}
            fontSize={fontSize}
            fontFamily={fontFamily}
            fontWeight={fontWeight}
            x="50%"
            y="50%"
            textAnchor="middle"
            alignmentBaseline="central"
          >
            {textContent}
          </SvgText>
        </Svg>
      </View>
    </View>
  );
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