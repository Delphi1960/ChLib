import React from "react";
import { View, Text, StyleSheet } from "react-native";
import ProgressBar from "./ProgressBar";

// Для примеров используем заглушки изображений.
// В реальном проекте замените require(...) на свои файлы.
const ASSETS = {
  glassFrame: require("./assets/glass-frame.png"), // Рамка с прозрачной серединой
  pattern: require("./assets/diagonal-stripes.png"), // Полупрозрачный узор
  goldFrame: require("./assets/rpg-gold-frame.png"), // Красивая рамка для игр
  shadowOverlay: require("./assets/shadow-mask.png"), // Тень для объема
};

export default function ProgressBarExamples() {
  return (
    <View style={styles.screen}>
      <Text style={styles.header}>Примеры ProgressBar</Text>

      {/* --------------------------------------------------------- */}
      {/* ПРИМЕР 1: Базовый (Apple style)                           */}
      {/* Просто тонкая аккуратная линия со скруглениями            */}
      {/* --------------------------------------------------------- */}
      <View style={styles.section}>
        <Text style={styles.label}>1. Минимализм (iOS style)</Text>
        <ProgressBar value={0.45} height={6} activeColor="#007AFF" inactiveColor="#E5E5EA" />
      </View>

      {/* --------------------------------------------------------- */}
      {/* ПРИМЕР 2: "Жидкость в трубке" (Thin Line)                 */}
      {/* Используем fillHeight, чтобы заливка была тоньше фона.    */}
      {/* --------------------------------------------------------- */}
      <View style={styles.section}>
        <Text style={styles.label}>2. Тонкая линия внутри трека</Text>
        <ProgressBar
          value={0.7}
          height={14} // Общая высота (фон)
          fillHeight={4} // Высота полоски (она отцентрируется сама)
          activeColor="#FF3B30"
          inactiveColor="#F2F2F7"
          borderRadius={7} // Скругляем края фона
        />
      </View>

      {/* --------------------------------------------------------- */}
      {/* ПРИМЕР 3: Текстурированный бар                            */}
      {/* Используем fillImage для паттерна (например, полоски).    */}
      {/* --------------------------------------------------------- */}
      <View style={styles.section}>
        <Text style={styles.label}>3. Паттерн / Текстура</Text>
        <ProgressBar
          value={0.6}
          height={12}
          activeColor="#FFCC00" // Желтый фон
          // fillImage - это полупрозрачные черные полоски PNG
          fillImage={ASSETS.pattern}
          imageStyle={{ opacity: 0.3 }} // Можно делать текстуру бледнее
        />
      </View>

      {/* --------------------------------------------------------- */}
      {/* ПРИМЕР 4: Стеклянная колба / RPG Bar                      */}
      {/* Самый мощный эффект. Рамка (trackImage) лежит ПОВЕРХ,     */}
      {/* а заливка (activeColor) под ней.                          */}
      {/* --------------------------------------------------------- */}
      <View style={styles.section}>
        <Text style={styles.label}>4. Стеклянная рамка (RPG HP)</Text>
        <ProgressBar
          value={0.85}
          height={24}
          // fillHeight чуть меньше высоты рамки, чтобы была "жидкость" внутри стекла
          fillHeight={18}
          activeColor="#32D74B" // Ярко-зеленый (HP)
          inactiveColor="#333" // Темный фон пустой части
          // Рамка с бликами и прозрачностью по центру
          trackImage={ASSETS.glassFrame}
          showValue={true}
          valueTextStyle={{ color: "#333", marginTop: 5 }}
        />
      </View>

      {/* --------------------------------------------------------- */}
      {/* ПРИМЕР 5: Неоновый эффект (Glow)                          */}
      {/* Темный фон и яркая тонкая полоска                         */}
      {/* --------------------------------------------------------- */}
      <View style={styles.section}>
        <Text style={styles.label}>5. Cyberpunk / Neon</Text>
        <View style={{ backgroundColor: "#111", padding: 10, borderRadius: 8 }}>
          <ProgressBar
            value={0.5}
            height={20}
            fillHeight={6}
            activeColor="#00FF9D" // Неоновый зеленый
            inactiveColor="#222" // Темно-серый трек
            overlayColor="transparent"
            borderRadius={0} // Квадратные края
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    padding: 20,
    backgroundColor: "#fff",
    flex: 1,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#000",
  },
  section: {
    marginBottom: 25,
  },
  label: {
    marginBottom: 8,
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },
});
