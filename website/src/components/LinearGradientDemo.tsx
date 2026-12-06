import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient, Slider, useTheme } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

export function ThemeGradientExample() {
  const { theme } = useTheme();
  return (
    <LivePreview
      title="1. Пресеты из темы (primary / secondary)"
      description="Если colors не передан, градиент берёт цвета из theme.colors.gradient и автоматически меняется при смене темы."
    >
      <View style={styles.row}>
        <LinearGradient variant="primary" style={styles.card}>
          <Text style={[styles.label, { color: theme.colors.text }]}>variant="primary"</Text>
        </LinearGradient>
        <LinearGradient variant="secondary" style={styles.card}>
          <Text style={[styles.label, { color: theme.colors.text }]}>variant="secondary"</Text>
        </LinearGradient>
      </View>
    </LivePreview>
  );
}

export function CustomGradientExample() {
  return (
    <LivePreview
      title="2. Направление (start / end)"
      description="API совместим с react-native-linear-gradient."
    >
      <View style={styles.col}>
        <LinearGradient
          colors={['#ec4899', '#8b5cf6', '#3b82f6']}
          angle={90}
          style={styles.banner}
        >
          <Text style={styles.label}>angle={90} (слева направо)</Text>
        </LinearGradient>
        <LinearGradient
          colors={['#f59e0b', '#ef4444']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.banner}
        >
          <Text style={styles.label}>start=(0,0) → end=(1,1)</Text>
        </LinearGradient>
      </View>
    </LivePreview>
  );
}


export function CustomAnggleGradientExample() {
  const [angle, setAngle] = useState(135);
  return (
    <LivePreview
      title={`3. Интерактивный угол (angle: ${angle}°)`}
      description="Двигайте ползунок, чтобы вращать направление градиента на 360°.">
      <View style={styles.col}>
        <LinearGradient
          colors={['#F97316', '#EC4899', '#6366F1']}
          angle={angle}
          style={styles.tallBox}
        >
          <Text style={styles.angleLabel}>{angle}°</Text>
        </LinearGradient>

        <Slider
          min={0}
          max={360}
          step={5}
          value={angle}
          onChange={setAngle}
        />
      </View>
    </LivePreview>
  );
}

export function SeverelColorGradientExample() {

  return (
    <LivePreview
      title="4. Остановки (locations) и несколько цветов"
      description="Позиции от 0 до 1 задают, где именно расположен каждый цвет."
    >
      <LinearGradient
        colors={['#1E3A8A', '#3B82F6', '#93C5FD', '#FDE047']}
        locations={[0, 0.45, 0.78, 1]}
        direction="to right"
        style={styles.box}
      >
        <Text style={styles.whiteText}>Закат (locations: 0, 0.45, 0.78, 1)</Text>
      </LinearGradient>

      <View style={styles.row}>
        <LinearGradient
          colors={['#EF4444', '#F59E0B', '#10B981']}
          direction="to bottom right"
          style={styles.smallCard}
        >
          <Text style={styles.whiteText}>to bottom right</Text>
        </LinearGradient>

        <LinearGradient
          colors={['#0F172A', '#72abf7ff']}
          direction="to top"
          style={styles.smallCard}
        >
          <Text style={styles.whiteText}>to top</Text>
        </LinearGradient>
      </View>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    padding: 12,
  },
  col: {
    gap: 12,
    width: '100%',
  },
  card: {
    flex: 1,
    height: 84,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  banner: {
    width: '100%',
    height: 64,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  label: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
  tallBox: {
    width: '100%',
    height: 110,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  angleLabel: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
  },
  box: {
    width: '100%',
    height: 68,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  whiteText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  smallCard: {
    flex: 1,
    height: 76,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
});
