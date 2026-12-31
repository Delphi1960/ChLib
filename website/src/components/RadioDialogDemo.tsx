import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  Button,
  RadioDialog,
  RadioDialogOption,
  useTheme,
} from 'cherrylib-react-native';
import LivePreview from './LivePreview';

const SPEED_OPTIONS: RadioDialogOption<number>[] = [
  { label: '0.75x', value: 0.75, description: 'Медленнее обычного' },
  { label: '1.0x (обычная)', value: 1.0, description: 'Рекомендуется по умолчанию' },
  { label: '1.25x', value: 1.25 },
  { label: '1.5x', value: 1.5 },
  { label: '2.0x', value: 2.0, description: 'Быстрое прослушивание' },
];

const QUALITY_OPTIONS: RadioDialogOption<string>[] = [
  { label: 'Низкое (64 kbps)', value: 'low', description: 'Экономия трафика' },
  { label: 'Среднее (128 kbps)', value: 'medium', description: 'Баланс качества и размера' },
  { label: 'Высокое (320 kbps)', value: 'high', description: 'Максимальное качество звука' },
  { label: 'Lossless (FLAC)', value: 'flac', description: 'Доступно только по подписке', disabled: true },
];

export function BasicRadioDialogExample() {
  const { theme } = useTheme();
  const [visible, setVisible] = useState(false);
  const [speed, setSpeed] = useState<number>(1.0);

  return (
    <LivePreview
      title="Выбор с подтверждением"
      description="Временный выбор хранится внутри диалога и применяется только при нажатии «Выбрать»."
    >
      <View style={styles.col}>
        <Text style={[styles.note, { color: theme.colors.secondaryText }]}>
          Текущая скорость:{' '}
          <Text style={{ color: theme.colors.text, fontWeight: '700' }}>
            {speed}x
          </Text>
        </Text>
        <Button
          title="Выбрать скорость"
          iconName="speedometer"
          onPress={() => setVisible(true)}
        />

        <RadioDialog
          visible={visible}
          title="Скорость воспроизведения"
          options={SPEED_OPTIONS}
          value={speed}
          onConfirm={(selected) => {
            setSpeed(selected);
            setVisible(false);
          }}
          onCancel={() => setVisible(false)}
        />
      </View>
    </LivePreview>
  );
}

export function InstantRadioDialogExample() {
  const { theme } = useTheme();
  const [visible, setVisible] = useState(false);
  const [quality, setQuality] = useState<string>('medium');

  return (
    <LivePreview
      title="Мгновенный выбор (confirmOnSelect)"
      description="Выбор применяется сразу при нажатии на пункт — без кнопки подтверждения."
    >
      <View style={styles.col}>
        <Text style={[styles.note, { color: theme.colors.secondaryText }]}>
          Качество:{' '}
          <Text style={{ color: theme.colors.text, fontWeight: '700' }}>
            {QUALITY_OPTIONS.find((o) => o.value === quality)?.label}
          </Text>
        </Text>
        <Button
          title="Выбрать качество"
          mode="outlined"
          iconName="music-note"
          onPress={() => setVisible(true)}
        />

        <RadioDialog
          visible={visible}
          title="Качество аудио"
          message="Нажмите на нужный вариант"
          options={QUALITY_OPTIONS}
          value={quality}
          confirmOnSelect
          backgroundGradient={theme.colors.gradient.colorPrimary}
          onConfirm={(selected) => {
            setQuality(selected);
            setVisible(false);
          }}
          onCancel={() => setVisible(false)}
        />
      </View>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  col: {
    width: '100%',
    padding: 14,
    alignItems: 'center',
    gap: 10,
  },
  note: {
    fontSize: 13,
  },
});
