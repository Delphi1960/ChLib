import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  Button,
  Divider,
  InfoModal,
  InfoModalAnchorPoint,
  useTheme,
} from 'cherrylib-react-native';
import LivePreview from './LivePreview';

function StatRow({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit?: string;
}) {
  const { theme } = useTheme();
  return (
    <View style={styles.statRow}>
      <Text style={[styles.statLabel, { color: theme.colors.text }]}>
        {label}
      </Text>
      <Text style={styles.statValueWrap}>
        <Text style={styles.statValue}>{value}</Text>
        {unit ? (
          <Text style={[styles.statUnit, { color: theme.colors.secondaryText }]}>
            {' '}
            {unit}
          </Text>
        ) : null}
      </Text>
    </View>
  );
}

export function AnchorInfoModalExample() {
  const { theme } = useTheme();
  const [visible, setVisible] = useState(false);

  return (
    <LivePreview
      title="От элемента-якоря (anchor)"
      description="Открывается вниз или вверх от кнопки, имеет крестик «×» и закрывается по клику вне окна."
    >
      <View style={styles.center}>
        <InfoModal
          visible={visible}
          onDismiss={() => setVisible(false)}
          title="Данные трека"
          subtitle="19 декабря 2026 (14_34).json"
          headerDividerColor={theme.colors.primary}
          headerDividerThickness={2}
          width={300}
          anchor={
            <Button
              title="Показать данные трека"
              iconName="information-outline"
              onPress={() => setVisible(true)}
            />
          }
        >
          <StatRow label="Время в пути" value="00ч 42м 15с" />
          <Divider style={styles.rowDivider} />
          <StatRow label="Путь по GPS" value="3.450" unit="км" />
          <Divider style={styles.rowDivider} />
          <StatRow label="Средняя скорость" value="4.9" unit="км/ч" />
          <Divider
            color={theme.colors.primary}
            thickness={2}
            style={styles.sectionDivider}
          />
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Шагомер
          </Text>
          <StatRow label="Пройдено шагов" value="4 820" />
          <Divider style={styles.rowDivider} />
          <StatRow label="Средний шаг" value="0.72" unit="м" />
        </InfoModal>
      </View>
    </LivePreview>
  );
}

export function TouchPointInfoModalExample() {
  const { theme } = useTheme();
  const [visible, setVisible] = useState(false);
  const [point, setPoint] = useState<InfoModalAnchorPoint | null>(null);

  const handlePress = (e: {
    nativeEvent?: {
      clientX?: number;
      clientY?: number;
      pageX?: number;
      pageY?: number;
    };
  }) => {
    const n = e?.nativeEvent;
    const x = typeof n?.clientX === 'number' ? n.clientX : (n?.pageX ?? 0);
    const y = typeof n?.clientY === 'number' ? n.clientY : (n?.pageY ?? 0);
    setPoint({ x, y });
    setVisible(true);
  };

  return (
    <LivePreview
      title="От точки нажатия ({ x, y })"
      description="Кликните в любой точке области — окно откроется прямо рядом с местом нажатия."
    >
      <View style={styles.full}>
        <Pressable
          onPress={handlePress}
          style={[
            styles.touchArea,
            {
              backgroundColor: theme.colors.background,
              borderColor: theme.colors.divider,
            },
          ]}
        >
          <Text style={[styles.touchHint, { color: theme.colors.secondaryText }]}>
            Нажмите в любой точке этой области
          </Text>
        </Pressable>

        <InfoModal
          visible={visible}
          onDismiss={() => setVisible(false)}
          anchor={point}
          title="Точка на карте"
          subtitle={
            point
              ? `x: ${Math.round(point.x)}, y: ${Math.round(point.y)}`
              : undefined
          }
          width={240}
        >
          <StatRow label="Высота" value="42" unit="м" />
          <Divider style={styles.rowDivider} />
          <StatRow label="Точность GPS" value="±3" unit="м" />
        </InfoModal>
      </View>
    </LivePreview>
  );
}

export function CenteredInfoModalExample() {
  const { theme } = useTheme();
  const [visible, setVisible] = useState(false);

  return (
    <LivePreview
      title="По центру экрана (anchor={false})"
      description="Без крестика (showCloseButton={false}) — закрывается по нажатию вне окна."
    >
      <View style={styles.center}>
        <Button
          title="Открыть справку"
          mode="outlined"
          iconName="help-circle-outline"
          onPress={() => setVisible(true)}
        />
        <InfoModal
          visible={visible}
          onDismiss={() => setVisible(false)}
          anchor={false}
          title="Справка"
          showCloseButton={false}
          backgroundGradient={theme.colors.gradient.colorPrimary}
          gradientStart={{ x: 0, y: 0 }}
          gradientEnd={{ x: 1, y: 1 }}
          width={320}
        >
          <Text style={[styles.helpText, { color: theme.colors.text }]}>
            InfoModal подходит для показа статистики, подсказок и справочной
            информации без кнопок подтверждения.
          </Text>
          <Text style={[styles.helpHint, { color: theme.colors.secondaryText }]}>
            Нажмите вне окна, чтобы закрыть.
          </Text>
        </InfoModal>
      </View>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  center: {
    width: '100%',
    padding: 16,
    alignItems: 'center',
  },
  full: {
    width: '100%',
    padding: 16,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
    gap: 12,
  },
  statLabel: {
    fontSize: 14,
    flex: 1,
  },
  statValueWrap: {
    textAlign: 'right',
  },
  statValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#DC2626',
  },
  statUnit: {
    fontSize: 13,
  },
  rowDivider: {
    marginVertical: 2,
  },
  sectionDivider: {
    marginVertical: 8,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  touchArea: {
    height: 110,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  touchHint: {
    fontSize: 13,
    textAlign: 'center',
  },
  helpText: {
    fontSize: 14,
    lineHeight: 20,
  },
  helpHint: {
    fontSize: 12,
    marginTop: 10,
    textAlign: 'center',
  },
});
