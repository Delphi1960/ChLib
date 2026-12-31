import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  Button,
  CheckBoxDialog,
  CheckBoxDialogOption,
  useTheme,
} from 'cherrylib-react-native';
import LivePreview from './LivePreview';

const GENRE_OPTIONS: CheckBoxDialogOption<string>[] = [
  { label: 'Фантастика', value: 'scifi', description: 'Космос, киберпанк, антиутопии' },
  { label: 'Фэнтези', value: 'fantasy' },
  { label: 'Детектив', value: 'detective' },
  { label: 'История', value: 'history' },
  { label: 'Психология', value: 'psychology' },
  { label: 'Архивные книги', value: 'archive', description: 'Временно недоступно', disabled: true },
];

const DAY_OPTIONS: CheckBoxDialogOption<string>[] = [
  { label: 'Понедельник', value: 'mon' },
  { label: 'Вторник', value: 'tue' },
  { label: 'Среда', value: 'wed' },
  { label: 'Четверг', value: 'thu' },
  { label: 'Пятница', value: 'fri' },
  { label: 'Суббота', value: 'sat' },
  { label: 'Воскресенье', value: 'sun' },
];

function formatLabels(
  selected: string[],
  options: CheckBoxDialogOption<string>[],
) {
  if (selected.length === 0) return 'Ничего не выбрано';
  return selected
    .map((v) => options.find((o) => o.value === v)?.label ?? v)
    .join(', ');
}

export function BasicCheckBoxDialogExample() {
  const { theme } = useTheme();
  const [visible, setVisible] = useState(false);
  const [genres, setGenres] = useState<string[]>(['scifi', 'detective']);

  return (
    <LivePreview
      title="Множественный выбор + «Выбрать все»"
      description="Встроенная строка «Выбрать все», описания и отключённые пункты."
    >
      <View style={styles.col}>
        <Text style={[styles.note, { color: theme.colors.secondaryText }]}>
          Жанры:{' '}
          <Text style={{ color: theme.colors.text, fontWeight: '700' }}>
            {formatLabels(genres, GENRE_OPTIONS)}
          </Text>
        </Text>
        <Button
          title="Выбрать жанры"
          iconName="checkbox-multiple-marked-outline"
          onPress={() => setVisible(true)}
        />

        <CheckBoxDialog
          visible={visible}
          title="Любимые жанры"
          options={GENRE_OPTIONS}
          values={genres}
          showSelectAll
          onConfirm={(selected) => {
            setGenres(selected);
            setVisible(false);
          }}
          onCancel={() => setVisible(false)}
        />
      </View>
    </LivePreview>
  );
}

export function LimitedCheckBoxDialogExample() {
  const { theme } = useTheme();
  const [visible, setVisible] = useState(false);
  const [days, setDays] = useState<string[]>(['mon', 'wed', 'fri']);

  return (
    <LivePreview
      title="Ограничения minSelected / maxSelected"
      description="Автоматическая подсказка, блокировка лишних пунктов и защита подтверждения."
    >
      <View style={styles.col}>
        <Text style={[styles.note, { color: theme.colors.secondaryText }]}>
          Дни:{' '}
          <Text style={{ color: theme.colors.text, fontWeight: '700' }}>
            {formatLabels(days, DAY_OPTIONS)}
          </Text>
        </Text>
        <Button
          title="Настроить дни (от 1 до 3)"
          mode="outlined"
          iconName="calendar-check-outline"
          onPress={() => setVisible(true)}
        />

        <CheckBoxDialog
          visible={visible}
          title="Дни напоминаний"
          options={DAY_OPTIONS}
          values={days}
          minSelected={1}
          maxSelected={3}
          backgroundGradient={theme.colors.gradient.colorSecondary}
          onConfirm={(selected) => {
            setDays(selected);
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
    textAlign: 'center',
  },
});
