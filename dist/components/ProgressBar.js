import React, { useMemo, useState } from "react";
import { View, Text, StyleSheet, Image, } from "react-native";
import { useTheme } from "../theme/chlibTheme";
export default function ProgressBar({ value, height = 8, fillHeight, activeColor, inactiveColor, overlayColor, borderRadius = height / 2, showValue = false, formatValue, style, valueTextStyle, trackStyle, progressStyle, trackImage, fillImage, imageStyle, }) {
    const { theme } = useTheme();
    const [barWidth, setBarWidth] = useState(0);
    // Определение цветов с фоллбэком на тему
    const finalActiveColor = activeColor || theme.colors.progress.activeColor;
    const finalInactiveColor = inactiveColor || theme.colors.progress.inactiveColor;
    // Примечание: finalOverlayColor убрали, используем overlayColor напрямую в рендере
    // Нормализация значения 0..1
    const progress = useMemo(() => {
        return Math.min(Math.max(value, 0), 1);
    }, [value]);
    // Форматирование текста
    const valueDisplay = useMemo(() => {
        if (formatValue) {
            return formatValue(progress);
        }
        return `${Math.round(progress * 100)}%`;
    }, [progress, formatValue]);
    const handleLayout = (e) => {
        setBarWidth(e.nativeEvent.layout.width);
    };
    return (<View style={[styles.container, style]}>
      <View onLayout={handleLayout} style={[
            styles.track,
            {
                backgroundColor: finalInactiveColor, // Базовый фон
                height,
                borderRadius,
            },
            trackStyle,
        ]}>
        {/* --- СЛОЙ 1: АКТИВНАЯ ЗАЛИВКА (Bottom) --- */}
        {/* Находится в потоке (не absolute), чтобы работать с justifyContent родителя */}
        <View style={[
            styles.progressContainer,
            {
                width: `${progress * 100}%`,
                height: fillHeight ?? "100%", // Если fillHeight не задан, занимаем всю высоту
                backgroundColor: finalActiveColor,
                borderRadius,
            },
            progressStyle,
        ]}>
          {fillImage && barWidth > 0 && (<Image source={fillImage} style={[
                styles.imageFull,
                { width: barWidth, height: "100%" }, // Растягиваем текстуру на полную ширину трека
                imageStyle,
            ]} resizeMode="stretch"/>)}
        </View>

        {/* --- СЛОЙ 2: ВУАЛЬ (Middle) --- */}
        {/* Накрывает заливку, создавая эффект "стекла" или затемнения. */}
        {/* Рендерится ТОЛЬКО если задан overlayColor */}
        {overlayColor && <View style={[StyleSheet.absoluteFill, { backgroundColor: overlayColor, borderRadius }]}/>}

        {/* --- СЛОЙ 3: РАМКА/ТРЕК (Top) --- */}
        {/* Рамка лежит поверх всего. Прозрачные области покажут заливку под ней */}
        {trackImage && (<Image source={trackImage} style={[StyleSheet.absoluteFill, styles.imageFull, imageStyle]} resizeMode="stretch"/>)}
      </View>

      {showValue && <Text style={[styles.valueText, valueTextStyle]}>{valueDisplay}</Text>}
    </View>);
}
const styles = StyleSheet.create({
    container: {
        width: "100%",
        alignItems: "center",
        paddingVertical: 5,
    },
    track: {
        width: "100%",
        overflow: "hidden", // Обрезаем контент по границам скругления
        justifyContent: "center", // Центрируем полосу заливки по вертикали (если fillHeight < height)
    },
    progressContainer: {
        overflow: "hidden", // Маска для текстуры внутри заливки
    },
    imageFull: {
        position: "absolute",
        left: 0,
        top: 0,
        width: "100%",
        height: "100%",
    },
    valueText: {
        marginTop: 4,
        fontSize: 14,
        fontWeight: "600",
        color: "#333",
    },
});
